import * as Blockly from 'blockly';
import crossUrl from '../assets/cross.svg?url';
import tickUrl from '../assets/tick.svg?url';

export class FieldToggle extends Blockly.Field {
	constructor(value = false, validator = null, config = {}) {
		super(value, validator, config);
	}
	SERIALIZABLE = true;

	static fromJson(options) {
		return new FieldToggle(options.value ?? false);
	}

	doClassValidation_(newValue) {
		if (newValue === true || newValue === false) return newValue;
		if (newValue === 'TRUE' || newValue === 'true') return true;
		if (newValue === 'FALSE' || newValue === 'false') return false;
		return null; // Reject anything else
	}

	initView() {
		this.imageElement = Blockly.utils.dom.createSvgElement(
			Blockly.utils.Svg.IMAGE,
			{ width: 18, height: 18 },
			this.fieldGroup_
		);
		this.textElement_ = this.imageElement;
	}

	render_() {
		this.imageElement.setAttribute('href', this.getValue() ? tickUrl : crossUrl);
		this.size_.width = 18;
		this.size_.height = 18;
	}

	getText_() {
		return this.getValue() ? 'true' : 'false';
	}

	showEditor_() {
		this.setValue(!this.getValue());
		this.onToggle?.(this.getValue());
	}
}

export class FieldButton extends Blockly.Field {
	SERIALIZABLE = false;

	constructor(iconUrl, onClick) {
		super(iconUrl);
		this.onClick = onClick;
	}

	initView() {
		this.imageElement = Blockly.utils.dom.createSvgElement(
			Blockly.utils.Svg.IMAGE,
			{ width: 18, height: 18 },
			this.fieldGroup_
		);
		this.textElement_ = this.imageElement;
	}

	render_() {
		this.imageElement.setAttribute('href', this.getValue());
		this.size_.width = 18;
		this.size_.height = 18;
	}

	getText_() {
		return '';
	}

	showEditor_() {
		this.onClick?.();
	}
}
Blockly.fieldRegistry.register('field_button', FieldButton);
Blockly.fieldRegistry.register('field_toggle', FieldToggle);
