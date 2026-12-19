import { createHash } from 'node:crypto'
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { build, preview } from 'vite'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'

// Vite clears .build on each build. Only the site subdirectory is published.
await build({ build: { ssr: 'src/Page.jsx', outDir: '.build' } })
const { default: Page } = await import('./.build/Page.js')
const css = await readFile('src/style.css')
const version = createHash('sha256').update(css).digest('hex').slice(0, 16)
const script = name => readFile(`src/${name}.js`, 'utf8')
const shared = (await Promise.all(['theme', 'commands', 'email'].map(script))).join(';\n')
const homepage = shared + ';\n' + await script('details')
const outDir = '.build/site'
await mkdir(`${outDir}/uses`, { recursive: true })
await mkdir(`${outDir}/src`, { recursive: true })
await writeFile(`${outDir}/src/style.css`, css)
for (const file of ['avatar.png', 'favicon.png', 'social.png', 'CNAME']) {
  await copyFile(file, `${outDir}/${file}`)
}

for (const uses of [false, true]) {
  const html = renderToStaticMarkup(createElement(Page, {
    uses,
    pageScript: uses ? shared : homepage,
    stylesheet: `${uses ? '..' : '.'}/src/style.css?v=${version}`,
  }))
  const path = uses ? 'uses/index.html' : 'index.html'
  await writeFile(`${outDir}/${path}`, '<!doctype html>\n' + html + '\n')
}

if (process.argv.includes('--dev')) {
  const server = await preview({ build: { outDir }, appType: 'mpa' })
  server.printUrls()
}
