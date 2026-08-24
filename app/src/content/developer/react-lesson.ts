import type { Lesson } from '../../types/lesson'

export const reactLesson: Lesson = {
 slug: 'react',
 track: 'developer',
 title: 'React',
 outcome:
 'Gradiš React app sa pages/, components/, shared UI (Button, Table), hooks i services — bez dupliranja UI na svakoj stranici.',
 difficulty: 'intermediate',
 whyMatters: [
 'FE standard je React + Vite + TS.',
 'Loša struktura = copy-paste Button na 20 stranica.',
 'useEffect dependency greške su čest bug izvor.',
 ],
 sections: [
 {
 id: 'what-is-react',
 title: 'Šta je React i kako misli',
 paragraphs: [
 'React je **biblioteka za UI** — ne full framework (routing, data fetching su odvojeni paketi). Gradiš interfejs iz **komponenta**: funkcije koje primaju props i vraćaju JSX (HTML-like sintaksa u JS).',
 'Kada se **state** ili **props** promene, React ponovo poziva komponentu i upoređuje novi JSX sa starim (**reconciliation**) — ažurira samo DOM delove koji su se promenili. Ne ručno `document.getElementById` za svaku promenu.',
 'React ne zna za tvoj backend — to radi `fetch` u hook-u ili service-u. React ne zna za URL — to radi React Router. React = **prikaz i lokalni UI state** (otvoren modal, trenutni tab, forma input).',
 'Komponenta treba da bude **predvidljiva funkcija**: isti props → isti JSX. Side effects (fetch, timer, subscription) idu u `useEffect` ili custom hook — ne rasuti u render body.',
 'Vite + React + TypeScript: `npm run dev` za HMR (brza izmena bez full reload). Build `npm run build` → statički fajlovi u `dist/` za deploy na CDN/nginx.',
'Render nije jednokratan događaj. React može pozvati komponentu više puta, prekinuti render ili u development Strict Mode-u namerno ponoviti određene lifecycle korake. Kod u render body-ju zato ne sme slati request, menjati globalno stanje ili zavisiti od toga da će se izvršiti tačno jednom.',
'Podaci teku nadole kroz props, a namera korisnika nagore kroz callback-e. Ovaj jednosmerni tok čini promene predvidljivim: parent poseduje stanje, child ga prikazuje i prijavljuje događaj bez skrivene mutacije.',
 ],
 videos: [
 {
 youtubeId: 'w7ejDZ8SWv8',
 title: 'Traversy Media — React Crash Course',
 },
 ],
 links: [
 { label: 'React docs', url: 'https://react.dev/' },
 ],
 },
 {
 id: 'project-structure',
 title: 'Struktura projekta — pages, components, hooks, services',
 paragraphs: [
 'Konzistentna struktura znači da novi developer nađe kod za 30 sekundi. **Ne izmišljaj novu strukturu po feature-u** — dodaješ fajlove u postojeće foldere.',
 '`src/pages/` — **jedna stranica = jedan fajl** mapiran na route. `UsersPage.tsx`, `OrderDetailPage.tsx`. Page sklapa layout, poziva hook za podatke, prosleđuje props child komponentama. Page **ne** definiše `<button className="...">` 50 puta — koristi shared `Button`.',
 '`src/components/` — **reusable UI**. Podeli na `components/ui/` (Button, Input, Table, Modal, Badge) i `components/features/` (UserCard, OrderSummary — specifični za domen ali reusable unutar app-a).',
 '`src/hooks/` — custom hooks: `useUsers()`, `useAuth()`. Enkapsuliraju useState + useEffect + poziv service-a. Vraćaju `{ data, loading, error, refetch }`. Page koristi hook — ne 40 linija fetch logike u page fajlu.',
 '`src/services/` — **pure API funkcije** bez React import-a: `fetchUsers()`, `createOrder(dto)`. Testabilno sa mock fetch. Hook poziva service; service ne poziva hook.',
 '`src/types/` — `User`, `CreateUserDto`, `ApiError`. `src/utils/` — `formatDate`, `cn()` za Tailwind merge. `src/config/` — `API_BASE_URL` iz env. `src/layouts/` — `AppLayout` sa sidebar-om wrapper oko `<Outlet />`.',
 'Anti-pattern: **sve u `App.tsx`** — 2000 linija. Anti-pattern: **fetch direktno u svakoj page** bez service/hook — duplirana loading/error logika.',
 ],
 code: [
 {
 language: 'text',
 title: 'src/ tree — FE template',
 code: `src/
├── main.tsx              # ReactDOM.createRoot
├── App.tsx               # Router setup
├── pages/
│   ├── UsersPage.tsx
│   ├── UserDetailPage.tsx
│   └── LoginPage.tsx
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Table.tsx
│   │   ├── Modal.tsx
│   │   └── Spinner.tsx
│   └── features/
│       ├── UserCard.tsx
│       └── UserForm.tsx
├── hooks/
│   ├── useUsers.ts
│   └── useAuth.ts
├── services/
│   └── userService.ts
├── types/
│   └── user.ts
├── layouts/
│   └── AppLayout.tsx
└── utils/
 └── formatDate.ts`,
 },
 ],
 mermaid: `flowchart TB
 Pages[pages/] --> Hooks[hooks/]
 Pages --> UI[components/ui/]
 Pages --> Features[components/features/]
 Hooks --> Services[services/]
 Services --> API[Backend API]
 Features --> UI
 Features --> Types[types/]`,
 table: {
 headers: ['Folder', 'Sadrži', 'Ne sme da sadrži'],
 rows: [
 ['pages/', 'Route view, layout sklapanje', 'Raw fetch bez hook-a, dupli Button CSS'],
 ['components/ui/', 'Button, Table, Input', 'fetch, business rules'],
 ['components/features/', 'UserCard, OrderForm', 'Routing logiku'],
 ['hooks/', 'useState + useEffect + service', 'JSX — samo data logika'],
 ['services/', 'fetch/axios pozivi', 'import from react'],
 ],
 },
 },
 {
 id: 'shared-ui',
 title: 'Shared UI — Button, Table, Input (ne copy-paste)',
 paragraphs: [
 'Problem koji React početnici često prave: **ista dugmad i tabele na svakoj stranici** sa malo drugačijim className. Promena boje primary dugmeta = edit 15 fajlova. Rešenje: **jedan `Button` komponenta** sa variant prop-om.',
 '`components/ui/Button.tsx` — prima `label`, `onClick`, `variant: \'primary\' | \'secondary\' | \'danger\'`, `disabled`, `loading`. Svi Submit, Cancel, Delete dugmići u app-u koriste ovu komponentu.',
 '`components/ui/Table.tsx` — generička tabela: prima `columns` (header + accessor) i `data` niz. `UsersPage` i `OrdersPage` koriste **istu** Table — različiti columns i data, ne nova HTML tabela svaki put.',
 '`components/ui/Input.tsx` — label, error tekst, `aria-describedby` za a11y. Forme koriste Input — ne raw `<input className="...">` rasuto.',
 '`components/ui/Modal.tsx` — overlay, ESC close, focus trap (napredno). Confirm delete dialog na svim stranicama = isti Modal sa različitim children.',
 'Design tokens u Tailwind: primary boja, spacing, border radius — **u komponentama ui/**, ne hex u svakoj page. Ako menjaš brand boju, menjaš Button variant klase ili `tailwind.config` theme.',
 'Kada **ne** shared-ovati: feature komponenta koja ima domen logiku (`OrderSummary` sa specifičnim poljima) ide u `features/` — ali i dalje koristi ui/Button unutra.',
 ],
 code: [
 {
 language: 'tsx',
 title: 'Shared Button — jedan za ceo app',
 code: `interface ButtonProps {
 label: string
 onClick?: () => void
 variant?: 'primary' | 'secondary' | 'danger'
 disabled?: boolean
 loading?: boolean
 type?: 'button' | 'submit'
}

const variantClass = {
 primary: 'bg-blue-600 hover:bg-blue-500 text-white',
 secondary: 'bg-slate-700 hover:bg-slate-600 text-white',
 danger: 'bg-red-600 hover:bg-red-500 text-white',
}

export function Button({
 label,
 onClick,
 variant = 'primary',
 disabled,
 loading,
 type = 'button',
}: ButtonProps) {
 return (
 <button
 type={type}
 onClick={onClick}
 disabled={disabled || loading}
 className={\`rounded px-4 py-2 disabled:opacity-50 \${variantClass[variant]}\`}
 >
 {loading ? '...' : label}
 </button>
 )
}`,
 },
 {
 language: 'tsx',
 title: 'Shared Table — generička',
 code: `interface Column<T> {
 key: string
 header: string
 cell: (row: T) => React.ReactNode
}

interface TableProps<T> {
 columns: Column<T>[]
 data: T[]
 emptyMessage?: string
}

export function Table<T>({ columns, data, emptyMessage = 'Nema podataka' }: TableProps<T>) {
 if (data.length === 0) {
 return <p className="text-slate-400">{emptyMessage}</p>
 }
 return (
 <table className="w-full border-collapse">
 <thead>
 <tr>
 {columns.map((col) => (
 <th key={col.key} className="border-b border-slate-700 p-2 text-left">
 {col.header}
 </th>
 ))}
 </tr>
 </thead>
 <tbody>
 {data.map((row, i) => (
 <tr key={i}>
 {columns.map((col) => (
 <td key={col.key} className="border-b border-slate-800 p-2">
 {col.cell(row)}
 </td>
 ))}
 </tr>
 ))}
 </tbody>
 </table>
 )
}`,
 },
 ],
 callouts: [
 {
 type: 'company-rule',
 title: 'Ne dupliraj UI',
 content:
 'Ako pišeš treći <button className="bg-blue-600..."> na različitoj stranici — stop. Dodaj prop u Button ili novi variant.',
 },
 ],
 },
 {
 id: 'pages-vs-components',
 title: 'pages/ vs components/ — pravila podela',
 paragraphs: [
 '**Page** = entry point za URL. `UsersPage` registruje se u router: `<Route path="/users" element={<UsersPage />} />`. Page zna **koji** podaci trebaju za tu stranicu i **kako** su raspoređeni — ne implementira svaki UI atom.',
 'Page tipično: `const { users, loading, error } = useUsers()` → ako loading Spinner iz ui/ → ako error Alert → `<Table columns={userColumns} data={users} />` + `<Button label="Dodaj" onClick={...} />`.',
 '**Feature komponenta** (`UserForm`) — forma sa poljima, validacija prikaza, submit handler **callback** od parent-a. Parent (page ili modal) poziva `createUser` iz hook-a. Form ne mora znati ceo API — prima `onSubmit(dto)` i `fieldErrors`.',
 '**UI komponenta** — nema pojma o User ili Order. Samo vizuelni building blocks. Testira se sa dummy props.',
 'Ne stavi routing u komponentu (`useNavigate` duboko u Button) — navigacija na page nivou ili u feature komponenti koja je deo tog flow-a (npr. UserForm posle success pozove callback).',
 'Jedna page ne importuje drugu page — deljenje ide preko components/ ili hooks/. Cross-page state (auth user) u context ili global store — retko potrebno na malim app-ovima; `useAuth` hook često dovoljan.',
'Granica se bira i po promenama: ako deo UI-ja ima sopstvena stanja, validaciju ili se ponavlja, izdvoji ga u komponentu. Ako je to samo nekoliko statičnih elemenata koji se koriste jednom, prerano izdvajanje može otežati čitanje bez stvarne koristi.',
'Page je dobro mesto za URL-driven state kao filter i pagination query. Prosleđuje normalizovane vrednosti hook-u i komponentama, tako da refresh i deljenje linka reprodukuju isti ekran.',
 ],
 code: [
 {
 language: 'tsx',
 title: 'UsersPage — tanak page, shared komponente',
 code: `import { useUsers } from '@/hooks/useUsers'
import { Table } from '@/components/ui/Table'
import { Button } from '@/components/ui/Button'
import { Spinner } from '@/components/ui/Spinner'
import type { User } from '@/types/user'

const columns = [
 { key: 'name', header: 'Ime', cell: (u: User) => u.name },
 { key: 'email', header: 'Email', cell: (u: User) => u.email },
]

export function UsersPage() {
 const { users, loading, error, refetch } = useUsers()

 if (loading) return <Spinner />
 if (error) return <p className="text-red-400">{error}</p>

 return (
 <div>
 <div className="mb-4 flex justify-between">
 <h1 className="text-xl font-semibold">Korisnici</h1>
 <Button label="Osveži" onClick={refetch} variant="secondary" />
 </div>
 <Table columns={columns} data={users} />
 </div>
 )
}`,
 },
 ],
 },
 {
 id: 'state-effects',
 title: 'State, props i useEffect — detaljno',
 paragraphs: [
 '`useState` — lokalni state komponente. Nikad mutiraj direktno (`arr.push`) — uvek novi objekat/niz: `setUsers([...users, newUser])` ili `setUser({ ...user, name: \'Ana\' })`.',
 'Props su **read-only** input od parent-a. Child ne menja parent props — šalje event nagore: `onDelete(id)` callback.',
 'Lifting state up: dva sibling-a treba isti podatak — state živi u parent-u, oba dobijaju props. Ne dupliraj fetch u oba child-a.',
 '`useEffect(fn, deps)` — side effect kada se deps promene. `[]` = samo mount (i cleanup na unmount). `[userId]` = kada userId promeni. **Prazan deps sa setState koji zavisi od props** = zastareli podaci. **Deps sa novi objekat svaki render** = beskonačni loop.',
 'Fetch pattern: `loading`, `error`, `data` tri state varijable ILI jedan `status: \'idle\' | \'loading\' | \'success\' | \'error\'`. Cleanup `cancelled` flag sprečava setState nakon unmount-a.',
 'Controlled input: `value={email}` + `onChange` → state. Pri submit šalješ state na API. Field errors iz 422 response mapiraš na Input `error` prop.',
'State treba da bude minimalan. Ako `fullName` možeš izračunati iz `firstName` i `lastName` tokom rendera, nemoj ga čuvati kao treću vrednost koja može postati zastarela. Derived data računaj direktno ili memoizuj samo kada je računanje stvarno skupo.',
'Effect nije alat za svaki niz naredbi posle rendera. Logika izazvana klikom pripada event handler-u; effect koristiš kada komponentu sinhronizuješ sa spoljnim sistemom kao mreža, DOM API, timer ili subscription.',
 ],
 code: [
 {
 language: 'tsx',
 title: 'useUsers hook — enkapsulacija fetch-a',
 code: `import { useEffect, useState, useCallback } from 'react'
import { fetchUsers } from '@/services/userService'
import type { User } from '@/types/user'

export function useUsers() {
 const [users, setUsers] = useState<User[]>([])
 const [loading, setLoading] = useState(true)
 const [error, setError] = useState<string | null>(null)

 const refetch = useCallback(async () => {
 setLoading(true)
 setError(null)
 try {
 const data = await fetchUsers()
 setUsers(data)
 } catch (e) {
 setError((e as Error).message)
 } finally {
 setLoading(false)
 }
 }, [])

 useEffect(() => {
 let cancelled = false
 refetch().then(() => {
 if (cancelled) return
 })
 return () => { cancelled = true }
 }, [refetch])

 return { users, loading, error, refetch }
}`,
 },
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Beskonačni useEffect',
 content:
 'Objekat ili funkcija kreirana u render-u u dependency array = effect svaki render. Koristi useCallback/useMemo ili primitive deps.',
 },
 ],
 },
 {
 id: 'services-layer',
 title: 'services/ — API sloj bez React-a',
 paragraphs: [
 '`userService.ts` exportuje `fetchUsers(): Promise<User[]>` — čist fetch sa base URL, headers, error handling. **Nema** `useState` u ovom fajlu.',
 'Centralizuj base URL: `const API = import.meta.env.VITE_API_URL`. Auth header iz token storage-a u jednom mestu — `apiFetch(path, options)` wrapper.',
 'Error handling: ako `!res.ok`, parse JSON error body, throw Error sa porukom. Hook hvata i stavlja u `error` state.',
 'POST/PATCH/DELETE isti pattern kao GET — service funkcija, hook ili page poziva. Form submit: `await createUser(dto)` pa `refetch()` ili navigate.',
 'Service fajl se testira bez React Testing Library — mock `global.fetch`. Hook testira sa renderHook.',
'Service treba dosledno da obradi 204 response, ne samo JSON. Generički wrapper koji bezuslovno poziva `res.json()` pretvara uspešan DELETE u parse grešku.',
'AbortSignal može proći kroz service options do fetch-a. Hook tada prekida zastareo request na cleanup-u, dok service ostaje nezavisan od React-a i može istu mogućnost koristiti CLI ili drugi pozivalac.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'userService.ts',
 code: `import type { User, CreateUserDto } from '@/types/user'

const API = import.meta.env.VITE_API_URL ?? ''

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
 const res = await fetch(\`\${API}\${path}\`, {
 ...options,
 headers: {
 'Content-Type': 'application/json',
 ...options?.headers,
 },
 })
 if (!res.ok) {
 const body = await res.json().catch(() => ({}))
 throw new Error(body.error ?? 'Request failed')
 }
 return res.json()
}

export function fetchUsers(): Promise<User[]> {
 return apiFetch<User[]>('/api/v1/users')
}

export function createUser(dto: CreateUserDto): Promise<User> {
 return apiFetch<User>('/api/v1/users', {
 method: 'POST',
 body: JSON.stringify(dto),
 })
}`,
 },
 ],
 },
 {
 id: 'routing-layouts',
 title: 'Routing i layouts',
 paragraphs: [
 'React Router v6: `BrowserRouter` → `Routes` → `Route path element`. `Link` za navigaciju bez full page reload (SPA).',
 '`AppLayout` — sidebar + header + `<Outlet />` gde child route renderuje page. Sve authenticated stranice wrap-ovane u layout.',
 'Protected route: komponenta `RequireAuth` proverava `useAuth()` — ako nema token, `<Navigate to="/login" />`. Ne dupliraj proveru na svakoj page.',
 'URL params: `useParams()` za `/users/:id`. Page `UserDetailPage` čita `id`, poziva `useUser(id)` hook.',
 'Nested routes za settings/podstranice. Query params `useSearchParams` za filtere u URL-u (`?page=2`) — shareable link na filtriranu listu.',
'Client-side route guard je UX, ne security. Korisnik može direktno pozvati backend endpoint, zato server ponovo proverava token i permisiju bez obzira na to šta `RequireAuth` prikazuje.',
'Definiši not-found route i error boundary na smislenim nivoima. Nepoznat URL treba jasan 404 ekran, dok crash jedne feature grane ne mora nužno srušiti ceo layout i navigaciju.',
 ],
 code: [
 {
 language: 'tsx',
 title: 'App.tsx router primer',
 code: `import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from '@/layouts/AppLayout'
import { RequireAuth } from '@/components/RequireAuth'
import { UsersPage } from '@/pages/UsersPage'
import { LoginPage } from '@/pages/LoginPage'

export function App() {
 return (
 <BrowserRouter>
 <Routes>
 <Route path="/login" element={<LoginPage />} />
 <Route element={<RequireAuth><AppLayout /></RequireAuth>}>
 <Route path="/users" element={<UsersPage />} />
 </Route>
 </Routes>
 </BrowserRouter>
 )
}`,
 },
 ],
 callouts: [
 {
 type: 'company-rule',
 title: 'Vite + React (faza 1)',
 content:
 'Onboarding i mali projekti koriste Vite, ne Next.js. Ne predlaži Next migraciju bez senior approve-a.',
 },
 ],
 },
 {
 id: 'forms-errors',
 title: 'Forme i prikaz API grešaka',
 paragraphs: [
 'Submit flow: `onSubmit` preventDefault → set `submitting` true → poziv service → success: navigate ili refetch → error: prikaži poruku ili field errors iz 422.',
 '422 validation: BE vraća `{ error, details: { email: [\'Invalid email\'] } }`. Mapiraj na Input `error={errors.email}`. Jedan `FormError` komponenta za general error.',
 'Disable submit dok `submitting` — koristi Button `loading` prop. Sprečava dupli submit.',
 'Optimistic UI (ažuriraj listu pre server response) — napredna tema; za početak čekaj server pa refetch.',
 'FE validacija (required, email format) je **UX** — BE Zod i dalje validira. Prikaži iste poruke gde možeš za konzistentnost.',
'Server error ne treba automatski obrisati korisnikov input. Sačuvaj unete vrednosti, prikaži field greške pored polja i generalnu grešku na stabilnom mestu, kako korisnik može da ispravi problem bez ponovnog unosa cele forme.',
'Posle uspeha jasno definiši sledeće stanje: zatvori modal i osveži listu, navigiraj na detail ili resetuj formu. Kombinovanje više ovih akcija bez dogovora može izazvati flicker, dupli fetch ili izgubljenu success poruku.',
'Controlled forma drži `value` svakog polja u React state-u i menja ga kroz `onChange`, pa UI i submit payload imaju jedan izvor istine. Za povezane vrednosti koristi jedan typed form state, ali nemoj čuvati izvedene podatke poput `isValid` ako ih možeš izračunati; time izbegavaš stanje koje kasni jedan render za unosom.',
'API service treba da sačuva strukturirani 422 body, ne da ga pretvori samo u generički `Error.message`. Submit handler razlikuje `ApiError.status === 422`, normalizuje `details` u `Record<FieldName, string>` i odbacuje ključeve koje forma ne poznaje; 409 ili 500 ostaju generalna poruka jer nisu greška jednog input polja.',
'Pristupačna greška ima tekstualni sažetak sa `role="alert"` ili pažljivo izabranim `aria-live`, a svako nevalidno polje dobija `aria-invalid` i `aria-describedby` ka svom error elementu. Posle neuspešnog submit-a fokus prebaci na prvo nevalidno polje ili sažetak, dok loading dugme zadržava razumljiv naziv i `aria-busy` umesto da prikaže samo nečitljivu animaciju.',
 ],
 },
 {
 id: 'anti-patterns',
 title: 'Anti-pattern-i u React projektima',
 paragraphs: [
 '**Copy-paste Button/Table** na svakoj stranici — koristi ui/ komponente.',
 '**2000 linija u jednoj page** — podeli na features/ + hooks.',
 '**Fetch u svakoj komponenti** — service + hook, page poziva hook.',
 '**Business logika u JSX** — `users.filter(u => u.role === \'admin\' && u.active)` u render — premesti u hook ili memo.',
 '**useEffect bez cleanup** za fetch — race condition na brzoj navigaciji.',
 '**Prop drilling 10 nivoa** — context za auth/theme; ne za svaki mali podatak.',
 '**Key={index} na listi koja se reorder-uje** — koristi stabilan `key={item.id}`.',
'**Dupli submit i zastareo response** — forma ostavlja dugme aktivno ili stariji request prepisuje rezultat novijeg. Zaključaj submit tokom mutacije, prekini zastareo request kada je moguće i proveri da samo aktuelna operacija menja UI state.',
 ],
 },
 ],
 quiz: [
 {
 question: 'Gde ide reusable Button komponenta?',
 options: [
 'U svakom pages/ fajlu kopija',
 'src/components/ui/Button.tsx',
 'src/services/button.ts',
 'Backend Express',
 ],
 correctIndex: 1,
 },
 {
 question: 'Zašto cleanup u useEffect (cancelled flag)?',
 options: [
 'Brži render',
 'Sprečava setState nakon unmount-a',
 'Zamena za TypeScript',
 'Samo za CSS',
 ],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'React struktura',
 description:
 'Nacrtaj tree za app sa Users i Orders. Objasni zašto OrdersPage koristi isti Table kao UsersPage. Napiši listu props za shared Button. Opis jedan anti-pattern (dupli fetch) i fix sa hook + service.',
 },
}
