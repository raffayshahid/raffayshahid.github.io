import { writeFile } from 'node:fs/promises'
import { build } from 'vite'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'

// Compile JSX for Node, then publish a single static document to GitHub Pages.
await build({ build: { ssr: 'src/Page.jsx', outDir: '.build' } })
const { default: Page } = await import('./.build/Page.js')
const html = renderToStaticMarkup(createElement(Page))
await writeFile('index.html', '<!doctype html>\n' + html + '\n')
