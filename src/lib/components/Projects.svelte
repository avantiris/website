<script lang="ts">
	import { messages, type Locale } from '#lib/i18n/index.ts';
	import type { Project } from '#lib/server/github.ts';
	import { site } from '#lib/site.ts';
	import Footer from './Footer.svelte';
	import Header from './Header.svelte';
	import Logo from './Logo.svelte';
	import Section from './Section.svelte';
	import Seo from './Seo.svelte';

	/*
	 * The projects page: first what these projects are and what they are
	 * not, then the projects themselves. `projects` is read from GitHub when
	 * the site is built (src/lib/server/github.ts).
	 */
	let { lang, projects }: { lang: Locale; projects: Project[] } = $props();
	let t = $derived(messages[lang]);
	let p = $derived(t.projects);
</script>

<Seo {lang} page="projects" />

<Header {lang} {t} page="projects" />

<main id="top">
	<section class="relative overflow-hidden">
		<div class="spotlight absolute inset-0" aria-hidden="true"></div>
		<div class="page relative pt-40 pb-28 text-center md:pt-56 md:pb-40">
			<p class="label enter mb-6">{p.label}</p>
			<h1 class="heading silver enter mx-auto max-w-4xl md:text-7xl" style:--i={1}>{p.title}</h1>
			<p class="copy enter mx-auto mt-10 max-w-3xl md:text-xl" style:--i={2}>{p.lead}</p>
		</div>
	</section>

	<Section id="einordnung" number="01" label={p.principlesLabel} title={p.principlesTitle}>
		<ol class="mx-auto max-w-4xl border-b border-white/10">
			{#each p.principles as principle, i (principle.title)}
				<li class="rise grid gap-3 border-t border-white/10 py-8 md:grid-cols-[4rem_1fr_1.3fr] md:gap-8 md:py-10">
					<p class="label pt-2">0{i + 1}</p>
					<h3 class="text-2xl font-medium text-balance text-neutral-200">{principle.title}</h3>
					<p class="leading-relaxed text-neutral-400">{principle.text}</p>
				</li>
			{/each}
		</ol>
	</Section>

	<Section id="versuche" number="02" label={p.listLabel} title={p.listTitle}>
		{#if projects.length}
			<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each projects as project (project.name)}
					<article class="card rise flex flex-col p-8 md:p-10">
						<!-- Projects without an icon of their own get the Avantiris mark. -->
						<div class="mb-10 flex h-20 w-20 items-center justify-center">
							{#if project.icon}
								<img src={project.icon} alt="" class="max-h-full max-w-full" />
							{:else}
								<Logo class="w-14 text-neutral-500" />
							{/if}
						</div>

						<h3 class="mb-4 text-2xl font-semibold md:text-3xl">{project.name}</h3>
						{#if project.description}
							<p class="mb-10 leading-relaxed text-neutral-400">{project.description}</p>
						{/if}

						<div class="mt-auto">
							{#if project.language || project.license}
								<p class="label mb-6 leading-relaxed">
									{[project.language, project.license].filter(Boolean).join(' · ')}
								</p>
							{/if}
							<p class="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
								{#if project.homepage}
									<a href={project.homepage} class="transition-colors hover:text-neutral-300">{p.open} &#8599;&#xFE0E;</a>
								{/if}
								<a href={project.url} class="text-neutral-400 transition-colors hover:text-white">{p.source} &#8599;&#xFE0E;</a>
							</p>
						</div>
					</article>
				{/each}
			</div>
		{:else}
			<p class="copy text-center">{p.empty}</p>
		{/if}

		<p class="mt-16 text-center text-sm text-neutral-500">
			{p.note}
			<a
				href="https://github.com/{site.github.org}"
				class="whitespace-nowrap text-neutral-300 underline underline-offset-4 transition-colors hover:text-white"
			>
				{p.all} &#8599;&#xFE0E;
			</a>
		</p>
	</Section>
</main>

<Footer {lang} {t} />

<style>
	/* The same light from above as on the home page, a little lower. */
	.spotlight {
		background: radial-gradient(60% 70% at 50% 0%, rgb(255 255 255 / 0.14), transparent 70%);
	}
</style>
