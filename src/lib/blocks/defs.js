// defs as in definitions
import * as Blockly from 'blockly';

Blockly.common.defineBlocksWithJsonArray([
	{
		type: 'when_project',
		message0: 'when project %1',
		args0: [
			{
				type: 'field_dropdown',
				name: 'EVENT',
				options: [
					['run', 'RUN'],
					['stopped', 'STOPPED'] // placeholder
				]
			}
		],
		message1: '%1',
		args1: [{ type: 'input_statement', name: 'DO' }],
		style: 'event_blocks'
	},
	{
		type: 'change_x',
		message0: 'change x by %1',
		args0: [{ type: 'field_number', name: 'DX', value: 10 }],
		previousStatement: null,
		nextStatement: null,
		style: 'motion_blocks'
	},
	{
		type: 'change_y',
		message0: 'change y by %1',
		args0: [{ type: 'field_number', name: 'DY', value: 10 }],
		previousStatement: null,
		nextStatement: null,
		style: 'motion_blocks'
	},
	{
		type: 'turn',
		message0: 'turn %1 degrees',
		args0: [{ type: 'field_number', name: 'DEGREES', value: 15 }],
		previousStatement: null,
		nextStatement: null,
		style: 'motion_blocks'
	},
	{
		type: 'repeat',
		message0: 'repeat %1 times',
		args0: [{ type: 'field_number', name: 'TIMES', value: 10, min: 0, precision: 1 }],
		message1: '%1',
		args1: [{ type: 'input_statement', name: 'DO' }],
		previousStatement: null,
		nextStatement: null,
		style: 'control_blocks'
	},
	{
		type: 'set_fps',
		message0: 'set framerate to %1',
		args0: [{ type: 'field_number', name: 'FPS', value: 30, min: 1, precision: 1 }],
		previousStatement: null,
		nextStatement: null,
		style: 'control_blocks'
	},
	{
		type: 'forever',
		message0: 'forever',
		message1: '%1',
		args1: [{ type: 'input_statement', name: 'DO' }],
		previousStatement: null,
		style: 'control_blocks'
	}
]);
