<script lang="ts">
	import type { Messages } from '#lib/i18n/index.ts';

	// The five ways of working as a plain list. The row under the pointer lights up.
	let { t }: { t: Messages['approach'] } = $props();
</script>

<ol class="mx-auto max-w-4xl border-b border-white/10">
	{#each t.items as item, i (item.title)}
		<li
			class="rise group grid gap-3 border-t border-white/10 py-8 md:grid-cols-[4rem_1fr_1.3fr] md:items-baseline md:gap-8 md:py-10"
		>
			<p class="label">0{i + 1}</p>
			<h3 class="text-2xl font-medium text-neutral-300 transition-colors group-hover:text-white md:text-3xl">
				{item.title}
			</h3>
			<p class="leading-relaxed text-neutral-500 transition-colors group-hover:text-neutral-300">
				{item.text}
			</p>
		</li>
	{/each}
</ol>
