const num = (n) => ({ shadow: { type: 'shadow_num', fields: { NUM: n } } });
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
			colour: '#ffab19',
			contents: [
				{
					kind: 'block',
					type: 'set_fps',
					inputs: {
						FPS: {
							shadow: {
								type: 'shadow_num',
								fields: { NUM: 30 }
							}
						}
					}
				},
				{
					kind: 'block',
					type: 'repeat',
					inputs: {
						TIMES: {
							shadow: {
								type: 'shadow_num',
								fields: { NUM: 10 }
							}
						}
					}
				},
				{
					kind: 'block',
					type: 'controls_if',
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
			colour: '#fe9e5a',
			contents: [
				{
					kind: 'block',
					type: 'change_x',
					inputs: {
						DX: {
							shadow: {
								type: 'shadow_num',
								fields: { NUM: 10 }
							}
						}
					}
				},
				{
					kind: 'block',
					type: 'change_y',
					inputs: {
						DY: {
							shadow: {
								type: 'shadow_num',
								fields: { NUM: 10 }
							}
						}
					}
				},
				{
					kind: 'block',
					type: 'turn',
					inputs: {
						DEGREES: {
							shadow: {
								type: 'shadow_angle',
								fields: { ANGLE: 15 }
							}
						}
					}
				},
				{ kind: 'block', type: 'position' }
			]
		}
	]
};
