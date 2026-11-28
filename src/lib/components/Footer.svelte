<script lang="ts">
	import { asset } from '$app/paths';
	import type { Messages } from '#lib/i18n/index.ts';
	import { site } from '#lib/site.ts';
	import Logo from './Logo.svelte';

	let { t }: { t: Messages } = $props();
</script>

<footer>
	<div class="hairline"></div>
	<div class="page py-24 text-center md:py-32">
		<Logo class="mx-auto mb-10 h-10 text-neutral-400" />
		<p class="silver text-4xl font-semibold tracking-[0.12em] uppercase md:text-7xl">{site.name}</p>
		<p class="mt-5 text-lg text-balance text-neutral-500">{t.slogan}</p>

		<div class="label mt-20 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-white/10 pt-8 md:justify-start">
			<span>Verein {site.name}</span>
			<a href={asset(site.statutes)} class="transition-colors hover:text-white">{t.association.statutes}</a>
			<a href="#top" class="transition-colors hover:text-white md:ml-auto">{t.footer.top} ↑</a>
		</div>
	</div>
</footer>
