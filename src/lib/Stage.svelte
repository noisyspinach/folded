<script>
	let { canvas = $bindable() } = $props();
</script>

<canvas bind:this={canvas} width="640" height="360"></canvas>
