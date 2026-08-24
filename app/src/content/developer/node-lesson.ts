import type { Lesson } from '../../types/lesson'

export const nodeLesson: Lesson = {
 slug: 'nodejs',
 track: 'developer',
 title: 'Node.js',
 outcome:
 'Razumeš Node kao JS runtime, event loop, npm ekosistem, env config i kako Node projekat izgleda pre Express-a.',
 difficulty: 'beginner',
 whyMatters: [
 'Node je runtime za backend i tooling u našem stack-u.',
 'package.json, scripts i .env su ulaz u svaki projekat.',
 'Bez razumevanja event loop-a lako blokiraš ceo server.',
 ],
 sections: [
 {
 id: 'what-is-node',
 title: 'Šta je Node.js — i šta NIJE',
 paragraphs: [
 'Node.js je **JavaScript runtime** — program koji izvršava JavaScript van browser-a. Koristi V8 engine (isti kao Chrome), ali dodaje API-je za fajl sistem, mrežu, procese i stream-ove koje browser nema. Kada pišeš backend u Express-u, zapravo pišeš JavaScript koji Node pokreće na serveru.',
 'Node **nije** framework. Sam po sebi ne zna šta je HTTP routing, MVC, ORM — to dolazi iz bibliotek (Express, Fastify, Sequelize). Zato Node projekat bez konvencije brzo postaje haos: jedan `index.js` sa 3000 linija. Tim mora imati dogovorenu strukturu foldera — isto kao u Symfony ili React projektu.',
 'Node **nije** multi-threaded server u tradicionalnom smislu. Jedan proces Node-a ima jedan main thread za JavaScript + event loop. I/O (disk, mreža, DB) delegira OS-u. Zato Node skalira dobro za API sa puno I/O, ali loše ako u handler-u radiš CPU-heavy posao u petlji.',
 'Paralela sa browser-om: u React-u koristiš `fetch`, `console.log`, `Promise` — sve to postoji u Node-u (ili ekvivalent). Razlika: u browser-u ne čitaš `.env` fajl direktno; na serveru `process.env` je standard. Razlika: u browser-u nema `fs.readFile`; na serveru je to normalan način čitanja config-a ili log fajla.',
 'Verzija: u produkciji koristi **LTS** (Long Term Support) — trenutno 20.x ili 22.x. Lokalno `nvm` ili `fnm` da svi developeri imaju istu verziju. Fajl `.nvmrc` sa `20` u root-u repoa + CI koji čita taj fajl = manje „radi na mom laptopu" situacija.',
 'Node se koristi i za **tooling**: Vite, ESLint, TypeScript compiler, test runner — sve to su Node programi. Zato `npm install` i `package.json` vidiš i u frontend i u backend repou. Mentalni model: Node = platforma; Express/React = aplikacije na platformi.',
'Node proces ima lifecycle: startuje, učitava konfiguraciju i module, otvara konekcije, obrađuje posao i na signal treba uredno da se ugasi. Kod koji radi samo u happy path-u startovanja, a ne zatvara DB ili server pri deploy restartu, može izgubiti posao ili ostaviti nedovršene request-e.',
'Runtime i jezik verzioniši zajedno sa projektom. Nova JavaScript sintaksa može biti podržana u jednom Node LTS-u, a ne u starijem runtime-u na CI-ju. `.nvmrc`, `engines` u package.json i verzija u pipeline-u treba da govore istu stvar.',
 ],
 links: [
 {
 label: 'Node.js Getting Started',
 url: 'https://nodejs.org/en/docs/guides/getting-started-guide',
 },
 ],
 videos: [
 {
 youtubeId: '32M1al-Y6Ag',
 title: 'Node.js Crash Course — Traversy Media',
 },
 ],
 },
 {
 id: 'event-loop',
 title: 'Event loop — kako Node stvarno radi',
 paragraphs: [
 'Kada stigne HTTP zahtev na Express server, Node ne kreira novi thread za svaki zahtev (kao klasični Apache + PHP thread model). Registruje handler; kada handler pozove async DB query, Node **ne čeka** — prebaci se na drugi zahtev. Kada DB odgovori, callback ili Promise continuation se stavlja u red i izvršava na main thread-u.',
 '**Blokiranje event loop-a** je najčešći način da „pada" mali API: `while(true) {}`, `fs.readFileSync` u request path-u, `bcrypt.compareSync` u petlji, JSON.parse na 50MB stringu u handler-u. Ceo proces stoji — niko dobija response dok se to ne završi. U produkciji to izgleda kao timeout, 502 od load balancera, ili „server se zamrzao".',
 'Za 99% koda koristi **async/await** sa ne-blokirajućim bibliotekama: `fs.promises.readFile`, `bcrypt.hash` (async), Sequelize/Prisma async driver. Sinhroni varijanti postoje samo za CLI skripte ili boot-time config — ne u putanji koja obrađuje HTTP zahtev.',
 'CPU-intensive poslovi (video, slika, velika agregacija u memoriji) **ne idu u HTTP handler**. Pattern: API prima zahtev → enqueue job (Bull/Redis) → odmah vrati `202 Accepted` + job ID → worker proces (može biti drugi Node proces) radi težak posao. Alternativa: `worker_threads` za izolovanu CPU obradu unutar istog projekta.',
 'Event loop faze (timers, poll, check…) retko moraš znati napamet. Bitno je razumeti redosled: `process.nextTick` i microtask queue (Promise.then) izvršavaju se pre sledeće faze loop-a. Zato ponekad `await` u async funkciji „čeka" pre nego što nastavi sync kod posle await-a — to je normalno, ne bug.',
 'Praktičan test: ako sumnjaš da nešto blokira loop, dodaj `console.time` oko sumnjive operacije u handler-u. Ako vidiš da drugi paralelni request čeka dok prvi radi sync posao — premesti taj posao van request path-a.',
'Neograničena paralelnost takođe pravi problem. `Promise.all` nad desetinama hiljada stavki može otvoriti previše DB konekcija ili HTTP zahteva odjednom. Koristi batch ili concurrency limit i meri ponašanje pod opterećenjem.',
'Event loop lag je merljiv signal. Monitoring može periodično meriti kašnjenje timera; rast lag-a uz normalan CPU ili memoriju usmerava istragu na blokirajući kod, garbage collection ili prevelik broj callback-ova.',
 ],
 mermaid: `flowchart LR
 subgraph Main Thread
 EL[Event Loop]
 CB[Callbacks / Promises]
 end
 subgraph OS / Pool
 IO[Disk / Network / DB]
 end
 HTTP[HTTP Request] --> EL
 EL -->|async I/O| IO
 IO -->|done| CB
 CB --> EL`,
 callouts: [
 {
 type: 'warning',
 title: 'Blokiranje event loop-a',
 content:
 'Sync I/O ili CPU petlja u Express handler-u = ceo server čeka. Koristi async varijante i worker/queue za težak posao.',
 },
 ],
 },
 {
 id: 'project-structure',
 title: 'Struktura Node projekta — root i src/',
 paragraphs: [
 'Pre nego što dodaš Express, Node projekat ima **root fajlove** koji definišu kako se projekat build-uje, pokreće i deploy-uje. Bez ovoga `npm run dev` ne radi, CI ne zna šta da instalira, novi član tima ne zna gde je entry point.',
 '**package.json** — manifest: ime projekta, verzija, `scripts`, `dependencies`, `devDependencies`. Sve npm komande čitaju ovaj fajl. **package-lock.json** — tačne verzije svih paketa; commit-uj u git. **node_modules/** — instalirani paketi; NE u git (regenerira se sa `npm ci`).',
 '**tsconfig.json** (TypeScript projekti) — kako TS kompajlira u JS: `strict`, `target`, `outDir`, path alias `@/*`. **src/** — sav aplikacioni kod. **dist/** — kompajlirani JS output (ako koristiš `tsc` build). Često u `.gitignore` ako CI build-uje na deploy-u.',
 '**.env** — lokalni secrets (DATABASE_URL, JWT_SECRET). NE u git. **.env.example** — lista varijabli sa placeholder vrednostima; DA u git kao dokumentacija. **.nvmrc** — Node verzija. **README.md** — kako pokrenuti projekat lokalno.',
 'Unutar **src/** pre Express-a često imaš: `config/` (čitanje env-a), `utils/` (helperi), eventualno `scripts/` za one-off CLI. Kada dodaš Express, struktura raste: `controllers/`, `services/`, `repositories/`, `routes/`, `middleware/`, `models/`. Detaljno u lekciji Express — ovde je poenta da Node projekat **nije** jedan fajl.',
 'Entry point pattern: `src/server.ts` (ili `src/index.ts`) — **pokreće** proces (`app.listen(port)`). `src/app.ts` — **kreira** Express app bez listen-a (korisno za teste). Razdvajanje omogućava da test importuje `app` bez podizanja servera na portu.',
'Testovi mogu pratiti istu strukturu pored izvornog fajla ili u posebnom `tests/` folderu; važnija je doslednost od izbora. Integracioni fixtures, unit testovi i generated coverage ne treba mešati sa production kodom niti commit-ovati privremene artefakte.',
'Granice foldera treba da prate odgovornost, ne vrstu svake sitnice. `utils/` ne sme postati mesto za nepovezanu business logiku. Ako helper zna za User pravila, verovatno pripada user domenu ili Service sloju.',
 ],
 code: [
 {
 language: 'text',
 title: 'Tipičan root + src (pre ili sa Express-om)',
 code: `project-root/
├── package.json
├── package-lock.json
├── tsconfig.json
├── .nvmrc
├── .env                 # lokalno, ne u git
├── .env.example         # u git
├── .gitignore
├── README.md
└── src/
 ├── config/
 │   └── env.ts         # validacija process.env
 ├── utils/
 ├── app.ts             # Express app (bez listen)
 ├── server.ts          # app.listen — entry za produkciju
 └── ... (controllers, services, routes u Express lekciji)`,
 },
 ],
 table: {
 headers: ['Fajl / folder', 'U git?', 'Šta radi'],
 rows: [
 ['package.json', 'Da', 'Deps, scripts, metadata'],
 ['package-lock.json', 'Da', 'Lock verzije paketa'],
 ['node_modules/', 'Ne', 'Instalirani paketi'],
 ['.env', 'Ne', 'Lokalni secrets'],
 ['.env.example', 'Da', 'Dokumentacija env var'],
 ['src/', 'Da', 'Aplikacioni kod'],
 ['dist/', 'Zavisno', 'Build output ako commit-uješ'],
 ],
 },
 },
 {
 id: 'npm-deep',
 title: 'npm — package.json, scripts i workflow',
 paragraphs: [
 '`npm install` čita `package.json` + lock fajl i instalira pakete u `node_modules/`. Bez lock fajla, svaki developer može dobiti različite verzije pod-dependencies — „phantom bugs" koji se ne reprodukuju.',
 '**dependencies** — potrebne u runtime-u na serveru: `express`, `sequelize`, `bcrypt`, `zod`. **devDependencies** — samo development: `typescript`, `tsx`, `jest`, `eslint`, `@types/node`. Produkcijski deploy: `npm ci --omit=dev` instalira samo runtime deps.',
 '**Scripts** su shortcut-i za komande koje tim pokreće svakodnevno. Standardni set: `dev` (watch + hot reload), `build` (`tsc`), `start` (`node dist/server.js`), `test`, `lint`, `migrate`. Novi developer ne mora znati tačnu komandu za tsx watch — samo `npm run dev`.',
 '`npm ci` vs `npm install`: u **CI/CD pipeline-u** uvek `npm ci` — briše `node_modules`, instalira tačno iz lock fajla, brže i deterministički. Lokalno posle `git pull` ako deps promenjeni: `npm install`. Ako nešto čudno puca: `rm -rf node_modules && npm ci`.',
 'Dodavanje paketa: `npm install zod` (production dep), `npm install -D @types/express` (dev). Uvek commit-uj promenu u `package.json` i `package-lock.json` u istom PR-u. Ne ručno edituj lock fajl.',
 'Globalni paketi (`npm install -g`) retko trebaju u projektu — preferiraj local devDependencies (`npx jest` pokreće lokalni jest). Izuzetak: `fnm`/`nvm` za Node verzije.',
'Pre dodavanja dependency-ja proveri da li problem već rešava standardna biblioteka ili postojeći paket u repou. Svaki novi paket donosi update obavezu, transitive dependencies i security površinu, pa „jedna kratka funkcija" nije automatski razlog za instalaciju.',
'Kada audit prijavi ranjivost, prvo proveri da li paket ulazi u runtime putanju i koja verzija zaista rešava problem. Naslepo `npm audit fix --force` može napraviti breaking upgrade; promena dependency-ja zahteva isti review i test kao promena aplikacionog koda.',
 ],
 code: [
 {
 language: 'json',
 title: 'package.json — scripts i deps primer',
 code: `{
 "name": "orders-api",
 "version": "1.0.0",
 "scripts": {
 "dev": "tsx watch src/server.ts",
 "build": "tsc",
 "start": "node dist/server.js",
 "test": "jest",
 "lint": "eslint src --ext .ts",
 "migrate": "sequelize-cli db:migrate"
 },
 "dependencies": {
 "express": "^4.21.0",
 "sequelize": "^6.37.0",
 "zod": "^3.23.0"
 },
 "devDependencies": {
 "typescript": "^5.5.0",
 "tsx": "^4.19.0",
 "@types/express": "^4.17.21"
 }
}`,
 },
 ],
 callouts: [
 {
 type: 'company-rule',
 title: 'npm ci u pipeline-u',
 content:
 'CI koristi `npm ci`, ne `npm install`. Lock fajl mora biti u git-u — bez njega build nije pouzdan.',
 },
 ],
 },
 {
 id: 'modules',
 title: 'ES Modules — import i export',
 paragraphs: [
 'Moderni Node projekti koriste **ES Modules** (`import` / `export`), ne legacy `require()`. U `package.json` često `"type": "module"` ili TypeScript kompajlira u ESM. Konzistentnost: ceo repo jedan stil — ne mešaj require i import u istom projektu bez razloga.',
 '`export` izvozi funkciju, klasu, konstantu. `export default` — jedan „glavni" export iz fajla (npr. Express router). Named export je bolji za tree-shaking i jasne import linije: `import { UserService } from \'./UserService\'`.',
 'Jedan fajl = jedna glavna odgovornost. `UserService.ts` exportuje `UserService` klasu. `routes/users.ts` exportuje default router. Ne stavi 5 klasa u jedan fajl jer AI tako generiše — podeli po feature-u.',
 'Path alias u tsconfig (`"@/*": ["./src/*"]`) omogućava `import { env } from \'@/config/env\'` umesto `../../../config/env`. Čisti import-i u dubokoj strukturi foldera.',
 'Circular dependency (A importuje B, B importuje A) je znak loše strukture. Fix: izvuci shared tip u `types/`, ili dependency injection — Service prima Repository u constructor-u, ne importuje global singleton na vrhu fajla bez potrebe.',
'ESM import putanje i ekstenzije zavise od kombinacije Node-a, TypeScript-a i moduleResolution podešavanja. Ne kopiraj nasumično primer iz drugog projekta; prati postojeći tsconfig i način na koji build output zaista pokreće Node.',
'Barrel fajlovi (`index.ts` koji re-exportuje mnogo modula) mogu skratiti import-e, ali i sakriti dependency graf i olakšati cikluse. Koristi ih na jasnim javnim granicama, ne automatski u svakom folderu.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'Named vs default export',
 code: `// services/UserService.ts
export class UserService {
 async getById(id: number) { /* ... */ }
}

// routes/users.ts
import { Router } from 'express'
import { UserController } from '../controllers/UserController'

const router = Router()
const controller = new UserController()
router.get('/:id', controller.getById)
export default router

// app.ts
import userRoutes from './routes/users'
app.use('/api/v1/users', userRoutes)`,
 },
 ],
 },
 {
 id: 'env-config',
 title: 'Environment — .env, process.env i validacija',
 paragraphs: [
 'Aplikacija na serveru ne hardcode-uje DATABASE_URL, API keys, JWT secret. Sve to dolazi iz **environment variables** — vrednosti koje proces vidi pri startu. Lokalno: `.env` fajl. Produkcija: secret manager, Docker env, ili platform config (Railway, Fly.io, AWS).',
 '**dotenv** (ili framework built-in) učitava `.env` u `process.env` pri boot-u. **Validacija na startu** je kritična: ako `JWT_SECRET` nedostaje, aplikacija treba da **crash-uje odmah** sa jasnom porukom, ne da radi do prvog login-a kada puca sa `undefined`.',
 '`.env.example` u git-u: `DATABASE_URL=mysql://user:pass@localhost:3306/app`, `JWT_SECRET=change-me-min-32-chars`. Novi developer kopira u `.env.local` ili `.env` i popunjava prave vrednosti. Nikad pravi secret u example fajlu.',
 'Razlika okruženja: `NODE_ENV=development` vs `production` — utiče na logging (stack trace u response?), cookie secure flag, rate limit. Čitaj `process.env.NODE_ENV` u config modulu, ne rasuti po celom kodu.',
 'Config modul (`src/config/env.ts`) centralizuje čitanje: exportuje `env.PORT`, `env.DATABASE_URL` sa Zod validacijom. Ostatak koda importuje `env` — ne `process.env.DATABASE_URL` na 40 mesta. Jedna promena env var = jedan fajl.',
 'Secrets u logovima: nikad `console.log(process.env)` u PR-u. Logger middleware ne ispisuje Authorization header ili body sa password poljem.',
'Config treba da bude immutable posle boot-a. Promena `process.env` tokom rada procesa pravi ponašanje koje zavisi od redosleda poziva i teško se testira. Parsiraj jednom, zamrzni rezultat i dependency-jima prosledi samo vrednosti koje im trebaju.',
'Razdvoji nedostajući secret od nedostupne spoljne zavisnosti. Prvi je config greška i proces treba odmah da odbije start; drugi može zahtevati retry, readiness status ili kontrolisano degradiranje, u zavisnosti od uloge servisa.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'Centralizovana env validacija (Zod)',
 code: `import { z } from 'zod'

const envSchema = z.object({
 NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
 PORT: z.coerce.number().default(3000),
 DATABASE_URL: z.string().url(),
 JWT_SECRET: z.string().min(32),
})

export const env = envSchema.parse(process.env)
// Ako validacija padne — process exit pri importu config modula`,
 },
 ],
 },
 {
 id: 'server-entry',
 title: 'server.ts — pokretanje procesa',
 paragraphs: [
 '`server.ts` je **jedini** fajl koji poziva `listen()` na portu. Importuje `app` iz `app.ts`, čita `PORT` iz config-a, startuje server, loguje „listening on…". Graceful shutdown (opciono ali dobro): na SIGTERM zatvori server i DB konekciju pre exit-a.',
 '`app.ts` kreira Express instancu, registruje middleware i rute, exportuje `app`. Testovi importuju `app` i koriste `supertest` bez pravog network porta — brži i izolovaniji testovi.',
 'Redosled u `app.ts`: global middleware (json, cors, requestId) → route mounts → **404 handler** → **error handler poslednji**. Error handler sa 4 parametrima `(err, req, res, next)` mora biti posle svih ruta.',
 'Health check endpoint (`GET /health`) vraća 200 + `{ status: "ok" }` — load balancer i monitoring proveravaju da proces živi. Ne proverava DB u basic health-u (ili odvojeni `/health/db` ako treba).',
 'Lokalno: `npm run dev` sa `tsx watch` restartuje na file change. Produkcija: `npm run build` pa `npm run start` — pokreće kompajlirani JS bez tsx. Ne deploy-uj `tsx watch` na produkciju.',
'Razlikuj liveness i readiness. Liveness kaže da proces nije zaglavljen; readiness kaže da može da primi saobraćaj, na primer da je boot završen i kritične konekcije spremne. Platforma može restartovati proces na liveness failure, ali samo privremeno skloniti instancu iz saobraćaja kada readiness padne.',
'Graceful shutdown treba da prestane da prima nove request-e, sačeka aktivne do razumnog timeout-a, zatvori pool konekcije i tek onda završi proces. Beskonačno čekanje je takođe problem, pa shutdown ima krajnji rok i strukturisan log.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'server.ts + app.ts razdvajanje',
 code: `// src/server.ts
import { env } from './config/env'
import app from './app'

const server = app.listen(env.PORT, () => {
 console.log(\`API listening on http://localhost:\${env.PORT}\`)
})

process.on('SIGTERM', () => {
 server.close(() => process.exit(0))
})

// src/app.ts — vidi Express lekciju za pun bootstrap`,
 },
 ],
 },
 {
 id: 'node-to-express',
 title: 'Od Node-a do Express-a — kako se uklapa',
 paragraphs: [
 'Node daje **runtime** (izvršava JS, event loop, fs, net). Express daje **HTTP layer** (routing, middleware, req/res). Sequelize/Prisma daje **ORM**. Zod daje **validaciju**. Svaki paket jedna uloga — ne očekuj da Express zna za DB ili da Node zna za REST routing.',
 'Tok jednog zahteva: **TCP** → Node net module → **Express** match-uje route → **middleware** (auth) → **controller** → **service** → **repository** → **MySQL** → response nazad istim lancem. Node event loop drži ceo lanac async — ne blokira druge zahteve dok čeka DB.',
 'CLI i jobs: isti `UserService` može biti pozvan iz HTTP controller-a ili iz `scripts/seed-users.ts` koji pokrećeš sa `npx tsx src/scripts/seed-users.ts`. Business logic u Service-u, ne duplirana u CLI i controller-u.',
 'Debugging: `node --inspect` ili VS Code debugger attach na `server.ts`. Loguj `requestId` u svakom sloju da pratiš jedan zahtev kroz controller → service → repo u log fajlu.',
 'Sledeća lekcija (**Express**) detaljno pokriva folder strukturu (`controllers/`, `services/`, `repositories/`), pun CRUD primer, middleware i error handling. Node lekcija je podloga — bez nje Express izgleda kao magija.',
'Isti Node runtime može pokretati API, worker i CLI, ali to ne znači da treba da budu jedan proces. Odvojeni entry point-i dele domenske module, dok svaki ima sopstveni lifecycle, metrike i skaliranje.',
'Kada problem prelazi granicu Node–Express, izoluj ga minimalnim testom: proveri da li čist Node može da pročita env ili otvori konekciju, pa tek onda routing i middleware. Sloj po sloj daje brži odgovor od promene više komponenti odjednom.',
 ],
 mermaid: `flowchart TB
 subgraph Node runtime
 EL[Event Loop]
 end
 subgraph Express app
 MW[Middleware]
 RT[Routes]
 CTRL[Controller]
 end
 subgraph Layers
 SVC[Service]
 REPO[Repository]
 end
 DB[(Database)]
 EL --> MW
 MW --> RT --> CTRL --> SVC --> REPO --> DB`,
 },
 ],
 quiz: [
 {
 question: 'Gde držiš DATABASE_URL?',
 options: [
 'U git commit-u u .env',
 'U .env lokalno + secret na serveru',
 'U React komponenti',
 'Hardcoded u controller-u',
 ],
 correctIndex: 1,
 },
 {
 question: 'Šta blokira ceo Node proces u request handler-u?',
 options: [
 'async await DB query',
 'Sync fs.readFileSync u handler-u',
 'express.json() middleware',
 'export default router',
 ],
 correctIndex: 1,
 },
 ],
}
