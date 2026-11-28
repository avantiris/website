<script lang="ts">
	import type { Messages } from '#lib/i18n/index.ts';

	/*
	 * How work changed: field, factory, office, model – as a quiet timeline
	 * whose years get brighter towards today. The last stage is not a point
	 * on the line but the open question the whole site is about.
	 */
	let { t }: { t: Messages['epochs'] } = $props();

	let past = $derived(t.stages.slice(0, -1));
	let open = $derived(t.stages[t.stages.length - 1]);
</script>

<section id="wandel" class="py-28 md:py-44">
	<div class="page">
		<ol class="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
			{#each past as stage, i (stage.year)}
				<li class="rise">
					<div class="hairline mb-8" style:opacity={0.55 + i * 0.15}></div>
					<p class="label mb-3">{stage.label}</p>
					<p
						class="silver text-5xl font-semibold tracking-tight whitespace-nowrap"
						style:opacity={0.55 + i * 0.15}
					>
						{stage.year}
					</p>
					<p class="mt-4 text-neutral-400">{stage.text}</p>
				</li>
			{/each}
		</ol>

		<div class="rise mt-28 text-center md:mt-44">
			<p class="label mb-6"><span class="mr-3">{open.year}</span>{open.label}</p>
			<p class="heading silver mx-auto max-w-3xl md:text-7xl">{open.text}</p>
		</div>
	</div>
</section>
