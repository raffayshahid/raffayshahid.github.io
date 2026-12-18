import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'

// Compile JSX for Node, then publish a single static document to GitHub Pages.
await build({ build: { ssr: 'src/Page.jsx', outDir: '.build' } })
const { default: Page } = await import('./.build/Page.js')
const css = await readFile('src/style.css')
const version = createHash('sha256').update(css).digest('hex').slice(0, 16)
const themeScript = await readFile('src/theme.js', 'utf8')
const html = renderToStaticMarkup(createElement(Page, { themeScript, stylesheet: `./src/style.css?v=${version}` }))
await writeFile('index.html', '<!doctype html>\n' + html + '\n')

// SVG favicons must embed their image to work in a browser tab.
const icon = await readFile('favicon.png', 'base64')
await writeFile('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <style>@media (prefers-color-scheme: dark) { image { filter: invert(1); } }</style>
  <image width="64" height="64" href="data:image/png;base64,${icon}"/>
</svg>
`)
