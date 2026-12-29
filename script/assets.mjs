import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

// Stage only the files used by the slide and print layouts.
for (const file of ['reveal.js', 'reset.css', 'reveal.css', 'theme/moon.css',
    'plugin/markdown.js', 'plugin/highlight.js', 'plugin/highlight/monokai.css', 'plugin/notes.js']) {
  const source = 'node_modules/reveal.js/dist/' + file
  const dest = 'assets/reveal/' + file
  mkdirSync(dirname(dest), { recursive: true })
  if (file === 'theme/moon.css') {
    const css = readFileSync(source, 'utf8').replace(/@import\s+"https:\/\/fonts\.googleapis\.com[^"]+";/g, '')
    writeFileSync(dest, css)
  } else {
    copyFileSync(source, dest)
  }
}
copyFileSync('node_modules/reveal.js/LICENSE', 'assets/reveal/LICENSE')
