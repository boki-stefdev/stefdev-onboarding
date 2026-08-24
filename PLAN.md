# AI Product Factory — Master Onboarding Plan (Kombinovana verzija)

> **Verzija:** 2.0  
> **Datum:** 23. avgust 2026.  
> **Status:** Planning blueprint — pre generisanja punog portala i dokumentacije  
> **Publika:** Stef + Brat (review) → Junior Product/Marketing + Junior Developer  
> **Jezik portala:** Srpski (latinica)

---

## Sadržaj

1. [Zašto ovaj dokument postoji](#1-zašto-ovaj-dokument-postoji)
2. [Ciljni ishodi po poziciji](#2-ciljni-ishodi-po-poziciji)
3. [Filozofija učenja](#3-filozofija-učenja)
4. [Kompanijski operativni model](#4-kompanijski-operativni-model)
5. [Arhitektura portala](#5-arhitektura-portala)
6. [UX i tehnički stack portala](#6-ux-i-tehnički-stack-portala)
7. [Struktura svake lekcije](#7-struktura-svake-lekcije)
8. [Shared Foundations — detaljan plan](#8-shared-foundations--detaljan-plan)
9. [Product & Marketing track — detaljan plan](#9-product--marketing-track--detaljan-plan)
10. [Developer track — detaljan plan](#10-developer-track--detaljan-plan)
11. [Git & GitHub — prošireno (shared + developer)](#11-git--github--prošireno)
12. [Puni company workflow (9 faza)](#12-puni-company-workflow)
13. [Pre-start program (2 nedelje)](#13-pre-start-program)
14. [Prva radna nedelja](#14-prva-radna-nedelja)
15. [Prvi test projekat](#15-prvi-test-projekat)
16. [Assessments, gate-ovi i competency levels](#16-assessments-gate-ovi-i-competency-levels)
17. [Definition of Done](#17-definition-of-done)
18. [Templates — kompletna lista](#18-templates--kompletna-lista)
19. [Starter repo koncept](#19-starter-repo-koncept)
20. [Cursor AI konfiguracija (rules, skills, MCP)](#20-cursor-ai-konfiguracija)
21. [AI anti-patterns](#21-ai-anti-patterns)
22. [Blocker protocol](#22-blocker-protocol)
23. [Kompanijske konvencije (freeze pre generisanja)](#23-kompanijske-konvencije)
24. [Master lista resursa (linkovi)](#24-master-lista-resursa)
25. [Šta NE uključujemo u fazu 1](#25-šta-ne-uključujemo-u-fazu-1)
26. [Prioriteti (P0 / P1 / P2)](#26-prioriteti)
27. [30 / 60 / 90 dana ciljevi](#27-306090-dana-ciljevi)
28. [Faze generisanja sadržaja](#28-faze-generisanja-sadržaja)
29. [Deliverables checklist](#29-deliverables-checklist)

---

# 1. Zašto ovaj dokument postoji

Kompanijski model nije „zaposli juniore i nauči ih random toolove“.

**Operativni model:**

1. Founderi definišu ili pronalaze poslovnu/product priliku
2. Product/Marketing junior pretvara grubu ideju u istraženu, strukturiranu product/business input
3. Developer junior pretvara odobrenu specifikaciju u funkcionalan softver
4. AI ubrzava oba posla — ali **ne zamenjuje** razumevanje, proveru, testiranje, odgovornost
5. Founderi review-uju kritične odluke, arhitekturu, product direction i PR-ove
6. Posle launch-a, Product/Marketing prati usage, feedback, tržište, komercijalne signale
7. Nalazi se vraćaju u backlog → nova iteracija

Portal mora da uči **jedan zajednički workflow** + **dva specijalizovana track-a**.

Krajnji rezultat nije „gledali tutorijale“. Krajnji rezultat je da svaki junior može samostalno izvršiti koristan deo realnog company workflow-a.

**Portal = interni „Company Academy“ / AI Product Factory Operating System** — ne generički Cursor kurs.

---

# 2. Ciljni ishodi po poziciji

## 2.1 Zajednički ishod (oba juniora)

Na kraju onboarding-a oba treba da mogu:

- Koristiti Mac bez straha
- Razumeti account/security model kompanije
- Koristiti Slack ispravno (kanali, thread, blocker format)
- Koristiti Linear ispravno (issue, project, cycle, dokument)
- Koristiti GitHub na nivou relevantnom za poziciju
- Čitati i pisati Markdown dokumentaciju
- Razumeti kako kompanija pretvara ideju u proizvod
- Razumeti osnovnu software/product terminologiju
- Raditi u Cursoru kao primarnom AI okruženju
- Znati kada Claude/alternativa ima smisla
- Razlikovati: prompt, context, rule, skill, command, subagent, hook, plugin, MCP
- Otvoriti novu AI sesiju za novi task
- Davati dovoljan kontekst agentu
- Tražiti plan pre izvršenja netrivijalnog zadatka
- Verifikovati AI output
- Ne stavljati lozinke, tokeni, secrets, privatne klijentske podatke u AI
- Tražiti pomoć sa korisnim problem report-om (ne „ne radi“)
- Dokumentovati šta je urađeno
- Znati šta „done“ znači u kompaniji

## 2.2 Product & Marketing junior ishod

Uzme:

> „Imamo ideju X za tržište Y. Istraži da li ima smisla.“

Vrati strukturiran paket:

- Definicija problema
- Target users / ICP hipoteze
- Pregled tržišta
- Mapa konkurencije (direktna + indirektna)
- Pricing/business model observacije
- Evidencija sa izvorima
- Rizici i nepoznanice
- Interview targeti + skript
- Outreach lista / prospecting pristup
- Nalazi iz poziva/poruk (kad traženo)
- TAM/SAM/SOM (sa jasnim caveat-ima)
- Predložen MVP
- Priorizirane feature-e
- User flow-ovi
- Wireframe/dizajn direction ili Figma brief
- Monetizacija opcije
- Unit economics pretpostavke
- Launch hipoteza
- Event tracking plan
- Definicija aktivacije
- Core funnel
- Retention hipoteza
- Success metrics
- Post-launch measurement plan
- Preporuka: build / test first / reject / narrow / reposition

**Posle launch-a:** funnel, activation, retention, segmentacija, competitor intelligence, enrichment, eksperimenti, outbound, weekly report, Linear issues.

## 2.3 Developer junior ishod

Uzme: odobrenu product spec + tech spec + Linear issues.

Implementira mali/srednji projekat u company stack-u sa senior review-om.

Razume dovoljno da detektuje sumnjiv AI output.

Može: inspect repo, run lokalno, objasniti arhitekturu, feature branch, plan, implementacija sa AI, razumevanje koda, testi, error handling, logovi, baze, SQL, ORM/repository, transakcije, Redis, API, React UI, analytics instrumentation, background job, migracije, dokumentacija, PR, review response, merge conflicts, verifikacija, sigurno rukovanje auth/secrets/input/permissions.

**Zabranjen mindset:** „Cursor je napravio, valjda radi.“

**Zahtevani mindset:** „AI ubrzao implementaciju; ja sam odgovoran za diff.“

---

# 3. Filozofija učenja

Svaka važna tema sledi pattern:

**Koncept → mentalni model → konkretan primer → company konvencija → guided practice → samostalan zadatak → verifikacija → mini assessment**

Svaka tema odgovara na:

1. Šta je to?
2. **Zašto postoji?**
3. **Zašto je bitno da znaš?**
4. Kada koristimo?
5. Kada NE koristimo?
6. Kako ulazi u naš workflow?
7. Kako dobar output izgleda?
8. Tipične junior greške?
9. Tipične AI greške?
10. Kako verifikujem?
11. Najmanji praktični zadatak koji dokazuje razumevanje?

**Portal kreira operatere, ne tutorial konzumere.**

Svaki modul ostavlja nešto konkretno: research report, spec, SQL query, API, test, branch, PR, debug report, working feature.

---

# 4. Kompanijski operativni model

## 4.1 Kako radimo projekte

```
MD dokumentacija → Plan → Verifikacija (founder) → Linear breakdown → AI implementacija → Test → Self-review → PR → Senior review → Release → Analytics → Feedback → Iteracija
```

## 4.2 Tehnološki stack

| Sloj | Tehnologije |
|------|-------------|
| Backend A | Node.js, Express, TypeScript |
| Backend B | PHP, Symfony |
| Frontend | React (Vite), TypeScript — **ne Next.js** u fazi 1 |
| CSS | Tailwind CSS (primarni) — **ne inline styles** |
| Baza | MySQL (default), MongoDB (po use case-u) |
| ORM | Sequelize (Node), Doctrine (Symfony) |
| Cache | Redis |
| Docs | Markdown u repo-u |
| PM | Linear |
| Komunikacija | Slack |
| Kod | GitHub |
| AI | Cursor (primarni), Claude (sekundarni) |
| Dizajn | Figma (view/brief) |
| Analytics | PostHog (predlog default) |

## 4.3 Arhitektura (oba backenda)

```
Route
  ↓
Controller     — HTTP granica, validacija inputa, response format
  ↓
Service        — business logic, orchestration, transakcije
  ↓
Repository     — data access, ORM queries
  ↓
Entity/Model   — persistence reprezentacija
  ↓
Database (MySQL)
```

**Zašto ovaj pattern?** Separation of concerns, testability (mock repo u service testu), reusability, maintainability. Controller ne sme da bude „sve u jednom“ — AI često generiše fat controllers; mi to eksplicitno odbijamo.

## 4.4 Dijagram — puni lifecycle

```mermaid
flowchart TD
    A[Ideja / Opportunity] --> B[Research]
    B --> C{Decision}
    C -->|Reject| Z[Park / Archive]
    C -->|Build| D[Product Spec]
    D --> E[Tech Spec]
    E --> F[Linear Breakdown]
    F --> G[Implementation + AI]
    G --> H[Tests / QA]
    H --> I[PR Review]
    I --> J[Release]
    J --> K[Analytics + Feedback]
    K --> L[Next Iteration]
    L --> F
```

## 4.5 Dijagram — request flow (developer)

```mermaid
flowchart LR
    subgraph Client
        B[Browser / React]
    end
    subgraph Server
        R[Route]
        C[Controller]
        S[Service]
        Rep[Repository]
    end
    subgraph Data
        DB[(MySQL)]
        Redis[(Redis)]
    end
    B -->|HTTPS API| R
    R --> C --> S --> Rep --> DB
    S --> Redis
    S -->|Queue| W[Background Worker]
```

---

# 5. Arhitektura portala

## 5.1 Navigacija (finalna struktura)

```text
/
├── Start Here (landing + izbor track-a)
├── How We Work (company operating model)
├── Shared Foundations
│   ├── Welcome
│   ├── Company & Stack
│   ├── Mac & Local Setup
│   ├── Workstation Checklist
│   ├── Accounts & Security
│   ├── Slack
│   ├── Linear
│   ├── Git & GitHub (shared nivo)
│   ├── Documentation & Markdown
│   ├── Product Delivery Lifecycle
│   ├── AI Foundations
│   ├── Cursor (Agent, Chat, Rules, Skills, MCP, Plugins, Hooks)
│   ├── Claude / Alternative Agents
│   ├── AI Session Hygiene
│   ├── AI Verification & Safety
│   ├── Blocker Protocol
│   └── Shared Assessment
├── Choose Your Track
│   ├── Product & Marketing  (15+ stranica)
│   └── Developer            (25+ stranica)
├── First Test Project
├── Templates (download / view)
├── Checklists
├── Glossary
├── Recommended Resources
├── FAQ / Troubleshooting
└── Founder Review Checkpoints
```

## 5.2 Folder struktura (repo)

```text
onboarding/
├── package.json
├── vite.config.ts
├── index.html
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── components/
│   │   ├── Layout.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── Callout.tsx          # Warning, Tip, AI Trap, Task
│   │   ├── CodeBlock.tsx         # copy button
│   │   ├── Quiz.tsx
│   │   ├── Diagram.tsx           # Mermaid wrapper
│   │   ├── VideoEmbed.tsx
│   │   └── Modal.tsx             # detalji, expandable
│   ├── pages/
│   │   ├── shared/
│   │   ├── marketing/
│   │   └── developer/
│   ├── content/                  # MD/JSON sadržaj lekcija
│   ├── styles/
│   └── utils/
│       └── progress.ts           # localStorage progress
├── public/
│   └── img/                      # screenshoti, dijagrami
├── templates/                    # MD template fajlovi
└── docs/
    └── PLAN.md                   # ovaj dokument
```

---

# 6. UX i tehnički stack portala

## 6.1 Zašto React + TypeScript + Vite

Portal sam po sebi demonstrira stack koji junior uči: React, TS, moderan tooling. Nije statični HTML — interaktivniji (progress, quiz, modali, search).

## 6.2 Homepage elementi

- Naslov: AI Product Factory Academy
- Zašto portal postoji (2–3 rečenice)
- CTA: Start onboarding
- Progress overview (% shared + track)
- Dve role kartice: Product & Marketing | Developer
- Shared prerequisites (mora se završiti pre track-a)
- „First Project“ zaključan dok shared nije gotov
- Quick links: Slack, Linear, GitHub, Cursor
- „Kad si blokiran“ → Blocker Protocol

## 6.3 Vizuelni stil

- Dark/light toggle
- Sidebar sa collapsible sekcijama
- Callout tipovi: 💡 Savet | ⚠️ Važno | 🚫 AI Trap | 📋 Company Rule | ✅ Zadatak | 📚 Resurs
- Syntax highlighting (highlight.js ili shiki)
- Tabele, kartice, timeline
- Mermaid dijagrami ugrađeni
- YouTube/embed za video gde postoji dobar resurs
- Screenshoti Cursor UI (MCP setup, PR diff, Linear issue…)
- Glossary tooltips na hover
- Desktop-first, responsive
- Client-side search (faza 2)

## 6.4 Progress tracking

- localStorage: `completedLessons[]`, `quizScores{}`
- Vizuelni progress bar po sekciji i ukupno
- „First Project“ unlock kada: shared 100% + track checklist 80%+

---

# 7. Struktura svake lekcije

Svaka stranica (`LessonPage`) ima:

| Sekcija | Sadržaj |
|---------|---------|
| **Outcome** | Jedna rečenica — šta ćeš znati posle |
| **Prerequisites** | Tagovi prethodnih lekcija |
| **Badge** | Required / Recommended / Optional |
| **Difficulty** | Beginner / Intermediate |
| **Zašto ovo matters** | Poslovni i tehnički razlog — **obavezno** |
| **Teorija** | Mentalni model + objašnjenje |
| **Dijagram** | Mermaid ili slika gde pomaže |
| **Company primer** | Kako mi to radimo |
| **Kod primer** | Developer lekcije — puni primeri sa objašnjenjem |
| **Common mistakes** | Junior + AI trap |
| **AI usage** | Kako koristiti Cursor/Claude za ovu temu |
| **Verification checklist** | Kako znaš da si razumeo |
| **Quiz** | 3–5 pitanja (multiple choice) |
| **Praktični zadatak** | Konkretan deliverable |
| **Expected output** | Šta tačno predati / pokazati |
| **Official docs** | 1–2 linkovi (ne 20 random YouTube) |
| **Video** | Opciono 1 kvalitetan video |
| **Mark complete** | Checkbox + progress |

---

# 8. Shared Foundations — detaljan plan

Redosled: oba juniora, predloženo 1–2 lekcije dnevno u prep periodu.

---

## 8.1 Welcome (`shared/welcome`)

**Zašto:** Bez jasnih očekivanja juniori gube vreme ili čekaju da im sve kažu.

**Pokriva:** Kako koristiti portal; disciplina; komunikacija; pomoć (Slack kanali); 2 ned prep → nedelja 1 setup → praksa.

**Zadatak:** Predstavljanje u `#general`.

**Resursi:** —

---

## 8.2 Company & Stack (`shared/company`)

**Zašto:** Junior mora razumeti „kako mi stancamo projekte“ pre nego što uči toolove.

**Pokriva:** Workflow MD→plan→kod; stack tabela; MVC; AI-assisted ≠ AI-unreviewed; founder review tačke; kvalitet (error handling, env, translacije, shareable code).

**Dijagram:** Lifecycle (vidi 4.4).

**Zadatak:** Pregled GitHub repo-a — 3 opsažna zapažanja o strukturi.

---

## 8.3 Mac & Local Setup (`shared/mac-basics`)

**Zašto:** Oba juniora dobijaju Mac (M1 16GB). Developer bez terminala ne može raditi; marketing mora bar navigirati sistem.

**Zašto M1 16GB je OK:** AI inference je remote; Node/PHP/MySQL/Redis lokalno je razumno; ne očekujemo lokalne LLM modele.

**Pokriva:** Finder, Spotlight, System Settings, Spaces, screenshot, keyboard shortcuts, file paths (`~`, `/Users/...`), Homebrew, Terminal osnove, Activity Monitor, force quit.

**Developer extra:** grep, pipes, permissions basics, env vars u shellu.

**Video:** Apple Mac Basics (support.apple.com).

**Resursi:**
- https://support.apple.com/guide/mac-help/welcome/mac
- https://brew.sh/

**Zadatak (dev):** Homebrew + `~/projects/test/hello.txt`
**Zadatak (marketing):** `pwd`, `ls`, `Documents/onboarding-notes/`

---

## 8.4 Workstation Checklist (`shared/workstation-setup`)

**Zašto:** Dan 1 ne sme biti „instaliraj 15 stvari bez razumevanja“ — checklist sa objašnjenjem svake stavke.

**Checklist (developer):**

| Stavka | Zašto |
|--------|-------|
| macOS update | Security, compatibility |
| Password manager | Unique passwords, MFA |
| Chrome | Dev tools, extensions |
| Cursor Pro | Primarni AI IDE |
| Git | Version control |
| GitHub SSH + gh CLI | Auth bez lozinke u URL |
| nvm + Node LTS | Konzistentna Node verzija |
| npm/pnpm | Package manager (freeze jedan) |
| PHP + Composer | Symfony path |
| Symfony CLI | Symfony dev server, commands |
| MySQL | Primarna baza |
| Redis | Cache, sessions, queues |
| TablePlus/DBeaver | DB GUI |
| Postman/Bruno | API testiranje |
| Slack, Linear, Figma | Komunikacija, PM, dizajn |

**Validacija komande:** `node -v`, `npm -v`, `php -v`, `mysql --version`, `redis-cli ping`, `git --version`

**⚠️ Ne:** jedan gigantski bootstrap script pre razumevanja.

---

## 8.5 Accounts & Security (`shared/security`)

**Zašto:** Jedan leaked secret u AI/Slack/git može ugroziti klijenta i kompaniju.

**Oba:** MFA, device lock, phishing, least privilege, company vs personal accounts, nikad secrets u Slack/AI, customer data handling.

**Developer extra:** `.gitignore`, secret scanning, API tokens, secure cookies.

**Company rule:** Ako decision važi sledeće nedelje — ne u glavi, ne samo u AI chat history.

---

## 8.6 Slack (`shared/slack`)

**Zašto:** Slack je komunikacija — ne zamena za Linear ili dokumentaciju. Loša komunikacija = izgubljen dan.

**Pokriva:** Workspace, kanali, thread, mention, status, search, huddle.

**Kanali (predlog):**
- `#general`, `#announcements`, `#product`, `#engineering`, `#sales-marketing`, `#random`, `#project-<name>`

**Blocker format (obavezno):**
```
Task: ...
Expected: ...
Actual: ...
What I tried: ...
Evidence: ...
My hypothesis: ...
What I need: ...
Links: Linear / PR / screenshot
```

**Zadatak:** Predstavljanje, thread reply, strukturiran blocker sa Linear linkom.

**Resursi:** https://slack.com/help

---

## 8.7 Linear (`shared/linear`)

**Zašto:** Linear je izvor istine za posao — bez discipline u issue-ima gubimo prioritet i kontekst.

**Mental model:**

| Koncept | Šta je | Primer |
|---------|--------|--------|
| Issue | Jedan reviewable unit | „Add forgot-password endpoint“ |
| Project | Definisan outcome | „MVP v1 — Booking SaaS“ |
| Cycle | Execution window (sprint) | 2 nedelje |
| Initiative | Širi cilj | „Validate 3 SMB ideas Q4“ |
| Document | Duga spec, runbook | PRODUCT_SPEC link |

**Loš issue:** „Build backend“, „Do marketing“  
**Dobar issue:** „Interview 10 dental clinics“, „Instrument signup_completed event“

**Statusi (predlog):** Backlog → Ready → In Progress → In Review → Blocked → Done → Canceled

**Zadatak:** Kreiraj issue sa acceptance criteria, assign, komentar, link PR (mock).

**Resursi:** https://linear.app/docs

---

## 8.8 Git & GitHub — shared nivo (`shared/github-git-intro`)

**Zašto:** Oba moraju razumeti version control — marketing pregleda docs u repo-u; developer piše kod.

**Shared koncepti:** repo, commit, branch, main, diff, pull, push, merge, PR, review, conflict.

**Marketing nivo:** clone/read, pregled PR diff-a, edit Markdown fajla.

**Detaljan developer Git → Sekcija 11.**

**Resursi:**
- https://git-scm.com/book/en/v2
- https://skills.github.com/
- https://learngitbranching.js.org/

---

## 8.9 Documentation & Markdown (`shared/documentation`)

**Zašto:** Dokumentacija pre koda = manje rework-a, jasni acceptance criteria, AI dobija bolji kontekst.

**Pokriva:** MD headings, lists, tables, code blocks, Mermaid, checklists, README standard.

**Tipovi docs:** README, product spec, tech spec, ADR, API notes, analytics plan, runbook, changelog.

**Zadatak (marketing):** 1-stranični product brief u MD  
**Zadatak (dev):** README sa install, env, endpoints tabela

---

## 8.10 Product Delivery Lifecycle (`shared/product-lifecycle`)

**Zašto:** Junior vidi gde je u lancu i šta očekuje od drugog juniora.

**9 faza** — detaljno u Sekciji 12.

---

## 8.11 AI Foundations (`shared/ai-fundamentals`)

**Zašto:** Bez mentalnog modela LLM-a juniori veruju halucinacije i loše promptuju.

**Pokriva:** tokeni/context limit, halucinacija, stale knowledge, agent loop, verification.

**Core principle:** AI output = draft dok se ne verifikuje.

**Prompt struktura:**
```
GOAL
CONTEXT
INPUT
CONSTRAINTS
EXPECTED OUTPUT
ACCEPTANCE CRITERIA
VERIFICATION
```

**Resursi:**
- https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering
- Cursor docs: https://docs.cursor.com/

---

## 8.12 Cursor (`shared/cursor-setup`)

**Zašto:** Cursor je primarni radni alat — mora biti podešen i razumevan pre prvog koda.

**Pokriva:** Chat (Cmd+L), Agent/Composer (Cmd+I), Inline (Cmd+K), terminal, @-mentions (@file, @folder, @docs, @web).

**Building blocks (2026 model):**
| Koncept | Šta je | Kada |
|---------|--------|------|
| Rules | Persistent guidance | Arhitektura, naming, security |
| Skills | Reusable workflow (SKILL.md) | Ponavljanje: research, PR review |
| MCP | External tools u agentu | Linear, GitHub, Figma, Playwright |
| Subagents | Izolovan kontekst | Review odvojen od implementacije |
| Commands | Eksplicitna akcija | `/new-feature-plan` |
| Hooks | Lifecycle trigger | Advanced — posle osnova |
| Plugins | Bundle funkcionalnosti | Advanced |

**MCP setup korak-po-korak:** Linear, Context7, GitHub — sa screenshotima u finalnom portalu.

**Exercise chain:** open repo → explain architecture (no edits) → validate → plan → small edit → test → diff → self-review → PR.

**Resursi:**
- https://docs.cursor.com/
- https://docs.cursor.com/context/mcp
- https://docs.cursor.com/context/rules

---

## 8.13 AI Session Hygiene (`shared/ai-session-hygiene`)

**Zašto:** Jedna duga sesija sa 10 temama = konfuzan AI i loš kod.

**Nova sesija kada:** novi unrelated task, noisy context, AI stuck, research→implementation switch, independent review pass.

**Ista sesija kada:** iteracija na istom tasku, debugging istog rezultata.

**Pre implementacije:** task + spec → inspect repo → plan → verify plan  
**Posle:** diff → lint/test → manual test → security review → human read

---

## 8.14 AI Verification & Source Quality (`shared/ai-verification`)

**Zašto (marketing):** Fake citations i invented market size su najčešći failure mode.

**Hierarchy izvora:**
1. Primary / first-party
2. Official public data
3. Government/regulator
4. Company filings
5. Industry research
6. Quality journalism
7. Expert/community
8. Forums/social = anecdotal
9. **AI summary alone = NOT evidence**

**Research table kolone:** claim, source, date, geography, confidence, contradictory evidence

---

## 8.15 Shared Assessment (`shared/assessment-shared`)

**Gate — mora proći pre First Project unlock:**

| Kriterij | Kako testiramo |
|----------|----------------|
| Mac basics | Demo: terminal, folder, file |
| Slack | Thread + blocker format |
| Linear | Issue sa AC |
| Git mental model | Objasni commit, branch, PR u 3 min |
| Markdown | Kratak doc sa tabelom i listom |
| AI limits | Identifikuj loš AI odgovor (quiz) |
| MCP vs Rule vs Skill | Objasni razliku |
| Workflow | Nacrtaj lifecycle od ideje do iteracije |
| Cursor | Demo: plan bez koda, pa mali edit |

**Quiz:** 15 pitanja, min 80%.

---

# 9. Product & Marketing track — detaljan plan

**Misija:** Smanjiti neizvesnost između grube ideje i product odluke; posle launch-a meriti i komercijalizovati.

**Ovo NIJE** „social media junior“.

---

## 9.1 Role Overview (`marketing/role-overview`)

Dnevne aktivnosti, očekivanja po timeline-u, šta NE očekujemo, kako uspevaš (proaktivnost, AI kao multiplikator, dokumentuj sve).

---

## 9.2 Idea Intake (`marketing/idea-intake`)

**Zašto:** Prvi korak nije 40-stranični report — research plan iz ambiguiteta.

**Template:** `IDEA_BRIEF.md` — polja: idea name, one-liner, hypothesis, target guess, geography, B2B/B2C, constraints, questions, deadline, decision needed.

---

## 9.3 Research Question Decomposition (`marketing/research-questions`)

**Zašto:** „Da li ima tržišta?“ je preširoko — mora se razbiti na testable questions.

Primeri: Who has problem? How often? Pain level? Current solution? Cost? Who pays? Regulatory friction? Can we build MVP? Differentiation? Evidence to reject?

---

## 9.4 AI-Assisted Research (`marketing/ai-for-research`)

**15-korak workflow:** decision → unknowns → plan → primary sources → search → evidence table → cross-check → assumptions → summarize → interviews → update.

**Prompt biblioteka** (u finalnom sadržaju — puna tabela):

| Zadatak | Prompt skeleton |
|---------|-----------------|
| Konkurentska analiza | Top 5 u [region], tabela: ime, cena, features, slabosti |
| User persona | 3 persona za [proizvod], target [audience] |
| Product brief | Problem, rešenje, MVP, metrics |
| Cold email | [usluga] za [tip biznisa], profesionalan ton |
| Call script | Telefonski poziv za [usluga] |
| Pricing | Model za [region], uporedi konkurenciju |
| MoSCoW | Prioritizuj [lista feature-a] |

**Tool mapa:**

| Tool | Kada | Zašto |
|------|------|-------|
| Perplexity | Web research sa izvorima | Citati, aktuelni podaci |
| Claude | Duga analiza, writing | Sinteza, spec, email |
| Cursor | Organizacija MD, agent za docs | Repo struktura research-a |

**AI NE sme:** invent quotes, market size, outdated pricing kao current.

---

## 9.5 Market Research (`marketing/market-research`)

TAM/SAM/SOM sa upozorenjima; bottom-up vs „1% of $20B“; APR, Google Maps, LinkedIn za male firme u Srbiji; outreach lista 50–100.

---

## 9.6 Competitor Analysis (`marketing/competitor-analysis`)

Direktni, indirektni, substitutes, „doing nothing“, manual workflow kao konkurent.

**Deliverable:** `COMPETITOR_MATRIX.md`

---

## 9.7 ICP, Personas, JTBD (`marketing/icp-personas-jtbd`)

Razlika ICP (best account type) vs Persona (human role) vs JTBD (progress user želi). Bez fictional fluff.

---

## 9.8 Customer Discovery (`marketing/customer-discovery`)

Problem interviews pre sales pitch; leading questions = bad; output struktura za `INTERVIEW_NOTES.md`.

---

## 9.9 Calls & Field Research (`marketing/calls-field`)

Profesionalnost: objective pre poziva, ne lažirati partnership, dokumentovati, follow-up, pošta/biznis zadaci (brojevi, paketi).

---

## 9.10 Prospecting & Outbound (`marketing/outbound`)

Lead → account → ICP fit → outreach → pipeline. Etika: privacy, opt-out, no spam.

**Deliverable:** `OUTREACH_SEQUENCE.md`

---

## 9.11 Sales Fundamentals (`marketing/sales-basics`)

5 pitanja: ima problem? važan? može platiti? možemo servisirati? next step?

---

## 9.12 Pricing & Unit Economics (`marketing/pricing-unit-economics`)

Subscription, per-seat, freemium; ARPU, CAC, LTV, churn, payback — eksplicitne pretpostavke.

**Template:** `PRICING_MODEL.md`, `UNIT_ECONOMICS.md`

---

## 9.13 Product Spec (`marketing/product-specs`)

**Zašto:** Dev junior i AI ne mogu graditi od „napravi app“.

**Template:** `PRODUCT_SPEC.md` — problem, users, evidence, stories, MVP, edge cases, roles, analytics events, AC, open questions.

**User story format:** As a [user], I want [action], so that [benefit].

---

## 9.14 MVP & Prioritization (`marketing/mvp-prioritization`)

Must/Should/Could/Won't; MVP = smallest test of hypothesis, ne „loša verzija full producta“.

---

## 9.15 UX & Design Literacy (`marketing/design-basics`)

Flow, hierarchy, empty/loading/error states, mobile-first, Figma view-only, reference sajtovi (Dribbble, Mobbin).

---

## 9.16 Analytics Foundations (`marketing/analytics-foundations`)

Event vs page view; user vs account; funnel, cohort, activation, retention, churn.

**Tool predlog:** PostHog — events, replay, flags, experiments u jednom.

---

## 9.17 Event Tracking (`marketing/event-tracking`)

**Template:** `EVENT_TRACKING_PLAN.md` — event name, trigger, properties, business question, owner, validation.

Pravila: stable naming, no meaningless noise, minimal PII.

---

## 9.18 Funnels, Activation, Retention (`marketing/funnels-activation-retention`)

Primer funnel: landing → signup_started → signup_completed → first_value → paid.

Activation ≠ „logged in“ — definicija po proizvodu.

---

## 9.19 Segmentation & Enrichment (`marketing/segmentation-enrichment`)

Industry, plan, channel, feature adoption — zašto koji segment uspeva/plaća/churn-uje.

---

## 9.20 Experiments (`marketing/experiments`)

Hypothesis, change, metric, guardrail, result, decision. Template: `EXPERIMENT_BRIEF.md`

---

## 9.21 Reporting (`marketing/reporting`)

**Template:** `WEEKLY_PRODUCT_REPORT.md` — acquisition, activation, retention, feedback, funnel issue, competitor, experiments, risks, next actions.

---

## 9.22 Product Handoff (`marketing/handoff-to-dev`)

Kako spec ide u Linear; kako koordinirati sa dev juniorom; šta dev treba a šta ne iz product doc-a.

---

## 9.23 Product & Marketing Assessment (`marketing/assessment`)

**Gate exercise (24–48h):** Dobra nova SaaS ideja → research plan, evidence, 5 competitors, ICP, 10 interview targets, MVP, pricing hypothesis, unknowns.

**Scoring:** evidence quality, reasoning, clarity, AI verification, initiative, commercial sense.

**Cilj:** disciplina procesa, ne da li je ideja dobra.

---

# 10. Developer track — detaljan plan

Svaka tehnologija: **Šta | Zašto postoji | Zašto moraš znati | Kada koristimo | Kada NE | Company konvencija | Kod primer (u finalnom HTML) | Mistakes | AI traps | Verify | Zadatak | Linkovi**

---

## 10.1 Role Overview (`developer/role-overview`)

Mindset, dnevne aktivnosti, timeline očekivanja, šta NE (deploy solo, Next.js, arhitekturalne odluge solo).

---

## 10.2 How the Web Works (`developer/web-fundamentals`)

**Zašto:** Bez mentalnog modela client-server-database junior ne razume gde bug „živi“.

**Pokriva:** process, memory, network, port, localhost, DNS, browser, server, DB, cache.

**Dijagram:** Request flow (4.4).

**Video:** Fireship „How the Web Works“ (100 seconds) — embed u portal.

**Resursi:** https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web

---

## 10.3 Terminal & Shell (`developer/terminal`)

**Zašto:** Dev bez terminala ne može run projekat, git, npm, migracije.

Komande: pwd, ls, cd, mkdir, touch, cp, mv, rm, cat, grep, find, pipes, redirects, env vars, `lsof -i`, permissions basics.

**Zadatak:** Navigacija + grep u log fajlu.

---

## 10.4 HTTP (`developer/http`)

**Zašto:** API je HTTP — svaki bug u integraciji FE-BE kroz request/response.

Metode, status kodovi (200, 201, 400, 401, 403, 404, 409, 422, 429, 500), headers, body JSON, query vs path params, HTTPS, idempotency.

**Exercise:** httpbin.org + Postman + browser Network tab.

**Resursi:**
- https://developer.mozilla.org/en-US/docs/Web/HTTP
- https://http.cat/

---

## 10.5 Client / Server (`developer/client-server`)

**Zašto:** Frontend nikad jedini security boundary — backend mora validirati sve.

FE: UI, state, API calls. BE: auth, business logic, data, integrations, jobs.

---

## 10.6 HTML (`developer/html`)

Semantic elements, forms, labels, accessibility basics — ne giant HTML kurs.

**Resursi:** https://developer.mozilla.org/en-US/docs/Web/HTML

---

## 10.7 CSS & Tailwind (`developer/css-tailwind`)

**Zašto:** Konzistentan UI brže; inline styles = unmaintainable AI slop.

Box model, flex, grid, responsive, states. **Company rule: Tailwind klase, ne inline style.**

**Resursi:**
- https://tailwindcss.com/docs
- https://flexboxfroggy.com/ (igra)

---

## 10.8 JavaScript (`developer/javascript`)

**Zašto:** Node i React su JS — async greške su #1 junior problem.

ES6+, arrow functions, map/filter/reduce, destructuring, modules, Promises, async/await, try/catch, fetch, JSON.

**Resursi:** https://javascript.info/ (najbolji free kurs)

**Video:** Traversy Media JS Crash Course (YouTube embed).

---

## 10.9 TypeScript (`developer/typescript`)

**Zašto:** Company stack je TS — `any` everywhere = izgubljene prednosti; AI love `any`.

Types, interfaces, unions, optional, generics basics, function types, DTO typing, strict mode, tsconfig.

**Zašto NE wizardry:** Cilj = čitati i pisati normalan app TS.

**Resursi:** https://www.typescriptlang.org/docs/handbook/intro.html

**Video:** freeCodeCamp TS course (embed — prvi 2h dovoljni za start).

**Zadatak:** User interface + fetch users sa jsonplaceholder.

---

## 10.10 Node.js (`developer/nodejs`)

**Zašto:** Primarni backend runtime za greenfield projekte.

Runtime, event loop (high level), npm, package.json, scripts, modules, process.env.

**Resursi:** https://nodejs.org/en/docs/guides/getting-started-guide

---

## 10.11 Express (`developer/express`)

**Zašto:** Minimalan, fleksibilan — industry standard za Node API; Symfony paralela za PHP path.

App, Router, middleware chain, error middleware, body parser.

**Struktura (company standard):**
```text
src/
├── controllers/
├── services/
├── repositories/
├── models/
├── routes/
├── middleware/
├── validators/
├── jobs/
├── config/
├── errors/
├── utils/
└── app.ts
```

**Kod u finalnom portalu:** pun User CRUD primer Controller→Service→Repository sa objašnjenjem svake linije.

**Resursi:**
- https://expressjs.com/
- https://github.com/goldbergyoni/nodebestpractices

**Video:** Traversy Node.js Crash Course.

---

## 10.12 PHP Refresher (`developer/php-refresher`)

**Zašto:** Junior ima malo PHP/Laravel — Symfony je company path za PHP projekte.

OOP, namespaces, Composer, PSR-4, exceptions, DI basics.

**Resursi:** https://www.php.net/manual/en/

---

## 10.13 Symfony (`developer/symfony`)

**Zašto:** Enterprise-grade PHP framework; mi koristimo za klijentske PHP projekte sa istom layered arhitekturom kao Node.

**Fokus: ARHITEKTURA, ne sintaksa memorija.**

| Folder | Uloga | Zašto |
|--------|-------|-------|
| `Controller/` | HTTP | Thin — samo request/response |
| `Service/` | Business logic | Reusable, testable |
| `Repository/` | Data access | Doctrine queries |
| `Entity/` | DB mapping | Jedna tabela = jedan entity |
| `Command/` | CLI | Cron, batch |
| `EventListener/` | Side effects | Kad treba |

Routing attributes, DI autowiring, `.env`, translations, Validator, Serializer.

**Doctrine:** Entity, Repository, migrations, relationships — pun primer u portalu.

**Dijagram:** Symfony request lifecycle (Mermaid).

**Resursi:**
- https://symfony.com/doc/current/index.html
- https://symfonycasts.com/ (besplatni uvodni epizodi)

**Video:** SymfonyCasts free episodes embed.

**Zadatak:** Product entity + CRUD + migration.

**AI trap:** Fat controller sa DB queries — eksplicitno zabranjeno u rules.

---

## 10.14 React (`developer/react`)

**Zašto:** Company FE standard — komponente, state, API integration.

React + Vite + TS. Components, useState, useEffect, forms, fetch/axios, loading/error states, React Router.

**Ne Next.js u fazi 1.**

**Struktura:**
```text
src/
├── components/
├── pages/
├── hooks/
├── services/
├── types/
└── App.tsx
```

**Resursi:** https://react.dev/

**Video:** React.dev official ili Traversy React Crash Course.

---

## 10.15 APIs (`developer/api-design`)

REST resursi, pagination, filtering, standard error JSON, versioning basics, Postman test.

**Zadatak:** Design 8 endpointa za Task API u MD.

---

## 10.16 MySQL & SQL (`developer/mysql-sql`)

**Zašto:** ORM bez SQL = ne možeš debugovati production; AI generiše loše queries.

Tables, PK, FK, indexes, JOINs, migrations, transactions.

**Pun SQL primeri u portalu** — CREATE blog schema, SELECT sa JOIN, INSERT, UPDATE, EXPLAIN basics.

**Resursi:**
- https://sqlbolt.com/ (interaktivno)
- https://dev.mysql.com/doc/

---

## 10.17 ORM (`developer/orm-concepts`)

**Zašto:** Abstraction + type safety + migrations — ali skriva N+1 i loše indexe.

Entity, repository, lazy/eager, query builder vs raw SQL — kada šta.

**AI trap:** N+1 queries, missing indexes.

---

## 10.18 Sequelize (`developer/sequelize`)

Model, associations, migrations, transactions, repository wrapper.

**Resursi:** https://sequelize.org/docs/v6/

---

## 10.19 Doctrine (`developer/doctrine`)

Entity, Repository, QueryBuilder, relationships, migrations.

**Resursi:** https://www.doctrine-project.org/projects/doctrine-orm/en/latest/index.html

---

## 10.20 Redis & Caching (`developer/redis-caching`)

**Zašto:** Performance i smanjenje DB load — ali samo kad ima measured need.

Cache-aside, TTL, invalidation, session, rate limit counters.

**Zašto NE:** „Redis jer je brži“ bez razloga.

**Resursi:**
- https://redis.io/docs/
- https://university.redis.com/

**Zadatak:** Cache-aside za GET /users/:id.

---

## 10.21 MongoDB (`developer/mongodb`)

Document model, kada Mongo vs MySQL. Mongoose uvod. **Ne default** — samo po use case-u.

**Resursi:** https://learn.mongodb.com/

---

## 10.22 MVC & Layered Architecture (`developer/architecture-mvc`)

**Najvažnija dev lekcija** — puni kod walkthrough registration flow:

Request → Controller (validate) → Service (business rules, transaction) → Repository (ORM) → DB → Response DTO.

DTO zašto ne vraćamo Entity direktno.

**Dijagram:** Layered architecture sa error propagation.

**Zadatak:** Nacrtaj Order + OrderItem layers na papiru/MD.

---

## 10.23 Controllers, Services, Repositories (`developer/layers-deep-dive`)

Tri odvojene stranice sa **punim code examples** i „šta NE staviti ovde“.

---

## 10.24 Validation (`developer/validation`)

FE za UX, BE za security. Zod/class-validator. Never trust client.

---

## 10.25 Authentication (`developer/authentication`)

**Zašto:** Najčešiji security failure kod juniora + AI.

Hashing (bcrypt/argon2) — **nikad homemade crypto**. Session vs JWT. Login flow diagram.

**Kod primer:** register + login sa hash compare.

---

## 10.26 Authorization (`developer/authorization`)

Auth vs authz. Ownership check — user A ne vidi user B resource. IDOR bug primer.

---

## 10.27 Security (`developer/security`)

OWASP top: SQLi, XSS, CSRF, broken access control, secrets exposure, rate limiting, CORS, secure cookies.

**Template:** `SECURITY_REVIEW.md` checklist.

**Resursi:** https://owasp.org/www-project-top-ten/

---

## 10.28 Error Handling (`developer/error-handling`)

Domain errors vs 500. Standard error JSON shape. No stack traces to users.

**Kod:** global error middleware Express + Symfony listener.

---

## 10.29 Logging (`developer/logging`)

Levels, structured logs, request ID, šta NE logovati (password, tokens).

Logging ≠ analytics.

---

## 10.30 Transactions (`developer/transactions`)

Order + inventory + payment primer. begin/commit/rollback. Ne držati transaction tokom network call-a.

---

## 10.31 Background Jobs & Queues (`developer/background-jobs`)

**Zašto:** Email/report u HTTP requestu = timeout i loše UX.

Producer → queue → worker → retry → idempotency.

Node: bull + Redis. Symfony: Messenger.

**Zadatak:** Queue „send email“ job + cron heartbeat.

---

## 10.32 Cron Jobs (`developer/cron`)

Recurring tasks, timezone, duplicate execution, idempotency.

---

## 10.33 Testing (`developer/testing`)

Unit, integration, API, component, E2E za critical paths. Arrange-act-assert. Regression.

**AI trap:** tests that only mock everything; weakening assertions.

---

## 10.34 Debugging (`developer/debugging`)

Reproduce → read error → logs → network → data → hypothesis → fix → regression test.

**Template:** `DEBUGGING_LOG.md`

---

## 10.35 Environment (`developer/environment`)

dev/test/staging/prod, .env, .env.example, feature flags.

---

## 10.36 Analytics Instrumentation (`developer/analytics-instrumentation`)

Implement Product tracking plan — event names, properties, server vs client, PII minimization, debug mode.

---

## 10.37 Git Workflow (`developer/git-workflow`)

→ **Sekcija 11** (developer deep dive).

---

## 10.38 PR & Code Review (`developer/pr-review`)

Pre-PR checklist (11 stavki). Review etiquette. Kada request changes vs ask.

**Template:** `PR_TEMPLATE.md`

---

## 10.39 AI Coding Workflow (`developer/ai-development`)

**Najveći praktični modul** — 10 koraka:

1. Read Linear + spec + AC
2. Inspect repo (AI, no edits)
3. Clarify ambiguities
4. Plan (files, schema, API, tests, risks)
5. **Founder/junior verify plan**
6. Implement small pieces
7. Continuous validation (lint, test, manual)
8. Fresh session / review agent
9. Human diff read
10. Clean PR

**Prompt biblioteka** za endpoint, bug fix, refactor, test, security review.

---

## 10.40 Documentation-First (`developer/documentation-first`)

Ne generiši 100 fajlova od vague idea — spec → tech spec → plan → verify → code.

---

## 10.41 Deployment Foundations (`developer/deployment-foundations`)

**P1/P2** — build, DNS, SSL, CI/CD, rollback uvod. Ne pre-start fokus.

---

## 10.42 Performance Basics (`developer/performance-basics`)

N+1, indexes, caching kada measured, payload size — uvod.

---

## 10.43 Developer Assessment (`developer/assessment`)

**Gate:** Feature iz Linear issue-a — plan, implement, test, PR, explain architecture, respond to mock review.

**Scoring:** correctness, architecture, security, Git discipline, AI discipline, communication.

**Pre-start mini assignments:** request lifecycle essay, TS script, SQL queries, C/R/S/R explanation, training repo PR.

---

# 11. Git & GitHub — prošireno

## 11.1 Zašto Git moraš znati (oba)

Git = istorija promena + paralelni rad + review boundary. Bez Gita nema PR review-a, nema sigurnog rollback-a, nema timskog rada.

**Marketing:** pregled PR-a za docs, changelog, README — razume šta se menja u proizvodu.

**Developer:** svakodnevni alat — loš Git = izgubljen kod, merge hell, production incident.

---

## 11.2 Mentalni model

```mermaid
gitGraph
   commit id: "init"
   branch feature
   checkout feature
   commit id: "add endpoint"
   commit id: "add tests"
   checkout main
   merge feature
```

| Koncept | Šta je | Zašto bitno |
|---------|--------|-------------|
| **Repository** | Folder + istorija | Jedan izvor istine za kod |
| **Commit** | Snapshot promena | Rollback, audit, review po koraku |
| **Branch** | Paralelna linija rada | Ne razbijemo main |
| **main** | Produkcijska linija | Protected — nikad direktan push |
| **Remote** | GitHub kopija | Backup + collaboration |
| **Diff** | Razlika između verzija | Review osnova |
| **Staging** | `git add` area | Biramo šta ide u commit |
| **PR** | Predlog merge-a + diskusija | Quality gate pre produkcije |
| **Merge** | Spajanje branch-a | Integracija feature-a |
| **Conflict** | Dve promene istog mesta | Mora ručno ili sa pomoći |
| **Rebase** | Premesti commits na novi base | Čista istorija — oprezno |
| **Stash** | Privremeno sakrij promene | Switch branch bez commit-a |

---

## 11.3 Workflow — developer daily (korak po koraku)

```bash
# 1. Ažuriraj main
git switch main
git pull origin main

# 2. Novi branch (povezan sa Linear)
git switch -c feat/lin-123-user-registration

# 3. Radi, commit-uj često i logično
git add src/controllers/UserController.ts
git commit -m "feat(users): add registration endpoint"

# 4. Push
git push -u origin feat/lin-123-user-registration

# 5. Otvori PR na GitHub — link Linear issue

# 6. Review → fix → push again

# 7. Merge (squash) nakon approve

# 8. Obriši branch
git switch main && git pull && git branch -d feat/lin-123-user-registration
```

**Zašto mali commit-ovi:** Lakši review, lakši revert, jasna istorija.

**Zašto squash merge:** Jedan commit na main per feature — čitljiv main log.

---

## 11.4 Komande — shared nivo

| Komanda | Šta radi | Kada |
|---------|----------|------|
| `git clone <url>` | Klonira repo | Prvi put |
| `git status` | Šta je promenjeno | Pre commit-a |
| `git add <file>` | Stage | Pre commit-a |
| `git commit -m "msg"` | Snimi snapshot | Logična jedinica rada |
| `git push` | Šalje na remote | Posle commit-a |
| `git pull` | Preuzmi + merge remote | Pre novog rada |
| `git log --oneline -10` | Istorija | Debug, orientacija |
| `git diff` | Unstaged razlike | Pre add |
| `git diff --staged` | Staged razlike | Pre commit |

---

## 11.5 Komande — developer napredno

| Komanda | Šta radi | Zašto | ⚠️ Oprez |
|---------|----------|-------|----------|
| `git branch` | Lista branch-eva | Orientacija | — |
| `git switch -c name` | Novi branch | Feature izolacija | — |
| `git fetch` | Preuzmi bez merge | Vidí remote promene | — |
| `git pull --rebase` | Pull sa rebase | Čistiji lokalni history | Ne na shared branch bez dogovora |
| `git merge branch` | Spoji branch | Integracija | Može conflict |
| `git rebase main` | Rebase na main | Update feature branch | Nikad rebase public shared branches |
| `git stash` | Sakrij promene | Hitno switch | Ne zaboravi `stash pop` |
| `git stash pop` | Vrati stash | Nastavi rad | Može conflict |
| `git cherry-pick <hash>` | Jedan commit | Hotfix pick | — |
| `git reset --soft HEAD~1` | Undo commit, zadrži promene | Fix commit message | Samo lokalno |
| `git revert <hash>` | Safe undo na shared | Production fix | Prefer over reset na shared |
| `git restore <file>` | Vrati fajl | Odbaci greške | — |

---

## 11.6 Merge vs Rebase — kada šta

| Situacija | Preporuka | Zašto |
|-----------|-----------|-------|
| Update feature branch sa main | `rebase` ili `merge main` | Sync pre PR |
| Integracija PR-a na main | **Squash merge** (company default) | Čist main |
| Shared branch timski | **Merge**, ne rebase | Ne menjaj istoriju drugih |
| Lokalni WIP switch | `stash` | Brzo |

---

## 11.7 Conflict resolution

**Kako izgleda:**
```
<<<<<<< HEAD
const port = 3000;
=======
const port = process.env.PORT || 3000;
>>>>>>> feature
```

**Proces:** Otvori fajl → razumi obe strane → izaberi ili kombinuj → ukloni markere → test → commit.

**Cursor:** Može pomoći — ali junior mora razumeti rezultat.

**Eskalacija:** Ako conflict u 10+ fajlovima — pitaj senior pre masovnog accept.

---

## 11.8 Branch naming

```
feat/lin-123-password-reset
fix/lin-456-duplicate-signup-event
docs/lin-789-api-readme
chore/lin-101-upgrade-deps
```

**Zašto Linear ID:** Traceability PR ↔ issue.

---

## 11.9 Commit messages

```
feat(users): add registration endpoint
fix(auth): correct token expiration check
docs(api): document user endpoints
refactor(orders): move validation to service
test(users): add registration unit tests
```

**Zašto:** Changelog, bisect, review context. Conventional Commits = predlog, ne religija.

---

## 11.10 Pull Request — šta mora imati

**Template polja:**
- **Why** — zašto ovaj change
- **What** — šta se promenilo
- **How tested** — koraci + rezultat
- **Screenshots** — ako UI
- **Migrations / env** — ako DB ili config
- **Known limitations**
- **Linear link** — LIN-123

**Zašto PR:** Diskusija, review, CI checks, audit — ne „push na main i nadaj se“.

---

## 11.11 Code Review — šta reviewer gleda

- Acceptance criteria fulfilled?
- Architecture (C→S→R)?
- Security (authz, input, secrets)?
- Tests?
- Error handling?
- Unnecessary complexity / AI slop?
- N+1 / performance red flags?
- Docs updated?

**Junior kao reviewer (faza 2):** Komentari na jednostavne PR-ove — uči kroz čitanje drugih diffs.

---

## 11.12 Pre-PR checklist (developer — copy u portal)

- [ ] AC satisfied
- [ ] Inspected every changed file
- [ ] `npm run lint` / `npm run typecheck` pass
- [ ] Tests pass
- [ ] Manual test happy + error path
- [ ] Migrations safe and tested
- [ ] No `.env` / secrets in diff
- [ ] No unrelated files
- [ ] Analytics events if required
- [ ] README/docs updated
- [ ] Linear issue linked

---

## 11.13 GitHub specifično

- Protected `main` branch
- Required PR reviews
- Status checks (CI — kasnije)
- Issues vs Linear — mi koristimo **Linear primarno**
- Fork vs direct access — mi dajemo org access
- `gh pr create` — GitHub CLI opciono

**Resursi:**
- https://docs.github.com/en/pull-requests
- https://skills.github.com/
- https://learngitbranching.js.org/

**Video:** GitHub Skills interaktivno + Learn Git Branching.

---

## 11.14 Git assessment — developer gate

**Praktični test u training repo:**

1. Clone
2. Branch `feat/training-hello`
3. 3 logični commit-ovi
4. Push + PR
5. Simulirani conflict repo — resolve
6. `stash` exercise
7. Objasni uživo: merge vs rebase vs squash

**Pass:** Sve bez senior rescue na conflict; može objasniti zašto svaki korak.

---

# 12. Puni company workflow

| Faza | Input | Output | Owner |
|------|-------|--------|-------|
| **A Opportunity** | Ideja, klijent, problem | `IDEA_BRIEF.md` | Founder + Product |
| **B Research** | Brief | Report, matrix, interviews, recommendation | Product |
| **C Product** | Approved research | `PRODUCT_SPEC.md` | Product + Founder review |
| **D Technical** | Product spec | `TECH_SPEC.md` | Dev + Founder review |
| **E Planning** | Specs | Linear project + issues | Oba |
| **F Development** | Issue | Code, tests, PR | Dev |
| **G Release** | Merged PRs | Deployed + smoke test | Dev + Founder |
| **H Learn** | Live product | Analytics, feedback, next issues | Product + Dev |

**Founder review checkpoints:**
- Product: research plan, conclusion, spec, pricing, analytics plan
- Dev: tech plan, schema (if non-trivial), first meaningful PR, security-sensitive code, release

---

# 13. Pre-start program (2 nedelje)

**Cilj:** Vocabulary + familiarity — ne mastery.

## Timeline

| Dan | Shared | Marketing | Developer |
|-----|--------|-----------|-----------|
| 1–2 | Welcome, Company, Mac | — | Terminal extra |
| 3–4 | Security, Slack | AI research intro | HTTP, client-server |
| 5–6 | Linear, Docs | Competitor, ICP | JS refresher |
| 7 | AI foundations | Market sizing | TypeScript |
| 8–9 | Cursor + MCP | Product spec | Node/Express arch |
| 10 | Git intro | Analytics intro | Symfony arch overview |
| 11–12 | Session hygiene | Outbound draft | MySQL, SQL, MVC |
| 13–14 | Shared assessment | Marketing mini memo | Git deep + mini API PR |

## Deliverables pre Day 1

**Shared:** Quiz 80%+, written „how our workflow works“, accounts ready.

**Marketing:** 2–4 page research memo (disciplined process).

**Developer:** Request lifecycle essay, TS script, SQL queries, C/S/R explanation, training repo PR.

---

# 14. Prva radna nedelja

| Dan | Aktivnost |
|-----|-----------|
| **Day 1** | Mac, accounts, security briefing, sve toolovi, access test |
| **Day 2** | Workflow simulation (fake idea end-to-end) |
| **Day 3** | Role bootcamp — marketing research sim / dev repo + API |
| **Day 4** | Test project starts — product side + tech plan side |
| **Day 5** | Checkpoint: docs, partial product, PR, retro |

---

# 15. Prvi test projekat

**Ne todo app** — compact mini-SaaS sa business relevance.

**Predlog:** B2B Lead/Follow-up Manager

| Sloj | Scope |
|------|-------|
| Backend | Auth, orgs, contacts CRUD, search, status, notes, follow-up dates |
| DB | MySQL, relations, migrations |
| Redis | Cache ili rate limit — justified |
| Jobs | Reminder cron/queue |
| Frontend | React dashboard, forms, states |
| Analytics | 8–10 events iz tracking plana |
| Process | Full spec → tech spec → Linear → PR → review |

**Marketing deliverables:** research, 5 competitors, ICP, MVP spec, pricing, tracking plan, Linear project.

**Developer deliverables:** tech spec, schema, full stack, tests, README, PRs.

**Alternative domains:** booking za SMB, expense tracker — founder bira pre generisanja.

---

# 16. Assessments, gate-ovi i competency levels

## 16.1 Četiri nivoa po skill-u

| Nivo | Značenje |
|------|----------|
| 0 | Ne zna objasniti |
| 1 | Prepoznaje osnove |
| 2 | Može uz docs/AI/senior |
| 3 | Samostalno + verifikuje |
| 4 | Review-uje druge |

**Target nakon onboarding:** core role skills = 2–3; shared tools = 3.

## 16.2 Gate-ovi (must pass)

| Gate | Ko | Format |
|------|-----|--------|
| Shared | Oba | Quiz + demo |
| Product | Marketing | 24–48h research exercise |
| Developer | Dev | Feature + PR + explain |
| First Project | Oba | Rubric iz Sekcije 15 |

## 16.3 Test project acceptance — developer

Demonstrira: TS, Express OR Symfony, C/S/R, ORM, MySQL, migration, validation, auth, authz, errors, logging, Redis (justified), background job, React, Tailwind, analytics, tests, .env.example, README, Git branches, PR, security review.

## 16.4 Test project acceptance — marketing

Source-backed research, competitor matrix, ICP, interview plan, outreach sample, MVP spec, pricing, analytics plan, activation, funnel, Linear structure, presentation to founders.

---

# 17. Definition of Done

## Developer — task done kada:

- AC satisfied
- Architecture followed
- Types + lint pass
- Tests pass
- Manual test done
- Error paths checked
- Security considered
- Migrations safe
- Logs appropriate
- Analytics if required
- Docs updated
- No secrets
- PR open, review addressed
- Linear updated

## Product — task done kada:

- Original question answered
- Facts have sources
- Assumptions labeled
- Contradictions noted
- Recommendation explicit
- Unresolved questions explicit
- Next action proposed
- Artifact in Linear
- Founder can decide from output

---

# 18. Templates — kompletna lista

### Shared
- `ONBOARDING_CHECKLIST.md`
- `DAILY_UPDATE.md`
- `BLOCKER_REPORT.md`
- `DECISION_LOG.md`
- `MEETING_NOTES.md`
- `HOW_TO_ASK_FOR_HELP.md`

### Product & Marketing
- `IDEA_BRIEF.md`
- `RESEARCH_PLAN.md`
- `SOURCE_EVIDENCE_TABLE.md`
- `MARKET_RESEARCH_REPORT.md`
- `COMPETITOR_MATRIX.md`
- `ICP_PROFILE.md`
- `CUSTOMER_INTERVIEW_GUIDE.md`
- `INTERVIEW_NOTES.md`
- `OUTREACH_SEQUENCE.md`
- `SALES_CALL_NOTES.md`
- `PRODUCT_SPEC.md`
- `MVP_SCOPE.md`
- `PRICING_MODEL.md`
- `UNIT_ECONOMICS.md`
- `EVENT_TRACKING_PLAN.md`
- `EXPERIMENT_BRIEF.md`
- `WEEKLY_PRODUCT_REPORT.md`
- `POST_LAUNCH_REVIEW.md`

### Developer
- `README_TEMPLATE.md`
- `TECH_SPEC.md`
- `IMPLEMENTATION_PLAN.md`
- `API_SPEC.md`
- `DATABASE_CHANGE_PLAN.md`
- `MIGRATION_CHECKLIST.md`
- `SECURITY_REVIEW.md`
- `TEST_PLAN.md`
- `PR_TEMPLATE.md`
- `BUG_REPORT.md`
- `DEBUGGING_LOG.md`
- `RELEASE_CHECKLIST.md`
- `RUNBOOK.md`
- `.env.example`

Portal: svaki template = viewable stranica + download MD.

---

# 19. Starter repo koncept

**Option A — Node monorepo:**
```text
project/
├── client/          # React + Vite + TS + Tailwind
├── server/          # Express + TS + Sequelize
├── docs/            # PRODUCT_SPEC, TECH_SPEC, EVENT_TRACKING_PLAN
├── .cursor/
│   ├── rules/
│   ├── skills/
│   └── mcp.json.example
├── .github/
│   └── pull_request_template.md
└── README.md
```

**Option B — Symfony** — equivalent sa Symfony/Doctrine konvencijama, ne kopija Node foldera na silu.

**Training repo** — simplified za Git exercises + conflict simulation.

---

# 20. Cursor AI konfiguracija

## Rules (predlog fajlovi)
- `00-company-core.mdc`
- `10-planning-before-code.mdc`
- `20-typescript-node.mdc`
- `21-symfony-php.mdc`
- `30-architecture.mdc`
- `40-database.mdc`
- `50-security.mdc`
- `60-testing.mdc`
- `70-error-logging.mdc`
- `80-analytics.mdc`
- `90-documentation.mdc`

## Skills (prvi set)
| Skill | Track |
|-------|-------|
| research-with-sources | Shared/Product |
| product-spec | Product |
| competitor-analysis | Product |
| analytics-plan | Product |
| inspect-codebase | Dev |
| implementation-plan | Dev |
| build-api-feature | Dev |
| security-review | Dev |
| pr-self-review | Dev |

## MCP approved list (ne free-for-all)
| MCP | Purpose | Junior access |
|-----|---------|---------------|
| Linear | Issues | Read + create |
| GitHub | PR, repo | Read + PR |
| Figma | Design context | Read |
| Playwright | Browser test | Dev |
| Context7 | Library docs | Both |
| Slack | If approved | Read |

**Production DB MCP = NOT default for juniors.**

---

# 21. AI anti-patterns

### Oba
- Giant vague prompt
- Endless same session
- No verification
- Secrets in AI
- Destructive tool bez razumevanja

### Product
- Fake citations
- Invented customer quotes
- AI-only market size
- Outdated pricing as current

### Developer
- 500 files pre spec-a
- Fat controllers
- `any` everywhere
- catch-and-ignore
- Insecure auth
- No authz check
- Migration bez inspekcije
- Tests that prove nothing

**Portal stranica:** `shared/ai-anti-patterns` sa primerima loš/dobar.

---

# 22. Blocker protocol

```
Task:
Expected:
Actual:
What I tried:
Evidence / error:
My hypothesis:
What I need:
Links:
```

Pre eskalacije: read error → docs → reasonable debug → AI hypotheses — ne pola dana random commands.

---

# 23. Kompanijske konvencije (freeze pre generisanja)

| Tema | Predlog default |
|------|----------------|
| Node ORM | Sequelize |
| CSS | Tailwind |
| Package manager | npm ili pnpm — jedan |
| Analytics | PostHog |
| Branch merge | Squash na main |
| Linear cycles | 2 nedelje |
| Commit style | Conventional (predlog) |
| Test framework | Vitest + supertest (Node) |

Founder potvrda pre finalnog sadržaja.

---

# 24. Master lista resursa

### Official docs (prioritet)

| Tema | URL |
|------|-----|
| Cursor | https://docs.cursor.com/ |
| Cursor MCP | https://docs.cursor.com/context/mcp |
| Claude prompting | https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering |
| GitHub | https://docs.github.com/ |
| Git book | https://git-scm.com/book/en/v2 |
| Linear | https://linear.app/docs |
| Slack | https://slack.com/help |
| MDN Web | https://developer.mozilla.org/ |
| HTTP | https://developer.mozilla.org/en-US/docs/Web/HTTP |
| JavaScript | https://javascript.info/ |
| TypeScript | https://www.typescriptlang.org/docs/handbook/intro.html |
| Node.js | https://nodejs.org/en/docs/guides/getting-started-guide |
| Express | https://expressjs.com/ |
| PHP | https://www.php.net/manual/en/ |
| Symfony | https://symfony.com/doc/current/index.html |
| Doctrine | https://www.doctrine-project.org/ |
| React | https://react.dev/ |
| Vite | https://vite.dev/guide/ |
| Tailwind | https://tailwindcss.com/docs |
| MySQL | https://dev.mysql.com/doc/ |
| Sequelize | https://sequelize.org/docs/v6/ |
| Redis | https://redis.io/docs/ |
| Redis University | https://university.redis.com/ |
| MongoDB Learn | https://learn.mongodb.com/ |
| OWASP Top 10 | https://owasp.org/www-project-top-ten/ |
| PostHog | https://posthog.com/docs |
| Figma | https://help.figma.com/ |
| Node best practices | https://github.com/goldbergyoni/nodebestpractices |

### Interaktivno

| Resurs | URL |
|--------|-----|
| Learn Git Branching | https://learngitbranching.js.org/ |
| GitHub Skills | https://skills.github.com/ |
| SQLBolt | https://sqlbolt.com/ |
| Flexbox Froggy | https://flexboxfroggy.com/ |

### Video (embed u portal — 1 po temi max)

| Tema | Predlog |
|------|---------|
| Web basics | Fireship 100 seconds serija |
| JavaScript | Traversy JS Crash Course |
| React | Traversy ili React.dev |
| Node | Traversy Node Crash |
| TypeScript | freeCodeCamp TS (uvod) |
| Symfony | SymfonyCasts free episodes |
| Git | Learn Git Branching (interaktivno > video) |

### Product / Business

| Resurs | URL |
|--------|-----|
| Product Hunt | https://www.producthunt.com/ |
| Indie Hackers | https://www.indiehackers.com/ |
| Amplitude Academy | https://amplitude.com/amplitude-analytics-academy |
| Lean Startup | https://theleanstartup.com/ |

**Strategija:** Interno objašnjenje + 1 official doc + 1 interaktivno/video + 1 exercise — ne 100 random linkova.

---

# 25. Šta NE uključujemo u fazu 1

**Developer:** Kubernetes, microservices, event sourcing, CQRS, deep AWS, Terraform, GraphQL deep dive, Next.js, Redux unless needed, DDD deep, local LLM setup, algorithm interview prep.

**Product:** Academic marketing theory bez use case-a, 80-page business plans, vanity social metrics, giant TAM bez bottom-up, every sales methodology.

**Dolazi kad rad zahteva:** Deploy deep dive, CI/CD, monitoring, advanced growth.

---

# 26. Prioriteti

### P0 — pre korisnog rada
Shared workflow, security, Slack, Linear, docs, AI, Cursor, Git basics; Product: research, spec, funnel; Dev: HTTP, JS/TS, Node/Symfony arch, React, SQL, MVC, auth, Git/PR, AI coding workflow.

### P1 — ubrzo posle
Product: sales, retention, experiments; Dev: Redis, transactions, jobs, logging, testing depth, analytics instrumentation.

### P2 — kasnije
Deploy, CI/CD, cloud, advanced observability, advanced growth/financial modeling.

---

# 27. 30 / 60 / 90 dana ciljevi

**30 dana — Product:** independent modest research, competitor matrix, spec, Linear, metrics read, weekly report, outbound sa supervizijom.

**30 dana — Dev:** scoped issue, Cursor workflow, CRUD feature, TS, stack, ORM, tests, clean PR, review response.

**60–90 dana — Product:** owns discovery za male ideje, competitor intel, launch plans.

**60–90 dana — Dev:** small projects, client scoped work sa supervizijom, deploy sa pomoći, simpler PR reviews, improve starter repos/skills.

---

# 28. Faze generisanja sadržaja

| Faza | Šta | Zavisnost |
|------|-----|-----------|
| **0** | Ovaj PLAN.md + founder freeze conventions | — |
| **1** | React/Vite portal skeleton (layout, nav, progress, callouts) | Faza 0 approved |
| **2** | Shared curriculum (15 stranica) | Faza 1 |
| **3** | Marketing curriculum (23 stranica) | Faza 2 |
| **4** | Developer curriculum (35+ stranica, **puni code examples**) | Faza 2 |
| **5** | Templates (MD fajlovi) | Faza 3–4 |
| **6** | Quizzes + assessments | Faza 3–4 |
| **7** | Training repo + starter repo | Faza 4 |
| **8** | Cursor rules/skills/MCP guide | Faza 4 |
| **9** | Internal QA — founders walk as juniors | Sve |
| **10** | Send pre-start package | Faza 9 |

**Procena:** ~12–15 AI sesija za kompletan academy.

---

# 29. Deliverables checklist

- [ ] PLAN.md v2 (ovaj dokument) — founder approved
- [ ] Frozen conventions doc
- [ ] Portal (React + Vite + TS + Tailwind)
- [ ] 15+ shared lesson pages
- [ ] 23+ marketing lesson pages
- [ ] 35+ developer lesson pages sa code examples
- [ ] 40+ MD templates
- [ ] Mermaid dijagrami u svim ključnim lekcijama
- [ ] Video embeds gde kvalitetno
- [ ] Screenshoti (Cursor, Linear, GitHub PR)
- [ ] Shared + role assessments
- [ ] Training Git repo
- [ ] Node + Symfony starter repos
- [ ] Cursor rules pack
- [ ] Internal skills pack
- [ ] MCP approved setup guide
- [ ] Founder review checklists
- [ ] Onboarding scorecard
- [ ] Pre-start email/package za juniore

---

## Finalni princip

Kompanijska prednost = **founder judgment + standardizovan product process + web fundamentals + AI leverage + brza iteracija + disciplinirana verifikacija**.

Portal to uči — ne „kako koristiti Cursor“, nego **kako raditi u AI Product Factory-u**.

---

*Verzija 2.0 — spojen originalni plan + AI Product Factory master plan. Čekam founder feedback pre Faze 1 generisanja.*
