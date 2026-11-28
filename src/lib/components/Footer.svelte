<script lang="ts">
	import { asset } from '$app/paths';
	import { href } from '#lib/links.ts';
	import type { Locale, Messages } from '#lib/i18n/index.ts';
	import { site } from '#lib/site.ts';
	import Logo from './Logo.svelte';
	import Wordmark from './Wordmark.svelte';

	let { lang, t }: { lang: Locale; t: Messages } = $props();
</script>

<footer>
	<div class="hairline"></div>
	<div class="page py-24 text-center md:py-32">
		<Logo class="mx-auto mb-10 h-10 text-neutral-400" />
		<p class="silver text-4xl md:text-7xl"><Wordmark name={site.name} /></p>
		<p class="mt-5 text-lg text-balance text-neutral-500">{t.slogan}</p>

		<div class="label mt-20 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-white/10 pt-8 md:justify-start">
			<span>Verein {site.name}</span>
			<a href={href(lang, 'projects')} class="transition-colors hover:text-white">{t.nav.projects}</a>
			<a href={asset(site.statutes)} class="transition-colors hover:text-white">{t.association.statutes}</a>
			<a href="#top" class="transition-colors hover:text-white md:ml-auto">{t.footer.top} ↑</a>
		</div>
	</div>
</footer>
