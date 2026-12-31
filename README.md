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

## Keeping pages consistent

Use the shared Layout as the root of each Astro page. Define new colors in
`src/styles/design-system.css` and reference its variables in component styles.
`pnpm lint:styles` scans CSS and Astro styles. The layout test discovers Astro
pages recursively.

The full check requires Docker with Linux amd64 support. After `pnpm build`,
`pnpm test:visual` compares each generated index page in Chromium at 390 and
1280 pixels in light and dark mode. It fixes the copyright year and experience
count for screenshots only. The first run downloads the Playwright image.

Review failures in `test-results/` or the CI visual-diffs artifact. For an
intentional design change, rebuild, run `pnpm test:visual --update-snapshots=all`,
review the changed PNGs in `visual/snapshots/`, and commit them with the change.
