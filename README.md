# Avantiris

Website of the Avantiris association, a think tank for AI and the future of society.
Static SvelteKit site with Tailwind CSS, in German (`/de/`), English (`/en/`) and French (`/fr/`); `/` forwards to the visitor's language.

```sh
nix develop        # optional: provides node and typst
npm install
npm run dev        # local preview
npm run build      # static site in ./build
npm run check      # type check
npm run statuten   # rebuild the statutes PDF
```

The projects page lists the public repositories of
[github.com/avantiris](https://github.com/avantiris). They are read from the GitHub API
on every build, so the build needs network access. Set `GITHUB_TOKEN` if you hit the
rate limit. A project's icon is the first image in its README that is a file in the repository.

Texts are in `src/lib/i18n`, site settings in `src/lib/site.ts`.
The font Jost used in the statutes is under the SIL Open Font License (`statuten/fonts/OFL.txt`).
