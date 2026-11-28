import { de } from './de.ts';
import { en } from './en.ts';
import { fr } from './fr.ts';

// Every language lives below its code: "/de", "/en", "/fr". The bare address "/"
// only forwards to one of them (src/routes/+page.svelte).
// To add a language: copy de.ts, translate it and add it here (and to
// `slugs` below). The routes need no change.
export const messages = { de, en, fr };

export type Locale = keyof typeof messages;
export type Messages = typeof de;

export const locales = Object.keys(messages) as Locale[];
// The primary language: used when nothing is known about the visitor.
export const defaultLocale: Locale = 'de';

// Where the browser keeps the language a visitor picked in the header.
export const LOCALE_KEY = 'lang';

// The pages below the home page and what they are called in each address.
const slugs = {
	projects: { de: 'projekte', en: 'projects', fr: 'projets' }
} as const satisfies Record<string, Record<Locale, string>>;

export type SubPage = keyof typeof slugs;
export type Page = 'home' | SubPage;
export const pages: Page[] = ['home', ...(Object.keys(slugs) as SubPage[])];

export function slugFor(locale: Locale, page: SubPage): string {
	return slugs[page][locale];
}

// The address of a page: "/de", "/en", "/de/projekte", "/en/projects".
export function pathFor(locale: Locale, page: Page = 'home') {
	return page === 'home' ? `/${locale}` : `/${locale}/${slugFor(locale, page)}`;
}

export function localeFromPath(pathname: string): Locale {
	const first = pathname.split('/')[1];
	return locales.find((locale) => locale === first) ?? defaultLocale;
}
