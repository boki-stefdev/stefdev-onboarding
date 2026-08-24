import type { Lesson } from '../../types/lesson'

export const expressLesson: Lesson = {
 slug: 'express',
 track: 'developer',
 title: 'Express',
 outcome:
 'Gradiš layered Express API sa realnom strukturom projekta: routes, controllers, services, repositories, middleware i error handling.',
 difficulty: 'intermediate',
 whyMatters: [
 'Express je standard za Node API — paralela sa Symfony layered arhitekturom.',
 'Middleware chain je osnova auth, logging i error handling-a.',
 'Fat controller sa DB queries ne prolazi review.',
 ],
 sections: [
 {
 id: 'what-is-express',
 title: 'Šta je Express i gde sedi u stack-u',
 paragraphs: [
 'Express je **minimalistički web framework** za Node.js. Daje ti: HTTP server wrapper, routing (`app.get`, `Router`), middleware chain, request/response objekte. **Ne daje**: ORM, validaciju, auth strategiju, folder strukturu — to ti biraš i dogovaraš u timu.',
 'Express je **tanak** — ceo framework je mali. To je prednost (fleksibilnost) i odgovornost (bez konvencije projekat postaje spaghetti). ovde imamo **fiksnu layered konvenciju**: Controller → Service → Repository, identična mentalnom modelu Symfony-a.',
 'Alternativa Express-u: Fastify (brži, schema-based), Hono (edge). Za većinu projekata ovde Express je default jer ekosistem, dokumentacija i timsko iskustvo. Ne predlaži migraciju bez razloga.',
 'Express app je funkcija sa middleware stack-om. Svaki zahtev prolazi redom kroz middleware dok neko ne pošalje response ili pozove `next(err)`. Zato **redosled registracije** middleware-a i ruta je deo arhitekture, ne detalj.',
 'Verzionisanje API-ja: prefix `/api/v1/` na svim route mount-ovima. Kada jednom objaviš v1, breaking promene idu u v2 — stari klijenti ne pucaju. FE i BE dele DTO tipove u TypeScript-u gde je moguće.',
'Minimalizam Express-a znači da operativne osobine moraš dodati namerno: request limit, timeout, security headers, strukturisani log i health endpoint. Aplikacija koja lokalno vraća JSON još nije production-ready servis.',
'Framework treba da ostane na HTTP ivici. Kada Service ne importuje Express tipove, isti use case možeš pozvati iz worker-a, CLI skripte ili testa. To je praktična vrednost layeringa, ne samo estetska organizacija foldera.',
 ],
 links: [
 { label: 'Express', url: 'https://expressjs.com/' },
 {
 label: 'Node Best Practices',
 url: 'https://github.com/goldbergyoni/nodebestpractices',
 },
 ],
 },
 {
 id: 'full-structure',
 title: 'Puna struktura projekta — svaki folder objašnjen',
 paragraphs: [
 'Ovaj tree je **template** za novi API repo. Ne svaki projekat ima `jobs/` od prvog dana, ali struktura se ne menja nasumično — novi feature dodaje fajlove u postojeće foldere, ne novi random folder `helpers2/`.',
 '`src/routes/` — **samo wiring URL → controller metoda**. Jedan fajl po resursu: `users.ts`, `orders.ts`. Export default `Router`. Nema business logike, nema SQL. Primer: `router.post(\'/\', controller.create)`.',
 '`src/controllers/` — **thin HTTP adapter**. Klasa po resursu: `UserController.ts`. Metode su arrow funkcije (`getById = async (...) =>`) da `this` radi u Express callback-u. Parsira req, poziva service, šalje res ili `next(err)`.',
 '`src/services/` — **business logic**. `UserService.ts`: provera unique email, bcrypt, orchestracija više repo poziva, transakcije. Ne importuje `express`. Testira se bez mock HTTP-a — plain input/output.',
 '`src/repositories/` — **jedini sloj sa ORM/SQL**. `UserRepository.ts`: `findById`, `create`, custom queries. Jedna metoda ≈ jedna DB operacija. Eksplicitno `attributes` da ne vratiš `passwordHash` slučajno.',
 '`src/models/` — Sequelize/Prisma **model definicije** (tabela mapiranje). `User.ts` sa poljima, asocijacijama. Model nije mesto za business logiku — samo struktura podataka i ORM metadata.',
 '`src/middleware/` — funkcije `(req, res, next)`. Auth (`requireAuth`), request ID, rate limit wrapper, **global error handler** na kraju app-a. Route-specific middleware na router: `router.delete(\'/:id\', requireAdmin, controller.delete)`.',
 '`src/validators/` — Zod (ili Joi) **schema** za body/query. `createUserSchema.parse(req.body)` u controller-u — baca ZodError koji error middleware mapira na 422.',
 '`src/errors/` — custom klase: `ConflictError`, `NotFoundError`, `ForbiddenError`. Service baca domain error; error middleware mapira na HTTP status.',
 '`src/config/` — `env.ts`, DB konekcija, Redis client init. `src/utils/` — `logger.ts`, `cn()`, date format. `src/jobs/` — Bull worker definicije za background posao.',
 '`src/app.ts` — kreira app, middleware, mount rute. `src/server.ts` — `listen()`. Test importuje samo `app`.',
 ],
 code: [
 {
 language: 'text',
 title: 'Kompletan src/ tree sa opisom',
 code: `src/
├── app.ts                 # Express app factory (bez listen)
├── server.ts              # Entry: app.listen + graceful shutdown
├── config/
│   ├── env.ts             # Zod validacija process.env
│   └── database.ts        # Sequelize/Prisma init
├── routes/
│   ├── index.ts           # Mount svih routera na /api/v1
│   ├── users.ts
│   └── orders.ts
├── controllers/
│   ├── UserController.ts
│   └── OrderController.ts
├── services/
│   ├── UserService.ts
│   └── OrderService.ts
├── repositories/
│   ├── UserRepository.ts
│   └── OrderRepository.ts
├── models/
│   ├── User.ts
│   └── Order.ts
├── middleware/
│   ├── auth.ts            # requireAuth, requireRole
│   ├── requestId.ts
│   └── errorHandler.ts    # 4-arg error middleware
├── validators/
│   └── user.ts            # Zod schemas
├── errors/
│   ├── ConflictError.ts
│   └── NotFoundError.ts
├── jobs/
│   └── emailWorker.ts     # Bull consumer
└── utils/
 └── logger.ts`,
 },
 ],
 table: {
 headers: ['Sloj', 'Zna za HTTP?', 'Zna za DB?', 'Tipična greška ako pomešaš'],
 rows: [
 ['routes', 'Da (URL)', 'Ne', 'SQL u router fajlu'],
 ['controllers', 'Da', 'Ne', 'bcrypt + Sequelize u controller-u'],
 ['services', 'Ne', 'Ne (preko repo)', 'req/res u service-u'],
 ['repositories', 'Ne', 'Da', 'HTTP status kod u repo-u'],
 ['models', 'Ne', 'Da (mapiranje)', 'Business rule u model hook-u'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 title: 'Jedan feature = set fajlova',
 content:
 'Novi resurs "products" = routes/products.ts + ProductController + ProductService + ProductRepository + validators/product.ts. Ne dodaj u users.ts.',
 },
 ],
 },
 {
 id: 'request-lifecycle',
 title: 'Životni ciklus HTTP zahteva',
 paragraphs: [
 '1. Klijent šalje `POST /api/v1/users` sa JSON body i `Authorization` header. 2. Node prima TCP konekciju; Express parsira HTTP. 3. **Global middleware**: `requestId` doda ID u req, `express.json()` parsira body (limit max size!), eventualno CORS.',
 '4. **Route matching**: `app.use(\'/api/v1/users\', userRoutes)` — unutar routera `POST /` match-uje `controller.create`. 5. **Route middleware** (ako ima): `requireAuth` verifikuje JWT, postavlja `req.user`.',
 '6. **Controller.create**: `createUserSchema.parse(req.body)` → poziva `userService.create(dto)`. 7. **Service**: proveri email unique, `bcrypt.hash`, pozove `repo.create`. 8. **Repository**: `User.create()` — Sequelize INSERT.',
 '9. Rezultat ide nazad: Service vraća DTO (bez passwordHash), Controller `res.status(201).json(user)`, Express šalje response. 10. Ako bilo gde baci grešku, `catch` u controller-u poziva `next(err)` → **error middleware** mapira na 422/409/500 JSON.',
 'Bez `next(err)` u catch bloku, Express default handler može poslati stack trace klijentu — security i UX problem. Uvek `try/catch` u async controller metodama ili wrapper `asyncHandler(fn)`.',
 '404: zahtev koji ne match-uje nijednu rutu ide u **catch-all middleware** na kraju (pre error handler-a): `app.use((req, res) => res.status(404).json({ error: \'Not found\' }))`.',
'Response treba poslati tačno jednom. Ako controller posle `res.json()` nastavi izvršavanje i druga grana pokuša novi response, dobijaš „headers already sent". Koristi `return res...` ili jasnu kontrolu toka, posebno u validacionim granama.',
'Request lifecycle meri se kao celina. Request ID, početno vreme, status i trajanje loguj na završetku response-a, tako da sporost možeš povezati sa konkretnom rutom i ishodom bez ručnog spajanja nepovezanih log linija.',
 ],
 mermaid: `sequenceDiagram
 participant Client
 participant MW as Middleware
 participant CTRL as Controller
 participant SVC as Service
 participant REPO as Repository
 participant DB as Database
 Client->>MW: POST /api/v1/users
 MW->>MW: json(), requestId
 MW->>CTRL: create(req, res, next)
 CTRL->>CTRL: Zod parse body
 CTRL->>SVC: create(dto)
 SVC->>REPO: findByEmail
 REPO->>DB: SELECT
 SVC->>SVC: bcrypt.hash
 SVC->>REPO: create
 REPO->>DB: INSERT
 SVC-->>CTRL: User DTO
 CTRL-->>Client: 201 JSON`,
 },
 {
 id: 'app-bootstrap',
 title: 'app.ts i server.ts — bootstrap detaljno',
 paragraphs: [
 '`app.ts` exportuje funkciju ili instancu koja **nije** slušala port. Testovi koriste `import app from \'./app\'` + supertest `request(app).get(...)` — nema race condition na portu 3000.',
 'Redosled u `app.ts` (kritičan): (1) `app.use(requestId)`, (2) `app.use(express.json({ limit: \'1mb\' }))`, (3) health route, (4) `app.use(\'/api/v1\', apiRouter)` gde `apiRouter` mount-uje users, orders…, (5) 404 handler, (6) `errorHandler` **poslednji**.',
 'CORS: `cors({ origin: env.ALLOWED_ORIGINS })` — samo FE domeni koji smeju browser request. API key u header-u za server-to-server je druga priča. Ne `origin: *` sa credentials.',
 '`server.ts` importuje env, app, poziva `listen`. Loguje port. SIGTERM handler za graceful shutdown na deploy platformama koje restartuju kontejnere.',
 'Ne registruj rute **posle** error handler-a — neće se nikad match-ovati kako očekuješ. Ne stavi error handler **pre** ruta — neće hvatati greške iz controller-a.',
'Trust proxy podešavanje mora odgovarati infrastrukturi. Iza reverse proxy-ja utiče na client IP, secure cookies i rate limit, ali slepo `app.set("trust proxy", true)` može dozvoliti spoofovane forwarding headere u pogrešnom okruženju.',
'Boot greške ne treba pretvarati u poluzdrav server. Ako env validacija ili obavezna inicijalizacija baze padne, zabeleži bezbedan uzrok i završi proces sa non-zero statusom; platforma tada može jasno da označi deploy kao neuspešan.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'app.ts — pun bootstrap',
 code: `import express from 'express'
import { requestId } from './middleware/requestId'
import { errorHandler } from './middleware/errorHandler'
import apiRouter from './routes'

const app = express()

app.use(requestId)
app.use(express.json({ limit: '1mb' }))

app.get('/health', (_req, res) => res.json({ status: 'ok' }))

app.use('/api/v1', apiRouter)

app.use((_req, res) => {
 res.status(404).json({ error: 'Not found' })
})

app.use(errorHandler)

export default app`,
 },
 {
 language: 'typescript',
 title: 'routes/index.ts — centralni mount',
 code: `import { Router } from 'express'
import userRoutes from './users'
import orderRoutes from './orders'

const router = Router()
router.use('/users', userRoutes)
router.use('/orders', orderRoutes)
export default router`,
 },
 ],
 },
 {
 id: 'routing',
 title: 'Routing — Router, parametri, verzije',
 paragraphs: [
 'Express `Router` je mini-app — izoluje rute jednog resursa. `const router = Router()` + export default. Mount na app: `app.use(\'/api/v1/users\', userRoutes)` — unutra `router.get(\'/:id\')` postaje pun URL `/api/v1/users/:id`.',
 'Route params: `req.params.id` — uvek validiraj (`Number(req.params.id)`, proveri `Number.isFinite`). Query: `req.query.page` — Zod schema za query isto kao za body. Body: `req.body` posle `express.json()`.',
 'HTTP metode po REST konvenciji: GET list/detail, POST create, PUT/PATCH update, DELETE delete. Ne koristi GET za akcije koje menjaju stanje (`GET /delete-user`). Akcije koje nisu CRUD: POST `/orders/:id/cancel` — sub-resource action.',
 'Router-level middleware: `router.use(requireAuth)` — sve rute na tom routeru zahtevaju auth. `router.post(\'/\', requireAdmin, controller.create)` — samo ta ruta admin.',
 'Redosled ruta: specifične pre generičkih. `router.get(\'/me\', controller.me)` **pre** `router.get(\'/:id\')` — inače Express misli da je "me" ID.',
'URL treba da modeluje resurse, a ne internu implementaciju. `/users/:id/orders` je stabilniji contract od `/getOrdersFromUserService`; ime Service metode možeš menjati bez promene javnog API-ja.',
'Pagination, sorting i filter query parametri moraju imati ograničenja. Validiraj maksimalni `limit`, dozvoljena sort polja i smer, kako klijent ne bi slučajno ili namerno pokrenuo neograničen skup query-ja.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'routes/users.ts — kompletan primer',
 code: `import { Router } from 'express'
import { UserController } from '../controllers/UserController'
import { requireAuth } from '../middleware/auth'

const router = Router()
const controller = new UserController()

router.get('/me', requireAuth, controller.me)
router.get('/:id', controller.getById)
router.post('/', controller.create)
router.patch('/:id', requireAuth, controller.update)
router.delete('/:id', requireAuth, controller.delete)

export default router`,
 },
 ],
 },
 {
 id: 'controllers-deep',
 title: 'Controller sloj — detaljno šta radi i šta NE',
 paragraphs: [
 'Controller = **adapter iz HTTP sveta u domain svet**. Ulaz: `Request` sa headers, params, body. Izlaz: status kod + JSON ili `next(err)`. Ne zna za Sequelize connection string, ne zna za bcrypt rounds — zna za `UserService`.',
 'Svaka metoda: **try/catch** + `next(err)` u catch. Async greške ne idu automatski u error handler bez catch-a (osim ako koristiš express-async-errors ili wrapper).',
 'Mapiranje status kodova: 200 OK GET, 201 Created POST, 204 No Content DELETE bez body, 404 Not Found, 409 Conflict duplicate, 422 Validation. Controller bira status na osnovu rezultata service-a ili tipa error-a.',
 'Ne vraćaj raw Sequelize model sa lazy relations — `user.getOrders()` u controller-u može triggerovati N+1. Service vraća plain DTO: `{ id, email, name, createdAt }`.',
 'Controller ne poziva drugi controller. Ako treba kombinacija logike — to je Service orchestration. Controller ne poziva Repository direktno — to krši layering (osim u minimalnom spike-u koji se odmah refaktoriše).',
 'Dependency injection: constructor prima Service (`new UserService()` default u constructor param — za test mock prosleđuješ mock repo u service). Kasnije možeš uvesti DI container — pattern ostaje isti.',
'Controller treba eksplicitno da mapira autentifikovani context u plain argument Service-a. Prosleđivanje celog `req` objekta samo pomera Express dependency dublje i otežava unit testove.',
'Tipizirani DTO posle runtime validacije je granica poverenja. Pre parse-a `req.body` je nepoznat input; posle schema parse-a controller može Service-u proslediti normalizovane i dozvoljene vrednosti bez dodatnog cast-a.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'UserController — thin primer',
 code: `import { Request, Response, NextFunction } from 'express'
import { UserService } from '../services/UserService'
import { createUserSchema, updateUserSchema } from '../validators/user'

export class UserController {
 constructor(private userService = new UserService()) {}

 getById = async (req: Request, res: Response, next: NextFunction) => {
 try {
 const id = Number(req.params.id)
 if (!Number.isFinite(id)) {
 return res.status(400).json({ error: 'Invalid id' })
 }
 const user = await this.userService.getById(id)
 if (!user) return res.status(404).json({ error: 'Not found' })
 return res.json(user)
 } catch (err) {
 next(err)
 }
 }

 create = async (req: Request, res: Response, next: NextFunction) => {
 try {
 const dto = createUserSchema.parse(req.body)
 const user = await this.userService.create(dto)
 return res.status(201).json(user)
 } catch (err) {
 next(err)
 }
 }
}`,
 },
 ],
 callouts: [
 {
 type: 'ai-trap',
 title: 'Fat controller',
 content:
 'AI stavlja Sequelize, bcrypt i email slanje u controller. Refaktoriši u Service + Repository pre PR-a.',
 },
 ],
 },
 {
 id: 'services-deep',
 title: 'Service sloj — business logika u detalju',
 paragraphs: [
 'Service implementira **use case**: „registruj usera", „otkaži porudžbinu", „primeni kupon". Jedan public metoda = jedan use case (ili jasno grupisane pod-services). Metoda prima **plain tipove** — ne Request.',
 'Autorizacija na nivou domena: `updateProfile(userId, dto, actorId)` — Service proverava da `actorId === userId` ili da actor je admin. Ne oslanjaj se na FE da ne pošalje tuđi userId u body-ju.',
 'Transakcije: kada više DB operacija mora uspeti zajedno (`create order` + `decrement inventory`), Service otvara Sequelize transaction i prosleđuje je repository metodama. Rollback na bilo koju grešku.',
 'External API: Service poziva Stripe, SendGrid, Slack — ne Controller. Retry i timeout logika ovde. Repository ne poziva Stripe.',
 'Service baca **domain errors** (`ConflictError`, `NotFoundError`) — ne `res.status(409)`. HTTP mapiranje je u error middleware-u. Service test: `expect(() => service.create(dup)).toThrow(ConflictError)`.',
 'Mapiranje Entity → DTO u Service-u pre return-a: ukloni `passwordHash`, internal flags, relations koje klijent ne treba. Isti DTO za list i detail gde je moguće — konzistentan API.',
'Service odlučuje i o redosledu side effect-a. Ne šalji email pre nego što je transakcija sigurno commit-ovana; za pouzdane integracije razmotri outbox ili queue kako pad eksternog servisa ne bi ostavio nejasno lokalno stanje.',
'Idempotency pravilo pripada use case-u. Service može sačuvati operation key i vratiti prethodni rezultat na ponovljen zahtev, umesto da controller pokušava da prepozna duplikat samo iz HTTP detalja.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'UserService — create sa business rules',
 code: `import bcrypt from 'bcrypt'
import { UserRepository } from '../repositories/UserRepository'
import { ConflictError } from '../errors/ConflictError'

export class UserService {
 constructor(private repo = new UserRepository()) {}

 async getById(id: number) {
 const row = await this.repo.findById(id)
 if (!row) return null
 return { id: row.id, email: row.email, name: row.name, createdAt: row.createdAt }
 }

 async create(dto: { email: string; name: string; password: string }) {
 const existing = await this.repo.findByEmail(dto.email)
 if (existing) throw new ConflictError('Email already registered')

 const passwordHash = await bcrypt.hash(dto.password, 12)
 const row = await this.repo.create({
 email: dto.email,
 name: dto.name,
 passwordHash,
 })
 return { id: row.id, email: row.email, name: row.name, createdAt: row.createdAt }
 }
}`,
 },
 ],
 },
 {
 id: 'repositories-deep',
 title: 'Repository sloj — data access',
 paragraphs: [
 'Repository = **jedini** sloj koji poziva `User.findOne`, `User.create`, raw SQL. Ako vidiš Sequelize u controller-u — to je bug. Zamena ORM-a (Sequelize → Prisma) menja samo repository fajlove.',
 'Metode imenuj po operaciji: `findById`, `findByEmail`, `create`, `update`, `deleteById`, `listActivePaginated`. Ne `getUserStuff`.',
 'Uvek eksplicitno `attributes` na read: `attributes: [\'id\', \'email\', \'name\', \'createdAt\']` — nikad slučajno ne vrati `passwordHash` iz repo-a u Service koji zaboravi da filtrira.',
 'Repository vraća ORM model ili null — ne baca 404. **Service** interpretira null kao NotFound. Repository baca samo DB connection errors koje Service ili error middleware tretira kao 500.',
 'Kompleksni query-i (JOIN, agregacije) žive u Repository-u kao `findOrdersWithItemsForUser(userId)` — ne rasuti query po Service-u.',
 'Ne stavi business rule u Repository: „ne delete ako user ima orders" — to je Service koji poziva `countOrders` pa `delete` ili baca grešku.',
'Paginacija mora imati determinističan redosled, na primer `createdAt DESC, id DESC`. Bez stabilnog secondary sort-a, redovi sa istim timestamp-om mogu se pojaviti na dve stranice ili nestati između zahteva.',
'Repository testovi proveravaju stvarno mapiranje, constraint-e i transakcije nad test bazom. Mock unit test Service-a ne može otkriti pogrešan naziv kolone, neispravan JOIN ili N+1 query.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'UserRepository',
 code: `import { User } from '../models/User'

export class UserRepository {
 async findById(id: number) {
 return User.findByPk(id, {
 attributes: ['id', 'email', 'name', 'createdAt'],
 })
 }

 async findByEmail(email: string) {
 return User.findOne({ where: { email } })
 }

 async create(data: { email: string; name: string; passwordHash: string }) {
 return User.create(data)
 }
}`,
 },
 ],
 },
 {
 id: 'middleware-errors',
 title: 'Middleware, validacija i error handling',
 paragraphs: [
 '**Auth middleware**: čita `Authorization: Bearer <token>`, `jwt.verify` sa secret iz env, postavlja `req.user = { id, role }`. Nevažeći token → 401 JSON, bez `next()`. Važeći → `next()`.',
 '**requestId**: `req.requestId = randomUUID()`, `res.setHeader(\'X-Request-Id\', id)`, logger koristi id u svakom log liniji — trace jednog zahteva u Datadog/CloudWatch.',
 '**Zod validacija** u controller-u: `createUserSchema.parse(req.body)` — na grešku Zod baca `ZodError`. Error handler: `err.flatten().fieldErrors` u 422 response za FE form errors.',
 '**Error handler** (4 parametri): redom proveri ZodError → 422, ConflictError → 409, NotFoundError → 404, JwtError → 401, default → log + 500 generička poruka. **Nikad stack trace u production response.**',
 'Custom errors extend `Error` sa `name` property za instanceof check. Ne šalji internal DB error message klijentu (`Duplicate entry for key`) — mapiraj na user-friendly poruku.',
 'Rate limiting middleware na auth route-ovima (`POST /login`) — sprečava brute force. Implementacija: `express-rate-limit` ili Redis-backed za distribuirani API.',
'Error middleware mora proveriti da li su headers već poslati. Ako jesu, delegiraj Express default handler-u ili zatvori tok prema dogovorenom pattern-u; pokušaj novog JSON response-a pravi dodatnu grešku i skriva originalni uzrok.',
'Logging i response imaju različitu publiku. Interni log čuva stack, request ID i bezbedan context za istragu, dok klijent dobija stabilan code i poruku bez SQL detalja, tokena ili putanja na serveru.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'validators/user.ts + errorHandler',
 code: `import { z } from 'zod'

export const createUserSchema = z.object({
 email: z.string().email(),
 name: z.string().min(1).max(100),
 password: z.string().min(8),
})

// middleware/errorHandler.ts
import { ZodError } from 'zod'
import { ConflictError } from '../errors/ConflictError'

export const errorHandler = (err, req, res, _next) => {
 if (err instanceof ZodError) {
 return res.status(422).json({
 error: 'Validation failed',
 details: err.flatten().fieldErrors,
 })
 }
 if (err instanceof ConflictError) {
 return res.status(409).json({ error: err.message })
 }
 console.error({ requestId: req.requestId, err })
 return res.status(500).json({ error: 'Internal server error' })
}`,
 },
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Zaboravljen next()',
 content:
 'Middleware koji ne pozove next() i ne pošalje response = request visi zauvek. Uvek jedno od dvoje.',
 },
 ],
 },
 {
 id: 'full-crud',
 title: 'Pun CRUD primer — mentalni model',
 paragraphs: [
 'Za svaki novi resurs prolaziš isti checklist: (1) Model + migracija, (2) Repository metode, (3) Service use cases, (4) Zod schemas, (5) Controller metode, (6) routes wiring, (7) test service/repo, (8) manual test sa curl/Postman.',
 'LIST sa paginacijom: query `?page=1&limit=20` — validator za query, Service poziva `repo.list({ page, limit })`, vraća `{ items, total, page }`. Ne vraćaj 10.000 redova bez paginacije.',
 'UPDATE: PATCH sa partial body — `updateUserSchema` sa optional poljima. Service proveri ownership. Repository `update` samo prosleđena polja.',
 'DELETE: soft delete (`deletedAt`) vs hard delete — business decision u Service-u. API može vratiti 204 bez body-ja.',
 'Konzistentan error JSON: `{ error: string, details?: object }` na svim status kodovima — FE jedan parser za greške.',
'CREATE treba da definiše ponašanje za dupli request, unique conflict i side effect koji padne posle insert-a. CRUD nije samo četiri SQL operacije; svaki use case ima contract za parcijalne kvarove i ponavljanje.',
'LIST endpoint treba da ograniči payload i dozvoljena polja. Detail DTO može sadržati više podataka od list DTO-a, ali oba moraju eksplicitno isključiti secrets i interne kolone.',
 ],
 mermaid: `flowchart TB
 subgraph HTTP
 R[routes/users.ts]
 C[UserController]
 end
 subgraph Domain
 S[UserService]
 REPO[UserRepository]
 end
 M[models/User.ts]
 DB[(MySQL)]
 R --> C --> S --> REPO --> M --> DB`,
 },
 {
 id: 'anti-patterns',
 title: 'Anti-pattern-i — šta AI često generiše',
 paragraphs: [
 '**Sve u app.ts** — 500 linija routes + handlers. Fix: podeli po feature folder strukturi.',
 '**Controller → Sequelize direktno** — Fix: Repository.',
 '**Service sa req/res** — Fix: plain DTO in/out.',
 '**passwordHash u JSON response** — Fix: attributes u repo + DTO mapiranje u service.',
 '**Bez global error handler-a** — Fix: errorHandler poslednji middleware.',
 '**Sync bcrypt u loop-u za bulk import** — Fix: async batch sa limitom ili background job.',
 '**Dupli business logic** u controller-u i u `scripts/seed.ts` — Fix: oba pozivaju isti Service.',
 ],
 callouts: [
 {
 type: 'company-rule',
 title: 'Layered Express',
 content:
 'Controller thin, Service za logiku, Repository za queries, Zod za input, error middleware za output greške. Review ne prolazi bez ovoga.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Gde ide bcrypt.hash?',
 options: ['Controller', 'Service', 'Repository', 'routes/users.ts'],
 correctIndex: 1,
 },
 {
 question: 'Gde Sequelize User.findOne?',
 options: ['Controller', 'Service', 'Repository', 'middleware/auth.ts'],
 correctIndex: 2,
 },
 {
 question: 'Gde mora biti error handler?',
 options: [
 'Pre svih middleware-a',
 'Posle svih ruta i pre 404',
 'Samo u controller-u',
 'U React frontend-u',
 ],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'Express struktura',
 description:
 'Nacrtaj folder tree za API resurs "products" sa svim fajlom. Za POST /api/v1/products opiši redom koji fajl šta radi od routes do MySQL. Napiši jedan anti-pattern koji bi AI generisao i kako bi refaktorisao.',
 },
}
