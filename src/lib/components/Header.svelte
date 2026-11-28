<script lang="ts">
	import { resolve } from '$app/paths';
	import { locales, pathFor, type Locale, type Messages } from '#lib/i18n/index.ts';
	import { site } from '#lib/site.ts';
	import Logo from './Logo.svelte';
	import Wordmark from './Wordmark.svelte';

	let { lang, t }: { lang: Locale; t: Messages } = $props();
</script>

<!-- Frosted bar: the page shines through, blurred. -->
<header class="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
	<div class="page flex h-16 items-center justify-between">
		<a href={resolve(pathFor(lang))} class="flex items-center gap-3" aria-label={site.name}>
			<Logo class="h-6" />
			<span class="text-base"><Wordmark name={site.name} /></span>
		</a>

		<nav class="label flex items-center gap-8">
			<a href="#programme" class="hidden transition-colors hover:text-white md:block">{t.nav.programmes}</a>
			<a href="#arbeitsweise" class="hidden transition-colors hover:text-white md:block">{t.nav.approach}</a>
			<a href="#verein" class="hidden transition-colors hover:text-white md:block">{t.nav.association}</a>

			<span class="flex gap-3" aria-label={t.nav.language}>
				{#each locales as locale (locale)}
					<a
						href={resolve(pathFor(locale))}
						hreflang={locale}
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
