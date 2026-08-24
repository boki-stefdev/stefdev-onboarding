import type { Lesson } from '../../types/lesson'
import { nodeLesson } from './node-lesson'
import { expressLesson } from './express-lesson'
import { symfonyLesson } from './symfony-lesson'

export const backendLessons: Lesson[] = [
 nodeLesson,
 expressLesson,
 symfonyLesson,
 {
 slug: 'api-design',
 track: 'developer',
 title: 'API dizajn',
 outcome:
 'Dizajnuješ REST resurse, pagination, standardne greške i dokumentuješ endpointe.',
 difficulty: 'intermediate',
 whyMatters: [
 'Loš API dizajn koči FE i forsira rework.',
 'Konzistentan error JSON olakšava debugging.',
 'Pagination i filtering su standard za liste.',
 ],
 sections: [
 {
 id: 'rest',
 title: 'REST resursi',
 paragraphs: [
 'REST (Representational State Transfer) je arhitekturni stil za HTTP API-je — ne framework. Resursi su noun-i (imenice): `/users`, `/tasks`, `/orders`. HTTP metode definišu akciju: GET čita, POST kreira, PUT/PATCH ažurira, DELETE briše. Anti-pattern: `/getUsers`, `/createTask` — glagol u URL-u je RPC, ne REST.',
 'Kolekcija vs instanca: `GET /api/v1/tasks` vraća listu, `GET /api/v1/tasks/42` vraća jedan task. Ugnježdeni resursi za relacije: `GET /api/v1/tasks/42/comments` — komentari taska 42. Ne preteruj sa dubinom — `/users/1/orders/2/items/3/...` postaje nečitljivo; flatten gde ima smisla.',
 'Verzionisanje: biraj jedan pristup po projektu i drži se ga. URL prefix (`/api/v1/`) je najčešći u projektima — eksplicitan, lako za routing. Alternativa: `Accept: application/vnd.api.v1+json` header — fleksibilniji ali teži za debug. Breaking change = nova verzija (v2), stara verzija živi dok FE ne migrira.',
 'Idempotentne akcije kao sub-resursi ili PATCH: `POST /tasks/42/complete` je OK za eksplicitnu akciju koja nije CRUD. Alternativa: `PATCH /tasks/42` sa body `{ "status": "completed" }`. Dogovori se sa timom i budi konzistentan kroz ceo API.',
 'Request/response format: JSON za body (Content-Type: application/json). Datumi u ISO 8601 (`2026-08-23T10:30:00Z`). ID-evi kao brojevi ili UUID — konzistentno kroz API. Null vs omit: dogovori se — obično explicit null za „nema vrednosti", omit za „polje nije poslato" pri PATCH.',
 'Dokumentacija: OpenAPI (Swagger) spec ili Markdown tabela u repou. Svaki endpoint: method, path, auth requirement, request body schema, response schema, error codes. FE developer ne bi trebalo da pogađa format — API contract je dokumentovan.',
'Dobar contract razdvaja transport od domena. Express ruta može primiti `snake_case` iz spoljnog sistema, Symfony Serializer može koristiti serialization name, ali Service treba da dobije stabilan command/DTO. Tako promena HTTP formata ne tera domain logiku da zna kako je zahtev stigao.',
'Status kod je deo ugovora, ne dekoracija: 201 uz `Location` za kreiran resurs, 204 kada namerno nema body-ja, 409 za konflikt stanja i 422 za sintaksno ispravan ali nevalidan payload. Kada biraš kod, dokumentuj i testiraj isti rezultat u Express i Symfony implementaciji.',
 ],
 code: [
 {
 language: 'text',
 title: 'Task API — 8 endpointa',
 code: `GET /api/v1/tasks # lista + ?status=open&page=1&limit=20
GET /api/v1/tasks/:id # jedan task
POST /api/v1/tasks # create
PATCH /api/v1/tasks/:id # partial update
DELETE /api/v1/tasks/:id
POST /api/v1/tasks/:id/complete # akcija (ili PATCH status)
GET /api/v1/tasks/:id/comments
POST /api/v1/tasks/:id/comments`,
 },
 ],
 table: {
 headers: ['Metoda', 'Path', 'Auth', 'Opis'],
 rows: [
 ['GET', '/tasks', 'User', 'Lista sa filterima'],
 ['GET', '/tasks/:id', 'User', 'Jedan task'],
 ['POST', '/tasks', 'User', 'Kreiranje'],
 ['PATCH', '/tasks/:id', 'Owner', 'Partial update'],
 ['DELETE', '/tasks/:id', 'Owner/Admin', 'Brisanje'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 title: 'Konzistentnost',
 content:
 'Svi endpointi u projektu koriste isti error format, isti pagination pattern, isti auth mehanizam. Ne izmišljaj po endpoint-u.',
 },
 ],
 },
 {
 id: 'errors-pagination',
 title: 'Greške i pagination',
 paragraphs: [
 'Standardizovan error response je ugovor između BE i FE. Kada FE dobije 422, uvek zna da traži `details` objekat sa field-level greškama. Kada dobije 409, prikaže `error` string korisniku. Bez standarda, svaki endpoint ima drugačiji format i FE postaje if-else pakao.',
 'Preporučeni error body: `{ error: string, code?: string, details?: Record<string, string> }`. `error` je human-readable poruka. `code` je machine-readable (EMAIL_TAKEN, INVALID_TOKEN) za i18n ili conditional logic. `details` za validacione greške po polju.',
 'Pagination: offset-based (`?page=2&limit=20`) je jednostavnija za implementaciju. Cursor-based (`?cursor=abc123&limit=20`) je bolja za velike dataset-e i real-time feedove (nema „skipped rows" problem). Za CRUD aplikacije, offset je dovoljan.',
 'Response format za listu: `{ data: T[], meta: { page, limit, total, totalPages } }`. FE koristi `meta` za pagination UI. `total` zahteva COUNT query — na velikim tabelama razmisli o aproksimaciji ili cursor pagination.',
 'Filtering i sorting preko query params: `?status=open&assignee=5&sort=-createdAt`. Validiraj dozvoljene filtere na BE — ne prosleđuj raw query u SQL. Whitelist kolona za sort. Default limit (npr. 20) i max limit (npr. 100) sprečavaju abuse.',
 'HATEOAS (linkovi u response-u) je opciono za interne API-je — FE zna rute. Za javne API-je, `_links` objekat sa `self`, `next`, `prev` može pomoći. Ne over-engineeruj za interni stefdev portal.',
'Stabilnost liste zavisi i od determinističkog sortiranja. Ako više redova ima isti `createdAt`, dodaj sekundarni sort po `id`; bez toga red može preći sa jedne stranice na drugu između dva zahteva. Cursor token zato obično kodira oba polja, ne samo datum.',
'Greške moraju biti bezbedne i operativno korisne: response sadrži javni `code` i `requestId`, dok log sadrži originalni exception, stack i bezbedan kontekst. Klijent može prijaviti request ID, a server ne otkriva SQL, putanje fajlova ili podatke drugih korisnika.',
 ],
 code: [
 {
 language: 'json',
 title: 'Validation error 422',
 code: `{
 "error": "Validation failed",
 "code": "VALIDATION_ERROR",
 "details": {
 "email": "Invalid email format",
 "title": "Required"
 }
}`,
 },
 {
 language: 'json',
 title: 'Paginated list response',
 code: `{
 "data": [
 { "id": 1, "title": "Fix login bug", "status": "open" },
 { "id": 2, "title": "Add pagination", "status": "done" }
 ],
 "meta": {
 "page": 1,
 "limit": 20,
 "total": 47,
 "totalPages": 3
 }
}`,
 },
 {
 language: 'typescript',
 title: 'Pagination u Service sloju',
 code: `async listTasks(filters: TaskFilters) {
 const page = Math.max(1, filters.page ?? 1)
 const limit = Math.min(100, filters.limit ?? 20)
 const offset = (page - 1) * limit

 const { rows, count } = await this.repo.findAndCount({
 where: { status: filters.status },
 limit,
 offset,
 order: [['createdAt', 'DESC']],
 })

 return {
 data: rows.map(toTaskDto),
 meta: { page, limit, total: count, totalPages: Math.ceil(count / limit) },
 }
}`,
 },
 ],
 mermaid: `flowchart LR
 FE[Frontend] -->|GET /tasks?page=2&limit=20| API
 API --> S[Service]
 S --> R[Repository]
 R --> DB[(COUNT + SELECT)]
 DB --> R
 R --> S
 S -->|data + meta| API
 API --> FE`,
 },
 ],
 quiz: [
 {
 question: 'Kako paginiraš listu?',
 options: [
 'GET /tasks/all',
 'GET /tasks?page=1&limit=20',
 'POST /tasks/list',
 'Samo u frontend memoriji',
 ],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'architecture-mvc',
 track: 'developer',
 title: 'MVC i layered arhitektura',
 outcome:
 'Pratiš registration flow od HTTP do DB i znaš zašto DTO, ne Entity, ide u response.',
 difficulty: 'intermediate',
 whyMatters: [
 'Najvažnija arhitektura lekcija — bez nje AI generuje spaghetti.',
 'Layered design omogućava test i zamenu DB bez menjanja HTTP sloja.',
 'DTO sprečava leak password hash i internal polja.',
 ],
 sections: [
 {
 id: 'layers',
 title: 'Slojevi i tok',
 paragraphs: [
 'Layered arhitektura je osnova svakog stefdev backend projekta — Node ili Symfony. Svaki sloj ima jednu odgovornost i komunicira samo sa slojem ispod (ili baca grešku nagore). Ovo nije akademska teorija — to je praktičan način da sprečiš codebase od degeneracije u 5000-linijski controller.',
 'Tok zahteva: HTTP Request → Controller (parsira input, auth check) → Service (business rules, transakcije) → Repository (ORM queries) → Database. Odgovor ide obrnutim putem: DB row → Entity → DTO mapiranje u Service → Controller šalje JSON response.',
 'Controller NE sme znati za SQL, bcrypt, email servis, ili Redis. Service NE sme znati za `req.params` ili `res.status`. Repository NE sme znati business rules (npr. „email mora biti unique" — to proverava Service pre poziva create).',
 'Greške se propagiraju nagore kao domain exceptions: `ConflictError` → 409, `NotFoundError` → 404, `ForbiddenError` → 403, `ValidationError` → 422. Controller ili global error handler mapira exception na HTTP status. Neočekivana greška → log + 500.',
 'Transakcije žive u Service sloju: `sequelize.transaction(async (t) => { ... })` obuhvata više repository poziva. Controller ne zna da postoji transakcija. Ako bilo koji korak fail-uje, rollback je automatski.',
 'Testiranje po slojevima: Service test sa mock repository — bez DB. Repository test sa test DB ili in-memory SQLite. Controller test sa mock service — proverava HTTP mapping. Integration test end-to-end sa pravom DB u CI.',
'Dependency smer treba da ide ka unutra: domen može definisati `UserRepository` interfejs, a Sequelize ili Doctrine adapter ga implementira. Tada business pravila ne importuju Express, Symfony ni ORM tipove, pa testovi koriste jednostavan fake i ostaju brzi.',
'Granice slojeva nisu izgovor za deset praznih wrapper-a. Metoda treba da postoji kada skriva zavisnost, čuva invariant ili daje domensko ime operaciji. Ako Controller samo prosleđuje DTO Service-u, to je korisna granica; ako pet servisa samo prosleđuje isti argument, arhitektura je postala ceremonija.',
 ],
 mermaid: `flowchart TB
 subgraph HTTP
 R[Request]
 C[Controller]
 end
 subgraph Business
 S[Service]
 end
 subgraph Data
 Rep[Repository]
 DB[(DB)]
 end
 R --> C
 C --> S
 S --> Rep
 Rep --> DB
 DB --> Rep
 Rep --> S
 S --> C
 C --> Response[Response DTO]`,
 table: {
 headers: ['Sloj', 'Ulaz', 'Izlaz', 'Testira se sa'],
 rows: [
 ['Controller', 'HTTP req', 'HTTP res', 'Mock service'],
 ['Service', 'DTO/command', 'DTO/void', 'Mock repository'],
 ['Repository', 'Plain objects', 'Entity/row', 'Test DB'],
 ],
 },
 callouts: [
 {
 type: 'ai-trap',
 title: 'Spaghetti od AI-a',
 content:
 'AI generiše monolitni fajl sa rutama, SQL-om i email logikom. Refaktoriši u slojeve PRE slanja PR-a — ne posle review-a.',
 },
 ],
 },
 {
 id: 'dto-why',
 title: 'Zašto DTO?',
 paragraphs: [
 'Entity (Sequelize model ili Doctrine entity) direktno mapira tabelu u bazi. Može imati polja koja klijent nikad ne sme videti: `passwordHash`, `internalNotes`, `deletedAt`, `stripeCustomerId`. Vraćanje Entity-ja direktno u JSON response je security incident koji čeka da se desi.',
 'DTO (Data Transfer Object) eksplicitno definiše koja polja idu klijentu. `PublicUserDto` ima id, email, name, createdAt — ništa više. `AdminUserDto` može imati dodatna polja za admin panel. Isti Service, različiti DTO-i za različite kontekste.',
 'Mapiranje Entity → DTO u Service sloju (ili dedicated mapper funkcija): `toPublicUser(entity)` vraća plain objekat. Controller poziva service i šalje DTO — ne zna za Entity. Ako Entity struktura promeni (nova kolona), menjaš mapper — ne API contract (ako kolona nije u DTO).',
 'Input DTO (CreateUserDto, UpdateTaskDto) definiše šta klijent sme poslati. Validacija (Zod/class-validator) na input DTO pre nego što podatak stigne u Service. Output DTO definiše šta klijent dobija. Nikad ne koristi isti tip za input i output — create prima password, response nikad ne vraća password.',
 'Lazy-loaded relations su zamka: Doctrine Entity sa `$user->getOrders()` može trigger-ovati N+1 queries ili serializovati celu relaciju u JSON. Eksplicitno učitaj šta treba u Repository (`include`/`join`) i mapiraj u DTO — kontroliši oblik odgovora.',
 'U code review-u, svaki PR koji vraća ORM model direktno u `res.json()` dobija request changes. Bez izuzetka.',
'DTO je i alat za evoluciju API-ja: možeš imati `TaskV1Dto` i `TaskV2Dto` nad istim Entity-jem dok klijenti migriraju. Mapper je eksplicitno mesto gde se rešavaju default vrednosti, format novca, vremenske zone i kompatibilnost starih polja.',
'Pazi da mapiranje ne postane skriveni data-access sloj. Mapper ne treba da pokreće lazy query ili zove Repository; Service unapred učitava potrebne relacije, a mapper čisto pretvara već dostupne podatke. Ta osobina čini mapper determinističkim i jednostavnim za unit test.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'Mapiranje Entity → PublicUserDto',
 code: `interface PublicUserDto {
 id: number
 email: string
 name: string
 createdAt: string
}

interface UserEntity {
 id: number
 email: string
 name: string
 passwordHash: string
 internalFlags: number
 createdAt: Date
}

function toPublicUser(entity: UserEntity): PublicUserDto {
 return {
 id: entity.id,
 email: entity.email,
 name: entity.name,
 createdAt: entity.createdAt.toISOString(),
 }
 // passwordHash i internalFlags namerno izostavljeni
}`,
 },
 ],
 callouts: [
 {
 type: 'task',
 title: 'Zadatak',
 content:
 'Nacrtaj na papiru/MD Order + OrderItem: koji sloj proverava inventory, koji kreira payment, gde je transakcija.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Zašto ne vraćati Entity direktno?',
 options: [
 'Entity je spor',
 'Može leak-ovati osetljiva polja i lazy load',
 'JSON ne podržava Entity',
 'Samo zbog TypeScript-a',
 ],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'validation',
 track: 'developer',
 title: 'Validacija',
 outcome: 'Validiraš na FE za UX i na BE za security — Zod/class-validator.',
 difficulty: 'intermediate',
 whyMatters: [
 'FE validacija se može zaobići — BE mora sve proveriti.',
 'Strukturirane validation greške pomažu FE da prikaže field errors.',
 'Never trust client.',
 ],
 sections: [
 {
 id: 'fe-be',
 title: 'FE vs BE',
 paragraphs: [
 'Validacija postoji na dva nivoa sa različitim ciljevima. Frontend validacija je za UX: instant feedback dok korisnik kuca, required polja, format email-a, min/max dužina — korisnik ne mora čekati round-trip do servera da sazna da je zaboravio email.',
 'Backend validacija je za security i integritet podataka. Klijent može poslati bilo koji HTTP request — curl, Postman, modifikovan JS. FE validacija se u tom scenariju ne izvršava. BE mora ponovo proveriti sve: format, dužinu, dozvoljene vrednosti, business rules (unique email, valid foreign key).',
 'Dupliranje pravila (email format na FE i BE) je namerno i OK — različiti ciljevi. FE pravila mogu biti manje stroga za UX (npr. prihvati email bez TLD dok korisnik kuca). BE pravila su autoritativna. Ne pokušavaj DRY između FE i BE validacije — to vodi u security rupu kada se pravila razilaze.',
 'Strukturirane greške: umesto generičkog „Bad request", vrati 422 sa `details: { email: "Invalid format", password: "Min 8 characters" }`. FE mapira `details` na field error poruke ispod input polja. Ovo je standard u API-jima.',
 'Sanitization vs validacija: validacija odbija loš input. Sanitization čisti input (trim whitespace, lowercase email). Radi sanitization pre validacije u Service ili validator middleware-u. Ne oslanjaj se na DB constraint kao jedinu validaciju — hvataj grešku ranije sa jasnom porukom.',
 'Rate limiting i validacija se dopunjuju: validacija odbija loš format, rate limit sprečava brute force (1000 login pokušaja sa validnim formatom). Oba su server-side concern.',
'Validiraj i query, path i header vrednosti, ne samo JSON body. `limit=999999`, nepoznat `sort`, nevalidan UUID ili pogrešan `Content-Type` jednako su nepoverljiv input. Na granici normalizuj tipove, postavi maksimum i odbij nepoznata polja kada contract to zahteva.',
'Za PATCH razlikuj „polje nije poslato" od „polje je poslato kao null". Prvo znači zadrži postojeću vrednost, drugo može značiti obriši vrednost ako schema to dozvoljava. Zod `.optional()`/`.nullable()` i Symfony DTO sa pažljivo modelovanim stanjem treba da sačuvaju tu razliku.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'Zod na Express',
 code: `import { z } from 'zod'

export const createUserSchema = z.object({
 email: z.string().email().toLowerCase().trim(),
 name: z.string().min(2).max(100).trim(),
 password: z.string().min(8).max(128),
})

export type CreateUserDto = z.infer<typeof createUserSchema>

// u controlleru:
const dto = createUserSchema.parse(req.body) // baca ZodError → 422`,
 },
 {
 language: 'typescript',
 title: 'Zod error mapping u middleware',
 code: `import { ZodError } from 'zod'

function formatZodError(err: ZodError) {
 const details: Record<string, string> = {}
 for (const issue of err.issues) {
 const path = issue.path.join('.')
 details[path] = issue.message
 }
 return { error: 'Validation failed', details }
}`,
 },
 ],
 table: {
 headers: ['Provera', 'Frontend', 'Backend'],
 rows: [
 ['Required polje', 'Da (UX)', 'Da (security)'],
 ['Email format', 'Da', 'Da'],
 ['Unique email', 'Ne (ne zna DB)', 'Da (Service)'],
 ['Ownership', 'Ne', 'Da (Service)'],
 ['Rate limit', 'Ne', 'Da (middleware)'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 title: 'BE validacija obavezna',
 content:
 'PR bez server-side validacije na svom endpoint-u ne prolazi review — bez izuzetka.',
 },
 ],
 },
 {
 id: 'symfony-validator',
 title: 'Symfony Validator',
 paragraphs: [
 'Na Symfony projektima, Validator component je ekvivalent Zod-u na Node strani. Constraints se definišu na DTO klasama ili Entity poljima: `@Assert\\NotBlank`, `@Assert\\Email`, `@Assert\\Length(min: 8)`.',
 'DTO pristup (preporučen za API): kreiraj `CreateUserDto` klasu sa public properties i Assert atributima. U Controller-u, Symfony Serializer deserializuje JSON u DTO, zatim Validator proverava constraints. Ako fail — vrati 422 sa listom grešaka.',
 'Validacija u Controller-u, business rules u Service-u: Validator proverava format i strukturu. Service proverava „email već postoji" (zahteva DB lookup) — to je business rule, ne format validacija. Ne mešaj ih u isti Assert.',
 'Custom constraints za kompleksnu validaciju: `#[Assert\\Callback]` metoda na DTO ili dedicated Constraint class. Koristi retko — većina slučajeva pokrivena je built-in constraints.',
 'Serializer groups omogućavaju različite validation skupine za create vs update: `#[Assert\\NotBlank(groups: ["create"])]` — password required samo pri kreiranju, ne pri update-u.',
 'Isti principi važe bez obzira na framework: input se validira na granici (Controller), business rules u Service, nikad samo u FE. Symfony i Express projekti ovde dele isti mentalni model.',
'`#[MapRequestPayload]` može automatski deserializovati i validirati DTO, ali i tada definiši jedinstven format greške kroz exception listener. Automatski 422 koji ima drugačiji body od ručno bačenog 422 pravi nepotreban conditional kod na frontendu.',
'Za nested payload koristi `#[Assert\\Valid]` na child DTO objektu i eksplicitne tipove kolekcija. Bez kaskadne validacije, spoljašnji DTO može proći dok stavke porudžbine imaju negativnu količinu ili nevalidan proizvod.',
 ],
 code: [
 {
 language: 'php',
 title: 'Assert constraints',
 code: `use Symfony\\Component\\Validator\\Constraints as Assert;

class CreateUserDto
{
 #[Assert\\NotBlank]
 #[Assert\\Email]
 public string $email;

 #[Assert\\NotBlank]
 #[Assert\\Length(min: 2, max: 100)]
 public string $name;

 #[Assert\\NotBlank]
 #[Assert\\Length(min: 8)]
 public string $password;
}`,
 },
 ],
 callouts: [
 {
 type: 'tip',
 title: 'Paralela Node ↔ Symfony',
 content:
 'Zod schema na Node = Assert constraints na Symfony. Service business rules = isti na oba stack-a.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Zašto BE validacija ako FE već validira?',
 options: [
 'Dupliranje je greška — samo FE',
 'Klijent može poslati bilo koji HTTP request',
 'Samo za SEO',
 'Zbog TypeScript-a',
 ],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'auth-security',
 track: 'developer',
 title: 'Auth i security',
 outcome:
 'Implementiraš register/login sa bcrypt, razlikuješ auth vs authz i poznaješ OWASP osnove.',
 difficulty: 'intermediate',
 whyMatters: [
 'Najčešći security failure kod nekoga u timu + AI.',
 'Homemade crypto je ne koristi — bcrypt/argon2.',
 'IDOR: user A ne vidi user B resurs.',
 ],
 sections: [
 {
 id: 'hashing',
 title: 'Hashing lozinke',
 paragraphs: [
 'Lozinke se NIKAD ne čuvaju u plain text-u u bazi. Ako baza curi, napadač dobija sve lozinke korisnika — i korisnici često reuse-uju lozinke na drugim sajtovima. Hash je jednosmerna funkcija: iz hash-a ne možeš dobiti lozinku, ali možeš proveriti da li plain text odgovara hash-u.',
 'bcrypt je industry standard za password hashing u Node i PHP ekosistemu. Automatski dodaje salt (random data) — dva ista password-a daju različite hash-eve. `bcrypt.hash(password, 12)` — broj 12 su cost rounds (2^12 iteracija). Veći broj = sporije = teže za brute force. 12 je minimum u projektima.',
 'argon2 je noviji algoritam (pobednik Password Hashing Competition) — još bolji, ali bcrypt je dovoljan za većinu slučajeva. Nikad MD5, SHA1, SHA256 bez salt-a — prebrzi za brute force sa rainbow tables.',
 'Login flow: pronađi usera po email-u, `bcrypt.compare(plainPassword, user.passwordHash)` — vraća boolean. Ako false, vrati generičku grešku „Invalid credentials" — ne otkrivaj da li email postoji (user enumeration attack).',
 'Nikad loguj lozinku — ni plain ni hash. Nikad šalji passwordHash u API response. Nikad uporedi lozinke sa `===` — uvek bcrypt.compare. Rotacija: ako sumnjaš na curenje, force password reset za sve korisnike.',
 'AI često generiše `crypto.createHash("sha256")` za lozinke — to je pogrešno. Uvek bcrypt ili argon2 biblioteka. Review svaki auth-related PR posebno pažljivo.',
'Cost parametar se ne bira zauvek: meri vreme hashovanja na produkcijskom hardveru i ciljaj razumnu latenciju, zatim periodično povećavaj cenu. Pri uspešnom login-u možeš rehash-ovati stariji hash novim parametrima bez prisilnog resetovanja svih lozinki.',
'Register i reset-password tok moraju tretirati token kao credential: generiši kriptografski nasumičnu vrednost, u bazi čuvaj njen hash, postavi kratak expiry i označi je iskorišćenom u istoj transakciji. Plain reset token u bazi pretvara DB leak u preuzimanje naloga.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'Register + login',
 code: `import bcrypt from 'bcrypt'

const SALT_ROUNDS = 12

async function register(email: string, password: string) {
 const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
 await userRepo.create({ email, passwordHash })
}

async function login(email: string, password: string) {
 const user = await userRepo.findByEmail(email)
 if (!user) return null // generička greška klijentu
 const ok = await bcrypt.compare(password, user.passwordHash)
 if (!ok) return null
 return user
}`,
 },
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Nikad homemade crypto',
 content:
 'Ne piši svoj hash algoritam. Ne koristi MD5/SHA za lozinke. bcrypt/argon2 su jedina opcija.',
 },
 ],
 },
 {
 id: 'authz',
 title: 'Auth vs Authz i IDOR',
 paragraphs: [
 'Authentication (authn) odgovara na pitanje „ko si ti?" — login sa email/password, JWT token, session cookie. Posle uspešne autentifikacije, server zna identitet korisnika (userId, role).',
 'Authorization (authz) odgovara na pitanje „šta smeš da radiš?" — role-based (admin vs user), ownership-based (samo svoj profil), permission-based (can_edit_billing). Autentifikovan korisnik bez autorizacije dobija 403 Forbidden, ne 401.',
 'JWT (JSON Web Token): server potpisuje payload `{ userId, role, exp }` sa secret-om. Klijent šalje `Authorization: Bearer <token>` na svaki zahtev. Server verifikuje potpis i expiry. JWT je stateless — server ne čuva session. Revocation zahteva blacklist ili kratki expiry + refresh token.',
 'Session-based auth: server čuva session u Redis/DB, klijent ima session ID u httpOnly cookie. Lakše revoke (obriši session), ali stateful. Za stefdev interne aplikacije, oba pristupa su validna — dogovor po projektu.',
 'IDOR (Insecure Direct Object Reference): najčešći authz bug. `GET /api/orders/5` — da li proveravaš da order 5 pripada ulogovanom korisniku? Ako samo proveravaš da order postoji, korisnik A menja ID u URL-u i vidi podatke korisnika B. Fix: u Service sloju `getOrder(orderId, currentUserId)` proverava ownership.',
 'Nikad uzimaj userId iz request body-ja za autorizaciju. Uvek iz verifikovanog JWT/session tokena. Body je kontrolisan od klijenta; token je potpisan od servera.',
'Autorizacija treba da bude default-deny. Nova ruta nije javna zato što je developer zaboravio middleware; javne rute se eksplicitno označavaju, a sve ostale prolaze autentifikaciju i policy proveru. U Symfony-u to može biti voter, u Express-u policy funkcija pozvana iz Service-a ili middleware-a.',
'Role nije uvek dovoljna: admin možda sme da čita sve naloge, ali ne i da menja billing drugog tenant-a. Kod multi-tenant sistema svaki Repository query nosi `tenantId` iz pouzdanog auth konteksta, tako da se izolacija ne oslanja samo na naknadni `if`.',
 ],
 mermaid: `sequenceDiagram
 participant U as User
 participant API
 participant S as Service
 U->>API: GET /orders/5 + JWT
 API->>API: Verify JWT → userId=1
 API->>S: getOrder(5, userId=1)
 S->>S: order.userId === 1?
 alt OK
 S-->>API: order DTO
 API-->>U: 200
 else Forbidden
 S-->>API: ForbiddenError
 API-->>U: 403
 end`,
 table: {
 headers: ['Scenario', 'Status', 'Poruka'],
 rows: [
 ['Nema token', '401', 'Unauthorized'],
 ['Token expired', '401', 'Unauthorized'],
 ['Valid token, tuđi resurs', '403', 'Forbidden'],
 ['Valid token, resurs ne postoji', '404', 'Not found'],
 ],
 },
 links: [
 { label: 'OWASP Top Ten', url: 'https://owasp.org/www-project-top-ten/' },
 ],
 },
 {
 id: 'owasp',
 title: 'OWASP osnove',
 paragraphs: [
 'OWASP Top Ten je lista najčešćih web security rizika — ne akademija, već praktičan checklist. Svaki stefdev developer treba da razume bar prvih pet pre nego što piše auth kod.',
 'A01 Broken Access Control: IDOR, missing ownership check, default deny nije primenjen. Fix: proveri autorizaciju u Service sloju za svaki endpoint koji pristupa resursu po ID-u.',
 'A02 Cryptographic Failures: plain text lozinke, slabi algoritmi, secrets u git-u. Fix: bcrypt, env vars, TLS na produkciji.',
 'A03 Injection: SQL injection (koristi ORM/parametrizovane queries — nikad string concatenation), NoSQL injection, command injection. Fix: prepared statements, input validacija, nikad `eval()` na user input.',
 'A07 XSS (Cross-Site Scripting): napadač ubacuje JS u stranicu koja se renderuje drugim korisnicima. Fix: escape output, Content-Security-Policy header, React default escape-uje JSX (ali pazi na `dangerouslySetInnerHTML`).',
 'Dodatno za API: CORS samo dozvoljeni origin-i (ne `*` sa credentials). Rate limit na login i sensitive endpoint-e. httpOnly + secure + SameSite cookies. Ne loguj JWT, passwords, PII. Security headers: X-Content-Type-Options, X-Frame-Options.',
'CSRF je bitan kada browser automatski šalje session cookie. SameSite pomaže, ali mutating zahtevi treba da koriste CSRF token ili proveru origin-a prema odabranom modelu. Bearer token u header-u ima drugačiji threat model, ali je osetljiv na XSS ako se čuva u localStorage-u.',
'Dependency security je deo aplikacione bezbednosti: zaključaj verzije lock fajlom, prati advisories i uklanjaj napuštene pakete. Update nije samo `npm audit fix --force`; pročitaj breaking changes, testiraj auth flow i ne uvodi major upgrade naslepo u security patch-u.',
 ],
 callouts: [
 {
 type: 'company-rule',
 title: 'Security review',
 content:
 'Svaki PR koji dira auth, permissions, ili user data zahteva pažljiv review. Ne merge-uj auth kod bez drugog para očiju.',
 },
 {
 type: 'ai-trap',
 title: 'AI security greške',
 content:
 'AI često hardcode-uje secrets, koristi SHA256 za lozinke, ili preskače ownership check. Proveri auth deo diff-a — login, ownership, da li secrets leak-uju.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Gde proveravaš ownership?',
 options: ['Samo React', 'Service sloj na backendu', 'CSS', 'DNS'],
 correctIndex: 1,
 },
 {
 question: 'Kako čuvaš lozinku?',
 options: ['Plain u DB', 'bcrypt hash', 'Base64', 'MD5'],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'errors-logging',
 track: 'developer',
 title: 'Errors i logging',
 outcome:
 'Razlikuješ domain errors od 500, standardni error JSON i structured logs.',
 difficulty: 'intermediate',
 whyMatters: [
 'Stack trace klijentu na prod je security risk.',
 'Structured logs sa request ID olakšavaju debug u produkciji.',
 'Logging ≠ analytics.',
 ],
 sections: [
 {
 id: 'errors',
 title: 'Error handling',
 paragraphs: [
 'Error handling u layered arhitekturi ima jasnu hijerarhiju. Domain errors (očekivane poslovne situacije) → poznati HTTP status + jasna poruka. Neočekivane greške (bug, DB down, network timeout) → log pun detalj server-side, klijent dobija generički 500.',
 'Domain error klase nasleđuju Error sa dodatnim `status` poljem: `ConflictError` (409), `NotFoundError` (404), `ForbiddenError` (403), `ValidationError` (422). Service baca domain error; Controller hvata sa `next(err)` ili global error handler mapira automatski.',
 'Ne hvataj sve greške generički i vraćaj 500 — gubiš informaciju za klijenta. `email already exists` treba 409, ne 500. Ali ne otkrivaj interne detalje: „Duplicate entry for key email_idx" → klijent vidi „Email already registered".',
 'Express pattern: try/catch u controller → `next(err)`. Global error middleware sa 4 parametra na kraju app-a. Symfony: exception listener/subscriber mapira exception class na HTTP response. Isti princip, različit mehanizam.',
 'Stack trace na produkciji: NIKAD u JSON response. U log — DA, sa requestId za korelaciju. Na development — možeš uključiti u response za debugging (NODE_ENV=development).',
 'Unhandled promise rejection u async controller-u: uvek try/catch ili express-async-errors wrapper. Tiho propadanje async handler-a je čest čest bug — request visi, klijent timeout-uje, nema loga.',
'Ne pretvaraj svaku bibliotekarsku grešku direktno u `AppError`. Na adapter granici prevedi poznate slučajeve: ORM unique violation u ConflictError, timeout eksternog servisa u privremenu ServiceUnavailable grešku. Nepoznata greška zadržava originalni `cause` da stack i root cause ne nestanu.',
'Globalni handler mora proveriti da li su headers već poslati i imati poslednji fallback. U Symfony-u subscriber treba da pusti framework da obradi greške koje ne poseduje; u Express-u error middleware mora biti registrovan posle ruta. Redosled je deo ispravnosti.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'Domain error klase',
 code: `export class AppError extends Error {
 constructor(
 message: string,
 public status: number,
 public code?: string
 ) {
 super(message)
 this.name = this.constructor.name
 }
}

export class NotFoundError extends AppError {
 constructor(message = 'Not found') {
 super(message, 404, 'NOT_FOUND')
 }
}

export class ConflictError extends AppError {
 constructor(message = 'Conflict') {
 super(message, 409, 'CONFLICT')
 }
}`,
 },
 ],
 table: {
 headers: ['Tip greške', 'Status', 'Klijent vidi', 'Log vidi'],
 rows: [
 ['Validation', '422', 'Field errors', 'requestId + details'],
 ['Not found', '404', 'Not found', 'requestId'],
 ['Conflict', '409', 'Conflict message', 'requestId'],
 ['Unexpected', '500', 'Internal error', 'Full stack + requestId'],
 ],
 },
 },
 {
 id: 'logging',
 title: 'Logging',
 paragraphs: [
 'Logging je za developere i ops — ne za product analytics. Razlikuj: log = debug i incident response; analytics = user behavior i funnel (Mixpanel, GA). Ne koristi console.log za analytics evente.',
 'Log nivoi: `debug` (detalji za development), `info` (normalan tok — request completed), `warn` (neočekivano ali handled), `error` (nešto fail-ovalo). Na produkciji: info i iznad. Debug samo u development.',
 'Structured logging (JSON format) umesto plain text: `{ "level": "error", "msg": "Payment failed", "requestId": "abc-123", "userId": 42, "durationMs": 150 }`. Log agregatori (Datadog, ELK, CloudWatch) mogu filtrirati i pretraživati JSON polja. Plain text „Payment failed" je neupotrebljiv na 50 servera.',
 'Request ID: generiši UUID u prvom middleware-u (`X-Request-Id` header — koristi postojeći od load balancera ili generiši novi). Prosleđuj kroz sve logove, service pozive, i external API calls. Kada korisnik prijavi bug u 14:32, nađeš sve logove za taj request.',
 'Šta NE logovati: passwords, JWT tokeni, API keys, credit card brojevi, PII bez poslovne potrebe. GDPR i security — log curenje je incident. Maskiraj: `email: "a***@example.com"`.',
 'Performance logging: `durationMs` za svaki request (middleware na kraju). Spori endpoint-i (>500ms) loguj sa `warn`. DB query logging u development — ne na produkciji (previše noise).',
'Loguj događaj jednom na sloju koji ima dovoljno konteksta. Ako Repository, Service i Controller loguju isti exception, dobijaš tri error zapisa za jedan incident i lažne alarme. Niži sloj dodaje context ili rethrow sa `cause`, globalna granica emituje konačni error log.',
'Korelacija ne staje na request ID-u: background job nosi `correlationId` originalnog zahteva, a odlazni HTTP poziv šalje trace header. Tako registraciju, enqueue welcome poruke i worker grešku možeš pratiti kao jedan tok iako se izvršavaju u različitim procesima.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'Request ID middleware',
 code: `import { randomUUID } from 'crypto'
import { Request, Response, NextFunction } from 'express'

declare global {
 namespace Express {
 interface Request {
 requestId: string
 }
 }
}

export function requestId(req: Request, res: Response, next: NextFunction) {
 req.requestId = (req.headers['x-request-id'] as string) ?? randomUUID()
 res.setHeader('x-request-id', req.requestId)
 next()
}`,
 },
 {
 language: 'typescript',
 title: 'Structured log primer',
 code: `logger.info({
 requestId: req.requestId,
 method: req.method,
 path: req.path,
 statusCode: res.statusCode,
 durationMs: Date.now() - startTime,
 userId: req.user?.id,
})`,
 },
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Ne loguj secrets',
 content:
 'Jedan log sa JWT ili password-om u produkciji = security incident. Review log statements u auth PR-ovima.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Šta NE ide u log?',
 options: ['requestId', 'JWT token', 'durationMs', 'route path'],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'transactions',
 track: 'developer',
 title: 'Transakcije',
 outcome:
 'Koristiš transakcije za Order + inventory + payment — commit/rollback bez network u transakciji.',
 difficulty: 'intermediate',
 whyMatters: [
 'Bez transakcije partial update ruši konzistentnost podataka.',
 'Držanje transakcije tokom payment API poziva = lock i timeout.',
 'AI često zaboravi transakciju na multi-table update.',
 ],
 sections: [
 {
 id: 'concept',
 title: 'BEGIN, COMMIT, ROLLBACK',
 paragraphs: [
 'Transakcija je grupa DB operacija koje se izvršavaju kao jedna celina: sve uspe ili ništa (atomicity). Ako kreiraš order i smanjuješ inventory, a payment fail-uje — order i inventory moraju biti rollback-ovani. Bez transakcije, imaš order bez plaćanja ili negativan inventory.',
 'SQL nivo: `START TRANSACTION` (ili `BEGIN`), operacije, `COMMIT` ako sve OK, `ROLLBACK` ako bilo šta fail-uje. MySQL InnoDB podržava transakcije. MyISAM ne — uvek InnoDB u projektima.',
 'ORM nivo: Sequelize `sequelize.transaction(async (t) => { ... })` — automatski commit na kraju callback-a, rollback ako exception. Doctrine `EntityManager->beginTransaction()`, `commit()`, `rollback()`. Preferiraj ORM API — manje grešaka od raw SQL.',
 'Sve operacije unutar transakcije moraju koristiti isti transaction objekat: `Order.create({ ... }, { transaction: t })`, `Inventory.decrement({ transaction: t })`. Zaboravljen transaction parametar = operacija van transakcije = data corruption.',
 'Isolation levels (READ COMMITTED, REPEATABLE READ) kontrolišu kako concurrent transakcije vide promene jedna druge. Default MySQL REPEATABLE READ je OK za većinu slučajeva. Ne menjaj bez razumevanja — phantom reads i deadlocks su realni.',
 'Deadlock: dve transakcije čekaju jedna na drugu. MySQL ubija jednu (rollback). Kod mora biti spreman za retry na deadlock error. Drži transakcije kratke da minimizuješ deadlock verovatnoću.',
'Concurrency invariant mora biti izražen u samom write-u kada je moguće. `UPDATE inventory SET qty = qty - 1 WHERE id = ? AND qty > 0` pa provera affected rows često je sigurnija od odvojenog SELECT-a i UPDATE-a; zaključavanje i uslov zajedno sprečavaju oversell.',
'Retry transakcije obuhvata celu callback funkciju i koristi ograničen broj pokušaja sa jitter-om. Callback zato ne sme imati spoljne side effect-e: ako retry ponovo pošalje email ili naplati karticu, DB će biti konzistentan, ali korisnik neće.',
 ],
 code: [
 {
 language: 'sql',
 title: 'SQL transakcija',
 code: `START TRANSACTION;
UPDATE inventory SET qty = qty - 1 WHERE product_id = 10 AND qty >= 1;
INSERT INTO orders (user_id, product_id) VALUES (1, 10);
-- ako payment fail:
ROLLBACK;
-- ako sve OK:
COMMIT;`,
 },
 {
 language: 'typescript',
 title: 'Sequelize transaction',
 code: `await sequelize.transaction(async (t) => {
 const inventory = await Inventory.findOne({
 where: { productId: 10 },
 lock: t.LOCK.UPDATE,
 transaction: t,
 })
 if (!inventory || inventory.qty < 1) {
 throw new ConflictError('Out of stock')
 }
 await inventory.decrement('qty', { transaction: t })
 const order = await Order.create(
 { userId: 1, productId: 10 },
 { transaction: t }
 )
 return order
})`,
 },
 ],
 mermaid: `sequenceDiagram
 participant S as Service
 participant DB as Database
 S->>DB: BEGIN
 S->>DB: UPDATE inventory
 S->>DB: INSERT order
 alt Success
 S->>DB: COMMIT
 else Error
 S->>DB: ROLLBACK
 end`,
 },
 {
 id: 'rules',
 title: 'Pravila',
 paragraphs: [
 'Pravilo #1: NE drži otvorenu transakciju tokom external API poziva (Stripe, PayPal, email servis). Mrežni poziv može trajati sekunde — DB lock-ovi blokiraju druge request-e → timeout, deadlock, loše UX.',
 'Pattern za payment: 1) U transakciji — rezerviši inventory, kreiraj order sa statusom PENDING. 2) COMMIT. 3) Pozovi Stripe API van transakcije. 4) Ako Stripe uspe — UPDATE order status PAID (nova kratka transakcija). 5) Ako Stripe fail — compensating transaction (vrati inventory, cancel order).',
 'Idempotency key na payment: `Idempotency-Key: uuid` header na Stripe poziv — dupli retry ne naplaćuje dva puta. Isti princip za bilo koji external mutation API.',
 'Saga pattern za kompleksne distributed transakcije: svaki korak ima compensating action. Order → Payment → Shipment. Ako Shipment fail, compensiraj Payment (refund) i Order (cancel). Van scope-a za , ali znaj da postoji.',
 'Read operacije ne trebaju transakciju (osim ako ne radiš repeatable read report). Ne wrap-uj `SELECT` u transakciju bez razloga — nepotreban lock overhead.',
 'AI često generiše multi-table update bez transakcije. U review-u, svaki PR koji dira više tabela u jednom flow-u — proveri da li je wrapped u transaction.',
'Outbox pattern rešava jaz između DB commit-a i enqueue operacije: u istoj transakciji upiši domain promenu i `outbox_events` red, a poseban publisher ga pouzdano šalje u queue. Bez outbox-a, proces može pasti posle COMMIT-a a pre enqueue-a i događaj će zauvek nestati.',
'Webhook handler tretiraj kao ponovljiv ulaz u stanje: sačuvaj provider event ID pod UNIQUE constraint-om, proveri trenutni status i izvrši samo dozvoljen prelaz. Time dupli Stripe webhook ili retry ne proizvodi dupli refund niti dvostruku rezervaciju.',
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Duga transakcija',
 content: 'Duga transakcija = lock na redove = drugi request-i čekaju = timeout. Drži transakcije ispod 100ms gde je moguće.',
 },
 {
 type: 'tip',
 title: 'Compensating transaction',
 content:
 'Umesto jedne duge transakcije sa Stripe-om unutra, razdvoji: DB transakcija → commit → external API → update status ili rollback kompenzacijom.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Zašto ne payment API unutar DB transakcije?',
 options: [
 'Payment ne radi sa SQL',
 'Mrežni poziv drži lock predugo',
 'Samo zbog TypeScript-a',
 'Zbog React-a',
 ],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'background-jobs',
 track: 'developer',
 title: 'Background jobs',
 outcome:
 'Razumeš producer → queue → worker, retry i idempotency — Bull/Redis, Symfony Messenger.',
 difficulty: 'intermediate',
 whyMatters: [
 'Email u HTTP requestu = timeout i loše UX.',
 'Retry bez idempotency = dupli email.',
 'Cron zahteva idempotent design.',
 ],
 sections: [
 {
 id: 'queue',
 title: 'Queue pattern',
 paragraphs: [
 'Background job je zadatak koji se izvršava van HTTP request lifecycle-a. Korisnik ne čeka da se email pošalje, PDF generiše, ili slika resize-uje — API odmah vraća odgovor, job se procesira u pozadini.',
 'Arhitektura: Producer (API handler) enqueue-uje job u queue → Redis/Bull čuva job → Worker proces uzima job iz queue-a i izvršava → success (job done) ili fail (retry sa backoff). Worker je odvojen Node/PHP proces — može biti isti codebase, drugi entry point.',
 'Zašto Redis: brz in-memory store, podržava list/stream strukture, persistence opciono. Bull/BullMQ su Node biblioteke za Redis queue sa built-in retry, delay, priority, i dashboard (Bull Board). Symfony Messenger koristi Redis ili Doctrine transport.',
 'Enqueue u Service sloju, ne u Controller-u direktno: `await emailQueue.add("welcome", { userId, email })` posle uspešne registracije. Controller ne zna da postoji queue — Service odlučuje da li je operacija sync ili async.',
 'Retry sa exponential backoff: prvi fail → retry za 5s, drugi → 30s, treći → 2min. Posle N pokušaja → dead letter queue (DLQ) za manual review. Ne retry-uj zauvek — beskonačan retry zagušuje queue.',
 'Monitoring: broj job-ova u queue-u, processing time, fail rate. Alert ako queue raste (worker down) ili DLQ nije prazan. PRojekti sa email/notifikacijama moraju imati bar osnovni monitoring.',
'Payload job-a treba da bude mali i stabilan: šalji `userId` i verziju poruke, ne ceo User objekat koji može zastareti ili sadržati PII. Worker učitava aktuelne podatke i eksplicitno odlučuje šta radi ako je resurs obrisan.',
'Concurrency i backpressure su operativne odluke. Deset worker-a može ubrzati slanje email-a, ali i preplaviti provider ili DB pool. Postavi concurrency prema downstream limitima, uvedi rate limiter i meri starost najstarijeg job-a, ne samo dužinu reda.',
 ],
 mermaid: `flowchart LR
 API[HTTP API] -->|enqueue| Q[Redis Queue]
 Q --> W[Worker]
 W --> Email[Email API]
 W -->|fail retry| Q
 W -->|max retries| DLQ[Dead Letter Queue]`,
 code: [
 {
 language: 'typescript',
 title: 'Bull enqueue',
 code: `import Queue from 'bull'
const emailQueue = new Queue('email', process.env.REDIS_URL)

// u service nakon registracije:
await emailQueue.add('welcome', { userId: user.id, email: user.email }, {
 attempts: 3,
 backoff: { type: 'exponential', delay: 5000 },
 removeOnComplete: true,
})

// worker (odvojen proces):
emailQueue.process('welcome', async (job) => {
 await sendWelcomeEmail(job.data.email)
})`,
 },
 ],
 table: {
 headers: ['Operacija', 'Sync ili async', 'Razlog'],
 rows: [
 ['CRUD response', 'Sync', 'Korisnik čeka rezultat'],
 ['Welcome email', 'Async', 'Sporo, nije kritično za response'],
 ['PDF generisanje', 'Async', 'CPU intensive'],
 ['Payment', 'Sync*', 'Korisnik mora znati odmah (*ili webhook)'],
 ['Image resize', 'Async', 'Sporo, veliki fajl'],
 ],
 },
 },
 {
 id: 'idempotency',
 title: 'Idempotency i cron',
 paragraphs: [
 'Idempotency znači: isti job enqueue-ovan više puta daje isti efekat kao jednom. Bez idempotency, retry šalje dupli welcome email — korisnik dobija 3 ista maila i gubi poverenje.',
 'Job ID pattern: `welcome:${userId}` — Bull opcija `jobId` sprečava duplikat u queue-u. Pre slanja email-a, proveri u DB `email_sent_at` flag — ako postoji, skip. Dvostruka zaštita.',
 'Cron jobovi (scheduled tasks): `0 8 * * *` (svaki dan u 8h) pokreće report generation. Cron mora biti idempotent: ako se pokrene dva puta (server restart, clock skew), ne šalji dupli report. Koristi DB flag `last_report_date` ili distributed lock (Redis SETNX).',
 'Timezone: eksplicitno postavi `Europe/Belgrade` — ne oslanjaj se na server UTC. „Svaki dan u 8h" znači 8h po lokalnom vremenu korisnika/biznisa, ne UTC midnight.',
 'Symfony Messenger: `#[AsMessageHandler]` na handler klasi, `MessageBusInterface->dispatch($message)` u Service-u. Transport konfiguracija u `messenger.yaml` — Redis za async, sync za test.',
 'Dead letter queue (DLQ): job-ovi koji fail-uju posle svih retry-a idu u DLQ. Ops tim pregleda, fix-uje root cause, re-queue-uje ili discard-uje. Ne ignoriši DLQ — to su izgubljene porudžbine i email-ovi.',
'Nisu sve greške retryable. Timeout i HTTP 503 obično jesu; nevalidna email adresa ili nepostojeći template neće postati ispravni posle pet pokušaja. Klasifikuj grešku, retry-uj samo privremene kvarove, a trajne odmah pošalji u failure transport sa jasnim razlogom.',
'Idempotency flag se upisuje pažljivo: ako prvo označiš email kao poslat pa provider padne, poruka se gubi; ako prvo pošalješ pa proces padne pre flag-a, retry šalje duplikat. Za jače garancije koristi provider idempotency key ili transactional outbox i prihvati eksplicitno definisanu at-least-once semantiku.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'Idempotent email job',
 code: `// Enqueue sa fiksnim jobId
await emailQueue.add('welcome', { userId: user.id }, {
 jobId: \`welcome:\${user.id}\`,
})

// U worker-u — provera pre slanja
emailQueue.process('welcome', async (job) => {
 const user = await userRepo.findById(job.data.userId)
 if (user.welcomeEmailSentAt) return // već poslato
 await sendWelcomeEmail(user.email)
 await userRepo.update(user.id, { welcomeEmailSentAt: new Date() })
})`,
 },
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Retry bez idempotency',
 content:
 'Svaki job koji se retry-uje MORA biti idempotent. Inače dupli email, dupla naplata, dupli SMS.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Zašto email van HTTP requesta?',
 options: [
 'Email je spor za DNS',
 'Izbegava timeout i oslobađa user response',
 'Samo zbog PHP',
 'Zbog HTML-a',
 ],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'environment',
 track: 'developer',
 title: 'Environment',
 outcome:
 'Razlikuješ dev/test/staging/prod, .env vs .env.example i feature flags.',
 difficulty: 'beginner',
 whyMatters: [
 'Pogrešan env na prod je incident.',
 '.env.example dokumentuje potrebne varijable bez secrets.',
 'Feature flags omogućuju gradual rollout.',
 ],
 sections: [
 {
 id: 'envs',
 title: 'Okruženja',
 paragraphs: [
 'Softver se razvija i testira u više okruženja — svako ima svoju svrhu, config, i podatke. Mešanje okruženja (npr. lokalni dev sa prod bazom) je najbrži put do incidenta i potencijalnog GDPR problema.',
 'Development (dev): tvoja lokalna mašina. Hot reload, debug logovi, seed podaci, `.env` sa lokalnim credentials. Možeš restartovati, brisati DB, eksperimentisati. Nikad pravi user podaci u dev bazi.',
 'Test: CI server pokreće automatske testove. In-memory DB ili Docker MySQL container koji se kreira i uništava po test run-u. `NODE_ENV=test`. Deterministički — isti input, isti output, svaki put.',
 'Staging: kopija produkcijske konfiguracije na serveru. Test podaci ili anonymized prod snapshot. Koristi se za QA, demo klijentu, i finalnu proveru pre release-a. Ponaša se kao prod (TLS, real email sandbox, Stripe test mode).',
 'Production (prod): pravi korisnici, pravi podaci, pravi novac. Strict security, monitoring, backup, no debug mode. Deploy samo kroz CI/CD pipeline sa approve-om — nikad ručno sa laptopa (osim emergency sa post-mortem).',
 'Pravilo: nikad ne koristi prod DATABASE_URL u lokalnom `.env`. Ako moraš debugovati prod bug, koristi read-only replica ili staging sa anonymized podacima. Jedan `DELETE` na prod bazi bez `WHERE` = karijerni incident.',
'Konfiguraciju validiraj pri boot-u, pre nego što server počne da prima zahteve. Zod schema u Node-u ili Symfony env processor proverava da URL postoji, port je broj i enum ima dozvoljenu vrednost. Fail-fast sa imenom varijable je bezbedniji od nasumičnog 500 tek kada prvi korisnik pogodi rutu.',
'Build-time i runtime konfiguracija nisu isto. Vite promenljive završavaju u browser bundle-u i zato nikad nisu secret; backend env ostaje na serveru. Naziv sa `VITE_` ili `NEXT_PUBLIC_` je praktično objavljivanje vrednosti svakome ko otvori DevTools.',
 ],
 code: [
 {
 language: 'text',
 title: '.env.example',
 code: `# Kopiraj u .env i popuni vrednosti
DATABASE_URL=mysql://user:pass@localhost:3306/app_dev
REDIS_URL=redis://localhost:6379
JWT_SECRET=change-me-min-32-chars
NODE_ENV=development
PORT=3000

# Opciono
FEATURE_NEW_DASHBOARD=false
STRIPE_SECRET_KEY=sk_test_...
LOG_LEVEL=debug`,
 },
 ],
 table: {
 headers: ['Okruženje', 'Podaci', 'Deploy', 'Debug'],
 rows: [
 ['dev', 'Seed/fake', 'Lokalno', 'Uključen'],
 ['test', 'In-memory/Docker', 'CI auto', 'Isključen'],
 ['staging', 'Test/anonymized', 'CI + approve', 'Ograničen'],
 ['prod', 'Pravi', 'CI + approve', 'Isključen'],
 ],
 },
 callouts: [
 {
 type: 'warning',
 title: 'Prod DB na laptopu',
 content:
 'Nikad. Jedan pogrešan migrate, jedan bug u seed skripti, jedan rm -rf na pogrešnoj konekciji = katastrofa.',
 },
 ],
 },
 {
 id: 'flags',
 title: 'Feature flags',
 paragraphs: [
 'Feature flag je mehanizam za uključivanje/isključivanje funkcionalnosti bez deploy-a novog koda. Env var `FEATURE_NEW_DASHBOARD=true` ili dedicated servis (LaunchDarkly, Unleash) za kompleksnije slučajeve.',
 'Koristi se za: gradual rollout (10% korisnika vidi novi dashboard), A/B test, kill switch (novi feature pravi probleme — isključi flag umesto emergency deploy-a), i development in progress (merge u main ali flag off do završetka).',
 'Implementacija: u kodu `if (process.env.FEATURE_NEW_DASHBOARD === "true") { ... }` ili config modul koji čita env pri boot-u. Na FE: env var u build time (Vite `import.meta.env`) ili API endpoint koji vraća active flags.',
 'Flag-ovi moraju imati default vrednost (obično `false`) — ako env var nedostaje, feature je off. Dokumentuj sve flag-ove u `.env.example`. Ukloni flag i dead code posle potpunog rollout-a — ne ostavljaj 20 flag-ova zauvek.',
 'Feature flag ≠ environment. Environment određuje infra (koja baza, koji API key). Flag određuje behavior unutar istog environment-a. Možeš imati `FEATURE_X=true` na staging-u za test i `false` na prod-u dok nisi spreman.',
 'Kill switch scenario: novi payment flow ima bug u produkciji. Umesto rollback deploy-a (sporo, rizično), postavi `FEATURE_NEW_PAYMENT=false` u env, restartuj server — stari flow se vraća za 30 sekundi. Ovo spašava noći i vikende.',
'Flag evaluacija mora biti konzistentna unutar jednog zahteva. Ako servis proveri flag dva puta dok se rollout menja, može započeti novi flow a završiti stari. Izračunaj snapshot flagova na ulazu i prosledi odluku kroz kontekst operacije.',
'Svaki flag treba vlasnika, datum uklanjanja i metriku uspeha. Permission nije feature flag: trajno pravo pristupa pripada authorization modelu, dok je flag privremeni rollout mehanizam. Mešanje ova dva koncepta ostavlja napuštene grane koje je teško bezbedno ukloniti.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'Feature flag helper',
 code: `const flags = {
 newDashboard: process.env.FEATURE_NEW_DASHBOARD === 'true',
 betaApi: process.env.FEATURE_BETA_API === 'true',
}

export function isEnabled(flag: keyof typeof flags): boolean {
 return flags[flag] ?? false
}

// u service:
if (isEnabled('newDashboard')) {
 return this.newDashboardService.getData(userId)
}
return this.legacyDashboardService.getData(userId)`,
 },
 ],
 callouts: [
 {
 type: 'tip',
 title: 'Čisti posle rollout-a',
 content:
 'Kada je feature 100% aktivan, ukloni flag i dead code u sledećem PR-u. Akumulirani flag-ovi su tech debt.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Šta ide u git?',
 options: ['.env sa secrets', '.env.example', 'prod DATABASE_URL', 'JWT_SECRET u kodu'],
 correctIndex: 1,
 },
 ],
 },
]
