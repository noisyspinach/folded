import { num } from './shadows.js';

export const toolbox = {
	kind: 'categoryToolbox',
	contents: [
		{
			kind: 'category',
			name: 'Events',
			colour: '#f55050',
			contents: [{ kind: 'block', type: 'when_project' }]
		},
		{
			kind: 'category',
			name: 'Control',
			colour: '#5162e0',
			contents: [
				{
					kind: 'block',
					type: 'set_fps',
					inputs: { FPS: num(30) }
				},
				{
					kind: 'block',
					type: 'repeat',
					inputs: { TIMES: num(10) }
				},
				{
					kind: 'block',
					type: 'if',
					inputs: { IF0: { shadow: { type: 'shadow_bool', fields: { BOOL: true } } } }
				},
				{ kind: 'block', type: 'wait', inputs: { TIME: num(1) } },
				{
					kind: 'block',
					type: 'while',
					inputs: {
						COND: {
							shadow: {
								type: 'shadow_bool',
								fields: { BOOL: true }
							}
						}
					}
				}
			]
		},
		{
			kind: 'category',
			name: 'Movement',
			colour: '#46c64f',
			contents: [
				{
					kind: 'block',
					type: 'change_x',
					inputs: { DX: num(10) }
				},
				{
					kind: 'block',
					type: 'change_y',
					inputs: { DY: num(10) }
				},
				{
					kind: 'block',
					type: 'turn',
					inputs: {
						DEGREES: {
							shadow: {
								type: 'shadow_angle',
								fields: { ANGLE: 1 }
							}
						}
					}
				},
				{ kind: 'block', type: 'position' }
			]
		}
	]
};
