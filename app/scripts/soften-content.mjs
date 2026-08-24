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
  [/Product & Marketing junior/g, 'Product & Marketing'],
  [/developer junior/gi, 'developer'],
  [/junior developer/gi, 'developer'],
  [/Junior developer/g, 'Developer'],
  [/junior kodu/gi, 'početničkom kodu'],
  [/junior bug/gi, 'čest bug'],
  [/junior greške/gi, 'greške koje treba izbeći'],
  [/Juniori često/g, 'Često'],
  [/juniori često/g, 'često'],
  [/junior troši/gi, 'lako možeš potrošiti vreme na'],
  [/opis role junior/gi, 'opis role'],
  [/Dobar junior balansira/g, 'Korisno je balansirati'],
  [/U stefdev modelu, developer gradi/g, 'Developer gradi'],
  [/interna stefdev Onboarding Academy/gi, 'ovaj onboarding portal'],
  [/stefdev Onboarding Academy/gi, 'ovaj onboarding portal'],
  [/u stefdev timu/gi, 'u timu'],
  [/U stefdev timu/g, 'U timu'],
  [/Naš workflow u stefdev-u/g, 'Osnovni workflow'],
  [/u stefdev-u/gi, 'ovde'],
  [/U stefdev-u/g, 'Ovde'],
  [/stefdev stack-u/gi, 'našem stack-u'],
  [/stefdev projektima/gi, 'projektima'],
  [/stefdev PR/gi, 'PR'],
  [/stefdev review-u/gi, 'code review-u'],
  [/stefdev workflow-u/gi, 'workflow-u'],
  [/stefdev konvenciji/gi, 'običnoj konvenciji'],
  [/stefdev filozofiji/gi, 'praksi'],
  [/stefdev API-jima/gi, 'API-jima'],
  [/stefdev repou/gi, 'repou'],
  [/stefdev portfoliju/gi, 'projektima'],
  [/stefdev protokolu/gi, 'ovom protokolu'],
  [/stefdev kulturi/gi, 'ovom pristupu'],
  [/stefdev modelu/gi, 'ovom modelu'],
  [/stefdev discovery-ju/gi, 'discovery procesu'],
  [/stefdev default/gi, 'uobičajeni izbor'],
  [/Timsko iskustvo u stefdev/g, 'Timsko iskustvo'],
  [/MySQL \(stefdev default\)/g, 'MySQL (uobičajeni izbor)'],
  [/stefdev Symfony standard/g, 'Symfony — dobar pattern'],
  [/stefdev PR template-u/g, 'PR opisu'],
  [/company stack-u/gi, 'tehnološkom stack-u'],
  [/čitaš svaku promenjenu liniju, razumeš zašto postoji/gi, 'pregledaš diff — fokus na strukturu, logiku i ključne delove'],
  [/spremnošću da objasniš svaku liniju koda koju si merge-ovao/gi, 'spremnošću da objasniš šta si promenio i zašto'],
  [/Proveri svaku liniju auth koda ručno/gi, 'Proveri auth deo diff-a — login, ownership, da li secrets leak-uju'],
  [/Preskakanje koraka bez founder approval nije opcija/g, 'Preskakanje koraka bez dogovora obično vodi u rework'],
  [/instant trust breaker u stefdev-u/g, 'problem za pouzdanost deliverable-a'],
  [/U stefdev-u, VERIFIED/g, 'VERIFIED'],
  [/u stefdev review-u/gi, 'u review-u'],
  [/stefdev PR checklist-i/gi, 'PR checklist-i'],
  [/stefdev Node projektima/gi, 'Node projektima'],
  [/stefdev produkciji/gi, 'produkciji'],
  [/stefdev projektu/gi, 'projektu'],
  [/stefdev-u prvo/gi, 'prvo'],
  [/stefdev-u, default/gi, 'default'],
  [/stefdev-u dele/gi, 'dele'],
  [/stefdev-u koristimo/gi, 'koristimo'],
  [/stefdev-u Symfony/gi, 'Symfony'],
  [/ne prolazi review u stefdev-u/gi, 'obično ne prolazi dobar review'],
  [/stefdev primer/gi, 'primer'],
  [/stefdev pattern/gi, 'pattern'],
  [/stefdev preferencija/gi, 'preferencija'],
  [/stefdev preporuka/gi, 'preporuka'],
  [/stefdev CRUD/gi, 'CRUD'],
  [/stefdev interni/gi, 'interni'],
  [/stefdev portalu/gi, 'portalu'],
  [/stefdev portfolio-u/gi, 'projektima'],
  [/application\/vnd\.stefdev\.v1\+json/g, 'application/vnd.api.v1+json'],
  [/Pravilo kompanije/g, 'Korisni savet'],
]

let changed = 0
for (const file of walk(root)) {
  let text = fs.readFileSync(file, 'utf8')
  let next = text
  for (const [re, rep] of replacements) {
    next = next.replace(re, rep)
  }
  if (next !== text) {
    fs.writeFileSync(file, next)
    changed++
    console.log('updated', file)
  }
}

console.log(`Done. ${changed} files updated.`)
