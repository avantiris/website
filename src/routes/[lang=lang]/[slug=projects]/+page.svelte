<script lang="ts">
	import Projects from '#lib/components/Projects.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Projects lang={data.lang} projects={data.projects} />
