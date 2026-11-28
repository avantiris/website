import { site } from '#lib/site.ts';

/*
 * Reads the organisation's public repositories from GitHub. This runs when
 * the site is built (the pages are prerendered), never in the visitor's
 * browser: the finished HTML already contains the list.
 *
 * A project's icon is the first picture in its README that lives in the
 * repository itself (badges and other external pictures are skipped). It is
 * downloaded and embedded in the page, so nothing is loaded from GitHub later.
 *
 * Without a token GitHub allows 60 requests per hour and address; a build
 * needs one plus one per repository. Set GITHUB_TOKEN to lift that limit.
 */
export type Project = {
	name: string;
	description: string | null;
	url: string;
	homepage: string | null;
	language: string | null;
	license: string | null;
	// Ready to use as <img src>, or null if the project has no icon.
	icon: string | null;
};

type Repo = {
	name: string;
	full_name: string;
	description: string | null;
	html_url: string;
	homepage: string | null;
	language: string | null;
	license: { spdx_id: string | null } | null;
	default_branch: string;
	fork: boolean;
	archived: boolean;
};

const IMAGE_TYPES: Record<string, string> = {
	svg: 'image/svg+xml',
	png: 'image/png',
	jpg: 'image/jpeg',
	jpeg: 'image/jpeg',
	webp: 'image/webp',
	gif: 'image/gif'
};
// Larger pictures are not icons; they would only bloat the page.
const MAX_ICON_BYTES = 200_000;

async function api(path: string, accept = 'application/vnd.github+json') {
	const token = process.env.GITHUB_TOKEN;
	return fetch(`https://api.github.com${path}`, {
		headers: {
			Accept: accept,
			'User-Agent': 'avantiris-website-build',
			'X-GitHub-Api-Version': '2022-11-28',
			...(token ? { Authorization: `Bearer ${token}` } : {})
		}
	});
}

// Path of the first README picture that is a file in the repository.
export function findIcon(readme: string) {
	const pictures = [
		...readme.matchAll(/<img[^>]*\ssrc=["']([^"']+)["']/gi), // <img src="…">
		...readme.matchAll(/!\[[^\]]*\]\(\s*<?([^)\s>]+)/g) // ![alt](…)
	].sort((a, b) => a.index - b.index);

	for (const [, src] of pictures) {
		const external = /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(src);
		const path = src.replace(/[?#].*$/, '').replace(/^(\.?\/)+/, '');
		if (!external && path && !path.split('/').includes('..')) return path;
	}
	return null;
}

// The icon is a nicety: if anything goes wrong the project is listed without one.
async function loadIcon(repo: Repo) {
	try {
		const readme = await api(`/repos/${repo.full_name}/readme`, 'application/vnd.github.raw+json');
		if (!readme.ok) return null;

		const path = findIcon(await readme.text());
		const type = path && IMAGE_TYPES[path.split('.').pop()!.toLowerCase()];
		if (!path || !type) return null;

		const file = await fetch(
			`https://raw.githubusercontent.com/${repo.full_name}/${repo.default_branch}/${encodeURI(path)}`
		);
		if (!file.ok) return null;

		const bytes = Buffer.from(await file.arrayBuffer());
		if (bytes.length > MAX_ICON_BYTES) return null;
		return `data:${type};base64,${bytes.toString('base64')}`;
	} catch {
		return null;
	}
}

async function fetchProjects(): Promise<Project[]> {
	const { org, exclude } = site.github;

	// Most recently worked on first. One request returns up to 100 repositories.
	const response = await api(`/orgs/${org}/repos?type=public&sort=pushed&per_page=100`);
	if (!response.ok) {
		// The list is the point of the page, so a build without it must not pass silently.
		throw new Error(
			`Could not read the repositories of "${org}" from GitHub (HTTP ${response.status}). ` +
				`If this is the rate limit, set GITHUB_TOKEN and build again.`
		);
	}

	const repos = ((await response.json()) as Repo[]).filter(
		(repo) => !repo.fork && !repo.archived && !exclude.includes(repo.name)
	);

	return Promise.all(
		repos.map(async (repo) => ({
			name: repo.name,
			description: repo.description,
			url: repo.html_url,
			homepage: repo.homepage || null,
			language: repo.language,
			// GitHub reports NOASSERTION when it cannot tell which licence a file is.
			license: repo.license?.spdx_id === 'NOASSERTION' ? null : (repo.license?.spdx_id ?? null),
			icon: await loadIcon(repo)
		}))
	);
}

// Both language versions of the page share one download per build
// (and per start of the dev server).
let projects: Promise<Project[]> | undefined;

export function loadProjects() {
	projects ??= fetchProjects().catch((error) => {
		projects = undefined; // try again on the next request instead of keeping the failure
		throw error;
	});
	return projects;
}
