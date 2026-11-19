<script>
	import * as Blockly from 'blockly';
	import { onMount } from 'svelte';

	let container;

	const toolbox = {
		kind: 'flyoutToolbox',
		contents: [{ kind: 'block', type: 'controls_repeat_ext' }]
	};

	onMount(() => {
		const workspace = Blockly.inject(container, { toolbox });
		return () => workspace.dispose();
	});
</script>

<div bind:this={container} class="editor"></div>

<style>
	.editor {
		width: 100%;
		height: 100vh;
	}
</style>
