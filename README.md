# raffayshahid.com

Edit the introduction and contact links in `src/Page.jsx`. The layout lives in
`src/style.css`. The portrait and browser icon are `avatar.png` and `favicon.png`.

Use the latest Node.js LTS and [pnpm](https://pnpm.io/installation) as pinned in `package.json`.

1. Run `pnpm install --frozen-lockfile`.
2. Run `pnpm dev` on macOS and open the printed URL to preview `/` and `/uses/`.
   Edits to `src/` or `build.js` restart the preview. Refresh to see changes.
3. Run `pnpm build` to generate the static site in `.build/site/`.

The build adds a hash of the CSS to the stylesheet URL. A CSS change automatically
gets a new URL, while identical builds reuse the cached stylesheet.

## Shortcuts

Press ⌘K or Ctrl+K, or select the command button beside the theme toggle.
Use the arrow keys and Enter, or press G for GitHub, L for LinkedIn, E to
copy the email address, D for the theme, and U for the uses page. On the
uses page, H returns home. Escape closes the menu.

Hover, focus or tap a city for its skyline and local time. The illustrations
live in `src/Skyline.jsx`.

## Deployment

Each push to `main` runs [Deploy website](.github/workflows/pages.yml).
GitHub Actions checks for the latest Node.js LTS, installs dependencies from
`pnpm-lock.yaml`, builds both pages and publishes the static files to GitHub Pages.
React runs only during the build. Commit source changes only. Generated HTML
stays in the ignored build directory.

To rebuild without a commit, select **Actions → Deploy website → Run workflow**
on `main`. Keep the Pages source set to **GitHub Actions**.

## Dependency updates

[Dependabot](.github/dependabot.yml) checks pnpm dependencies and GitHub Actions
every Monday. Minor and patch updates are grouped by ecosystem. React and
React DOM stay together for major upgrades. Security fixes can arrive
between scheduled checks.

Pull requests build both pages without publishing them. Review the changes
and the build result before merging into `main`, which deploys the site.
