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
				{ kind: 'block', type: 'set_fps' },
				{ kind: 'block', type: 'repeat' },
				{ kind: 'block', type: 'forever' }
			]
		},
		{
			kind: 'category',
			name: 'Movement',
			colour: '#fe9e5a',
			contents: [
				{ kind: 'block', type: 'change_x' },
				{ kind: 'block', type: 'change_y' },
				{ kind: 'block', type: 'turn' }
			]
		}
	]
};
