<script lang="ts">
	import type { Messages } from '#lib/i18n/index.ts';

	// Three glass cards, one per programme, each led by a large silver numeral.
	let { t }: { t: Messages['programmes'] } = $props();
</script>

<div class="grid gap-6 md:grid-cols-3">
	{#each t.items as item, i (item.title)}
		<article class="card rise flex flex-col p-8 md:p-10">
			<p class="silver mb-10 text-6xl font-semibold tracking-tight md:mb-16 md:text-7xl">0{i + 1}</p>
			<h3 class="mb-4 text-2xl font-semibold md:text-3xl">{item.title}</h3>
			<p class="mb-10 leading-relaxed text-neutral-400">{item.text}</p>
			<p class="label mt-auto leading-relaxed">{item.horizon} · {item.method}</p>
		</article>
	{/each}
</div>
