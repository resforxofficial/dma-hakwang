<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import "../app.css";

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>DMA 아카이브</title>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
