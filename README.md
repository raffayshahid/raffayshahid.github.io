# raffayshahid.com

Edit the introduction and contact links in `src/Page.jsx`. The layout lives in
`src/style.css`. The portrait and browser icon are `avatar.png` and `favicon.png`.

1. Run `npm ci` with the latest Node.js LTS.
2. Run `npm run dev` to preview the React page at `/dev.html`.
3. Run `npm run build` to regenerate `index.html` and `uses/index.html` locally.

The build adds a hash of the CSS to the stylesheet URL. A CSS change automatically
gets a new URL, while identical builds reuse the cached stylesheet.

## Deployment

Each push to `main` runs [Deploy website](.github/workflows/pages.yml).
GitHub Actions checks for the latest Node.js LTS, installs dependencies from
the lockfile, builds both pages and publishes the static files to GitHub Pages.
React runs only during the build. The generated HTML is still tracked for
local previews, so commit it with source changes.

To rebuild without a commit, select **Actions → Deploy website → Run workflow**
on `main`. Keep the Pages source set to **GitHub Actions**.

## Dependency updates

[Dependabot](.github/dependabot.yml) checks npm packages and GitHub Actions
every Monday. Minor and patch updates are grouped by ecosystem. React and
React DOM stay together for major upgrades. Security fixes can arrive
between scheduled checks.

Pull requests build both pages without publishing them. Review the changes
and the build result before merging into `main`, which deploys the site.
