import { locales } from '#lib/i18n/index.ts';

// The addresses to build, one per language: "/de/", "/en/".
export function entries() {
	return locales.map((lang) => ({ lang }));
}
