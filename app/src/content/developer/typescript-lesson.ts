import type { Lesson } from '../../types/lesson'

export const typescriptLesson: Lesson = {
 slug: 'typescript',
 track: 'developer',
 title: 'TypeScript',
 outcome:
 'Razumeš da je TS = JS + tipovi, pišeš interface za DTO, čitaš strict TS i porediš JS/TS side-by-side.',
 difficulty: 'intermediate',
 whyMatters: [
 'Stack je TypeScript — any everywhere gubi prednosti.',
 'DTO tipovi sprečavaju slanje pogrešnih polja na API.',
 'strict mode hvata bugove pre runtime-a.',
 ],
 sections: [
 {
 id: 'ts-is-js',
 title: 'TypeScript = JavaScript + tipovi (stvarno)',
 paragraphs: [
 'Najvažna stvar koju treba da internalizuješ: **TypeScript nije novi jezik**. Sve što znaš iz JavaScript-a radi u TypeScript-u — `const`, `async/await`, `map`, `fetch`, klase, modules. TS samo dodaje **tipove** koje kompajler proverava pre nego što kod stigne u browser ili na Node.',
 'Kada kompajliraš TS (`tsc` ili Vite), **tipovi se brišu** — output je običan JavaScript. U runtime-u nema `interface User` — to postoji samo dok developuješ. Zato TS **ne zameni** validaciju na serveru (Zod na BE) — tipovi FE ne garantuju šta stvarno stigne iz API-ja.',
 'Fajl ekstenzije: `.ts` za logiku, `.tsx` za React (JSX + TS). Isti projekat, isti import/export, isti package.json — samo sa tipovima u kodu.',
 'Zašto onda TS? Jer hvata greške **dok kucaš**: poziv funkcije sa pogrešnim brojem argumentata, pristup polju koje ne postoji na objektu, `null` bez provere, pogrešan tip u props. Manje „undefined is not a function" u produkciji.',
 'Mentalni model: pišeš JS kao i uvek, dodaješ **anotacije** gde pomažu — parametri funkcije, return tipovi, interface za objekte. Ne moraš tipizirati svaku lokalnu varijablu — TS često inferuje (`const x = 5` zna da je number).',
 'Ako nešto radi u JS, radi u TS. Ako TS „neće proći build", obično je to **stvarni bug** koji bi pukao u runtime-u — popravi kod, ne isključi strict.',
'TypeScript proverava jedan statički model programa, ne sve moguće runtime uslove. Može dokazati da funkciji prosleđuješ `number`, ali ne da API iza URL-a danas vraća obećani shape. Granice sa mrežom, bazom i user input-om zato i dalje zahtevaju validaciju i testove.',
'Najbolji tipovi opisuju dozvoljena stanja precizno. Umesto tri boolean polja koja mogu napraviti nemoguću kombinaciju, union može modelovati `loading`, `success` i `error` kao odvojene varijante. Kompajler tada pomaže pri svakoj izmeni flow-a.',
 ],
 callouts: [
 {
 type: 'tip',
 title: 'Pravilo jedne ruke',
 content:
 'Sve iz JS lekcije važi. TS = isti kod + `: tip` i `interface`. Nema magije.',
 },
 ],
 videos: [
 {
 youtubeId: '30LWjhZzg50',
 title: 'Learn TypeScript — Full Tutorial (freeCodeCamp)',
 },
 ],
 links: [
 {
 label: 'TypeScript Handbook',
 url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
 },
 ],
 },
 {
 id: 'js-vs-ts-vars',
 title: 'JS vs TS — varijable i funkcije',
 paragraphs: [
 'U JS parametri funkcije nemaju tip — možeš proslediti bilo šta. TS forsira da definišeš šta funkcija očekuje. To je razlika koja najčešće hvata bugove na granici FE/BE (API pozivi).',
 'Return tip na funkciji dokumentuje šta vraćaš — posebno korisno za async (`Promise<User>`). Bez return tipa, TS inferuje; sa eksplicitnim tipom, greška ako slučajno vratiš pogrešan oblik.',
 'Optional parametri: `name?: string` znači argument može nedostajati. Default vrednosti rade isto kao u JS: `function greet(name = \'world\')`.',
 'Union tipovi: `string | number` — vrednost može biti jedno ili drugo. Moras suziti tip pre upotrebe (narrowing) — `if (typeof x === \'string\')`.',
'Inference je posebno jak za povratne vrednosti i callback-e, ali javne funkcije često imaju korist od eksplicitnog return tipa. On sprečava da slučajni dodatni shape postane deo API-ja modula samo zato što ga je implementacija trenutno vratila.',
'Overload-i postoje za funkcije sa nekoliko jasnih kombinacija ulaza i izlaza, ali često je union ili options objekat čitljiviji. Ne koristi kompleksan type trick da sakrije nejasan runtime contract.',
'Narrowing može koristiti `typeof`, `instanceof`, proveru polja ili user-defined type guard. Posle provere TS pamti uži tip u toj grani, pa cast nije potreban.',
 ],
 code: [
 {
 language: 'javascript',
 title: 'JavaScript — bez tipova',
 code: `function add(a, b) {
 return a + b
}

add(1, 2)        // 3
add('1', '2')    // '12' — JS dozvoljava, možda nije namera
add(1)           // NaN — nema upozorenja pri build-u

function getUser(id) {
 return fetch('/api/users/' + id).then(r => r.json())
}
// Ne znaš šta getUser vraća dok ne otvoriš API docs`,
 },
 {
 language: 'typescript',
 title: 'TypeScript — isti kod + tipovi',
 code: `function add(a: number, b: number): number {
 return a + b
}

add(1, 2)        // OK
add('1', '2')    // GREŠKA pri kompajliranju — string nije number
add(1)           // GREŠKA — nedostaje argument

interface User {
 id: number
 email: string
 name: string
}

async function getUser(id: number): Promise<User> {
 const res = await fetch('/api/users/' + id)
 if (!res.ok) throw new Error('Failed')
 return res.json() as User
}
// Kompajler zna: getUser vraća Promise<User>`,
 },
 ],
 },
 {
 id: 'js-vs-ts-objects',
 title: 'JS vs TS — objekti, interface i type',
 paragraphs: [
 'U JS objekat može imati bilo koja polja — dodaš `user.foo` i niko ne protestuje dok ne pukne u runtime-u. TS `interface User` definiše **ugovor**: koja polja postoje i koji tip.',
 'Optional polje `email?: string` — može biti string ili undefined. Readonly `readonly id: number` — ne smeš reassign posle kreiranja objekta (korisno za DTO).',
 '`interface` vs `type`: za objekte obično `interface User { ... }`. Za union diskretnih vrednosti `type Status = \'pending\' | \'done\'`. Oba su česta — ne paranoično biraj, bitan je konzistentan stil u repou.',
 'Index signature retko: `Record<string, string>` za mapu string→string. Za API errors `details?: Record<string, string>`.',
 'Extends: `interface AdminUser extends User { role: \'admin\' }` — dodaje polja na postojeći interface. Isto kao class extends ali za tipove.',
'Structural typing znači da vrednost odgovara interface-u ako ima potrebna polja, bez eksplicitnog `implements`. To olakšava plain DTO objekte, ali i znači da naziv tipa sam po sebi ne pravi runtime ili nominalnu zaštitu.',
'Discriminated union koristi zajedničko literal polje, na primer `kind: "card" | "bank"`, pa switch može iscrpno obraditi svaku varijantu. Default grana sa `never` proverom čini da nova varijanta izazove compile error dok je ne podržiš.',
 ],
 code: [
 {
 language: 'javascript',
 title: 'JavaScript — objekti',
 code: `const user = {
 id: 1,
 email: 'ana@example.com',
 name: 'Ana',
}

console.log(user.emial)  // undefined — typo, JS ne upozori
user.passwordHash = 'leak' // JS dozvoljava dodavanje polja`,
 },
 {
 language: 'typescript',
 title: 'TypeScript — interface',
 code: `interface User {
 id: number
 email: string
 name: string
 createdAt: string
}

const user: User = {
 id: 1,
 email: 'ana@example.com',
 name: 'Ana',
 createdAt: '2024-01-01',
}

console.log(user.emial)  // GREŠKA — Property 'emial' does not exist
// user.passwordHash = 'x' // GREŠKA — Property does not exist on User

type OrderStatus = 'pending' | 'paid' | 'cancelled'

interface Order {
 id: number
 status: OrderStatus
 total: number
}`,
 },
 ],
 table: {
 headers: ['Konstrukcija', 'Primer', 'Kada'],
 rows: [
 ['interface', 'interface User { id: number }', 'Objekti, DTO, props'],
 ['type union', 'type Role = "admin" | "user"', 'Diskretne vrednosti'],
 ['optional', 'email?: string', 'Polje može nedostajati'],
 ['readonly', 'readonly id: number', 'Ne menja se posle kreiranja'],
 ['generics', 'Promise<User[]>', 'Reusable tipovi'],
 ],
 },
 },
 {
 id: 'js-vs-ts-arrays',
 title: 'JS vs TS — nizovi i array metode',
 paragraphs: [
 'U JS `.map()` vraća niz — ali TS zna tip elementa ako niz je tipiziran. `users.map(u => u.name)` — ako `users` je `User[]`, `u` je automatski `User`.',
 'Filter i reduce čuvaju tipove bolje nego ručna petlja — i u JS i u TS. TS dodatno proverava da callback vraća boolean u filter.',
 'Readonly niz `readonly User[]` ili `ReadonlyArray<User>` — ne smeš push/pop na prop koji parent prosleđuje kao immutable.',
 'Tuple `[string, number]` — niz fiksne dužine sa tipovima po poziciji. Retko u API kodu; često za `useState` hook tuple return.',
'`filter(Boolean)` ne sužava svaki union onako kako očekuješ. Kada uklanjaš null vrednosti, napiši type predicate poput `(user): user is User => user !== null`, da rezultat postane `User[]` bez cast-a.',
'`reduce` često dobije lošu inferenciju iz praznog `{}` initial value-a. Daj generički accumulator tip ili eksplicitno tipiziran initial value, tako da pristup dinamičkim ključevima ostane proverljiv.',
'Array metode ne menjaju runtime cenu. Čitljiv lanac je dobar default, ali više prolaza kroz veoma veliki niz može zahtevati jednu petlju nakon merenja; tipovi ne zamenjuju performance profil.',
 ],
 code: [
 {
 language: 'javascript',
 title: 'JavaScript — map bez tipa',
 code: `const users = await fetch('/api/users').then(r => r.json())

const names = users.map(u => u.name)
// Ako API vrati pogrešan shape, names može biti pun undefined-a`,
 },
 {
 language: 'typescript',
 title: 'TypeScript — tipiziran niz',
 code: `interface User { id: number; name: string; email: string }

async function fetchUsers(): Promise<User[]> {
 const res = await fetch('/api/users')
 if (!res.ok) throw new Error('Failed')
 return res.json()
}

const users = await fetchUsers()
const names: string[] = users.map(u => u.name)
// u.name — TS zna da je string; u.foo — greška`,
 },
 ],
 },
 {
 id: 'js-vs-ts-async',
 title: 'JS vs TS — async/await i null',
 paragraphs: [
 'Najčešći production bug u JS: `Cannot read properties of undefined`. TS sa `strictNullChecks` forsira da eksplicitno rukuješ `null` i `undefined`.',
 'U JS `if (user)` je dovoljno. U TS sa strict, `User | null` zahteva narrowing pre `user.email`.',
 'Optional chaining `user?.address?.city` radi u JS i TS — vraća undefined umesto throw. Nullish coalescing `value ?? default` — samo za null/undefined, ne za 0 ili "".',
 'Async funkcija uvek vraća Promise — TS to inferuje. Eksplicitno `Promise<User | null>` kada getById može ne naći red.',
'Catch promenljiva je u strict projektu često `unknown`. Pre čitanja `message` proveri `error instanceof Error`, ili koristi helper koji normalizuje nepoznatu grešku. `catch (error: any)` uklanja baš zaštitu koja je na error granici najpotrebnija.',
'Promise rejection nije deo generičkog tipa `Promise<T>`; TypeScript ne garantuje koju grešku async funkcija baca. Dokumentuj stabilne error kategorije i testiraj ih, umesto da pozivalac pretpostavi klasu samo iz return tipa.',
'Za paralelne rezultate `Promise.all` čuva tuple tipove kada je ulaz tuple, posebno uz `as const`. To omogućava da svaki rezultat zadrži svoj tip bez širokog union-a.',
 ],
 code: [
 {
 language: 'javascript',
 title: 'JavaScript — null problem',
 code: `async function findUser(id) {
 const user = await db.findById(id)
 return user.email  // crash ako user je null
}`,
 },
 {
 language: 'typescript',
 title: 'TypeScript — null safety',
 code: `async function findUser(id: number): Promise<string | null> {
 const user = await db.findById(id)
 if (!user) return null
 return user.email
}

// Ili optional chaining
function getCity(user: User | null): string | undefined {
 return user?.address?.city
}`,
 },
 ],
 },
 {
 id: 'dto-api',
 title: 'DTO tipovi — ugovor FE ↔ BE',
 paragraphs: [
 'DTO (Data Transfer Object) tip opisuje **šta ide preko HTTP** — ne celu DB tabelu. `CreateUserDto` za POST body. `User` za response (bez passwordHash). Različiti tipovi za create vs update (PATCH partial).',
 'FE `src/types/user.ts` i BE `src/types/user.ts` (ili shared package) — isti interface. Kada BE promeni polje, TS na FE puca pri build-u — dobar signal pre deploy-a.',
 'API response wrapper: `ApiListResponse<User>` sa `items`, `total`, `page`. Generički tip jednom, koristi za sve liste.',
 'Runtime validacija na BE (Zod) + TS tip na FE = dva sloja. Zod garantuje na serveru; TS pomaže developeru. Ne zameni jedno drugo.',
 'Cast `as User` posle `res.json()` — TS ne zna šta JSON stvarno sadrži. Bolje: Zod parse na FE za kritične response-e ili trust + interface ako API stabilan.',
'DTO treba da prati use case, ne automatski tabelu. `UserListItem`, `UserDetail` i `CreateUserInput` mogu deliti polja, ali imaju različite bezbednosne i UX potrebe. Jedan ogroman `User` tip često sakrije optional polja koja zapravo pripadaju samo jednom endpoint-u.',
'Mapped utility tipovi kao `Pick`, `Omit` i `Partial` mogu smanjiti ponavljanje, ali ne smeju zameniti domensku odluku. `Partial<User>` za PATCH bi mogao dozvoliti promenu `id` ili `createdAt`; eksplicitni `UpdateUserDto` je sigurniji contract.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'DTO primeri',
 code: `interface User {
 id: number
 email: string
 name: string
 createdAt: string
}

interface CreateUserDto {
 email: string
 name: string
 password: string
}

interface UpdateUserDto {
 name?: string
 email?: string
}

interface ApiListResponse<T> {
 items: T[]
 total: number
 page: number
 limit: number
}

async function createUser(dto: CreateUserDto): Promise<User> {
 const res = await fetch('/api/v1/users', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify(dto),
 })
 if (!res.ok) throw new Error('Create failed')
 return res.json()
}`,
 },
 ],
 },
 {
 id: 'strict-mode',
 title: 'strict mode i tsconfig — ne isključuj',
 paragraphs: [
 '`strict: true` u tsconfig uključuje `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes` i još — **obavezno** u našim repou. Isključivanje strict da „prođe build" sakriva bugove.',
 '`noImplicitAny`: parametar bez tipa ne postaje tiho `any`. Moraš eksplicitno tip ili TS inferuje iz konteksta.',
 '`any` je escape hatch — gubiš sve provere. Koristi `unknown` za nepoznat input, pa suzi sa `if (typeof x === \'string\')`. AI generiše `as any` — red flag u review-u.',
 'Non-null assertion `user!.email` — „verujem da nije null". Koristi retko. Preterano `!` je isto loše kao `any`.',
 'Path alias `@/*` → `src/*` — čisti import-i. `import { Button } from \'@/components/Button\'`. Vite i tsconfig moraju oba znati alias.',
 'include: ["src"] — samo src se kompajlira. exclude node_modules. target ES2022, module ESNext za Vite projekte.',
'`noUncheckedIndexedAccess` može učiniti pristup `items[index]` tipom `T | undefined`, što tačnije opisuje runtime. Nije uvek uključen, ali vredi razumeti zašto provera granice niza nije suvišna.',
'`satisfies` proverava da vrednost odgovara tipu bez nepotrebnog širenja literal tipova. Koristan je za config mape i exhaustive lookup objekte, gde želiš proveru svih ključeva i precizne vrednosti.',
'Type-check i bundling nisu ista provera. Neki transpileri uklanjaju tipove bez kompletnog `tsc` check-a, zato CI treba eksplicitno da pokrene projektni type-check pored Vite build-a ako build to već ne radi.',
 ],
 code: [
 {
 language: 'json',
 title: 'tsconfig.json — bitna polja',
 code: `{
 "compilerOptions": {
 "strict": true,
 "target": "ES2022",
 "module": "ESNext",
 "moduleResolution": "bundler",
 "jsx": "react-jsx",
 "noEmit": true,
 "skipLibCheck": true,
 "paths": {
 "@/*": ["./src/*"]
 }
 },
 "include": ["src"]
}`,
 },
 ],
 callouts: [
 {
 type: 'ai-trap',
 title: 'as any',
 content:
 'AI dodaje as any da prođe build. Popravi tip — ne sakrij grešku. Svaki any u PR-u treba opravdanje.',
 },
 {
 type: 'company-rule',
 title: 'strict: true',
 content:
 'Ne predlaži isključivanje strict u PR-u. TS greška = popravi kod ili tip.',
 },
 ],
 },
 {
 id: 'tsx-react',
 title: 'TSX — React komponente sa tipovima',
 paragraphs: [
 'React komponenta sa TS: props interface + funkcija. `interface ButtonProps { label: string; onClick: () => void; disabled?: boolean }`.',
 'Children: `children: React.ReactNode` za slot content. Event handleri: `React.ChangeEvent<HTMLInputElement>` za onChange na input-u.',
 'Ne moraš tipizirati svaki useState — `useState<User[]>([])` ili infer iz initial value. Union state: `useState<\'idle\' | \'loading\' | \'error\'>(\'idle\')`.',
 'Komponenta bez props: `function Logo()` — ili `Record<string, never>` za prazan props objekat ako strogo.',
 'Default export vs named — isto kao JS. Prefer named export za komponente u design sistemu (lakše refactor).',
'Za DOM props često je bolje proširiti postojeći tip, na primer `React.ButtonHTMLAttributes<HTMLButtonElement>`, nego ručno ponoviti svaki standardni atribut. Tada shared Button prirodno podržava `aria-*`, `name` i keyboard event-e.',
'Event tip biraj prema elementu i događaju, ne prema vrednosti koju trenutno čitaš. `ChangeEvent<HTMLInputElement>` daje ispravan `currentTarget`, dok široki `any` skriva typo i pogrešan element.',
 ],
 code: [
 {
 language: 'tsx',
 title: 'Tipizirana React komponenta',
 code: `interface ButtonProps {
 label: string
 onClick: () => void
 variant?: 'primary' | 'secondary'
 disabled?: boolean
}

export function Button({
 label,
 onClick,
 variant = 'primary',
 disabled = false,
}: ButtonProps) {
 return (
 <button
 type="button"
 onClick={onClick}
 disabled={disabled}
 className={variant === 'primary' ? 'bg-blue-600' : 'bg-slate-600'}
 >
 {label}
 </button>
 )
}`,
 },
 ],
 },
 {
 id: 'common-mistakes',
 title: 'Česte greške — JS navika u TS svetu',
 paragraphs: [
 '**any everywhere** — pišeš TS ali bez prednosti. Fix: strict + unknown umesto any.',
 '**Tipovi samo na FE, BE u JS** — stack nije konzistentan. Fix: BE u .ts isto.',
 '**interface za sve** uključujući union — koristi type alias za union.',
 '**Dupli tipovi** — User definisan na 10 mestima. Fix: `src/types/` shared.',
 '**@ts-ignore** — sakriva grešku. Fix: popravi uzrok.',
 '**Verovanje da TS validira runtime** — API može vratiti bilo šta. BE Zod + FE oprez sa cast-om.',
'**Preširok optional model** — deset polja sa `?` tera svaki potrošač da nagađa stanje. Fix: odvojeni DTO tipovi ili discriminated union.',
'**Cast umesto parse-a** — `JSON.parse(text) as Config` ne proverava sadržaj. Fix: tretiraj rezultat kao unknown i validiraj schema-om.',
'**Nedovršen switch** — union dobije novu varijantu, UI je tiho ignoriše. Fix: exhaustive `never` check u default grani.',
 ],
 },
 ],
 quiz: [
 {
 question: 'Šta je TypeScript u jednoj rečenici?',
 options: [
 'Potpuno novi jezik bez JS-a',
 'JavaScript sa statičkim tipovima',
 'Zamena za SQL',
 'CSS preprocessor',
 ],
 correctIndex: 1,
 },
 {
 question: 'Kada koristiti interface za API body?',
 options: [
 'Nikad',
 'Za DTO — struktura request/response',
 'Samo u CSS',
 'Zamena za Zod na serveru',
 ],
 correctIndex: 1,
 },
 ],
}
