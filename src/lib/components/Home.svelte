<script lang="ts">
	import { asset } from '$app/paths';
	import { messages, type Locale } from '#lib/i18n/index.ts';
	import { site } from '#lib/site.ts';
	import Approach from './Approach.svelte';
	import Epochs from './Epochs.svelte';
	import Footer from './Footer.svelte';
	import Header from './Header.svelte';
	import Hero from './Hero.svelte';
	import Programmes from './Programmes.svelte';
	import Section from './Section.svelte';
	import Seo from './Seo.svelte';

	// The whole one-page site. `lang` picks the dictionary from src/lib/i18n.
	let { lang }: { lang: Locale } = $props();
	let t = $derived(messages[lang]);
</script>

<Seo {lang} />

<Header {lang} {t} />

<main id="top">
	<Hero name={site.name} slogan={t.slogan} />

	<Epochs t={t.epochs} />

	<Section id="auftrag" number="01" label={t.mission.label} title={t.mission.title}>
		<div class="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 md:gap-16">
			{#each t.mission.paragraphs as paragraph (paragraph)}
				<p class="copy rise">{paragraph}</p>
			{/each}
		</div>
	</Section>

	<Section id="programme" number="02" label={t.programmes.label} title={t.programmes.title}>
		<Programmes t={t.programmes} />
	</Section>

	<Section id="arbeitsweise" number="03" label={t.approach.label} title={t.approach.title}>
		<Approach t={t.approach} />
	</Section>

	<Section id="verein" number="04" label={t.association.label} title={t.association.title}>
		<div class="grid gap-12 md:grid-cols-2 md:gap-16">
			<dl class="rise border-b border-white/10">
				{#each t.association.facts as fact (fact.term)}
					<div class="grid grid-cols-3 gap-4 border-t border-white/10 py-5">
						<dt class="label pt-1">{fact.term}</dt>
						<dd class="col-span-2 text-neutral-200">{fact.text}</dd>
					</div>
				{/each}
			</dl>

			<div class="card rise self-start p-8 md:p-10">
				<h3 class="mb-4 text-2xl font-semibold md:text-3xl">{t.association.membershipTitle}</h3>
				<p class="mb-8 leading-relaxed text-neutral-400">{t.association.membership}</p>

				{#if site.email}
					<p class="mb-8">
						<span class="label mr-3">{t.association.contact}</span>
						<a href="mailto:{site.email}" class="underline underline-offset-4">{site.email}</a>
					</p>
				{/if}

				<!-- Polished-metal button with a halo that grows on hover -->
				<a
					href={asset(site.statutes)}
					class="inline-block rounded-full bg-linear-to-b from-white to-neutral-400 px-7 py-3.5 text-sm font-semibold tracking-wide text-black shadow-[0_0_2.5rem_rgb(255_255_255/0.2)] transition-shadow duration-300 hover:shadow-[0_0_3.5rem_rgb(255_255_255/0.4)]"
				>
					{t.association.statutes} ↓
				</a>
			</div>
		</div>
	</Section>
</main>

<Footer {lang} {t} />
