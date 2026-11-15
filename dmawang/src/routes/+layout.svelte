<script lang="ts">
  import favicon from "#lib/assets/favicon.svg";
  import type { LayoutProps } from "./$types";
  import "../index.css";
  import Nav from "#lib/components/nav.svelte";
  import Footer from '#lib/components/footer.svelte';

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <title>DMA 아카이브</title>
  <link rel="icon" href={favicon} />
</svelte:head>

<Nav />

{@render children()}

<Footer />
