# raffayshahid.com

Edit the introduction and contact links in `src/Page.jsx`. The layout lives in
`src/style.css`. The portrait and browser icon are `avatar.png` and `favicon.png`.

1. Run `npm ci` with Node 26.
2. Run `npm run dev` to preview the React page at `/dev.html`.
3. Run `npm run build` to regenerate `index.html` before committing.

The build adds a hash of the CSS to the stylesheet URL. A CSS change automatically
gets a new URL, while identical builds reuse the cached stylesheet.

GitHub Pages serves the repository root on `main`. Commit the generated HTML
alongside the source changes. React runs at build time. The build inlines src/theme.js for the theme switch.
