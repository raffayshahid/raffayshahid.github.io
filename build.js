import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'

// Compile JSX for Node, then publish a single static document to GitHub Pages.
await build({ build: { ssr: 'src/Page.jsx', outDir: '.build' } })
const { default: Page } = await import('./.build/Page.js')
const css = await readFile('src/style.css')
const version = createHash('sha256').update(css).digest('hex').slice(0, 16)
const scripts = await Promise.all(['theme', 'email', 'details'].map(name => readFile(`src/${name}.js`, 'utf8')))
await mkdir('uses', { recursive: true })
for (const uses of [false, true]) {
  const html = renderToStaticMarkup(createElement(Page, {
    uses,
    pageScript: uses ? scripts[0] : scripts.join(';\n'),
    stylesheet: `${uses ? '..' : '.'}/src/style.css?v=${version}`,
  }))
  await writeFile(uses ? 'uses/index.html' : 'index.html', '<!doctype html>\n' + html + '\n')
}
