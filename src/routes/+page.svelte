<script>
	import Editor from '#lib/Editor.svelte';
	import init, { Vm } from '#lib/pkg/folded_vm.js';
	import Stage from '#lib/Stage.svelte';
	import { onMount } from 'svelte';

	let editor = $state();
	let vm;
	let spriteId;
	let canvas = $state();

	async function loadImage(src) {
		const img = new Image();
		img.src = src;
		await img.decode();
		return img;
	}

	onMount(async () => {
		await init();
		vm = new Vm(canvas);
		spriteId = vm.add_sprite();
		vm.set_costume(spriteId, await loadImage('/john.svg'));
		vm.draw();
	});

	function start() {
		vm.start(spriteId, JSON.stringify(editor.getProgram()));
		vm.draw();
	}
</script>

<div class="layout">
	<Editor bind:this={editor} />
	<div>
		<Stage bind:canvas />
		<button onclick={start} class="button">Start</button>
	</div>
</div>
