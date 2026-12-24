<script lang="ts">
	import { ChevronLeft, SquarePen } from '@lucide/svelte';
	import type { Snippet } from 'svelte';
	import { browser } from '$app/env';
	import { page } from '$app/state';

	let {
		title,
		parent,
		children
	}: {
		title: string;
		parent: string;
		children: Snippet;
	} = $props();

	// Get the last path segment from the URL
	let slug = $derived(
		browser
			? window.location.pathname.split('/').filter(Boolean).pop() || ''
			: page?.url?.pathname.split('/').filter(Boolean).pop() || ''
	);
</script>

<a href="/blog/{parent}" class="btn btn-circle btn-ghost absolute top-4 left-4">
	<ChevronLeft class="h-4 w-4" />
</a>

<a
	href="https://github.com/thani-sh/thani.sh/edit/main/src/routes/blog/{parent}/{slug}/%2Bpage.svx"
	class="btn btn-circle btn-ghost absolute top-4 right-4 hidden lg:flex"
>
	<SquarePen class="h-4 w-4" />
</a>

<header class="mb-4 flex flex-col items-start gap-2 lg:mb-8">
	<h1 class="text-xl leading-tight font-medium lg:text-3xl">{title}</h1>
</header>

<main class="prose max-w-none">
	{@render children()}
</main>
