<script>
	import Editor from '#lib/Editor.svelte';
	import init, { Vm } from '#lib/pkg/folded_vm.js';
	import Stage from '#lib/Stage.svelte';
	import { onDestroy, onMount } from 'svelte';

	let editor = $state();
	let vm;
	let spriteId;
	let canvas = $state();
	let fps = $state(1);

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
		fps = vm.fps();
		vm.set_costume(spriteId, await loadImage('/john.svg'));
		vm.draw();
	});

	let frame = 0;

	function loop(now) {
		frame = vm.frame(now) ? requestAnimationFrame(loop) : 0;
	}

	function start() {
		cancelAnimationFrame(frame);
		vm.start(spriteId, JSON.stringify(editor.getProgram()));
		frame = requestAnimationFrame(loop);
	}

	function setFps() {
		vm.set_fps(fps);
		fps = vm.fps();
	}

	function stop() {
		cancelAnimationFrame(frame);
		frame = 0;
		vm.stop();
	}

	let debugOpen = $state(false);
	let projectData = $state('');
	let vmData = $state('');

	function refreshProject() {
		if (debugOpen) projectData = editor.getXml();
	}
	function refreshVM() {
		if (debugOpen && vm) vmData = vm.debug();
	}

	$effect(() => {
		if (!debugOpen) return;
		refreshProject();
		refreshVM();
		const id = setInterval(() => {
			refreshProject();
			refreshVM();
		}, 250);
		return () => clearInterval(id);
	});

	onDestroy(() => cancelAnimationFrame(frame));
</script>

<div class="layout">
	<Editor bind:this={editor} />
	<div>
		<Stage bind:canvas />
		<button onclick={start} class="button">Start</button>
		<button onclick={stop} class="button">Stop</button>
		<label>
			Framerate
			<input type="number" min="1" step="1" bind:value={fps} onchange={setFps} />
		</label>
		<details bind:open={debugOpen}>
			<summary>Debug</summary>
			<div class="columns">
				<section>
					<h3>Project data</h3>
					<textarea>{projectData}</textarea>
				</section>
				<section>
					<h3>VM</h3>
					<textarea>{vmData}</textarea>
				</section>
			</div>
		</details>
	</div>
</div>
