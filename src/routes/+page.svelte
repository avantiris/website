<script lang="ts">
	import Logo from '#lib/components/Logo.svelte';
	import { LOCALE_KEY, defaultLocale, locales } from '#lib/i18n/index.ts';
	import { href } from '#lib/links.ts';
	import { absoluteUrl } from '#lib/seo.ts';
	import { site } from '#lib/site.ts';

	/*
	 * The bare address "/" has no content of its own. It forwards to a language:
	 *
	 *   1. the one the visitor picked in the header last time,
	 *   2. otherwise the first language of their browser that the site has,
	 *   3. otherwise the primary language.
	 *
	 * The script sits in the <head> and runs before anything is drawn. A
	 * "#section" in the address is carried along. Without JavaScript the
	 * page forwards to the primary language instead.
	 */
	const forward = `(function () {
	var locales = ${JSON.stringify(locales)}, lang = null;
	try { lang = localStorage.getItem(${JSON.stringify(LOCALE_KEY)}); } catch (e) {}
	if (locales.indexOf(lang) < 0) {
		lang = null;
		var wanted = navigator.languages || [navigator.language];
		for (var i = 0; i < wanted.length && !lang; i++) {
			var code = String(wanted[i] || '').slice(0, 2).toLowerCase();
			if (locales.indexOf(code) >= 0) lang = code;
		}
	}
	location.replace((lang || ${JSON.stringify(defaultLocale)}) + '/' + location.search + location.hash);
})();`;
</script>

<svelte:head>
	<title>{site.name}</title>
	<meta name="robots" content="noindex, follow" />
	<link rel="canonical" href={absoluteUrl(defaultLocale)} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script>${forward}</` + `script>`}
	<noscript><meta http-equiv="refresh" content="0; url={defaultLocale}/" /></noscript>
</svelte:head>

<!-- Only seen for a moment, or if forwarding is blocked. -->
<main class="flex min-h-svh flex-col items-center justify-center gap-10">
	<Logo class="h-12" />
	<nav class="label flex gap-6">
		{#each locales as locale (locale)}
			<a href={href(locale)} hreflang={locale} class="transition-colors hover:text-white">{locale}</a>
		{/each}
	</nav>
</main>
