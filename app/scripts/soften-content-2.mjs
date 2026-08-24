import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/content')

function walk(dir, files = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name)
    if (fs.statSync(p).isDirectory()) walk(p, files)
    else if (p.endsWith('.ts')) files.push(p)
  }
  return files
}

const replacements = [
  [/juniore/gi, 'ljude u timu'],
  [/juniori/gi, 'ljudi'],
  [/juniora/gi, 'nekoga u timu'],
  [/junioru/gi, 'nekome u timu'],
  [/juniorom/gi, 'nekim u timu'],
  [/junior\b/gi, ''],
  [/developer pretvara/g, 'Developer pretvara'],
  [/developer preuzima/g, 'Developer preuzima'],
  [/developer bez terminala/g, 'Developer bez terminala'],
  [/dev junior-om/g, 'developer-om'],
  [/dev junior/g, 'developer'],
  [/  +/g, ' '],
  [/ovde, /g, ''],
  [/PRojektu/g, 'projektu'],
  [/PRotokolu/g, 'protokolu'],
  [/zabranjen pattern/gi, 'loš pattern'],
  [/zabranjen stav/gi, 'loš stav'],
  [/zabranjeno/gi, 'ne koristi'],
  [/zabranjen/gi, 'ne koristi'],
  [/Zabranjeno/g, 'Ne koristi'],
  [/Zabranjen/g, 'Loš'],
  [/Perplexity prvi/g, 'ChatGPT, Claude ili Perplexity'],
  [/jutro Perplexity/g, 'jutro web research (ChatGPT, Claude ili Perplexity)'],
  [/zatim Perplexity za web/g, 'zatim web research (Perplexity, ChatGPT ili Claude) sa citatima'],
  [/C --> D\[Perplexity web\]/g, 'C --> D[Web research AI]'],
  [/svaki merged line/g, 'diff koji merge-uješ'],
  [/prvih nedelj/g, 'početka'],
  [/prvih nedelju/g, 'početka'],
  [/stefdev koristi/g, 'Tim koristi'],
  [/stefdev deliverable/g, 'deliverable'],
  [/Marketing junior/g, 'Marketing'],
  [/Product junior/g, 'Product'],
  [/developer junior/gi, 'developer'],
]

let changed = 0
for (const file of walk(root)) {
  let text = fs.readFileSync(file, 'utf8')
  let next = text
  for (const [re, rep] of replacements) {
    next = next.replace(re, rep)
  }
  // cleanup double spaces in strings - skip, might break formatting
  if (next !== text) {
    fs.writeFileSync(file, next)
    changed++
    console.log('updated', file)
  }
}

console.log(`Done. ${changed} files.`)
