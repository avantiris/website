import { resolve } from '$app/paths';
import { slugFor, type Locale, type Page } from '#lib/i18n/index.ts';

// The link to a page in a language, for use in href="…".
export function href(lang: Locale, page: Page = 'home') {
	return page === 'home'
		? resolve('/[lang=lang]', { lang })
		: resolve('/[lang=lang]/[slug=projects]', { lang, slug: slugFor(lang, page) });
}
