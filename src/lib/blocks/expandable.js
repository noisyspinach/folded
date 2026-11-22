import * as Blockly from 'blockly';
import minusUrl from '../assets/minus.svg?url';
import plusUrl from '../assets/plus.svg?url';

const camel = (s) =>
	s
		.trim()
		.replace(/[^a-z0-9]+(.)?/gi, (_, c) => (c ? c.toUpperCase() : ''))
		.replace(/^./, (c) => c.toLowerCase());

const pascal = (s) => camel(s).replace(/^./, (c) => c.toUpperCase());

const label = (i) =>
	i?.fieldRow.find((f) => !(f instanceof Blockly.FieldImage) && f.getText?.())?.getText?.() ?? '';

const rows = (b) =>
	b.inputList.reduce((m, i) => {
		const x = /^(.+?)(\d+)$/.exec(i.name);
		if (x) (m[+x[2]] ??= []).push(i);
		return m;
	}, {});

const last = (b) => Math.max(0, ...Object.keys(rows(b)).map(Number));

const optional = (b, s) => b.inputList.filter((i) => s.some((x) => x.name === i.name));

const trailing = (b) => {
	const l = b.inputList.filter((i) => /^(.+?)(\d+)$/.test(i.name)).pop();
	return l
		? b.inputList.slice(b.inputList.indexOf(l) + 1).filter((i) => !/^(.+?)(\d+)$/.test(i.name))
		: [];
};

const describe = (i) => ({
	name: i.name,
	type: i.type,
	check: i.type === Blockly.inputs.inputTypes.VALUE ? i.connection.getCheck() : null,
	label: label(i)
});

const append = (b, s, n) => {
	const i =
		s.type === Blockly.inputs.inputTypes.STATEMENT
			? b.appendStatementInput(n)
			: s.type === Blockly.inputs.inputTypes.DUMMY
				? b.appendDummyInput(n)
				: b.appendValueInput(n);
	if (s.check) i.setCheck(s.check);
	if (s.label) i.appendField(s.label);
	return i;
};

const remove = (b, i) => {
	const t = b.getInputTargetBlock(i.name);
	if (t && !t.isShadow()) t.unplug();
	b.removeInput(i.name);
};

const addRow = (b, n, t) => t.forEach((s) => append(b, s, s.name.replace(/\d+$/, n)));

const removeRow = (b, n) => (rows(b)[n] ?? []).forEach((i) => remove(b, i));

const order = (b, s) => {
	const o = optional(b, s)[0];
	if (o) {
		Object.keys(rows(b))
			.map(Number)
			.sort((a, c) => a - c)
			.forEach((n) => rows(b)[n].forEach((i) => b.moveInputBefore(i.name, o.name)));
	}
};

function setShape(b, count, on, s) {
	let max = last(b);
	while (max < count) addRow(b, ++max, s.template);
	while (max > count) removeRow(b, max--);
	order(b, s.optional);
	if (on && !optional(b, s.optional).length) s.optional.forEach((x) => append(b, x, x.name));
	else if (!on) optional(b, s.optional).forEach((i) => remove(b, i));
	order(b, s.optional);
}

function mutate(b, d) {
	const before = JSON.stringify(b.saveExtraState());
	let count = last(b);
	let on = optional(b, b.expandable_.optional).length > 0;
	if (d > 0) on || !b.expandable_.optional.length ? (count += 1) : (on = true);
	else if (on) on = false;
	else if (count > 0) count -= 1;
	setShape(b, count, on, b.expandable_);
	const after = JSON.stringify(b.saveExtraState());
	if (before !== after) {
		Blockly.Events.fire(new Blockly.Events.BlockChange(b, 'mutation', null, before, after));
	}
}

export function registerExpandable(name = 'expandable') {
	Blockly.Extensions.registerMutator(
		name,
		{
			saveExtraState() {
				const s = {};
				const n = last(this);
				if (n > 0) s[camel(label(rows(this)[n][0])) + 'Count'] = n;
				if (optional(this, this.expandable_.optional).length) {
					s['has' + pascal(this.expandable_.optional[0].label)] = true;
				}
				return Object.keys(s).length ? s : null;
			},
			loadExtraState(state) {
				let count = 0;
				let on = false;
				for (const [k, v] of Object.entries(state ?? {})) {
					if (k.endsWith('Count')) {
						if (camel(this.expandable_.template[0]?.label ?? '') === k.slice(0, -5))
							count = +v || 0;
					} else if (k.startsWith('has') && v) on = true;
				}
				setShape(this, count, on, this.expandable_);
			}
		},
		function () {
			const max = last(this);
			this.expandable_ = {
				template: max > 0 ? rows(this)[max].map(describe) : [],
				optional: trailing(this).map(describe)
			};
			for (let i = max; i > 0; i -= 1) removeRow(this, i);
			optional(this, this.expandable_.optional).forEach((i) => remove(this, i));
			this.setMutator(null);
			const row = this.inputList[0];
			row.insertFieldAt(
				0,
				new Blockly.FieldImage(plusUrl, 18, 18, 'add branch', () => mutate(this, 1))
			);
			row.insertFieldAt(
				1,
				new Blockly.FieldImage(minusUrl, 18, 18, 'remove branch', () => mutate(this, -1))
			);
		}
	);
}

registerExpandable();
