# [Kamaal Farah](https://kamaal.io)

Static Astro portfolio with native CSS. Use Node 26 and pnpm 12.31.0 (pinned in mise.toml).

- `pnpm install --frozen-lockfile` installs dependencies.
- `pnpm dev` starts the development server.
- `pnpm fmt` formats the project.
- `pnpm check:site` checks formatting, lint, types, the static build and the generated pages.
- `pnpm preview` serves the last build locally.

Pushes to main publish the verified dist directory to the gh-pages branch.
Keep GitHub Pages configured to serve the root of that branch. The custom
domain and Apple association file live in public.
