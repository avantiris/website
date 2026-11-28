<script lang="ts">
	import type { Snippet } from 'svelte';

	// A numbered page section: hairline on top, small label, big silver headline, content.
	let {
		id,
		number,
		label,
		title,
		children
	}: { id: string; number: string; label: string; title: string; children: Snippet } = $props();
</script>

<section {id}>
	<div class="hairline"></div>
	<div class="page py-28 md:py-44">
		<header class="rise mx-auto mb-16 max-w-4xl text-center md:mb-24">
			<p class="label mb-6"><span class="mr-3">{number}</span>{label}</p>
			<h2 class="heading silver">{title}</h2>
		</header>
		{@render children()}
	</div>
</section>
