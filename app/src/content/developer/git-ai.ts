import type { Lesson } from '../../types/lesson'

export const gitAiLessons: Lesson[] = [
  {
    slug: 'testing-debugging',
    track: 'developer',
    title: 'Testiranje i debug',
    outcome:
      'Pišeš unit/integration teste, pratiš reproduce → fix → regression flow.',
    difficulty: 'intermediate',
    whyMatters: [
      'Test bez assertion-a je lažna sigurnost — AI voli mock sve.',
      'Debugging sistemski smanjuje „random fix" vreme.',
      'Regression test zaključuje bug fix.',
    ],
    sections: [
      {
        id: 'testing-types',
        title: 'Tipovi testova',
        paragraphs: [
          'Testiranje u stefdev stack-u nije opciono — svaki PR sa novim behavior-om mora imati test koji taj behavior pokriva. Bez testa, reviewer request changes. AI generiše test fajlove koji prolaze ali ne testiraju ništa korisno — tvoj posao je razlikovati pravi test od theater-a.',
          'Unit test testira jednu jedinicu izolacije: funkciju, klasu, Service metodu. Spoljni svet (DB, HTTP, file system) se mock-uje. Brz je (milisekunde), pokreće se na svakom commit-u u CI. U stefdev Node projektima koristimo Vitest ili Jest; u Symfony PHPUnit.',
          'Integration test spaja više slojeva sa pravom test bazom (Docker MySQL u CI ili SQLite in-memory). Testira: Service + Repository + DB. Sporiji od unit, ali hvata bug-ove koje mock ne vidi (SQL greške, constraint violation, migracije).',
          'API test (supertest u Node, WebTestCase u Symfony) šalje HTTP request na Express/Symfony app i proverava status + body. Testira ceo stack osim frontenda. U stefdev-u, svaki novi endpoint ima bar jedan happy path i jedan error path API test.',
          'Component test (React Testing Library) renderuje komponentu, simulira user interakciju (click, type), proverava DOM. Ne testira implementaciju (state, hooks) — testira šta korisnik vidi. E2E (Playwright) pokriva kritične user path-ove — spor, flaky ako se ne održava, koristi selektivno za checkout, login, payment.',
          'Arrange-Act-Assert (AAA) je struktura svakog testa: Arrange — pripremi podatke i mock-ove. Act — izvrši akciju koja se testira. Assert — proveri rezultat. Jedan koncept po testu. Ime testa opisuje scenario: `throws ConflictError when email exists`, ne `test1` ili `should work`.',
          'Test piramida u stefdev-u: mnogo unit (brzi, jeftini), manje integration, još manje API, malo E2E. Obrnuta piramida (samo E2E) = spor CI, flaky testovi, teško debugovanje. AI voli generisati E2E za sve — ti refaktorisi u unit + integration gde je moguće.',
        ],
        code: [
          {
            language: 'typescript',
            title: 'Unit test — UserService',
            code: `import { describe, it, expect, vi } from 'vitest'
import { UserService } from './UserService'
import { ConflictError } from '../errors/ConflictError'

describe('UserService.create', () => {
  it('throws ConflictError when email exists', async () => {
    const repo = {
      findByEmail: vi.fn().mockResolvedValue({ id: 1 }),
      create: vi.fn(),
    }
    const service = new UserService(repo as never)
    await expect(
      service.create({ email: 'a@stefdev.com', name: 'A', password: 'longpass1' })
    ).rejects.toThrow(ConflictError)
    expect(repo.create).not.toHaveBeenCalled()
  })

  it('creates user when email is unique', async () => {
    const repo = {
      findByEmail: vi.fn().mockResolvedValue(null),
      create: vi.fn().mockResolvedValue({ id: 2, email: 'b@stefdev.com' }),
    }
    const service = new UserService(repo as never)
    const result = await service.create({
      email: 'b@stefdev.com', name: 'B', password: 'longpass1',
    })
    expect(result.id).toBe(2)
    expect(repo.create).toHaveBeenCalledOnce()
  })
})`,
          },
          {
            language: 'typescript',
            title: 'API test — supertest',
            code: `import request from 'supertest'
import app from '../app'

describe('POST /api/v1/users', () => {
  it('returns 201 for valid registration', async () => {
    const res = await request(app)
      .post('/api/v1/users')
      .send({ email: 'new@stefdev.com', name: 'New', password: 'securepass1' })
    expect(res.status).toBe(201)
    expect(res.body).not.toHaveProperty('passwordHash')
  })

  it('returns 409 for duplicate email', async () => {
    const res = await request(app)
      .post('/api/v1/users')
      .send({ email: 'existing@stefdev.com', name: 'Dup', password: 'securepass1' })
    expect(res.status).toBe(409)
  })
})`,
          },
        ],
        table: {
          headers: ['Tip', 'Scope', 'Brzina', 'Kada u stefdev'],
          rows: [
            ['Unit', 'Jedna klasa/funkcija', 'ms', 'Business logic, validators'],
            ['Integration', 'Service + DB', 'sekunde', 'Repository, migracije'],
            ['API', 'HTTP → response', 'sekunde', 'Svaki novi endpoint'],
            ['Component', 'React komponenta', 'sekunde', 'Forme, interakcije'],
            ['E2E', 'Ceo user flow', 'minuti', 'Login, payment, kritični path'],
          ],
        },
        callouts: [
          {
            type: 'ai-trap',
            title: 'Česta AI greška',
            content:
              'Test koji mock-uje sve i assert-uje samo da je funkcija pozvana — ne testira behavior. Proveri stvarni output, edge case i da li create NIJE pozvan kad treba da padne.',
          },
          {
            type: 'company-rule',
            title: 'Test uz svaki novi behavior',
            content:
              'stefdev PR checklist: novi endpoint = API test. Nova Service metoda = unit test. Bug fix = regression test koji pada bez fix-a.',
          },
        ],
      },
      {
        id: 'debugging',
        title: 'Debugging workflow',
        paragraphs: [
          'Debugging nije „probaj random fix dok ne radi" — to je sistemski proces koji u stefdev-u smanjuje vreme od bug report-a do merge-a. Svaki developer vodi DEBUGGING_LOG.md za kompleksne bug-ove — dokumentacija koja spašava tim kad se isti bug vrati za 6 meseci.',
          'Korak 1: Reproduce konzistentno. Ako ne možeš reproduce-ovati, nemaš bug — imaš prijavu. Zapiši tačne korake: URL, payload, user role, env (local/staging/prod). Screenshot ili curl komanda u Linear komentar. Bez reproduce, fix je pogađanje.',
          'Korak 2: Pročitaj error message i stack trace. Prva linija u stack-u koja je u TVOM kodu (ne node_modules) je polazna tačka. AI često predlaže fix na pogrešnoj liniji jer ne čita stack — ti čitaš odozdo nagore do svog fajla.',
          'Korak 3: Logovi sa requestId. U stefdev API-jima, svaki request ima `X-Request-Id` header. U logovima traži taj ID — vidiš ceo flow: auth, service call, DB query, error. Bez requestId, logovi su šum.',
          'Korak 4: Network tab (browser) ili curl (API). Proveri: status code, response body, request headers (auth token?), payload. Često je problem u frontend payload-u, ne u backend logici. curl reprodukuje bez UI šuma.',
          "Korak 5: Proveri data u DB. Da li zapis postoji? Da li FK pokazuje na pravi red? Da li je soft-deleted? `SELECT * FROM users WHERE email = '...'` direktno u MySQL klijentu — brže od pretpostavljanja.",
          'Korak 6: Hipoteza → minimal fix. Jedna promena, jedan test. Ne refaktorisi ceo modul „dok si tu". Ako hipoteza nije tačna, revert i nova hipoteza. Git stash ili mali commit za svaki pokušaj.',
          'Korak 7: Regression test. Test koji pada BEZ fix-a i prolazi SA fix-om. Commit-uj ga u istom PR-u kao fix. Korak 8: Ako je kompleksan, dokumentuj u DEBUGGING_LOG.md — root cause, fix, kako sprečiti ponavljanje.',
        ],
        mermaid: `flowchart TD
    A[Bug report] --> B[Reproduce]
    B --> C{Error type?}
    C -->|HTTP| D[Network/curl]
    C -->|500| E[Logs + stack]
    C -->|Data| F[DB query]
    D --> G[Hipoteza]
    E --> G
    F --> G
    G --> H[Minimal fix]
    H --> I[Regression test]
    I --> J[PR + DEBUGGING_LOG ako treba]`,
        callouts: [
          {
            type: 'tip',
            title: 'Rubber duck debugging',
            content:
              'Objasni bug glasno (ili u Slack thread-u) pre nego što tražiš pomoć. Često sam shvatiš grešku u formulaciji pitanja.',
          },
          {
            type: 'warning',
            title: 'Ne fixuj simptom',
            content:
              'try/catch koji gutа error bez log-a nije fix — maskira problem. Nađi root cause: zašto je user_id null, ne samo dodaj if (!userId) return.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Posle bug fix-a šta dodaješ?',
        options: ['Samo komentar', 'Regression test', 'Novu dependency', 'CSS fix'],
        correctIndex: 1,
      },
    ],
  },
  {
    slug: 'analytics-dev',
    track: 'developer',
    title: 'Analytics (dev)',
    outcome:
      'Implementiraš tracking plan: event names, properties, server vs client, PII minimization.',
    difficulty: 'intermediate',
    whyMatters: [
      'Product oslanja se na podatke — loši eventi = loše odluke.',
      'PII u analytics = legal i security rizik.',
      'Logging ≠ analytics.',
    ],
    sections: [
      {
        id: 'events',
        title: 'Event tracking',
        paragraphs: [
          'Analytics eventi u stefdev proizvodima nisu „dodaj track negde" — oni su deo PRODUCT_SPEC-a i EVENT_TRACKING_PLAN.md. Developer implementira dogovorene evente; product/marketing definiše šta i zašto. Bez plana, svaki dev šalje drugačije evente i funnel-i su neupotrebljivi.',
          'Naming konvencija: `object.action` u snake_case, past tense za completed akcije. `user.signup_completed`, `appointment.created`, `payment.failed`. Ne `UserSignup`, ne `signup`, ne `user_signup_complete`. Konzistentnost omogućava PostHog funnel-e bez custom SQL.',
          "Properties su metadata uz event: `{ source: 'web', plan: 'free' }`. Samo ono što product treba za analizu — ne šalji ceo user objekat. Svaki property mora biti dokumentovan u EVENT_TRACKING_PLAN sa tipom (string, number, boolean) i primerom vrednosti.",
          'Server-side vs client-side: server eventi su pouzdani za akcije koje se dešavaju na backend-u — `payment_completed` nakon Stripe webhook-a, `user.signup_completed` nakon DB insert-a. Client eventi su za UI interakcije — `button.clicked`, `form.validation_failed`. Nikad ne trust-uj client za finansijske ili security evente.',
          'U stefdev stack-u, PostHog je primarni analytics alat. Server SDK (`posthog-node`) za backend evente; client SDK (`posthog-js`) za frontend. Oba koriste isti project API key (server key na backend-u, public key na frontend-u — različiti tipovi ključeva).',
          "Event se šalje NAKON uspešne akcije, ne pre. `track('user.signup_completed')` posle DB commit-a, ne pre validacije. Ako akcija padne, event se ne šalje — inače funnel pokazuje signup-e koji nisu stvarni.",
          'Logging (Winston, Pino, Symfony Monolog) i analytics (PostHog) su različiti sistemi. Log je za developer debug (requestId, stack trace, internal state). Analytics je za product metrike (conversion, retention). Ne šalji debug log u PostHog; ne koristi analytics za error tracking (to je Sentry).',
          'Event schema evoluira kao API contract: postojeći property ne menjaj iz broja u string niti preimenuj bez plana migracije dashboard-a i funnel-a. Kada uvodiš novu verziju semantike, dodaj eksplicitno polje poput `schema_version`, periodično proveri unknown/missing property stopu i ukloni staru varijantu tek kada potrošači pređu.',
        ],
        code: [
          {
            language: 'typescript',
            title: 'Server-side event — stefdev pattern',
            code: `import { PostHog } from 'posthog-node'

const posthog = new PostHog(process.env.POSTHOG_API_KEY!)

async function trackEvent(
  userId: string,
  name: string,
  properties: Record<string, string | number | boolean>
) {
  posthog.capture({
    distinctId: userId,
    event: name,
    properties: {
      ...properties,
      env: process.env.NODE_ENV,
    },
  })
}

// U UserService.create — POSLE uspešnog insert-a:
async function createUser(data: CreateUserDto) {
  const user = await userRepo.create(data)
  await trackEvent(user.id, 'user.signup_completed', {
    source: data.source ?? 'web',
    plan: 'free',
  })
  return user
}`,
          },
        ],
        table: {
          headers: ['Event', 'Gde šalješ', 'Zašto server/client'],
          rows: [
            ['user.signup_completed', 'Server', 'Pouzdan — posle DB write'],
            ['payment.completed', 'Server (webhook)', 'Client može lažirati'],
            ['button.clicked', 'Client', 'UI interakcija'],
            ['form.validation_failed', 'Client', 'UX analiza'],
            ['appointment.created', 'Server', 'Core business metric'],
          ],
        },
        callouts: [
          {
            type: 'company-rule',
            title: 'EVENT_TRACKING_PLAN je obavezan',
            content:
              'Bez odobrenog EVENT_TRACKING_PLAN.md u repo-u, ne implementiraj nove evente. Svaki event = PR review od product/marketing.',
          },
        ],
      },
      {
        id: 'pii-debug',
        title: 'PII i debug mode',
        paragraphs: [
          'PII (Personally Identifiable Information) u analytics eventima je legal i security rizik. GDPR i lokalni propisi zahtevaju minimizaciju — šalji samo ono što je neophodno za product analizu. U stefdev review-u, PII u event payload-u je automatski request changes.',
          'Nikad ne šalji u analytics: password (ni hash), full credit card number, raw JWT token, API keys, social security number. Email je gruba zona — internal user ID (`user_abc123`) je preferiran identifikator. Ako product traži email za cohort analizu, hash-uj ga (SHA-256) ili koristi PostHog identify sa ograničenim trait-ovima.',
          'User ID (internal, UUID ili auto-increment) je OK kao `distinctId`. Ne šalji ime, prezime, adresu u event properties osim ako je eksplicitno odobreno u EVENT_TRACKING_PLAN sa legal review-om. IP adresa može biti PII — PostHog može je maskirati u settings.',
          'Debug mode u PostHog client SDK-u (`posthog.debug()`) loguje sve evente u browser console — koristi SAMO u local dev. Na staging-u, feature flag `analytics_debug` za tim, ne za end users. Na produkciji, debug mode je zabranjen — verbose payload u console je security leak.',
          'Test okruženje (CI, e2e) mora imati analytics disabled ili mock. Feature flag `ANALYTICS_ENABLED=false` u `.env.test`. E2E testovi ne treba da zagađuju PostHog sa fake eventima — mock `trackEvent` u test setup-u.',
          'Razlika logging vs analytics PII: u logovima (server-side, access restricted) možeš logovati userId i requestId za debug. U analytics (product tool, širi pristup) — striktnija pravila. Log retention 30 dana; analytics retention po planu — različiti rizici.',
          'Pre launch-a, stefdev checklist uključuje PII review: prođi svaki event u EVENT_TRACKING_PLAN, proveri properties, potvrdi sa product da nema viška. Jedan `email` u `user.signup_completed` properties može biti OK ako je hashed; raw email nije.',
        ],
        callouts: [
          {
            type: 'warning',
            title: 'PII u PostHog',
            content:
              'PostHog session replay snima DOM — maskiraj input polja sa sensitive data (password, credit card) u React komponentama. Koristi data attributes za masking.',
          },
          {
            type: 'company-rule',
            title: 'Analytics off u testu',
            content:
              'CI i e2e okruženje: ANLYTICS_ENABLED=false ili mock. Fake eventi u produkcijskom PostHog projektu kvare metrike.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'payment_completed event gde pouzdano?',
        options: ['Samo React onClick', 'Server nakon potvrde payment-a', 'CSS', 'localStorage'],
        correctIndex: 1,
      },
    ],
  },
  {
    slug: 'git-workflow',
    track: 'developer',
    title: 'Git workflow',
    outcome:
      'Svakodnevno radiš sa branch-ima, merge/rebase, stash, conflict resolution i čistom istorijom.',
    difficulty: 'intermediate',
    whyMatters: [
      'Loš Git = izgubljen kod, merge hell, production incident.',
      'Git je review boundary — bez njega nema PR quality gate-a.',
      'Squash merge na main drži čitljiv log.',
    ],
    sections: [
      {
        id: 'mental-model',
        title: 'Mentalni model',
        paragraphs: [
          'Git nije samo „save button" za kod — to je distribuirani sistem za verzionisanje koji omogućava paralelan rad, review pre merge-a i rollback u produkciji. U stefdev workflow-u, Git je granica između tvog lokalnog rada i koda koji ide na main i u produkciju. Bez Git discipline, nema PR quality gate-a.',
          'Repository = folder + kompletna istorija svih promena. Svaki commit je snapshot celog projekta u tom trenutku — ne samo diff, već pointer na tree objekata. Zato možeš checkout-ovati bilo koji commit i dobiti tačno stanje koda iz prošlosti.',
          'Commit = snapshot sa porukom koja objašnjava ZAŠTO, ne samo šta. U stefdev-u koristimo Conventional Commits: `feat(users): add registration`, `fix(auth): handle expired token`. Poruka se vidi u git log, Linear link, i changelog-u.',
          'Branch = paralelna linija razvoja. `main` je uvek deployable; feature branch (`feat/lin-123-user-api`) je izolovan rad. Ne razbijaš main dok feature nije spreman, testiran i review-ovan. Branch je jeftin — pravi novi za svaki Linear issue.',
          'Remote (GitHub) = backup i collaboration hub. `origin` je default remote. `git push` šalje tvoje commit-e na GitHub; `git pull` preuzima tuđe. U stefdev-u, GitHub hostuje repo, PR-ove, CI checks i branch protection na main.',
          'Diff = razlika između dve verzije. Osnova code review-a — reviewer gleda diff u PR-u, ne ceo fajl. `git diff` lokalno pre commit-a; `git diff main..HEAD` vidiš šta tvoj branch dodaje.',
          'Staging area (`git add`) biraš šta ulazi u sledeći commit. Ne moraš commit-ovati sve promene odjednom — `git add -p` za interaktivni izbor hunks. Ovo omogućava mali, fokusirani commit-e umesto jednog „wip everything" commit-a.',
        ],
        mermaid: `gitGraph
   commit id: "init"
   branch feat/user-api
   checkout feat/user-api
   commit id: "add endpoint"
   commit id: "add tests"
   checkout main
   merge feat/user-api tag: "squash merge"`,
        table: {
          headers: ['Koncept', 'Šta je', 'Zašto bitno u stefdev'],
          rows: [
            ['Repository', 'Folder + istorija', 'Jedan izvor istine na GitHub'],
            ['Commit', 'Snapshot + message', 'Rollback, audit, changelog'],
            ['Branch', 'Paralelna linija', 'Izolacija po Linear issue'],
            ['PR', 'Predlog merge + review', 'Quality gate pre main'],
            ['Merge', 'Spajanje branch-a', 'Integracija feature-a'],
            ['Rebase', 'Premesti commits', 'Čist diff — samo lokalno'],
            ['Stash', 'Privremeno sakrij WIP', 'Hitni switch branch-a'],
            ['Conflict', 'Dve promene istog mesta', 'Ručno rešenje + test'],
          ],
        },
        callouts: [
          {
            type: 'company-rule',
            title: 'main je protected',
            content:
              'Nikad direktan push na main u stefdev repo-ima. Svaki merge ide kroz PR sa review i green CI. Branch protection je enforced na GitHub-u.',
          },
        ],
      },
      {
        id: 'daily-workflow',
        title: 'Dnevni workflow — korak po korak',
        paragraphs: [
          'Svaki radni dan u stefdev-u počinje i završava istim Git ritualom. Nije birokratija — to je način da izbegneš merge conflict na kraju dana, izgubljen kod i PR sa 50 unrelated fajlova. Bash script ispod je template koji internalizuješ posle nedelju dana.',
          'Korak 1: Ažuriraj main. `git switch main && git pull origin main`. Uvek počni sa najnovijim main-om pre kreiranja feature branch-a. Ako radiš na feature branch-u više dana, sync sa main bar jednom dnevno — manji conflict-i.',
          'Korak 2: Novi feature branch. `git switch -c feat/lin-123-user-registration`. Ime branch-a: tip/linear-id-kratki-opis. `feat/`, `fix/`, `chore/` prefix. Linear ID u imenu omogućava automatsko linkovanje u GitHub PR.',
          'Korak 3: Radi i commit-uj često. Mali commit-ovi = lakši review, lakši revert, jasna istorija. Pre svakog `git add`, pogledaj `git diff` — znaš tačno šta stage-uješ. Commit message opisuje logičnu jedinicu: implementacija odvojena od testova.',
          'Korak 4: Sync sa main tokom rada. `git fetch origin` pa `git merge origin/main` ili `git rebase origin/main`. Ne čekaj dan pred PR — conflict raste sa vremenom. Oba pristupa su OK u stefdev-u ako znaš razliku (vidi sekciju Merge vs Rebase).',
          'Korak 5: Push i PR. `git push -u origin feat/lin-123-...`. Otvori PR na GitHub, popuni template (Summary, Linear link, Test plan). Linkuj Linear issue — automatski update statusa.',
          'Korak 6: Posle merge-a. `git switch main && git pull`. Obriši lokalni branch (`git branch -d feat/...`). Obriši remote branch ako je ostao. Čist workspace za sledeći task — i nova Cursor sesija za novi Linear issue.',
          'Pre završetka rada proveri i udaljeno stanje: `git status` treba da pokaže čist working tree, a važni commit-i treba da budu push-ovani. Lokalni laptop nije backup; remote branch omogućava nastavak rada, CI proveru i oporavak ako se okruženje pokvari.',
        ],
        code: [
          {
            language: 'bash',
            title: 'Kompletan dnevni Git workflow',
            code: `# === 1. AŽURIRAJ MAIN ===
git switch main
git pull origin main
git status

# === 2. NOVI FEATURE BRANCH ===
git switch -c feat/lin-123-user-registration

# === 3. RADI I COMMIT-UJ ČESTO ===
git diff
git add src/controllers/UserController.ts src/services/UserService.ts
git diff --staged
git commit -m "feat(users): add registration endpoint"

git add tests/user.service.test.ts
git commit -m "test(users): registration conflict case"

# === 4. SYNC SA MAIN TOKOM RADA ===
git fetch origin
git merge origin/main

# === 5. PUSH I PR ===
git push -u origin feat/lin-123-user-registration
# Otvori PR na GitHub, linkuj Linear issue LIN-123

# === 6. POSLE MERGE-A ===
git switch main
git pull origin main
git branch -d feat/lin-123-user-registration`,
          },
        ],
        callouts: [
          {
            type: 'tip',
            title: 'git diff pre git add',
            content:
              'Navika: diff → add → diff --staged → commit. Nikad blind add . — AI često generiše unrelated fajlove u working directory.',
          },
        ],
      },
      {
        id: 'commands',
        title: 'Komande — shared i napredno',
        paragraphs: [
          'Ne moraš znati svaku Git komandu napamet — ali ovih 15 koristiš svaki dan u stefdev-u. Ostale traži u dokumentaciji kad zatreba. Tabele ispod su referenca, ne memorijski test.',
          '`git status` — uvek prva komanda. Pokazuje: na kom branch-u si, šta je modified/staged/untracked, da li si ahead/behind remote. Pre svakog commit-a, push-a i merge-a.',
          '`git log --oneline -10` — poslednjih 10 commit-a, kompaktno. Za orijentaciju: da li sam na pravom branch-u, šta je poslednje commit-ovano, da li je merge prošao.',
          '`git fetch` — preuzmi promene sa remote BEZ merge-a u tvoj branch. Bezbedno — ne menja tvoj working directory. Koristi pre `git log origin/main` da vidiš šta je novo na main-u.',
          '`git restore <file>` — odbaci lokalne promene u fajlu, vrati na poslednji commit. OPREZNO — nema undo. Za celu working directory: `git restore .`. Alternativa starijem `git checkout -- file`.',
          '`git cherry-pick <hash>` — uzmi jedan specifičan commit sa drugog branch-a. Koristi za hotfix: commit fix na main, cherry-pick u feature branch da ne divergira.',
          '`git revert <hash>` — kreira NOVI commit koji poništava promene starog. Bezbedno na shared branch-u (main) — ne menja istoriju. Preferiraj revert umesto reset na produkciji.',
        ],
        table: {
          headers: ['Komanda', 'Šta radi', 'Kada', 'Oprez'],
          rows: [
            ['git clone <url>', 'Klonira repo', 'Prvi put', '—'],
            ['git status', 'Prikaz promena', 'Pre commit-a', '—'],
            ['git add <file>', 'Stage', 'Pre commit-a', 'Proveri diff'],
            ['git commit -m "msg"', 'Snapshot', 'Logična jedinica', '—'],
            ['git push', 'Šalje na remote', 'Posle commit-a', '—'],
            ['git pull', 'Fetch + merge', 'Pre novog rada', '—'],
            ['git fetch', 'Preuzmi bez merge', 'Vidi remote', '—'],
            ['git switch -c name', 'Novi branch', 'Feature start', '—'],
            ['git merge branch', 'Spoji branch', 'Integracija', 'Conflict moguć'],
            ['git pull --rebase', 'Pull sa rebase', 'Čist lokalni log', 'Ne na shared'],
            ['git rebase main', 'Rebase na main', 'Update feature', 'Nikad na shared'],
            ['git stash', 'Sakrij WIP', 'Hitno switch', 'Ne zaboravi pop'],
            ['git stash pop', 'Vrati stash', 'Nastavi rad', 'Conflict moguć'],
            ['git cherry-pick <hash>', 'Jedan commit', 'Hotfix pick', '—'],
            ['git reset --soft HEAD~1', 'Undo commit, zadrži promene', 'Fix message', 'Samo lokalno'],
            ['git revert <hash>', 'Safe undo na shared', 'Prod fix', 'Prefer na shared'],
            ['git restore <file>', 'Vrati fajl', 'Odbaci greške', 'Nema undo'],
          ],
        },
      },
      {
        id: 'merge-vs-rebase',
        title: 'Merge vs Rebase — detaljno',
        paragraphs: [
          'Merge i rebase su dva načina da integrišeš promene sa main-a u tvoj feature branch. Oba su validna u stefdev-u — ali imaju različite posledice na istoriju i različita pravila kada ih koristiti.',
          'Merge kreira merge commit koji spaja dve linije istorije. Git log pokazuje tačan istorijat: „ovde sam merge-ovao main u feature". Prednost: ne menja postojeće commit hash-eve — bezbedno ako je neko već pull-ovao tvoj branch. Mana: „diamond" graf u log-u, teže čitanje.',
          'Rebase „premesta" tvoje commit-e na vrh novog base-a (main). Git log izgleda linearno — kao da si uvek radio na najnovijem main-u. Prednost: čist diff u PR-u, lakše bisect. Mana: menja commit hash-eve — opasno na branch-u gde drugi rade.',
          'Company default za integraciju PR-a na main: squash merge. GitHub spaja sve tvoje commit-e u JEDAN commit na main-u. Main log: `feat(users): registration (LIN-123)` — čitljivo. Tvoji lokalni „wip" i „fix typo" commit-i se ne prenose na main.',
          'Lokalno na feature branch-u PRE PR-a: merge `origin/main` ILI rebase na `origin/main` — oba OK. Merge je bezbedniji za početnike. Rebase daje čistiji PR diff ako imaš puno lokalnih commit-a. Posle rebase-a, push zahteva `--force-with-lease` — SAMO na svoj feature branch.',
          'NIKAD rebase branch-a na koji drugi ljudi push-uju (shared team branch, `develop` ako tim koristi). Menja istoriju — kolegin `git pull` puca. NIKAD force push na main — branch protection bi trebalo da spreči, ali i pokušaj je incident.',
          'Hotfix na produkciji: branch od main → fix → PR → merge. Ako fix treba i u feature branch-u: cherry-pick commit hash-a, ne copy-paste koda. Revert na main za rollback: `git revert` kreira anti-commit — safe za shared branch.',
        ],
        table: {
          headers: ['Situacija', 'Preporuka', 'Zašto'],
          rows: [
            ['Update feature sa main', 'merge origin/main ILI rebase main', 'Sync pre PR'],
            ['Integracija PR na main', 'Squash merge (stefdev default)', 'Jedan commit per feature'],
            ['Shared timski branch', 'Merge, ne rebase', 'Ne menjaj istoriju drugih'],
            ['Lokalni WIP switch', 'git stash', 'Brzo bez commit-a'],
            ['Hotfix na prod', 'Branch od main, revert/cherry-pick', 'Siguran rollback'],
          ],
        },
        code: [
          {
            language: 'bash',
            title: 'Rebase feature na main (lokalno)',
            code: `# Na feature branch-u
git fetch origin
git rebase origin/main
# Ako conflict — reši, zatim:
git add <resolved-files>
git rebase --continue
# Ako želiš odustati od rebase-a:
# git rebase --abort

# Posle rebase-a push zahteva force — SAMO na svoj feature branch
git push --force-with-lease`,
          },
          {
            language: 'bash',
            title: 'Merge main u feature (alternativa)',
            code: `git fetch origin
git merge origin/main
# Reši conflict ako ima, commit merge
git push`,
          },
        ],
        callouts: [
          {
            type: 'warning',
            title: 'force push',
            content:
              'git push --force samo na SVOJ feature branch. --force-with-lease je sigurnija varijanta (ne overwrite ako je neko push-ovao). Nikad na main.',
          },
        ],
      },
      {
        id: 'stash',
        title: 'Stash — kada i kako',
        paragraphs: [
          'Git stash je privremeni „fiole" za uncommitted promene. Kada radiš na feature A i hitno treba fix na main ili drugi branch — ali nisi spreman za commit (kod je pola gotov, testovi padaju) — stash je rešenje.',
          '`git stash push -m "WIP user form validation"` sakriva sve staged i unstaged promene. Working directory postaje čist — kao posle fresh checkout-a. Branch se ne menja; samo se promene skladište u stash stack.',
          '`git stash list` prikazuje sve stash-e sa porukama. Možeš imati više: stash@{0}, stash@{1}. Stariji na dnu. Uvek piši opisnu poruku — „WIP" za 5 stash-eva je neupotrebljivo.',
          '`git stash pop` primenjuje najnoviji stash i briše ga iz liste. `git stash apply` primenjuje ali zadržava kopiju — koristi ako nisi siguran da će apply proći bez conflict-a.',
          'Conflict pri stash pop je isti kao merge conflict — Git markeri u fajlu, ručno reši, `git add`, nastavi rad. Stash ne gubi promene čak i pri conflict-u — ostaje u listi dok ga eksplicitno ne drop-uješ.',
          'Stash ne uključuje untracked fajlove po default-u. Za nove fajlove: `git stash push -u -m "message"` (include untracked). Ignored fajlovi (.env) nikad ne idu u stash — i ne treba.',
          'Anti-pattern: stash kao „permanent storage". Stash traje nedeljama, zaboraviš šta je unutra, pop-uješ na pogrešan branch. Ako je kod spreman za commit — commit-uj. Stash je za minuti do sat vremena, ne za dane.',
        ],
        code: [
          {
            language: 'bash',
            title: 'Stash primer — hitan bugfix',
            code: `# Rad na feature-u, hitan bugfix
git stash push -m "WIP registration validation"
git switch main
git pull
git switch -c fix/lin-456-login-error
# ... fix, commit, push, PR ...
git switch feat/lin-123-user-registration
git stash list
git stash pop
# Ako conflict — reši markere, git add, nastavi rad`,
          },
        ],
        callouts: [
          {
            type: 'tip',
            title: 'Stash sa porukom',
            content:
              'Uvek -m "opis". Posle 3 dana, stash@{2}: WIP ti ništa ne znači; stash@{2}: WIP registration email validation ti spašava sat vremena.',
          },
        ],
      },
      {
        id: 'conflict',
        title: 'Conflict resolution — primer',
        paragraphs: [
          'Merge conflict se dešava kada Git ne može automatski spojiti promene — isti deo fajla je promenjen na oba branch-a. To nije greška — to je normalan deo timskog rada. U stefdev-u, conflict resolution je veština koju očekujemo od svakog developera posle prvog meseca.',
          'Git markira conflict u fajlu sa markerima: `<<<<<<< HEAD` (tvoja verzija na trenutnom branch-u), `=======` (separator), `>>>>>>> origin/main` (verzija sa branch-a koji merge-uješ). Tvoj posao: pročitaj obe verzije, razumi intent, izaberi ili kombinuj ispravnu logiku.',
          'Ne biraj slepo „tvoju" ili „njihovu" verziju. Pitanja: šta je main promenio i zašto? Da li tvoja promena i dalje ima smisla uz tu promenu? Da li treba kombinacija (tvoj novi feature + njihov bugfix u istom fajlu)?',
          'Posle ručnog rešenja: obriši SVE Git markere (`<<<<<<<`, `=======`, `>>>>>>>`). Fajl mora biti validan kod. Pokreni testove — conflict resolution lako uvede syntax error ili logički bug. `git add <file>` markira conflict kao rešen.',
          'Nastavi merge ili rebase: za merge `git commit` (Git predloži poruku). Za rebase `git rebase --continue`. `git status` pokazuje koji fajlovi su još u conflict stanju.',
          'Alati za pomoć: VS Code / Cursor built-in conflict resolver (Accept Current, Accept Incoming, Accept Both). `git mergetool` za eksterni tool. Ali razumi šta radiš — blind Accept Current je čest uzrok production bug-a.',
          'Prevencija: čest sync sa main (dnevno), mali PR-ovi (manje fajlova = manje conflict šanse), komunikacija u timu kad dva čoveka diraju isti modul. U stefdev-u, ako dva issue-a diraju isti fajl — koordinacija u Slack pre nego što oba otvore PR.',
        ],
        code: [
          {
            language: 'typescript',
            title: 'Conflict u kodu — pre i posle',
            code: `// Git conflict markeri u fajlu:
<<<<<<< HEAD
const port = Number(process.env.PORT) || 3000;
=======
const port = parseInt(process.env.PORT ?? '8080', 10);
>>>>>>> origin/main

// POSLE ručnog rešenja — jedna ispravna verzija:
const port = Number(process.env.PORT) || 3000;

// Zatim:
// git add src/config/server.ts
// git commit   (merge)
// ili git rebase --continue`,
          },
          {
            language: 'bash',
            title: 'Conflict tok',
            code: `git merge origin/main
# Auto-merging src/config/server.ts
# CONFLICT (content): Merge conflict in src/config/server.ts

git status   # vidi "both modified"
# Otvori fajl, reši markere, pokreni testove
git add src/config/server.ts
git commit -m "merge main into feature, resolve port config"`,
          },
        ],
        callouts: [
          {
            type: 'warning',
            title: 'Ne commit-uj markere',
            content:
              'Pre commit-a, grep za <<<<<<< u projektu. Conflict markeri u main-u = instant production incident. CI bi trebalo da hvata, ali proveri ručno.',
          },
        ],
      },
      {
        id: 'why-small-commits',
        title: 'Zašto mali commit-ovi i squash',
        paragraphs: [
          'Mali commit-ovi su navika koja odvaja profesionalnog developera od nekoga ko commit-uje „end of day dump". U stefdev PR review-u, diff od 2000 linija u jednom commit-u dobija komentar „molim split" — reviewer ne može kvalitetno pregledati sve odjednom.',
          'Prednost malih commit-a tokom rada: lak revert jedne promene (`git revert <hash>`), bisect za pronalaženje bug-a (koji commit je uveo regression), jasna istorija za tebe kad se vratiš za nedelju dana. „feat: add endpoint" i „test: add endpoint tests" su dva commit-a, ne jedan.',
          'PR diff je druga priča od lokalne istorije. Tokom rada, commit-uj često lokalno. Na GitHub PR-u, reviewer vidi ukupan diff branch-a vs main — ne mora gledati svaki commit posebno. Squash merge na main spaja tvoje lokalne commit-e u jedan čist commit na main-u.',
          'Squash merge na main = stefdev default. Main log: `feat(users): add registration endpoint (LIN-123)` — jedan commit per feature. Nema „wip", „fix review comment", „oops typo" na main-u. Produkcijski changelog je čitljiv.',
          'Lokalni „wip" commit-i su OK — oni ne idu na main zbog squash-a. Ne troši vreme na savršen commit message za svaki save tokom dana. Ali pre PR-a, proveri da nemaš committed secrets, debug console.log ili unrelated promene.',
          'Kada NE squash: hotfix revert mora biti precizan — revert jednog commit-a na main. Ako je sve squash-ovano u jedan, revert vraća ceo feature. Zato su jasni PR opisi i test plan važni — dokumentacija onoga što je u tom squash commit-u.',
          'Balans: commit često lokalno (5-15 min rada), push na remote bar jednom dnevno (backup), PR kad je feature kompletan sa testovima. Squash na merge drži main čistim. Ovo je stefdev standard — ne Git gospel, ali radi za tim od 2 do 20 developera.',
        ],
        links: [
          {
            label: 'Git dokumentacija',
            url: 'https://git-scm.com/doc',
          },
          {
            label: 'GitHub Flow',
            url: 'https://docs.github.com/en/get-started/using-github/github-flow',
          },
        ],
        callouts: [
          {
            type: 'company-rule',
            title: 'Squash merge na main',
            content:
              'GitHub PR merge method u stefdev repo-ima: Squash and merge. Fast-forward i merge commit su disabled na main.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Kada NE rebase-uješ?',
        options: [
          'Lokalni feature branch',
          'Shared branch na koji drugi push-uju',
          'Pre PR-a',
          'Nakon fetch',
        ],
        correctIndex: 1,
        explanation: 'Rebase menja istoriju — lomi pull za druge na shared branch-u.',
      },
      {
        question: 'Šta radi git stash?',
        options: [
          'Briše branch',
          'Privremeno sakrije uncommitted promene',
          'Merge-uje main',
          'Deploy na prod',
        ],
        correctIndex: 1,
      },
      {
        question: 'Company default merge na main?',
        options: ['Fast-forward samo', 'Squash merge', 'Nikad merge', 'Rebase main na feature'],
        correctIndex: 1,
      },
    ],
  },
  {
    slug: 'pr-review',
    track: 'developer',
    title: 'PR i code review',
    outcome:
      'Šalješ čiste PR-ove sa checklist-om, odgovaraš na review i znaš kada request changes.',
    difficulty: 'intermediate',
    whyMatters: [
      'PR je quality gate pre produkcije.',
      'Loš PR opis = spor review i pogrešan merge.',
      'Review etiquette ubrzava tim — ne blokira bez razloga.',
    ],
    sections: [
      {
        id: 'pre-pr-checklist',
        title: 'Pre-PR checklist — 11 stavki',
        paragraphs: [
          'Pre-PR checklist nije forma radi forme — to je filter koji sprečava da očigledne greške stignu do reviewera. U stefdev-u, reviewer ne bi trebalo da nalazi lint greške, nedostajuće testove ili API keys u diff-u. To troši vreme celog tima i odugovlači merge.',
          'Stavka 1-2: Linear issue linkovan (LIN-XXX u PR title ili body) i branch kreiran od aktuelnog main-a. `git log --oneline main..HEAD` pokazuje samo tvoje commit-e. Ako vidiš tuđe commit-e, rebase ili merge main pre PR-a.',
          'Stavka 3-5: Scope, lint, testovi. PR radi SAMO ono što issue traži — nema „usput sam refaktorisao ceo modul" ili unrelated formatiranje. `npm run lint && npm run build && npm test` — sve green lokalno pre push-a. CI će ponoviti, ali ne čekaj CI da ti kaže za očigledno.',
          'Stavka 6-8: Ručno testiranje happy i error path-a. curl ili Postman za API; browser za UI. Proveri 401 bez tokena, 404 za nepostojeći ID, 422 za invalid input. grep diff za API_KEY, password, secret — secrets u git istoriji su incident čak i ako odmah obrišeš.',
          'Stavka 9-11: Migracije (up i down testirani), docs ažurirani ako API menja contract, self-review diff-a liniju po liniju. Self-review hvata 50% problema pre nego što reviewer vidi PR — pročitaj svoj diff kao da si tuđi kod.',
          'Pre slanja proveri i operativni rizik: da li promena zahteva novu env varijablu, feature flag, redosled deploy-a ili backfill podataka. To napiši u PR Notes sekciji, jer kod može biti ispravan a deploy ipak neuspešan ako konfiguracija nije spremna.',
          'Self-review radi nad tačnim diff-om koji ide u PR, ne samo nad otvorenim fajlovima u editoru. Pregledaj renamed i deleted fajlove, generisane migracije, lock file i staged/untracked stanje; neželjeni deletion ili paket dodat greškom lako promaknu fokusiranom čitanju implementacije.',
        ],
        table: {
          headers: ['#', 'Stavka', 'Provera'],
          rows: [
            ['1', 'Linear issue linkovan', 'LIN-XXX u PR title/body'],
            ['2', 'Branch od aktuelnog main-a', 'git log --oneline main..HEAD'],
            ['3', 'Samo promene za ovaj task', 'Nema unrelated format/fix'],
            ['4', 'Lint/typecheck prolazi', 'npm run lint && npm run build'],
            ['5', 'Testovi prolaze', 'npm test'],
            ['6', 'Ručno testirano happy path', 'curl ili UI'],
            ['7', 'Ručno testirano error path', '401, 404, validation'],
            ['8', 'Nema secrets u diff-u', 'grep za API_KEY, password'],
            ['9', 'Migracije ako treba', 'Up i down razumljivi'],
            ['10', 'API/docs ažurirani ako treba', 'README ili OpenAPI'],
            ['11', 'Self-review diff-a', 'Pročitao svaku liniju diff-a'],
          ],
        },
        callouts: [
          {
            type: 'company-rule',
            title: 'PR template',
            content:
              'Svaki stefdev PR: Summary, Linear link, Test plan (checkbox lista), Screenshots za UI, Notes za reviewer (rizici, follow-up).',
          },
        ],
      },
      {
        id: 'pr-body',
        title: 'Kako pisati PR opis',
        paragraphs: [
          'PR opis je prva stvar koju reviewer čita — loš opis = reviewer mora pogadjati intent, pita 5 pitanja pre nego što gleda kod, review traje 3 dana umesto 3 sata. Dobro napisan PR opis omogućava reviewer-u da razume kontekst za 2 minuta.',
          'Summary: 2-3 rečenice šta i zašto. Ne „fixed bug" — već „Dodaje ownership proveru u TaskService.delete — ranije bilo koji auth user mogao obrisati tuđi task (IDOR). Closes LIN-456." Reviewer odmah zna scope i security kontekst.',
          'Test plan: konkretni koraci koje reviewer može pratiti. Checkbox lista sa expected outcome. „POST /tasks sa tuđim taskId → 403" je bolje od „testirao sam". Reviewer može verifikovati ili trust-ovati ako CI + test plan pokrivaju.',
          'Screenshots/video za UI promene — obavezno. Before/after za visual change. Za API-only PR, curl primeri u Test plan sekciji. Animacije za loading states ako su relevantne.',
          'Notes sekcija: poznate limitacije („pagination nije u ovom PR-u — LIN-789"), follow-up taskovi, breaking changes sa migration uputstvom. Reviewer ceni iskrenost — bolje upozori na rizik nego da ga sakrije.',
          'Šta NE ide u PR body: copy-paste cela commit istorija, unrelated rambling, „please review ASAP" bez razloga. Link na Linear issue umesto copy-paste celog issue opisa — reviewer ima pristup Linear-u.',
          'Za rizičnu promenu dodaj rollout i rollback: kojim redosledom se puštaju migracija i aplikacija, koji dashboard ili log potvrđuje uspeh i kako se vraća prethodno ponašanje. Reviewer tada ocenjuje ne samo da li kod radi lokalno, već i da li promena može bezbedno da živi u produkciji.',
        ],
        code: [
          {
            language: 'markdown',
            title: 'PR body primer — stefdev template',
            code: `## Summary
Dodaje POST /api/users za registraciju sa bcrypt hash i email unique proveru.
Closes LIN-123.

## Test plan
- [ ] POST valid user → 201 + body bez passwordHash
- [ ] Duplicate email → 409
- [ ] Invalid email → 422
- [ ] npm test prolazi

## Screenshots
N/A — API only

## Notes
- JWT login je follow-up LIN-124
- Nema migracije — users tabela postoji`,
          },
        ],
      },
      {
        id: 'review-etiquette',
        title: 'Review etiquette — autor i reviewer',
        paragraphs: [
          'Code review u stefdev-u je kolaborativni proces, ne sud. Cilj je bolji kod u main-u, ne dokazivanje ko zna više. Loša etiquette usporava tim, odvraća ljude od pitanja i stvara „us vs them" dinamiku između autora i reviewera.',
          'Autor PR-a: ne argue bez razloga. Ako reviewer traži promenu, razmisli — možda vidi edge case koji ti nisi. Ako se ne slažeš, objasni sa kodom, testom ili linkom na spec — ne sa „ali meni radi". Fix u novom commit-u; ne amend posle review starta ako tim koristi squash (reviewer je već video stari hash).',
          'Autor: odgovori na SVAKI komentar — Resolved, reply sa objašnjenjem, ili „done in abc123". Nerešeni thread-ovi blokiraju merge u nekim repo setup-ima. Re-request review kad si spreman — ne očekuj da reviewer proaktivno vidi novi push.',
          'Reviewer: komentari na kod, ne na osobu. „Ova funkcija ima N+1" umesto „ti uvek praviš N+1". Predloži alternativu ili link na docs — ne samo „ovo je loše". Razlikuj nit (style, naming) od must-fix (security, data loss, broken test).',
          'Kada request changes: logička greška, nedostaje test za novi behavior, security (IDOR, secret leak, SQL injection), breaking API bez dogovora, N+1 na list endpoint. Kada approve sa komentarima: naming predlog, mali refactor, optional optimization — autor može fix u follow-up PR-u.',
          'Kada approve: CI je green, test plan je smislen, nema must-fix problema. Ne blokiraj PR 2 dana zbog `const` vs `let` — ostavi komentar i approve. Reviewer vreme je dragoceno; fokusiraj na ono što može pasti u produkciju.',
          'SLA u stefdev timu: reviewer odgovori u roku od 1 radnog dana. Autor fix review feedback u roku od 1 radnog dana. Hitni hotfix PR — označi u Slack, reviewer prioritizuje. Normalni feature PR — strpljenje obostrano.',
        ],
        mermaid: `flowchart LR
    A[Open PR] --> B[CI checks]
    B --> C[Reviewer]
    C --> D{Verdict}
    D -->|Approve| E[Squash merge]
    D -->|Request changes| F[Author fix + push]
    F --> C
    D -->|Comment| G[Discussion]
    G --> C`,
        callouts: [
          {
            type: 'tip',
            title: 'Nit vs must-fix',
            content:
              'Označi komentar prefiksom: [nit] za style, [must] za blocker. Autor zna šta mora pre merge-a.',
          },
        ],
      },
      {
        id: 'responding',
        title: 'Odgovaranje na review',
        paragraphs: [
          'Dobro odgovaranje na review komentare je veština koja ubrzava tvoj PR do merge-a. Loše odgovaranje — ignorisanje, defensive ton, ili push novog koda bez objašnjenja — vraća PR na početak review ciklusa.',
          'Za svaki thread: fix ILI objašnjenje zašto ne. „Fixed in abc123" sa linkom na commit. „Ne menjam jer spec kaže X (link)" — validan odgovor ako je tačan. „Neću" bez objašnjenja — nije validan odgovor.',
          'Push novi commit sa fix-om — ne force push na shared branch. `git add -p` za interaktivni stage samo fix delova — ne uključi unrelated promene koje si „usput" napravio. Commit message: `fix: address review - add ownership check`.',
          'Re-request review eksplicitno na GitHub-u kad si spreman. Reviewer ne dobija notifikaciju za svaki push — samo za re-request. U Slack-u možeš ping-ovati ako je hitno, ali ne za svaki minor fix.',
          'Ako reviewer traži veliki refactor van PR scope-a („prepiši ceo modul u functional style") — ne odbij agresivno, ali eskaliraj: Slack thread sa Linear linkom, taguj tech lead. Scope creep u review-u usporava oba issue-a. Dogovor: follow-up issue za refactor, merge trenutni PR.',
          'Batch fix: ako imaš 5 review komentara, fix sve pa push jednom — ne 5 push-eva za svaki komentar posebno. Ali ako je jedan komentar kompleksan (arhitekturalna promena), push interim fix i obavesti reviewera.',
          'Kada komentar otkrije širi problem, prvo potvrdi zajedničko razumevanje pre velikog rework-a. Kratak odgovor sa predloženim smerom i posledicama sprečava da autor i reviewer provedu još jedan ciklus rešavajući različite probleme.',
        ],
        code: [
          {
            language: 'bash',
            title: 'Fix review feedback',
            code: `# Nakon review komentara
git switch feat/lin-123-user-registration
# ... napravi promene ...
git add -p   # stage interaktivno — samo fix delovi
git commit -m "fix: address review - ownership check in service"
git push
# Na GitHub: Re-request review`,
          },
        ],
      },
      {
        id: 'reviewer-checklist',
        title: 'Reviewer checklist',
        paragraphs: [
          'Kada si reviewer u stefdev PR-u, tvoja odgovornost je gatekeeping pre produkcije — ali konstruktivno. Ova checklist pokriva oblasti koje često propuštaju i autori i AI-generisani kod. Prođi je sistematski, ne nasumično.',
          'Scope: da li PR radi SAMO ono što Linear issue traži? Diff sa 30 fajlova za „dodaj email validaciju" je red flag — traži split ili objašnjenje. Unrelated refaktor u istom PR-u otežava revert ako nešto pukne.',
          'Architecture: promene u pravom sloju? Controller thin — samo HTTP mapiranje. Business logic u Service. DB u Repository. Fat controller sa raw SQL je stefdev anti-pattern bez obzira da li radi.',
          'Security: input validated (Zod, class-validator)? Ownership provera — user može pristupiti samo svojim resursima? Secrets u diff-u? SQL injection — parametrizovani query? Auth na svim mutating endpoint-ima?',
          'Errors: ispravni HTTP status kodovi (201 create, 409 conflict, 422 validation, 403 forbidden)? Error body konzistentan sa ostatkom API-ja? Ne leak-uj stack trace u production response.',
          'Tests: novi behavior ima test? Happy + error path? Test stvarno assert-uje behavior, ne samo da je funkcija pozvana? CI green pre approve — ne approve „uz uslov da će CI proći".',
          'Data: migracija safe? Down metoda razumljiva? Index na nove FK kolone? N+1 na novi list endpoint? Diff size razuman — ako PR ima 1000+ linija, razmotri da li može split.',
        ],
        table: {
          headers: ['Area', 'Pitanje', 'Must-fix primer'],
          rows: [
            ['Scope', 'Da li PR radi samo ono što issue traži?', 'Unrelated refaktor'],
            ['Layers', 'Controller thin? Business u Service?', 'SQL u controller'],
            ['Security', 'Input validated? Ownership? Secrets?', 'IDOR, API key u kodu'],
            ['Errors', 'Ispravni status kodovi?', '500 umesto 422'],
            ['Tests', 'Happy + error path?', 'Nema testa za novi endpoint'],
            ['Data', 'Migracija safe? Rollback?', 'Nema index na FK'],
            ['UX', 'Loading/error states na FE?', 'Broken UI na slow network'],
          ],
        },
        callouts: [
          {
            type: 'company-rule',
            title: 'CI green pre approve',
            content:
              'Ne approve PR sa failing CI osim ako je flaky test poznat i dokumentovan. Autor fix-uje ili re-run sa objašnjenjem.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Pre PR-a šta MORA prolaziti?',
        options: [
          'Samo git push',
          'Lint, test, self-review diff-a',
          'Samo Linear ticket',
          'Deploy na staging solo',
        ],
        correctIndex: 1,
      },
      {
        question: 'Kada reviewer request changes?',
        options: [
          'Različit stil imena varijable bez bug-a',
          'Security bug ili nedostaje test za novi behavior',
          'PR je mali',
          'Autor je nov u projektu',
        ],
        correctIndex: 1,
      },
      {
        question: 'Šta ide u PR Summary?',
        options: [
          'Samo „done"',
          'Šta, zašto, link na Linear',
          'Cela istorija commit-ova copy-paste',
          'Samo screenshots',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    slug: 'ai-development',
    track: 'developer',
    title: 'Razvoj uz AI',
    outcome:
      'Pratiš 10-korakni AI workflow: plan → verify → mali diff → human review → PR.',
    difficulty: 'intermediate',
    whyMatters: [
      'AI bez discipline generuje slop — debeo controller, any, bez testova.',
      'Fresh session za novi task sprečava context pollution.',
      'Human diff read je non-negotiable.',
    ],
    sections: [
      {
        id: 'workflow-10',
        title: '10 koraka AI coding workflow',
        paragraphs: [
          'AI coding alati (Cursor, Copilot) su multiplikatori produktivnosti u stefdev-u — ali samo sa disciplinom. Bez procesa, AI generuje 500 linija koda koji prolaze lint ali ne rešavaju pravi problem, imaju N+1, nemaju testove i koriste `any` svuda. Ovih 10 koraka je stefdev standard za svaki netrivijalan task.',
          'Korak 1: Pročitaj Linear issue + spec + acceptance criteria. Razumi ŠTA treba i KADA je done. Ako AC nije jasan, pitanje u Slack PRE nego što otvoriš Cursor. AI ne može popuniti praznine u spec-u — samo pogodi.',
          'Korak 2: Inspect repo — AI u read-only modu. Nema edit dok ne razumeš folder strukturu, postojeće pattern-e, naming konvencije. „Pročitaj src/services/ i reci mi kako se pravi novi service" je dobar prvi prompt.',
          'Korak 3: Postavi pitanja za ambiguitete u Slack thread sa Linear linkom. „Da li registration šalje welcome email?" — odgovor product-a sprečava rework. Ne pretpostavljaj.',
          'Korak 4: Plan u markdown: fajlovi za create/modify, API contract, DB promene, test cases, security considerations, redosled implementacije. AI može pomoći u generisanju plana — ali ti ga review-uješ.',
          'Korak 5: Verify plan — sam za mali task, sa seniorom za netrivijalan (auth, payment, migracija). Plan odobren PRE implementacije. Ispravka plana je jeftina; ispravka 20 fajlova posle — skupa.',
          'Korak 6-7: Implementacija u malim komadima sa kontinuiranom validacijom. Jedan fajl ili jedan endpoint po iteraciji. Posle svakog: `npm run lint`, `npm test`, ručni curl. Ne generiši „ceo feature" u jednom promptu.',
          'Korak 8-10: Fresh session ili review agent za diff review. Human čita SVAKU liniju diff-a — AI review je supplement, ne zamena. Čist PR sa checklist-om. Nova Cursor sesija za sledeći Linear task.',
        ],
        mermaid: `flowchart TD
    L[Linear + AC] --> I[Inspect repo]
    I --> Q{Jasno?}
    Q -->|Ne| S[Slack pitanja]
    S --> I
    Q -->|Da| P[Plan MD]
    P --> V[Verify plan]
    V --> C[Small implement]
    C --> T[Lint test manual]
    T --> R[Review diff]
    R --> PR[Clean PR]`,
        callouts: [
          {
            type: 'company-rule',
            title: 'Plan pre koda',
            content:
              'Netrivijalan task (3+ fajla, DB promena, auth) zahteva plan u PR-u ili komentaru PRE implementacije. Reviewer može request plan ako ga nema.',
          },
        ],
      },
      {
        id: 'prompts',
        title: 'Prompt biblioteka',
        paragraphs: [
          'Dobri promptovi su konkretni, ograničeni i referenciraju postojeće pattern-e u repo-u. Loši promptovi su vague i rezultiraju generic kodom koji ne match-uje stefdev konvencije. Ova biblioteka su šabloni — prilagodi svakom task-u.',
          'Endpoint prompt: specificiraj HTTP metod, path, layer pattern, šta NE dirati. „Implementuj POST /api/v1/users po našem Controller→Service→Repository patternu. Pogledaj UserController.ts kao referencu. Ne diraj unrelated fajlove. Dodaj unit test za email conflict i API test za 201/409."',
          'Bug fix prompt: daj reproduce korake, expected vs actual, stack trace. „Reproduce: POST /tasks/5/delete kao user 2 (vlasnik je user 1). Očekivano: 403. Stvarno: 200 i task obrisan. Pročitaj TaskService.delete, predloži minimal fix sa regression testom."',
          'Security review prompt: „Review ovaj diff za OWASP rizike: IDOR, injection, secrets u kodu, missing auth. Lista konkretnih problema sa linijama." Koristi PRE PR-a, ne umesto human review-a.',
          'Refactor prompt: „Extract validation iz UserController u validators/user.ts po patternu iz validators/task.ts. Ne menjaj behavior. Testovi moraju proći bez izmene." Ograničen scope sprečava AI da „refaktorise" pola aplikacije.',
          'Plan prompt: „Pročitaj repo strukturu. Ne menjaj fajlove. Linear LIN-123: user registration. Napravi plan u markdown: fajlovi, API contract, DB, test cases, security, redosled." Output je input za korak 5 (verify).',
          'Anti-prompt: „Napravi ceo feature" bez spec-a, bez referentnog fajla, bez ograničenja. Rezultat: 50 fajlova, half-working kod, 3 različita pattern-a u istom PR-u. Uvek mali koraci.',
        ],
        code: [
          {
            language: 'text',
            title: 'Plan prompt primer',
            code: `Pročitaj repo strukturu. Ne menjaj fajlove.
Linear LIN-123: user registration.
Napravi plan u markdown:
- Fajlovi za create/modify
- API contract (method, path, request, response, errors)
- DB promene (migracija?)
- Test cases (happy + error)
- Security considerations
- Redosled implementacije (korak po korak)`,
          },
          {
            language: 'text',
            title: 'Implement prompt primer',
            code: `Implementuj korak 1 iz plana: UserRepository.create metoda.
Referenca: TaskRepository.ts — isti pattern.
Ne diraj druge fajlove.
Dodaj unit test sa mock repo.
Posle implementacije, pokreni npm test.`,
          },
        ],
        callouts: [
          {
            type: 'ai-trap',
            title: 'Česta AI greška',
            content:
              '„Napravi ceo feature" u jednom promptu = 50 fajlova i half-working kod. Uvek mali koraci sa validacijom posle svakog.',
          },
          {
            type: 'company-rule',
            title: 'Nova sesija',
            content: 'Novi Linear task = nova Cursor sesija. Ne nosi context iz prethodnog feature-a — AI meša pattern-e i import-e.',
          },
        ],
      },
      {
        id: 'verify',
        title: 'Verifikacija AI output-a',
        paragraphs: [
          'AI halucinira — izmišlja API-je koji ne postoje, package verzije koje nisu published, import path-ove koji ne match-uju tvoj repo. Trust but verify je stefdev mantra za svaki AI-generisani diff. Green AI checkbox ne znači ispravan kod.',
          'Proveri import-e: da li fajl/klasa/funkcija postoji u projektu? AI često importuje iz `../utils/helpers` koji ne postoji ili koristi deprecated API. TypeScript compile (`npm run build`) hvata deo — ali ne runtime behavior.',
          'Proveri pattern match: da li novi kod prati postojeći stil? Ako svi Service-i koriste constructor injection sa interface-om, a AI generiše static metode — refaktorisi pre merge-a. Konzistentnost > brzina.',
          'Pokreni testove: `npm test`. AI generiše testove koji prolaze ali testiraju mock, ne behavior. Proveri da li test pada kad ukloniš implementaciju — ako ne pada, test je beskoristan.',
          'Ručna verifikacija: curl endpoint, otvori UI u browser-u, proveri DB zapis. AI ne zna da li tvoj specific env radi — ti znaš. Posebno za auth flow i edge case-ove koje AI nije pokrio.',
          'Pročitaj diff liniju po liniju. Ovo je non-negotiable u stefdev-u — ni senior ni AI review ne zamenjuje autorov diff read. Traži: `any` tipove, hardcoded secrets, console.log, commented-out kod, unrelated promene, N+1 pattern, missing error handling.',
          'Red flags za odmah reject/refactor: debeli controller sa business logikom, SQL van Repository-ja, test bez assertion-a, `// TODO: fix later` u production path-u, dependency koja nije u package.json, migracija bez down metode za destructive promenu.',
        ],
        table: {
          headers: ['Provera', 'Kako', 'Šta hvata'],
          rows: [
            ['Compile', 'npm run build', 'Type errors, missing imports'],
            ['Lint', 'npm run lint', 'Style, unused vars'],
            ['Test', 'npm test', 'Behavior regression'],
            ['Manual', 'curl / browser', 'Runtime, env issues'],
            ['Diff read', 'GitHub PR diff', 'Logic, security, slop'],
            ['EXPLAIN', 'DB query log', 'N+1, missing index'],
          ],
        },
        links: [
          { label: 'Cursor docs', url: 'https://cursor.com/docs' },
        ],
        callouts: [
          {
            type: 'warning',
            title: 'AI review ≠ human review',
            content:
              'Cursor review agent ili Bugbot su korisni — ali autor PR-a mora sam pročitati svaku liniju. Odgovornost je na tebi, ne na alatu.',
          },
          {
            type: 'tip',
            title: 'Revert brzo',
            content:
              'Ako AI generiše loš kod, git restore ili revert commit je OK. Bolje izgubiti 30 min nego merge-ovati slop koji košta dan debug-a.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Pre implementacije netrivijalnog task-a?',
        options: [
          'Odmah generate all files',
          'Plan + verify plan',
          'Samo copy-paste spec u AI',
          'Skip tests',
        ],
        correctIndex: 1,
      },
      {
        question: 'Novi Linear task — sesija?',
        options: [
          'Nastavi istu AI sesiju',
          'Nova sesija',
          'Obriši repo',
          'Merge bez PR',
        ],
        correctIndex: 1,
      },
    ],
  },
]
