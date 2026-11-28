import { loadProjects } from '#lib/server/github.ts';

// Runs when the site is built: the project list is part of the finished page.
export async function load() {
	return { projects: await loadProjects() };
}
