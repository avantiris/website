import { defineParams } from '@sveltejs/kit/params';
import { locales, slugFor } from '#lib/i18n/index.ts';

/*
 * What the variable parts of an address may be (see src/routes):
 *
 *   lang      the first part, one of the languages: "/de/…", "/en/…".
 *   projects  the translated name of the projects page: "/de/projekte",
 *             "/en/projects".
 */
export const params = defineParams({
	lang: (param) => locales.find((locale) => locale === param),
	projects: (param) =>
		locales.some((locale) => slugFor(locale, 'projects') === param) ? param : undefined
});
