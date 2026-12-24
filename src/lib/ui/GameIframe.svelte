<script>
	let { src, title = 'Embeded Game', height = '600px' } = $props();
</script>

<div class="my-4 flex border-none" style="height: {height};">
	<iframe {title} {src} width="100%" height="100%" scrolling="no"></iframe>
</div>
