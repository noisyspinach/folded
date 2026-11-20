import * as Blockly from 'blockly';

const style = (hex, extra = {}) => ({
	colourPrimary: hex,
	colourSecondary: Blockly.utils.colour.blend('#ffffff', hex, 0.25),
	colourTertiary: Blockly.utils.colour.blend('#000000', hex, 0.2)
});

export const theme = Blockly.Theme.defineTheme('folded', {
	name: 'folded',
	base: Blockly.Themes.Zelos,
	startHats: true,
	blockStyles: {
		event_blocks: style('#f55050'),
		motion_blocks: style('#fe9e5a')
	}
});
