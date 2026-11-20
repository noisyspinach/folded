<script>
	import '#lib/blocks/defs.js';
	import { theme } from '#lib/blocks/theme.js';
	import { toolbox } from '#lib/blocks/toolbox.js';
	import '@fontsource/adwaita-sans';
	import * as Blockly from 'blockly';
	import { onMount } from 'svelte';

	let container;
	let workspace;

	export function getProgram() {
		return Blockly.serialization.workspaces.save(workspace);
	}

	onMount(() => {
		workspace = Blockly.inject(container, {
			toolbox,
			theme,
			renderer: 'zelos',
			trashcan: true,
			move: {
				scrollbars: {
					horizontal: true,
					vertical: true
				},
				drag: true,
				wheel: false
			},
			zoom: {
				controls: true,
				wheel: true,
				startScale: 1.0,
				maxScale: 3,
				minScale: 0.3,
				scaleSpeed: 1.2,
				pinch: true
			},
			grid: { spacing: 20, length: 3, colour: '#ccc', snap: true }
		});
		return () => workspace.dispose();
	});
</script>

<div bind:this={container} class="editor"></div>
