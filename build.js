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
const emailScript = await readFile('src/email.js', 'utf8')
const html = renderToStaticMarkup(createElement(Page, {
  pageScript: [themeScript, emailScript].join(';\n'),
  stylesheet: `./src/style.css?v=${version}`,
}))
await writeFile('index.html', '<!doctype html>\n' + html + '\n')
