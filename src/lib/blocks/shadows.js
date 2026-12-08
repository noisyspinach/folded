import * as Blockly from 'blockly';

export const num = (n) => ({ shadow: { type: 'shadow_num', fields: { NUM: n } } });

export function fillEmptyInputs(workspace) {
	workspace.addChangeListener((e) => {
		if (e.isUiEvent) return;

		for (const block of workspace.getAllBlocks(false)) {
			for (const input of block.inputList) {
				const conn = input.connection;
				if (!conn || conn.type !== Blockly.ConnectionType.INPUT_VALUE) continue;
				if (conn.targetBlock()) continue; // Already has a block or shadow

				let shadow;
				switch (conn.getCheck()?.[0]) {
					case 'Boolean':
						shadow = { type: 'shadow_bool', fields: { BOOL: false } };
						break;
					case 'Number':
						shadow = { type: 'shadow_num', fields: { NUM: 0 } };
						break;
					case 'String':
						shadow = { type: 'shadow_str', fields: { TEXT: '' } };
						break;
					default:
						continue; // If nothing's found, leave it empty
				}

				Blockly.Events.setGroup(e.group || true); // Undo together with the change
				conn.setShadowState(shadow);
				Blockly.Events.setGroup(false);
			}
		}
	});
}
