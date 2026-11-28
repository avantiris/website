<script lang="ts">
	import { href } from '#lib/links.ts';
	import { LOCALE_KEY, locales, type Locale, type Messages, type Page } from '#lib/i18n/index.ts';
	import { site } from '#lib/site.ts';
	import Logo from './Logo.svelte';
	import Wordmark from './Wordmark.svelte';

	let { lang, t, page = 'home' }: { lang: Locale; t: Messages; page?: Page } = $props();

	// The sections live on the home page: there the links only scroll,
	// from any other page they lead back to it first.
	let home = $derived(page === 'home' ? '' : href(lang).replace(/\/?$/, '/'));

	// Remembers a language picked here, so that the bare address "/" leads
	// to it next time. Private windows may refuse to store anything.
	function remember(locale: Locale) {
		try {
			localStorage.setItem(LOCALE_KEY, locale);
		} catch {
			// Nothing lost: "/" then goes by the browser's language.
		}
	}
</script>

<!-- Frosted bar: the page shines through, blurred. -->
<header class="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
	<div class="page flex h-16 items-center justify-between">
		<a href={href(lang)} class="flex items-center gap-3" aria-label={site.name}>
			<Logo class="h-6" />
			<span class="text-base"><Wordmark name={site.name} /></span>
		</a>

		<nav class="label flex items-center gap-5 md:gap-8">
			<a href="{home}#programme" class="hidden transition-colors hover:text-white md:block">{t.nav.programmes}</a>
			<a href="{home}#arbeitsweise" class="hidden transition-colors hover:text-white md:block">{t.nav.approach}</a>
			<a href="{home}#verein" class="hidden transition-colors hover:text-white md:block">{t.nav.association}</a>
			<!-- The only link to another page, so it stays visible on phones too. -->
			<a
				href={href(lang, 'projects')}
				aria-current={page === 'projects' ? 'page' : undefined}
				class={page === 'projects' ? 'text-white' : 'transition-colors hover:text-white'}
			>
				{t.nav.projects}
			</a>

			<span class="flex gap-3" aria-label={t.nav.language}>
				{#each locales as locale (locale)}
					<a
						href={href(locale, page)}
						hreflang={locale}
						onclick={() => remember(locale)}
						aria-current={locale === lang ? 'true' : undefined}
						class={locale === lang ? 'text-white' : 'transition-colors hover:text-white'}
					>
						{locale}
					</a>
				{/each}
			</span>
		</nav>
	</div>
</header>
