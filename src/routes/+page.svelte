<script>
	import Editor from '#lib/Editor.svelte';
	import init, { Vm } from '#lib/pkg/folded_vm.js';
	import Stage from '#lib/Stage.svelte';
	import { onMount } from 'svelte';

	let vm;
	let canvas = $state();

	onMount(async () => {
		await init();
		vm = new Vm(canvas);
		vm.draw();
	});

	function step() {
		vm.step();
		vm.draw();
	}
</script>

<div class="layout">
	<Editor />
	<div>
		<Stage bind:canvas />
		<button onclick={step}>Step</button>
	</div>
</div>
