<script lang="ts">
	import Home from '#lib/components/Home.svelte';
	import type { PageProps } from './$types';

	// One route for every language: "/de/" and "/en/".
	let { params }: PageProps = $props();
</script>

<Home lang={params.lang} />
