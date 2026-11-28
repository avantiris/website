import { error } from '@sveltejs/kit';
import { locales, slugFor } from '#lib/i18n/index.ts';
import { loadProjects } from '#lib/server/github.ts';

// The addresses to build, one per language: "/de/projekte/", "/en/projects/".
export function entries() {
	return locales.map((lang) => ({ lang, slug: slugFor(lang, 'projects') }));
}

// Runs when the site is built: the project list is part of the finished page.
export async function load({ params }) {
	// "/en/projekte" and "/de/projects" mix two languages and do not exist.
	if (params.slug !== slugFor(params.lang, 'projects')) error(404);

	return { lang: params.lang, projects: await loadProjects() };
}
