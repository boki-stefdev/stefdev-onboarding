import type { Lesson } from '../../types/lesson'
import { typescriptLesson } from './typescript-lesson'
import { reactLesson } from './react-lesson'

export const webLessons: Lesson[] = [
 {
 slug: 'role-overview',
 track: 'developer',
 title: 'Opis pozicije — Developer',
 outcome:
 'Razumeš šta developer radi u kompaniji, koji je mindset i gde su granice odgovornosti.',
 difficulty: 'beginner',
 whyMatters: [
 'Bez jasnog opisa role lako se rasprši fokus (arhitektura + DevOps + product u isto vreme).',
 'Od developer pozicije se obično očekuje implementacija po specifikaciji uz review, ne solo arhitektonske odluke.',
 'AI ubrzava kodiranje, ali ne menja odgovornost za diff, testove i security.',
 ],
 sections: [
 {
 id: 'mindset',
 title: 'Stav: odgovornost za diff',
 paragraphs: [
 'Od developer pozicije se radi pretvaranje odobrene product specifikacije u funkcionalan, testiran softver u našem stack-u. Output nije samo „kod koji kompajlira" — već feature koji zadovoljava acceptance criteria i može proći review bez iznenađenja.',
 'Korisni stav: „AI ubrzao implementaciju; ja proveravam diff." Pre slanja PR-a pregledaš promene — fokus na strukturu (Controller/Service/Repository), logiku i delove koji diraju auth, podatke ili API. Ne moraš analizirati svaku liniju; bitno je da razumeš šta si promenio i zašto.',
 'Review od starijih kolega ili founder-a dolazi na kritične delove i PR-ove. Korisno je doći sa jasnim planom, malim commit-ovima i spremnošću da objasniš promene. Pitaj kad ne znaš — to je normalno.',
 'AI je alat. Kad generiše veliki diff, proveri edge case-ove, security i da li rešenje prati konvencije u repou. Novi framework van stack-a je obično red flag.',
 'Pouzdanost gradiš malim, predvidivim PR-ovima i jasnom komunikacijom u Linear i Slack-u. Brzina dolazi sa vremenom.',
 'Mentalni model: od Linear issue-a do merge-a i verifikacije — testovi, dokumentacija ako treba, odgovor na review komentare.',
'Odgovornost za diff znači i da umeš da objasniš posledice promene. Ako endpoint sada vraća novo polje, proveri ko ga koristi; ako migracija menja kolonu, razmisli o postojećim podacima; ako menjaš auth, opiši negativne scenarije koje si testirao. Nije potrebno znati sve unapred, ali jeste potrebno prepoznati rizik i uključiti kolegu na vreme.',
'Dobar developer razdvaja činjenice od pretpostavki. Umesto „verovatno je baza", prikupi dokaz iz Network taba, loga ili testa. Takav način rada ubrzava saradnju: kolega dobija konkretan status, komandu za reprodukciju i rezultat koji može da proveri, umesto neodređenog opisa problema.',
 ],
 callouts: [
 {
 type: 'tip',
 title: 'Granice koje pomažu',
 content:
 'Deploy na produkciju obično ne ide solo na početku. Velike arhitekturalne promene — prvo dogovor. Testovi i ručna provera pre PR-a su dobra praksa.',
 },
 {
 type: 'tip',
 title: 'Pre slanja PR-a',
 content:
 'Prođi kroz checklist: lint prolazi, testovi prolaze, ručno si testirao happy path i bar jedan error path, PR opis linkuje Linear issue i objašnjava šta i zašto je promenjeno.',
 },
 ],
 table: {
 headers: ['Stav', 'Loš primer', 'Dobar primer'],
 rows: [
 ['Odgovornost', '„AI je napisao, nije moja greška"', '„Proverio sam diff, evo šta sam promenio i zašto"'],
 ['Pitanja', 'Čekam da mi kažu šta da radim', '„AC za X nije jasan — da li Y ili Z?"'],
 ['Scope', 'Refaktorišem ceo repo uz feature', 'Minimalan diff koji rešava issue'],
 ['Review', 'Ignorišem komentare bez odgovora', 'Odgovaram tačku po tačku, commit-ujem fix'],
 ],
 },
 },
 {
 id: 'daily',
 title: 'Dnevne aktivnosti',
 paragraphs: [
 'Tipičan dan počinje čitanjem Linear issue-a i acceptance criteria (AC). Bez jasnih AC ne znaš kada si gotov — i lako upadneš u beskonačnu petlju „još malo da doteram". Ako AC nedostaje ili je dvosmislen, to je blocker: postavi pitanje u Slack thread-u (ne DM) sa linkom na issue pre nego što kreneš u kod.',
 'Pre pisanja koda inspektuješ repo: struktura foldera, kako postojeći feature-i rešavaju sličan problem, naming konvencije, test patterns. Ovo traje 15–30 minuta i štedi sate rework-a. AI bez konteksta repoa generiše generički kod koji ne pripada projektu.',
 'Plan pišeš u Markdown-u ili u Linear komentaru: koje fajlove menjaš, koji API endpointi, da li treba migracija, koji testovi. Plan ne mora biti roman — ali mora biti dovoljan da senior za 2 minuta razume pristup. Founder review za veće feature-e može zahtevati plan pre implementacije.',
 'Implementacija ide u malim koracima: jedan logički deo, commit, provera (lint/test/ručno). Ne čekaš da ceo feature bude gotov da prvi put pokreneš aplikaciju. Kontinuirana validacija hvata greške rano — kada su jeftine za popravku.',
 'PR pišeš sa checklist-om: šta je urađeno, kako testirati, screenshot/video ako je UI, link na Linear. Review komentare tretiraš kao učenje, ne napad. Ako ne slažeš se — objasni zašto, ali budi otvoren da pogrešiš.',
 'Paralelno vodiš komunikaciju: Slack thread za blocker-e, dokumentacija u Markdown-u za sve što product/marketing treba da zna (API promene, env var, breaking changes), i redovan sync sa timom oko prioriteta. Ako si blocked više od 2 sata — eskaliraj, ne čekaj.',
'Tokom rada čuvaj radnu memoriju van glave: kratke beleške o komandi koja reprodukuje bug, test podacima i otvorenim pitanjima. Kada promeniš kontekst ili nastaviš sutra, ove beleške sprečavaju da ponavljaš istu istragu i olakšavaju handoff drugoj osobi.',
'Na kraju zadatka proveri rezultat iz ugla korisnika, ne samo iz ugla koda. Prođi acceptance criteria redom, proveri prazno, loading i error stanje, pa ažuriraj issue stvarnim statusom. „Kod je završen" nije isto što i „promena je spremna za review".',
 ],
 table: {
 headers: ['Aktivnost', 'Zašto', 'Tool', 'Tipično trajanje'],
 rows: [
 ['Čitanje spec + AC', 'Bez AC ne znaš kada si gotov', 'Linear, Notion/MD', '15–30 min'],
 ['Repo inspekcija', 'Razumeš konvencije pre koda', 'IDE, grep', '15–30 min'],
 ['Plan pre koda', 'Sprečava AI slop i rework', 'Cursor, MD plan', '20–45 min'],
 ['Feature branch + mali commit-ovi', 'Review i revert', 'Git', 'Tokom dana'],
 ['Implementacija + test', 'Kvalitet pre PR-a', 'IDE, test runner', 'Glavni deo dana'],
 ['PR + review response', 'Quality gate', 'GitHub', '30–60 min'],
 ],
 },
 mermaid: `flowchart TD
 A[Linear issue + AC] --> B{AC jasan?}
 B -->|Ne| C[Pitanje u Slack thread]
 C --> A
 B -->|Da| D[Repo inspekcija]
 D --> E[Plan u MD]
 E --> F[Feature branch]
 F --> G[Implementacija u malim koracima]
 G --> H[Lint + test + ručna provera]
 H --> I[PR sa checklist-om]
 I --> J[Review + fix]
 J --> K[Merge]`,
 callouts: [
 {
 type: 'task',
 title: 'Prvi dan',
 content:
 'Prođi kroz sidebar ovog portala i označi lekcije koje već znaš vs koje treba da naučiš. Napravi listu pitanja za senior sync.',
 },
 ],
 },
 {
 id: 'stack',
 title: 'Company stack — šta očekujemo',
 paragraphs: [
 'Greenfield backend ovde: Node.js + Express + TypeScript, layered arhitektura (Controller → Service → Repository). Ovo nije slučajan izbor — isti mentalni model se koristi i na PHP projektima, što olakšava prelazak između klijenata i internih proizvoda.',
 'PHP klijentski projekti: Symfony + Doctrine sa istom layered logikom. Ne moraš biti PHP ekspert prvog dana, ali moraš razumeti da Controller ne sme imati business logic niti raw SQL — to ide u Service i Repository.',
 'Frontend standard: React + Vite + TypeScript + Tailwind. Namerno ne koristimo Next.js u fazi 1 onboarding-a — želimo da razumeš React fundamentals (state, effects, routing) pre frameworka koji skriva detalje. SSR i App Router dolaze kasnije po potrebi.',
 'Baze podataka: MySQL je primarna relacijska baza. Redis za keš i queue (Bull/BullMQ). MongoDB samo po eksplicitnom use case-u — ne kao default. ORM: Sequelize na Node, Doctrine na Symfony.',
 'Dev tooling: Git + GitHub za version control i PR workflow. Linear za issue tracking. Cursor kao AI-assisted IDE — ali sa pravilima iz ovog portala. CI pokreće lint i test na svakom PR-u.',
 'Ne moraš sve znati prvog dana — portal te vodi od web fundamenta do PR workflow-a. Cilj je da na kraju onboarding-a možeš samostalno završiti mali feature iz Linear issue-a sa planom, testom i čistim PR-om. To je merilo uspeha, ne broj pročitanih lekcija.',
'Stack nije samo spisak paketa nego skup dogovorenih granica. React ne pristupa bazi, Controller ne sadrži SQL, Repository ne odlučuje o HTTP statusu, a secret ne ulazi u frontend bundle. Kada poštuješ granice, lakše menjaš jedan deo sistema bez neočekivanih posledica u drugom.',
'Verzije i postojeći obrasci u konkretnom repou imaju prednost nad primerom sa interneta. Pre instaliranja paketa proveri package.json, lock fajl i susedni feature. Rešenje koje prati lokalne konvencije obično je vrednije od modernijeg rešenja koje uvodi drugi stil u pola aplikacije.',
 ],
 table: {
 headers: ['Sloj', 'Tehnologija', 'Uloga'],
 rows: [
 ['Backend (greenfield)', 'Node.js + Express + TS', 'HTTP API, business logic'],
 ['Backend (klijent)', 'PHP + Symfony + Doctrine', 'Isti layered model'],
 ['Frontend', 'React + Vite + TS + Tailwind', 'SPA, UI, API integracija'],
 ['Baza', 'MySQL', 'Perzistentni podaci'],
 ['Keš / Queue', 'Redis', 'Brzina, background jobs'],
 ['Issue tracking', 'Linear', 'Spec, AC, prioritet'],
 ],
 },
 links: [
 { label: 'React dokumentacija', url: 'https://react.dev/' },
 { label: 'Express dokumentacija', url: 'https://expressjs.com/' },
 { label: 'Symfony dokumentacija', url: 'https://symfony.com/doc/current/index.html' },
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Ne uvodi nove tehnologije solo',
 content:
 'Ako misliš da projekat treba GraphQL, Prisma, Next.js ili drugi stack — prvo diskutuj sa senior-om. Te odluke utiču na ceo tim i klijente.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Ko je odgovoran za kvalitet koda koji AI generiše?',
 options: [
 'AI tool — on je napravio kod',
 'Senior reviewer — on approve-uje',
 'Developer koji šalje PR — odgovoran za diff',
 'Founder — on definiše spec',
 ],
 correctIndex: 2,
 explanation:
 'AI ubrzava implementaciju, ali developer koji merge-uje mora razumeti i verifikovati svaku promenu.',
 },
 {
 question: 'Šta NE treba da radi bez dogovora?',
 options: [
 'Pita pitanja u Slack thread-u',
 'Deploy na produkciju solo',
 'Čita Linear issue',
 'Piše unit test',
 ],
 correctIndex: 1,
 explanation: 'Deploy i arhitektonske odluke zahtevaju senior/founder ulogu u ovom modelu.',
 },
 ],
 },
 {
 slug: 'web-fundamentals',
 track: 'developer',
 title: 'Kako web radi',
 outcome:
 'Imaš mentalni model: browser → mreža → server → baza → keš — i znaš gde „živi" bug.',
 difficulty: 'beginner',
 whyMatters: [
 ' koji ne razume client-server ne može debugovati — greška može biti u FE, BE, DB ili mreži.',
 'Svaki API bug je zapravo HTTP request/response problem dok ne dokažeš drugačije.',
 'Port, DNS i localhost su osnova za lokalni development.',
 ],
 sections: [
 {
 id: 'mental-model',
 title: 'Mentalni model',
 paragraphs: [
 'Web aplikacija nije „jedan program". To je ekosistem od procesa i servisa koji komuniciraju preko mreže. Browser (klijent) šalje HTTP zahtev; mreža (TCP/IP, DNS, TLS) prenosi pakete; server procesira zahtev; baza ili keš čuva podatke; server vraća HTTP odgovor; browser renderuje rezultat.',
 'Za Single Page Application (SPA) kao što je naš React stack, browser prvo učitava HTML/JS bundle, zatim JS šalje fetch/XHR zahteve ka API-ju i dinamički renderuje UI iz JSON odgovora. Zato „stranica radi" ali „podaci ne dolaze" gotovo uvek znači problem u API sloju — ne u React-u samom.',
 'Kada nešto „ne radi", prvo pitaj: da li request uopšte napušta browser? Otvori Network tab — vidiš li zahtev? Kakav je status kod? Šta je u response body-ju? Tek onda idite dublje u server logove i bazu.',
 'Keš (Redis) dodaje sloj između servera i baze. Server može vratiti podatak iz keša umesto da pita bazu — brže, ali podatak može biti zastareo. Bug tipa „promenio sam u bazi ali API i dalje vraća staro" često je keš invalidation problem.',
 'Load balancer i više server instanci dodaju još slojeva u produkciji, ali lokalno razmišljaš jednostavno: jedan Node proces na portu 3000, jedan MySQL na 3306, opciono Redis na 6379. Ako lokalno radi a na staging-u ne — problem je u env, mreži ili konfiguraciji, ne nužno u kodu.',
 'Ovaj mentalni model je osnova za svaki debug session ovde. Ne skači odmah na „refaktorišem ceo modul" — izoluj sloj gde simptom počinje i radi metodično ka unutra.',
'Svaki prelaz između slojeva je granica na kojoj se podaci mogu promeniti: browser serijalizuje objekat u JSON, server ga parsira i validira, ORM ga mapira u SQL, a baza vraća redove koje ponovo pretvaramo u DTO. Kada vrednost „nestane", proveravaj reprezentaciju na svakoj granici, ne samo originalnu promenljivu.',
'Latency se sabira kroz ceo lanac. Spor ekran može čekati DNS, TLS, veliki JavaScript bundle, tri uzastopna API poziva ili spor query. Network waterfall, server timing i query log zajedno daju sliku; osećaj da je „frontend spor" nije dovoljan dokaz gde je usko grlo.',
 ],
 mermaid: `sequenceDiagram
 participant B as Browser
 participant S as Server
 participant D as Database
 participant R as Redis
 B->>S: GET /api/users/1
 S->>R: GET user:1
 alt Keš postoji
 R-->>S: JSON user
 else Keš ne postoji
 S->>D: SELECT * FROM users WHERE id=1
 D-->>S: row
 S->>R: SET user:1 TTL 300
 end
 S-->>B: 200 JSON`,
 callouts: [
 {
 type: 'tip',
 title: 'Debug redosled',
 content:
 '1) Network tab u browseru 2) Server log za taj request 3) Raw SQL/ORM query 4) Keš. Preskočiti korak = izgubiti vreme.',
 },
 ],
 videos: [
 {
 youtubeId: 'L5BlpPU_muY',
 title: 'The Client Server Model — Clients and Servers',
 },
 ],
 },
 {
 id: 'concepts',
 title: 'Proces, memorija, mreža, port',
 paragraphs: [
 'Server je proces (program) koji radi na mašini i sluša na portu. Port je broj (npr. 3000) koji operativni sistem koristi da usmeri dolazne konekcije ka pravom procesu. Kada pokreneš `npm run dev`, Node proces se vezuje za port i čeka HTTP zahteve.',
 'localhost (127.0.0.1) znači „ova mašina". Kada browser šalje zahtev na http://localhost:3000, zahtev ne izlazi na internet — ostaje na tvom računaru. To je ključno za lokalni development. Produkcija koristi pravi domen (api.stefdev.com) koji DNS prevodi u IP adresu servera.',
 'DNS (Domain Name System) je „telefonski imenik" interneta. Kada ukucaš domen, browser pita DNS server „koja je IP adresa za ovaj domen?" i tek onda uspostavlja TCP konekciju. DNS problemi izgledaju kao „sajt ne radi" iako je server zdrav.',
 'Memorija procesa drži runtime state — promenljive, keš u memoriji, otvorene konekcije. Kada restartuješ server, taj state nestaje. Baza podataka drži perzistentne podatke — preživljava restart. Ne mešaj „podatak je u memoriji servera" sa „podatak je u MySQL".',
 'TLS/HTTPS enkriptuje saobraćaj između klijenta i servera. Na produkciji je obavezan. Lokalno često koristiš HTTP — to je OK za dev, ali nikad ne šalji prave credentials preko neenkriptovane konekcije na javnoj mreži.',
 'Razumevanje ovih slojeva pomaže da ne mešaš „bug u kodu" sa „bug u infrastrukturi". Ako `curl localhost:3000` radi ali browser ne — problem može biti CORS, ne server. Ako ni curl ne radi — server nije pokrenut ili sluša pogrešan port.',
'Host i port zajedno određuju odredište. `localhost:3000` i `localhost:5173` jesu dva različita origin-a iako su na istoj mašini, pa browser primenjuje CORS pravila. Isto važi za promenu scheme-a: `http://app.example.com` i `https://app.example.com` nisu isti origin.',
'Proces može biti zdrav na nivou operativnog sistema, a neupotrebljiv za aplikaciju. Zato razlikujemo „port je otvoren", „health endpoint vraća 200" i „kritična zavisnost kao baza radi". Svaka provera odgovara na drugo pitanje i treba je tumačiti precizno.',
 ],
 table: {
 headers: ['Pojam', 'Šta znači', 'Primer'],
 rows: [
 ['Proces', 'Pokrenut program', 'node app.js'],
 ['Port', 'Ulazna tačka za mrežu', '3000, 3306, 6379'],
 ['localhost', 'Ova mašina', '127.0.0.1'],
 ['DNS', 'Domen → IP', 'api.example.com → 93.184.x.x'],
 ['TLS/HTTPS', 'Enkripcija', 'Obavezno na prod'],
 ],
 },
 code: [
 {
 language: 'bash',
 title: 'Provera koji proces sluša port 3000',
 code: `lsof -i :3000
# ili na nekim sistemima:
netstat -an | grep 3000

# Test da li server odgovara
curl -v http://localhost:3000/api/health

# Provera DNS-a
nslookup api.example.com`,
 },
 ],
 links: [
 {
 label: 'MDN — Getting started with the web',
 url: 'https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web',
 },
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Port already in use',
 content:
 'Ako vidiš EADDRINUSE, neki proces već koristi port. Ubij stari proces (`kill PID`) ili promeni PORT u .env — ne pokreći dva servera na istom portu.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Gde prvo gledaš kada FE „ne vidi" podatak sa API-ja?',
 options: [
 'Odmah menjaš DB šemu',
 'Network tab — request/response i status kod',
 'Reinstaliraš Node',
 'Menjaš CSS',
 ],
 correctIndex: 1,
 explanation: 'Većina integracionih bugova je vidljiva u HTTP sloju pre DB-a.',
 },
 ],
 },
 {
 slug: 'terminal',
 track: 'developer',
 title: 'Terminal i shell',
 outcome: 'Navigiraš filesystem, pokrećeš projekat, git i npm iz terminala bez straha.',
 difficulty: 'beginner',
 whyMatters: [
 'Dev bez terminala ne može run projekat, migracije, git ili grep logova.',
 'CI i deployment skripte su shell — isti mentalni model.',
 'Pipes i redirects su osnova za filtriranje logova.',
 ],
 sections: [
 {
 id: 'basics',
 title: 'Osnovne komande',
 paragraphs: [
 'Terminal je tekstualni interfejs ka shell-u — na Mac-u to je obično zsh. Sve što radiš u IDE terminalu, na CI serveru i na produkcijskom serveru koristi isti skup koncepata. Navikavanje na terminal nije opciono — to je primarni alat developera.',
 'Navigacija: `pwd` prikazuje trenutni folder (print working directory). `ls` lista sadržaj — `ls -la` dodaje skrivene fajlove i dozvole. `cd` menja folder — `cd ..` ide jedan nivo gore. `cd ~` ide u home direktorijum.',
 'Kreiranje i manipulacija: `mkdir` pravi folder, `touch` pravi prazan fajl, `cp` kopira, `mv` premešta ili preimenuje, `rm` briše. `rm` nema undo — posebno oprezno sa `rm -rf`. Git ne spašava necommit-ovane fajlove.',
 'Čitanje sadržaja: `cat` ispisuje ceo fajl (koristi za male fajlove). `head` i `tail` za početak/kraj — `tail -f logs/app.log` prati log u realnom vremenu (neocenjivo za debug). `less` za pregled velikih fajlova sa scroll-om.',
 'Pretraga: `grep` traži pattern u fajlovima — `grep -r "TODO" src/` rekurzivno po folderu. `find` pronalazi fajlove po imenu — `find . -name "*.ts"`. Kombinacija sa pipe (`|`) prosleđuje output jedne komande kao input drugoj.',
 'Pipe je moćan koncept: `grep ERROR logs/app.log | tail -20` — prvo filtrira ERROR linije, zatim uzima poslednjih 20. `wc -l` broji linije. Ove kombinacije koristiš svakodnevno za log analizu bez otvaranja fajlova u editoru.',
'Relativna putanja (`./src`) računa se od trenutnog foldera, dok apsolutna (`/Users/.../src`) kreće od root-a filesystem-a. Pre komande koja menja fajlove proveri `pwd` i `ls`; veliki deo terminalskih grešaka nastaje jer je komanda pokrenuta u pogrešnom projektu.',
'Shell čuva istoriju komandi. Strelice gore/dole vraćaju prethodne komande, a `history` pomaže da pronađeš šta si ranije pokrenuo. Pre ponovnog izvršavanja pročitaj komandu, naročito ako sadrži brisanje, migraciju ili produkcijski host.',
 ],
 code: [
 {
 language: 'bash',
 title: 'Dnevni workflow u terminalu',
 code: `# Gde sam?
pwd

# Lista fajlova sa detaljima
ls -la

# Uđi u app folder
cd app

# Pretraži log za ERROR
grep -i "error" logs/app.log | tail -20

# Pronađi sve .ts fajlove
find src -name "*.ts" | head -10

# Env var za jednu komandu
NODE_ENV=development npm run dev

# Broj linija koda u src
find src -name "*.ts" | xargs wc -l`,
 },
 ],
 table: {
 headers: ['Komanda', 'Šta radi', 'Primer'],
 rows: [
 ['pwd', 'Trenutni folder', 'pwd'],
 ['ls -la', 'Lista sa detaljima', 'ls -la src/'],
 ['cd', 'Promena foldera', 'cd app'],
 ['grep', 'Pretraga teksta', 'grep -r "foo" .'],
 ['find', 'Pretraga fajlova', 'find . -name "*.json"'],
 ['|', 'Pipe output', 'cat log | grep ERR'],
 ],
 },
 videos: [
 {
 youtubeId: 'rrB13utjYV4',
 title: 'Linux in 100 Seconds — Fireship',
 },
 ],
 callouts: [
 {
 type: 'tip',
 title: 'Tab completion',
 content:
 'Pritisni Tab da automatski dopuniš ime fajla ili foldera. Dvostruki Tab prikazuje opcije. Uštedi mnogo kucanja i sprečava typo-e u putanjama.',
 },
 ],
 },
 {
 id: 'permissions',
 title: 'Permissions i env vars',
 paragraphs: [
 'Svaki fajl i folder ima dozvole: read (r), write (w), execute (x) — za vlasnika, grupu i ostale. `ls -la` prikazuje ih kao npr. `-rw-r--r--`. `chmod` menja dozvole — `chmod +x script.sh` čini skriptu izvršnom.',
 'Execute dozvola na folderu znači „možeš ući u njega" (cd), ne da je folder program. Execute na fajlu znači da OS može da ga pokrene kao program. Ovo je bitno kada npm script ili deploy skripta javi „Permission denied".',
 'Environment varijable su key-value parovi koje proces nasleđuje od parent shell-a. `export DATABASE_URL=mysql://...` postavlja varijablu za celu sesiju terminala. Kada pokreneš `npm run dev`, Node proces vidi te varijable kroz `process.env`.',
 '`.env` fajl je konvencija za lokalne secrets — framework ili dotenv biblioteka učitava vrednosti pri startu. `.env` NIKAD ne ide u git. `.env.example` ide u git sa placeholder vrednostima — dokumentuje koje varijable su potrebne bez otkrivanja secrets.',
 'Kada npm script „ne vidi" env var, proveri: da li je `.env` u root-u projekta? Da li si restartovao server posle promene `.env`? Da li koristiš isti terminal gde si export-ovao? Da li varijabla ima typo u imenu?',
 'U projektima tipične env varijable: `DATABASE_URL`, `REDIS_URL`, `JWT_SECRET`, `NODE_ENV`, `PORT`. Na produkciji ove vrednosti dolaze iz secret managera (ne iz fajla u repou). Nikad ne hardcode-uj secrets u kod — to je instant security incident.',
'Dozvole menjaj najmanjim potrebnim zahvatom. `chmod +x script.sh` daje execute konkretnoj skripti; široki `chmod -R 777` uklanja korisnu zaštitu i često samo maskira pogrešnog vlasnika fajla. Kada komanda traži `sudo`, zastani i proveri zašto joj trebaju administratorska prava.',
'Env vrednosti su stringovi. `PORT="3000"` moraš parsirati u broj, a `FEATURE_ENABLED="false"` je i dalje truthy string u JavaScript-u. Centralizovana validacija pri startu pretvara tipove i prekida proces jasnom greškom pre nego što pogrešan config stigne do request handler-a.',
 ],
 callouts: [
 {
 type: 'warning',
 title: 'rm -rf',
 content: 'Nikad rm -rf na folder koji nisi 100% proverio. Git ne spašava necommit-ovane fajlove. Jedna greška u putanji može obrisati ceo home direktorijum.',
 },
 {
 type: 'company-rule',
 title: 'Secrets',
 content:
 'API ključevi, lozinke baze, JWT secret — samo u .env lokalno i u secret store na serveru. Ako slučajno commit-uješ secret, odmah rotiraj ključ i obavesti tim.',
 },
],
code: [
{
language: 'bash',
title: 'Env var i .env',
code: `# Privremeno za jednu komandu
PORT=4000 npm run dev

# Za celu sesiju
export NODE_ENV=development
export DATABASE_URL=mysql://user:pass@localhost:3306/app_dev

# Provera da li je varijabla postavljena
echo $DATABASE_URL

# .env.example (ide u git)
# DATABASE_URL=mysql://user:pass@localhost:3306/app_dev
# JWT_SECRET=change-me`,
},
],
},
{
id: 'daily-terminal',
title: 'Praktične dnevne komande i siguran workflow',
paragraphs: [
'Dnevni rad često počinje sa `pwd`, `git status` i pregledom package scripts. Ove tri provere potvrđuju da si u pravom repou, na očekivanoj grani i da koristiš komande koje je tim definisao. Ne pretpostavljaj da svaki Node projekat ima isti `dev` ili `test` script.',
'Za brzo pronalaženje teksta preferiraj `rg "createUser" src` kada je ripgrep dostupan. Brži je od rekurzivnog grep-a, poštuje ignore fajlove i lepo prikazuje putanju i broj linije. Za listu fajlova možeš koristiti `rg --files src`, pa rezultat proslediti drugoj komandi.',
'`npm run` bez dodatnog imena prikazuje dostupne scripts. `npm run dev` obično ostaje aktivan kao dugotrajan proces, dok `npm run build`, `npm test` i `npm run lint` treba da završe sa exit kodom 0. Exit kod nije ukras: CI ga koristi da odluči da li je korak uspeo.',
'Više komandi spajaj svesno. `npm run lint && npm test` pokreće testove samo ako lint prođe; `;` bi pokrenuo drugu komandu i posle greške. Pipe povezuje podatke, `&&` povezuje uspeh procesa — to su različiti koncepti.',
'Redirect `>` prepisuje fajl, dok `>>` dopisuje na kraj. Pre `command > report.txt` proveri da li report može bezbedno da se zameni. Za istovremeni prikaz i čuvanje output-a koristi se `tee`, što je korisno kada reprodukuješ build failure i želiš artefakt za kolegu.',
'Za procese koristi `ps`, `lsof -i :PORT` i `kill PID`. Običan `kill` šalje signal za uredno gašenje; `kill -9` prekida proces bez cleanup-a i koristi se tek kada proces ne reaguje. Posle gašenja proveri da li je port stvarno oslobođen.',
'Komande koje menjaju podatke prvo pokreni u read-only ili dry-run režimu ako alat to podržava. Kod migracija proveri environment i connection string bez ispisivanja secreta. Dobra terminalska navika je kratka pauza pre Enter-a kada komanda sadrži `rm`, `--force`, migraciju ili remote host.',
'Kada tražiš pomoć, pošalji komandu, relevantan output, trenutni folder i očekivani rezultat. „Ne radi npm" nije reprodukcija; `npm run build` završava exit kodom 2 uz prve TypeScript greške jeste podatak na osnovu kog tim može odmah da reaguje.',
],
table: {
headers: ['Cilj', 'Komanda', 'Šta proveravaš'],
rows: [
['Stanje repoa', 'git status', 'Grana i lokalne promene'],
['Dostupni scripts', 'npm run', 'Dogovorene projektne komande'],
['Proces na portu', 'lsof -i :3000', 'PID i program koji sluša'],
['Brza pretraga', 'rg "pattern" src', 'Fajlovi i linije sa match-em'],
['Sekvenca provera', 'npm run lint && npm test', 'Test ide samo posle uspešnog lint-a'],
],
},
code: [
{
language: 'bash',
title: 'Bezbedan terminal checklist',
code: `pwd
git status
npm run

# Pronađi upotrebe simbola
rg "UserService" src

# Proveri kvalitet redom
npm run lint && npm test && npm run build

# Pronađi proces pre gašenja
lsof -i :3000
kill <PID>`,
},
],
callouts: [
{
type: 'tip',
title: 'Čitaj pre Enter-a',
content:
'Terminal izvršava tačno ono što napišeš, bez razumevanja namere. Proveri folder, environment i destruktivne flagove pre komande koja menja fajlove ili podatke.',
},
 ],
},
 ],
 quiz: [
 {
 question: 'Šta radi pipe (|)?',
 options: [
 'Kopira fajl',
 'Prosleđuje output jedne komande kao input drugoj',
 'Briše folder',
 'Otvara browser',
 ],
 correctIndex: 1,
 },
 {
 question: 'Kako pretražiš ERROR u log fajlu?',
 options: ['cat log | ERROR', 'grep ERROR log', 'cd ERROR', 'touch ERROR'],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'http',
 track: 'developer',
 title: 'HTTP',
 outcome:
 'Razumeš metode, status kodove, headers i body — i debuguješ API integracije.',
 difficulty: 'beginner',
 whyMatters: [
 'API je HTTP — svaki FE-BE bug prolazi kroz request/response.',
 'Pogrešan status kod zbunjuje klijente i monitoring.',
 'Idempotency (GET, PUT, DELETE vs POST) utiče na retry logiku.',
 ],
 sections: [
 {
 id: 'methods-status',
 title: 'Metode i status kodovi',
 paragraphs: [
 'HTTP metode definišu nameru zahteva prema resursu. GET čita — ne sme menjati stanje na serveru (idempotent i safe). POST kreira novi resurs — nije idempotent: dupli POST može kreirati dupli resurs. PUT zamenjuje ceo resurs, PATCH menja deo. DELETE uklanja resurs.',
 'Idempotentnost znači: isti zahtev ponovljen N puta daje isti efekat kao jednom. GET, PUT, DELETE su idempotentni. POST nije — zato payment sistemi koriste idempotency key. Kada implementiraš retry logiku, ovo je kritično.',
 'Svaki HTTP odgovor ima status kod — trocifreni broj koji govori klijentu šta se desilo. 2xx = uspeh, 3xx = redirect, 4xx = greška klijenta, 5xx = greška servera. Klijent (browser, fetch, axios) reaguje na status — pogrešan kod zbunjuje i FE i monitoring.',
 '200 OK — uspešan GET ili PUT. 201 Created — uspešan POST koji je kreirao resurs (često sa Location header-om). 204 No Content — uspeh bez body-ja (npr. DELETE). 400 Bad Request — loš format zahteva (npr. nije validan JSON). 401 Unauthorized — nisi autentifikovan. 403 Forbidden — autentifikovan si ali nemaš pravo.',
 '404 Not Found — resurs ne postoji (ili ne želiš da otkriješ da postoji — security). 409 Conflict — konflikt sa trenutnim stanjem (npr. email već registrovan). 422 Unprocessable Entity — validacija ne prolazi. 429 Too Many Requests — rate limit. 500 Internal Server Error — neočekivana greška na serveru — nikad za validaciju.',
 'U API-jima pravilo je: status kod tačno opisuje situaciju. ne koristi: vraćati 200 sa `{ error: true }` ili 500 za „email nije validan". Monitoring i FE error handling zavise od ispravnih status kodova.',
'Status kod opisuje ishod HTTP operacije, dok body daje detalje za čoveka ili UI. Klijent prvo može granati ponašanje po klasi statusa, pa tek onda čitati stabilan error format. Zato poruka bez odgovarajućeg statusa nije dovoljan API contract.',
'Metoda i status moraju biti usklađeni. POST koji kreira resurs tipično vraća 201 i identitet kreiranog resursa; asinhrono prihvaćen posao može vratiti 202; DELETE bez response body-ja može vratiti 204. Doslednost smanjuje posebne slučajeve u frontend service sloju.',
'Retry nije bezazlen. Mreža može prekinuti vezu nakon što je server izvršio operaciju, ali pre nego što je klijent primio odgovor. Za ne-idempotentne operacije koristi idempotency key ili stabilan operation ID, kako ponovljen request ne bi duplirao naplatu ili porudžbinu.',
 ],
 table: {
 headers: ['Status', 'Kada', 'Primer', 'FE reakcija'],
 rows: [
 ['200', 'Uspešan GET/PUT', 'Lista usera', 'Prikaži podatke'],
 ['201', 'Kreiran resurs', 'POST /users', 'Redirect ili refresh'],
 ['400', 'Loš format zahteva', 'Nedostaje JSON body', 'Prikaži general error'],
 ['401', 'Nema token/session', 'Expired JWT', 'Redirect na login'],
 ['403', 'Nema permisiju', 'User A čita User B', 'Prikaži forbidden'],
 ['404', 'Resurs ne postoji', 'GET /users/99999', 'Not found UI'],
 ['409', 'Konflikt stanja', 'Dupli email', 'Prikaži conflict msg'],
 ['422', 'Validacija', 'Email format pogrešan', 'Field errors'],
 ['429', 'Rate limit', 'Previše login pokušaja', 'Retry later'],
 ['500', 'Neočekivana greška', 'Bug u kodu', 'Generic error + log'],
 ],
 },
 links: [
 { label: 'MDN HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP' },
 { label: 'http.cat', url: 'https://http.cat/' },
 ],
 callouts: [
 {
 type: 'ai-trap',
 title: 'Česta AI greška',
 content:
 'AI često vraća 200 za sve ili 500 za validacione greške. Proveri svaki endpoint — status kodovi su deo API contract-a, ne detalj.',
 },
 ],
 },
 {
 id: 'request-anatomy',
 title: 'Anatomija zahteva',
 paragraphs: [
 'HTTP zahtev se sastoji od: request line (metoda + path + HTTP verzija), headers (metadata), i opcionog body-ja. Odgovor ima: status line, headers, i opcioni body. Razumevanje svakog dela je osnova API debug-a.',
 'URL se sastoji od scheme (https), host (api.example.com), path (/api/v1/users), i query string (?role=admin&page=2). Path parametri su deo putanje: `/users/:id` — id=5 znači `/users/5`. Query parametri su opcioni filteri i pagination.',
 'Headers nose metadata: `Content-Type: application/json` govori serveru format body-ja. `Authorization: Bearer <token>` nosi JWT. `Accept: application/json` kaže serveru koji format očekuješ. `X-Request-Id` pomaže korelaciji logova. Custom headers moraju počinjati sa X- ili biti registrovani.',
 'Body nosi payload — najčešće JSON za REST API. GET zahtevi obično nemaju body. POST/PUT/PATCH imaju body sa podacima za kreiranje/ažuriranje. Veličina body-ja može biti ograničena — Express default je 100kb, podesivo.',
 'HTTPS (HTTP over TLS) enkriptuje ceo zahtev i odgovor između klijenta i servera. Na produkciji je obavezan — bez njega credentials i tokeni putuju plain text. Lokalno HTTP je OK; staging i prod moraju imati validan TLS sertifikat.',
 'CORS (Cross-Origin Resource Sharing) je browser security mehanizam: kada FE na `app.example.com` zove API na `api.example.com`, browser šalje preflight OPTIONS zahtev. Server mora eksplicitno dozvoliti origin u `Access-Control-Allow-Origin`. CORS greška u konzoli ne znači da API ne radi — curl može raditi dok browser blokira.',
'Cookies i Authorization header imaju različita pravila transporta. Cookie može biti `HttpOnly`, `Secure` i `SameSite`, dok Bearer token klijent eksplicitno dodaje u header. Kod cross-origin cookie zahteva i frontend i server moraju uključiti credentials, a CORS origin ne može biti wildcard.',
'HTTP je stateless: svaki request treba da nosi dovoljno informacija da server razume kontekst, ili identifikator session-a preko kog ga pronalazi. Korelacioni `X-Request-Id` ne služi autentifikaciji; on povezuje browser grešku, proxy log i server log istog zahteva.',
 ],
 code: [
 {
 language: 'bash',
 title: 'curl primeri',
 code: `# GET sa query
curl -s "https://httpbin.org/get?foo=bar"

# POST JSON
curl -X POST https://httpbin.org/post \\
 -H "Content-Type: application/json" \\
 -d '{"email":"test@example.com"}'

# Sa auth header
curl -H "Authorization: Bearer TOKEN" https://api.example.com/users

# Verbose — vidi headers i status
curl -v http://localhost:3000/api/health

# Sačuvaj response headers
curl -D - http://localhost:3000/api/users`,
 },
],
mermaid: `sequenceDiagram
 participant C as Client
 participant S as Server
 C->>S: POST /api/users
 Note over C,S: Headers: Content-Type, Authorization
 Note over C,S: Body: {"email":"a@b.com"}
 S->>S: Validacija + business logic
 S-->>C: 201 Created
 Note over C,S: Headers: Location, Content-Type
 Note over C,S: Body: {"id":1,"email":"a@b.com"}`,
callouts: [
{
type: 'tip',
title: 'curl vs browser',
content:
'Ako curl radi a browser ne — problem je verovatno CORS ili cookie/session. Ako ni curl ne radi — problem je server, routing ili auth.',
},
],
},
{
id: 'status-codes-deep',
title: 'Status kodovi — dublje odlučivanje',
paragraphs: [
'Biranje statusa počinje pitanjem ko može da popravi problem. Ako klijent promenom request-a može uspeti, verovatno je 4xx. Ako je validan request propao zbog neočekivane greške u aplikaciji ili zavisnosti, verovatno je 5xx. Ova podela direktno utiče na alerting i retry ponašanje.',
'400 koristi za sintaksno ili opšte neispravan request: nevalidan JSON, pogrešan query format ili obavezni deo koji se ne može parsirati. 422 je precizniji kada je request sintaksno validan, ali polja ne prolaze domensku validaciju, na primer datum je u prošlosti ili email nema dozvoljen format.',
'401 zapravo znači da validna autentifikacija nedostaje ili je istekla. Response često uključuje `WWW-Authenticate`. 403 znači da server zna ko je korisnik, ali mu politika ne dozvoljava akciju. Frontend za 401 može pokrenuti login flow; za 403 treba prikazati da pristup nije dozvoljen.',
'404 ne mora otkriti da zaštićen resurs postoji. Za endpoint sa ownership pravilom često vraćamo 404 i kada resurs postoji ali pripada drugom korisniku, da ne napravimo oracle za enumeraciju ID-eva. Taj izbor mora biti dosledan i dokumentovan.',
'409 opisuje konflikt sa trenutnim stanjem, kao unique constraint, optimistic locking version mismatch ili već završenu tranziciju. 412 Precondition Failed je koristan kada klijent šalje uslov poput `If-Match` sa ETag vrednošću, a resurs je u međuvremenu promenjen.',
'429 treba da kaže klijentu kada sme ponovo da pokuša, često kroz `Retry-After` header. Rate limit bez jasnog prozora dovodi do agresivnog retry loop-a. Login limit i opšti API limit mogu imati različite pragove jer štite različite rizike.',
'502, 503 i 504 nisu isto što i generički 500. 502 znači da gateway dobija nevalidan odgovor od upstream-a, 503 da je servis privremeno nedostupan, a 504 da upstream nije odgovorio na vreme. Reverse proxy ili platforma često generiše ove statuse pre nego što request stigne do aplikacionog error handler-a.',
'Status contract testovi hvataju regresije bolje od ručne provere happy path-a. Za endpoint testiraj uspeh, invalid input, nedostatak auth-a, nedovoljnu permisiju, nepostojeći resurs i neočekivanu service grešku. Tako status kod postaje proverena osobina API-ja, ne usputna odluka u controller-u.',
],
table: {
headers: ['Situacija', 'Status', 'Zašto'],
rows: [
['JSON ne može da se parsira', '400', 'Request format nije validan'],
['Field validacija ne prolazi', '422', 'Format request-a je validan, sadržaj nije'],
['Token nedostaje ili je istekao', '401', 'Potrebna je autentifikacija'],
['Korisnik nema permisiju', '403', 'Identitet je poznat, akcija nije dozvoljena'],
['Version mismatch pri update-u', '409 ili 412', 'Konflikt stanja ili neuslovljen precondition'],
['Upstream timeout iza proxy-ja', '504', 'Gateway nije dobio odgovor na vreme'],
],
},
mermaid: `flowchart TD
A[Rezultat obrade] --> B{Uspeh?}
B -->|Da| C{Kreiran resurs?}
C -->|Da| D[201 Created]
C -->|Ne| E[200 ili 204]
B -->|Ne| F{Klijent može promeniti request?}
F -->|Da| G[4xx]
F -->|Ne| H{Problem upstream-a?}
H -->|Da| I[502 / 503 / 504]
H -->|Ne| J[500 + interni log]`,
callouts: [
{
type: 'tip',
title: 'Testiraj contract',
content:
'Za svaki endpoint napiši očekivani status za success, validation, auth, ownership i neočekivanu grešku pre implementacije.',
},
 ],
},
 ],
 quiz: [
 {
 question: 'Koji status za „email već postoji" pri registraciji?',
 options: ['200', '404', '409 Conflict', '500'],
 correctIndex: 2,
 explanation: '409 signalizuje konflikt sa trenutnim stanjem resursa.',
 },
 ],
 },
 {
 slug: 'client-server',
 track: 'developer',
 title: 'Client / Server',
 outcome:
 'Znaš šta FE radi vs BE i zašto backend mora validirati sve — FE nije security granica.',
 difficulty: 'beginner',
 whyMatters: [
 'Frontend se može zaobići (curl, modifikovan JS) — sve security provere moraju na serveru.',
 'Pogrešna podela odgovornosti vodi u debeo controller na FE ili business logic u komponentama.',
 ],
 sections: [
 {
 id: 'responsibilities',
 title: 'Odgovornosti',
 paragraphs: [
 'Frontend (React u našem stack-u) je odgovoran za korisničko iskustvo: prikaz podataka, forme, navigacija, loading i error stanja, lokalna UX validacija (brza povratna informacija pre submit-a). FE poziva backend API i renderuje odgovor. FE ne drži tajne (API keys, DB credentials) — sve u bundle-u je vidljivo korisniku.',
 'Backend (Express/Symfony) je odgovoran za sve što mora biti pouzdano: autentifikacija, autorizacija, business rules, perzistencija podataka, integracije sa trećim servisima (email, payment), background jobs, rate limiting. Svaki endpoint validira input i proverava da korisnik ima pravo na akciju.',
 'Gruba podela: ako podatak može biti pogrešan ili zlonameran kada dođe od klijenta — backend mora proveriti. Ako je reč o tome kako korisnik vidi grešku ili koliko brzo dobija feedback — frontend. Ova linija se često zamućuje kada AI generiše kod — proveri gde živi svaka logika.',
 'U stefdev layered arhitekturi, React komponenta poziva API preko service funkcije (npr. `userService.create(dto)`). Komponenta ne zna za SQL, bcrypt, ili email duplikate — to je backend Service sloj. Ovo olakšava testiranje i sprečava security rupe.',
 'API je ugovor između FE i BE. Kada se API promeni, oba tima moraju znati — breaking change u response formatu lomi FE. Verzionisanje (`/api/v1/`) i DTO tipovi u TypeScript-u na obe strane smanjuju nesporazume.',
 'Deployment: FE se build-uje u statičke fajlove (Vite → dist/) i servira se preko CDN-a ili nginx-a. BE je long-running Node/PHP proces koji sluša port. Različiti lifecycle — FE deploy ne zahteva DB migraciju, BE deploy često zahteva.',
'Validacija postoji na oba kraja iz različitih razloga. Frontend validacija daje brz feedback i sprečava očigledno loš submit; backend validacija štiti sistem i važi za svaki klijent. Poruke i pravila mogu biti usklađeni, ali server ostaje autoritativan.',
'Frontend treba da modeluje sva stanja komunikacije: pre zahteva, loading, uspeh bez podataka, uspeh sa podacima i greška. Backend treba da vrati dovoljno stabilan status i body da klijent ta stanja razlikuje bez parsiranja proizvoljnog teksta.',
 ],
 mermaid: `flowchart LR
 subgraph Client
 UI[React UI]
 State[Local State]
 Services[API Services]
 end
 subgraph Server
 API[HTTP API]
 BL[Business Logic]
 DB[(Database)]
 end
 UI --> State
 UI --> Services
 Services -->|HTTPS JSON| API
 API --> BL
 BL --> DB`,
 table: {
 headers: ['Odgovornost', 'Frontend', 'Backend'],
 rows: [
 ['Prikaz podataka', 'Da', 'DTO u response'],
 ['UX validacija', 'Da', 'Ne (ali BE mora ponovo)'],
 ['Security validacija', 'Ne', 'Da'],
 ['Business rules', 'Ne', 'Da (Service)'],
 ['Perzistencija', 'Ne', 'Da (Repository)'],
 ['Tajne / API keys', 'Nikad', 'Da (env)'],
 ],
 },
 },
 {
 id: 'never-trust',
 title: 'Nikad veruj klijentu',
 paragraphs: [
 'Svaki request koji stigne na server mora biti tretiran kao potencijalno zlonameran — bez obzira da li dolazi iz tvog React UI-ja ili iz curl-a. Korisnik može otvoriti DevTools, promeniti JavaScript, poslati custom HTTP zahtev, ili koristiti Postman. FE validacija i sakrivanje dugmića su UX, ne security.',
 'Klasičan primer: FE sakriva dugme „Delete user" za non-admin korisnike. Napadač i dalje može poslati `DELETE /api/admin/users/5` direktno. Backend mora proveriti JWT/session role pre izvršenja. Ista logika za cene, kvantitete, discount kodove — nikad uzimaj „finalnu cenu" iz body-ja bez server-side kalkulacije.',
 'IDOR (Insecure Direct Object Reference): `GET /api/orders/5` — backend mora proveriti da order 5 pripada ulogovanom korisniku. Ako samo proverava da order postoji ali ne i ownership, korisnik A vidi podatke korisnika B promenom ID-a u URL-u.',
 'Nikad uzimaj `userId` iz request body-ja za autorizaciju — uvek iz JWT/session tokena koji server verifikuje. Body je kontrolisan od strane klijenta; token je kontrolisan od strane servera (ako je pravilno potpisan i validiran).',
 'Rate limiting, input sanitization, i CORS su server-side concern-i. XSS se sprečava escape-ovanjem output-a i Content-Security-Policy header-om — ali backend ne sme zavisiti od toga da FE „neće poslati loš input".',
 'U stefdev code review-u, svaki endpoint prolazi kroz pitanje: „Šta ako pošaljem ovaj request bez UI-ja, sa tuđim ID-om, ili sa izmenjenim poljima?" Ako nema odgovora u Service sloju — to je blocker za merge.',
'Mass assignment je srodna greška: `Model.update(req.body)` dozvoljava klijentu da pošalje i polja koja forma nikada ne prikazuje, na primer `role: "admin"` ili `approved: true`. Validator i eksplicitno mapiranje DTO-a moraju dozvoliti samo očekivana polja.',
'Podaci iz klijenta ostaju nepoverljivi i posle TypeScript cast-a. `req.body as CreateOrderDto` ne validira ništa u runtime-u; samo utišava kompajler. Server mora parsirati unknown input kroz schema-u i koristiti rezultat validacije dalje kroz sistem.',
 ],
 callouts: [
 {
 type: 'ai-trap',
 title: 'Česta AI greška',
 content:
 'AI često stavlja SQL, business rules ili autorizaciju u React komponente. Premesti u Service sloj na backendu. FE sme samo prikazati rezultat ili grešku koju API vrati.',
 },
 {
 type: 'company-rule',
 title: 'Security granica',
 content:
 'Frontend = UX. Backend = istina. Svaka provera koja štiti podatke ili novac mora biti na serveru, testirana i review-ovana.',
 },
 ],
 code: [
 {
 language: 'typescript',
 title: 'Loše vs dobro — ownership check',
 code: `// LOŠE — userId iz body-ja
app.get('/orders/:id', async (req, res) => {
 const order = await db.findOrder(req.params.id)
 return res.json(order) // bilo ko sa ID-em vidi tuđi order
})

// DOBRO — userId iz verifikovanog tokena
app.get('/orders/:id', async (req, res) => {
 const userId = req.user.id // iz JWT middleware
 const order = await orderService.getByIdForUser(
 Number(req.params.id),
 userId
 )
 if (!order) return res.status(404).json({ error: 'Not found' })
 return res.json(order)
})`,
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Gde mora biti provera „user može editovati samo svoj profil"?',
 options: ['Samo u React', 'U backend Service/Controller', 'U CSS', 'U package.json'],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'html-css',
 track: 'developer',
 title: 'HTML i CSS',
 outcome:
 'Pišeš semantički HTML, razumeš box model i koristiš Tailwind umesto inline stilova.',
 difficulty: 'beginner',
 whyMatters: [
 'Semantički HTML pomaže accessibility i SEO.',
 'Tailwind daje konzistentan UI — inline styles su unmaintainable AI slop.',
 'Forms i labels su osnova svakog CRUD UI-ja.',
 ],
 sections: [
 {
 id: 'html',
 title: 'Semantički HTML',
 paragraphs: [
 'HTML opisuje strukturu i značenje sadržaja — ne izgled. Semantički elementi (`header`, `nav`, `main`, `section`, `article`, `footer`) govore browser-u, screen reader-u i pretraživaču šta svaki deo stranice predstavlja. `div` za sve je anti-pattern koji otežava accessibility i održavanje.',
 'Navigacija: koristi `nav` za glavni meni, `a` sa `href` za linkove. Akcije koje menjaju stanje (submit, delete, toggle) idu na `button` — ne na `a` bez href-a i ne na `div` sa onClick. Button ima ugrađenu keyboard accessibility (Enter/Space).',
 'Forme su srce CRUD aplikacija. Svaki `input` mora imati povezan `label` preko `for`/`id` atributa — klik na label fokusira polje (veći touch target na mobilnom). `required`, `type="email"`, `minlength` daju browser-native validaciju kao prvi sloj UX-a.',
 'Accessibility (a11y): ne oslanjaj se samo na boju za greške — dodaj tekst (`aria-describedby`, `role="alert"`). Slike imaju `alt` tekst — prazan alt za dekorativne, opisni za informativne. Heading hijerarhija (`h1` → `h2` → `h3`) bez preskakanja nivoa pomaže screen reader navigaciji.',
 'U React-u, `className` zamenjuje `class`. Self-closing tagovi za elemente bez dece: `<img />`, `<input />`. Fragment (`<>...</>`) grupiše elemente bez dodatnog DOM čvora. `key` prop na listama — ne na pojedinačnim elementima van `.map()`.',
 'stefdev UI standard: forme moraju biti accessible pre nego što dodamo Tailwind styling. Lep UI bez label-a i error teksta je tehnički dug koji se plaća pri prvom QA prolazu ili accessibility audit-u.',
'Semantika daje besplatno ponašanje. Pravi `button` dobija focus, keyboard aktivaciju i disabled stanje bez custom JavaScript-a; custom clickable `div` zahteva ručno dodavanje svega toga i lako ostaje nedosledan. Prvo biraj odgovarajući HTML element, pa tek onda ARIA.',
'DOM redosled treba da prati logičan redosled čitanja i tastaturne navigacije. CSS može vizuelno premestiti elemente, ali screen reader i Tab često prate DOM. Responsive layout zato ne sme napraviti da vizuelni i semantički tok pričaju dve različite priče.',
 ],
 code: [
 {
 language: 'html',
 title: 'Form sa label i accessibility',
 code: `<form aria-labelledby="register-title">
 <h2 id="register-title">Registracija</h2>

 <label for="email">Email</label>
 <input id="email" name="email" type="email" required
 aria-describedby="email-error" />
 <span id="email-error" role="alert" class="text-red-400">
 Unesi validan email
 </span>

 <label for="password">Lozinka</label>
 <input id="password" name="password" type="password"
 minlength="8" required />

 <button type="submit">Registracija</button>
</form>`,
 },
 ],
 table: {
 headers: ['Element', 'Kada koristiti', 'Ne koristiti za'],
 rows: [
 ['header', 'Zaglavlje stranice/sekcije', 'Samo styling'],
 ['nav', 'Navigacioni linkovi', 'Random wrapper'],
 ['main', 'Glavni sadržaj (jedan po stranici)', 'Sidebar'],
 ['button', 'Akcije', 'Navigaciju (koristi a)'],
 ['a', 'Linkove', 'Submit forme'],
 ],
 },
 links: [
 { label: 'MDN HTML', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
 ],
 callouts: [
 {
 type: 'tip',
 title: 'Test accessibility',
 content:
 'Probaj navigaciju samo tastaturom (Tab, Enter). Ako ne možeš submit-ovati formu bez miša — imaš a11y problem.',
 },
 ],
 },
 {
 id: 'css-tailwind',
 title: 'CSS osnove i Tailwind',
 paragraphs: [
 'CSS definiše izgled: boje, spacing, layout, tipografija, responsive ponašanje. Box model: svaki element ima content + padding + border + margin. `width` i `height` se računaju u zavisnosti od `box-sizing` — Tailwind default je `border-box` (uključuje padding i border u širinu).',
 'Flexbox (`display: flex`) rešava jednodimenzionalni layout — red ili kolona. `justify-content` poravnava po glavnoj osi, `align-items` po poprečnoj. `gap` dodaje razmak između dece. Idealno za nav bar, card row, centriranje.',
 'CSS Grid (`display: grid`) rešava dvodimenzionalni layout — redovi i kolone istovremeno. `grid-cols-3` u Tailwind-u pravi tri kolone. Idealno za dashboard, gallery, complex page layout.',
 'Responsive design: mobile-first znači da pišeš stilove za mali ekran prvo, pa dodaješ breakpoint-e za veće. Tailwind: `text-sm md:text-base lg:text-lg` — na mobilnom mali tekst, na desktop-u veći. Breakpoint-i: sm (640px), md (768px), lg (1024px), xl (1280px).',
 'PRavilo: Tailwind klase u `className`, ne `style={{ }}` inline. Inline styles nisu reusable, ne prate design sistem, i AI ih generiše nasumično. Izuzetak: dinamičke vrednosti koje Tailwind ne pokriva (npr. `width: ${percent}%`) — ali preferiraj Tailwind arbitrary values `[width:73%]` gde je moguće.',
 'Konzistentnost: koristi spacing skalu iz Tailwind-a (`p-4`, `gap-6`, `mb-2`) i boje iz palete (`slate-800`, `red-400`). Ne izmišljaj hex boje po komponenti — to razbija vizuelnu koherentnost celog portala ili aplikacije.',
'Cascade i specificity i dalje postoje kada koristiš Tailwind. Ako klasa „ne radi", prvo proveri da li je zaista generisana, da li je druga klasa prepisuje i da li parent utiče kroz inheritance. Nasumično dodavanje `!important` samo povećava sledeći problem.',
'Stanja su deo dizajna: hover nije dostupan touch korisniku, focus mora biti vidljiv tastaturom, disabled mora biti prepoznatljiv ali i čitljiv, a dark mode mora zadržati kontrast. Komponentu proveravaj kroz sve interaktivne varijante, ne samo kao statičan screenshot.',
 ],
 code: [
 {
 language: 'tsx',
 title: 'Tailwind — card komponenta',
 code: `function UserCard({ name, email }: { name: string; email: string }) {
 return (
 <div className="rounded-lg border border-slate-700 bg-slate-800 p-4 shadow-md
 hover:border-slate-600 transition-colors">
 <h2 className="text-lg font-semibold text-white">{name}</h2>
 <p className="text-sm text-slate-400">{email}</p>
 </div>
 )
}

// Responsive grid layout
function UserGrid({ users }: { users: User[] }) {
 return (
 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
 {users.map((u) => <UserCard key={u.id} {...u} />)}
 </div>
 )
}`,
 },
],
links: [
{ label: 'Tailwind docs', url: 'https://tailwindcss.com/docs' },
{ label: 'Flexbox Froggy', url: 'https://flexboxfroggy.com/' },
],
callouts: [
{
type: 'company-rule',
title: 'Bez inline styles',
content:
'style={{ marginTop: 10, color: "#333" }} je AI slop. Koristi Tailwind: className="mt-2.5 text-slate-300".',
},
],
},
{
id: 'accessibility-deep',
title: 'Accessibility dublje — tastatura, fokus i informacije',
paragraphs: [
'Accessibility nije dodatak posle „završenog" UI-ja. Semantika, fokus, kontrast i poruke o stanju utiču na strukturu komponente od početka. Kada ih ugradiš rano, kod je jednostavniji nego kada kasnije pokušavaš da popraviš interaktivni `div` sa mnogo ARIA atributa.',
'Tastaturom treba moći doći do svake interaktivne kontrole logičnim redom. Ne dodaj pozitivan `tabIndex` da ručno režiraš redosled; popravi DOM. `tabIndex={0}` ima smisla za retke custom widget-e, dok `tabIndex={-1}` omogućava programski fokus bez ulaska u redovan Tab tok.',
'Vidljiv focus indikator ne uklanjaj sa `outline-none` bez kvalitetne zamene. Tailwind `focus-visible:ring-2` može prikazati fokus kada korisnik navigira tastaturom bez nepotrebnog ring-a pri svakom kliku mišem. Kontrast ring-a mora biti dovoljan na svetloj i tamnoj pozadini.',
'Kada otvoriš modal, fokus treba prebaciti u modal, zadržati ga unutar modala i vratiti na dugme koje ga je otvorilo nakon zatvaranja. Escape treba da zatvori modal kada je to bezbedno. Ovo je razlog da se koristi proverena shared Modal komponenta umesto nove implementacije na svakoj stranici.',
'Dinamičke poruke zahtevaju promišljanje. Kritična submit greška može koristiti `role="alert"`, dok često menjanje statusa pretrage bolje odgovara `aria-live="polite"`. Ako svaku sitnu promenu označiš kao alert, screen reader postaje bučan i korisnik gubi važnu informaciju.',
'Form error treba povezati sa konkretnim poljem preko `aria-describedby`, a ne samo prikazati crveni tekst negde ispod forme. Na neuspešan submit fokus prebaci na sažetak grešaka ili prvo nevalidno polje, kako korisnik ne bi morao da traži šta se promenilo.',
'Kontrast teksta, ikona i kontrola proveravaj alatom, ne odokativno. Placeholder nije label i često ima slabiji kontrast. Informaciju nikad ne prenosi samo boja: success/error status treba da ima tekst, ikonu sa odgovarajućim nazivom ili drugi jasan signal.',
'Automatski alati kao axe hvataju deo problema, ali ručna provera ostaje obavezna. Prođi glavnu funkcionalnost samo tastaturom, proveri zoom na 200%, uključi screen reader za ključnu formu i testiraj responsive prikaz bez horizontalnog skrola sadržaja.',
],
table: {
headers: ['Provera', 'Dobar signal', 'Čest problem'],
rows: [
['Tastatura', 'Sve akcije dostupne Tab/Enter/Space', 'Clickable div bez fokusa'],
['Fokus', 'Vidljiv i logičan redosled', 'outline-none bez zamene'],
['Forma', 'Label i povezana greška', 'Placeholder kao jedini naziv'],
['Modal', 'Focus trap i povratak fokusa', 'Fokus ostane iza overlay-a'],
['Status', 'aria-live koristi se ciljano', 'Svaka promena je agresivan alert'],
],
},
callouts: [
{
type: 'task',
title: 'Ručni a11y prolaz',
content:
'Zatvori miš i prođi formu tastaturom. Zatim uvećaj stranicu na 200% i proveri da li sadržaj ostaje čitljiv i operativan.',
},
 ],
},
 ],
 quiz: [
 {
 question: 'Zašto label + for/id?',
 options: [
 'Brži CSS',
 'Accessibility i veći klik target',
 'Samo SEO',
 'Zamena za validaciju',
 ],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'javascript',
 track: 'developer',
 title: 'JavaScript',
 outcome:
 'Pišeš moderni JS: arrow functions, array metode, async/await, fetch i try/catch.',
 difficulty: 'beginner',
 whyMatters: [
 'Node i React su JS — async greške su #1 problem.',
 'map/filter/reduce zamenjuju ručne for petlje u većini UI logike.',
 'Modules (import/export) su osnova strukture projekta.',
 ],
 sections: [
 {
 id: 'modern-js',
 title: 'ES6+ osnove',
 paragraphs: [
 'JavaScript je jezik u kome pišeš i frontend (React) i backend (Node) u našem stack-u. Moderni JS (ES6+) donosi sintaksu koja čini kod čitljivijim i manje podložnim greškama. Ako dolaziš iz drugog jezika, ove konvencije su obavezne — ne pišemo ES5 style u novom kodu.',
 '`const` i `let` zamenjuju `var`. `const` za vrednosti koje se ne reassign-uju (objekti i nizovi mogu mutirati unutra). `let` kada vrednost menjaš u petlji ili uslovu. `var` ima function scope i hoisting probleme — izbegavaj ga.',
 'Arrow funkcije (`const fn = (x) => x * 2`) su kraće i ne menjaju `this` kontekst — idealne za callback-e u map/filter i React event handler-ima. Obične `function` deklaracije koristi kada ti treba hoisting ili dinamički `this`.',
 'Destructuring izvlači polja iz objekata i elemente iz nizova: `const { email, name } = user` i `const [first, second] = items`. Template literals (backticks) omogućavaju interpolaciju: `` `Hello ${name}` ``. Spread (`...arr`) pravi plitku kopiju niza ili objekta.',
 'Optional chaining (`user?.address?.city`) bezbedno pristupa ugnježdenim poljima — vraća `undefined` umesto TypeError. Nullish coalescing (`value ?? default`) vraća default samo za `null`/`undefined`, ne za `0` ili `""` (za razliku od `||`).',
 'Array metode su svakodnevni alat: `map` transformiše svaki element u novi niz. `filter` vraća podskup koji zadovoljava uslov. `reduce` agregira u jednu vrednost. `find` vraća prvi match. `some`/`every` proveravaju uslov. U React-u renderuješ liste sa `.map()` — nikad ne mutiraj state direktno.',
'Objekti i nizovi se prosleđuju po referenci. Spread pravi plitku kopiju, pa `{ ...user }` ne kopira duboko `user.address`. Kada ažuriraš ugnježden state, kopiraj svaki nivo koji menjaš ili koristi strukturu podataka koja izbegava nepotrebno duboko gnežđenje.',
'Equality takođe prati ovaj model: dva odvojena objekta sa istim poljima nisu `===`, dok dve promenljive koje pokazuju na isti objekat jesu. Ovo je važno za React dependency arrays, memoization i cache ključeve; stabilna referenca često odlučuje da li se posao ponavlja.',
 ],
 code: [
 {
 language: 'javascript',
 title: 'Array metode u praksi',
 code: `const users = [
 { id: 1, name: 'Ana', active: true, role: 'admin' },
 { id: 2, name: 'Marko', active: false, role: 'user' },
 { id: 3, name: 'Jelena', active: true, role: 'user' },
]

// Imena aktivnih korisnika
const activeNames = users
 .filter((u) => u.active)
 .map((u) => u.name)

// Broj aktivnih
const totalActive = users.filter((u) => u.active).length

// Da li ima admina?
const hasAdmin = users.some((u) => u.role === 'admin')

// Grupisanje po roli (reduce)
const byRole = users.reduce((acc, u) => {
 acc[u.role] = acc[u.role] || []
 acc[u.role].push(u.name)
 return acc
}, {})`,
 },
 ],
 videos: [
 {
 youtubeId: 'PkZNo7MFNFg',
 title: 'Traversy Media — JavaScript Crash Course',
 },
 ],
 links: [
 { label: 'javascript.info', url: 'https://javascript.info/' },
 ],
 callouts: [
 {
 type: 'ai-trap',
 title: 'Mutacija state-a',
 content:
 'AI često piše users.push(newUser) u React state-u. Uvek koristi setUsers([...users, newUser]) — immutability je obavezna.',
 },
 ],
 },
 {
 id: 'async',
 title: 'Async: Promises i async/await',
 paragraphs: [
 'JavaScript je single-threaded — ali I/O operacije (mreža, fajl, baza) ne blokiraju ceo program. One vraćaju Promise: objekat koji predstavlja budući rezultat. Kada fetch završi, Promise se „resolve"-uje sa podatkom ili „reject"-uje sa greškom.',
 '`async/await` je sintaksni šećer preko Promise-a. `async function` uvek vraća Promise. `await` pauzira izvršavanje funkcije dok Promise nije settled — ali ne blokira event loop. Kod čita kao sinhroni, ali ponašanje je asinhrono.',
 'Svaki `await` može baciti grešku — network failure, timeout, JSON parse error, HTTP 4xx/5xx. Bez `try/catch`, greška postaje unhandled promise rejection i aplikacija može crash-ovati ili tiho propasti. U React useEffect-u, uvek handluj error state.',
 '`fetch` ne baca grešku na HTTP 404 ili 500 — vraća Response objekat sa `ok: false`. Moraš proveriti `res.ok` ili `res.status` pre `res.json()`. Ovo je čest čest bug: „API ne radi" ali zapravo vraća 401 i ti parsiraš error body kao uspeh.',
 'Parallel vs sequential: `await` jedan za drugim je sequential (sporije). `Promise.all([fetchA(), fetchB()])` pokreće paralelno — brže kada su nezavisni. `Promise.allSettled` kada ti trebaju svi rezultati čak i ako neki fail-uju.',
 'U projektima, API pozive izdvajamo u `services/` fajlove — ne u komponente direktno. Service funkcija handluje fetch, error mapping, i tipizaciju. Komponenta samo poziva `loadUsers()` i prikazuje loading/error/data stanja.',
'Timeout zahteva eksplicitnu kontrolu, jer fetch može čekati duže nego što UX ili server dozvoljava. `AbortController` prekida request kada korisnik napusti ekran ili istekne definisani limit. Abort nije isto što i server rollback: server je možda već izvršio operaciju.',
'Grešku hvataj na nivou koji može nešto korisno da uradi. Service može dodati kontekst i mapirati HTTP problem, komponenta može prikazati poruku, a globalni boundary može zabeležiti neočekivan UI crash. Catch koji samo proguta grešku i vrati prazan niz pretvara kvar u lažan uspeh.',
 ],
 code: [
 {
 language: 'javascript',
 title: 'fetch sa error handling',
 code: `async function loadUsers() {
 try {
 const res = await fetch('/api/users')
 if (!res.ok) {
 const body = await res.json().catch(() => ({}))
 throw new Error(body.error || 'HTTP ' + res.status)
 }
 const data = await res.json()
 return data
 } catch (err) {
 console.error('Failed to load users', err)
 throw err // propagiraj ka komponenti
 }
}

// Paralelni pozivi
async function loadDashboard() {
 const [users, stats] = await Promise.all([
 fetch('/api/users').then((r) => r.json()),
 fetch('/api/stats').then((r) => r.json()),
 ])
 return { users, stats }
}`,
 },
],
mermaid: `sequenceDiagram
 participant C as Component
 participant F as fetch
 participant S as Server
 C->>F: await fetch('/api/users')
 F->>S: HTTP GET
 alt 200 OK
 S-->>F: JSON body
 F-->>C: data
 else 401/500
 S-->>F: error body
 F-->>C: throw Error
 end`,
callouts: [
{
type: 'warning',
title: 'Unhandled rejection',
content:
'async funkcija bez try/catch i bez .catch() na pozivu = tihi fail u produkciji. Uvek handluj grešku eksplicitno.',
},
],
},
{
id: 'modules-errors',
title: 'Modules, granice i pouzdano rukovanje greškama',
paragraphs: [
'ES Modules dele program na fajlove sa jasnim javnim API-jem. Named export pokazuje koje vrednosti modul nudi, a import pokazuje zavisnosti potrošača. Fajl ne treba da exportuje svaki interni helper; manja javna površina olakšava refactor bez menjanja ostatka aplikacije.',
'Import-i se izvršavaju pri učitavanju modula i keširaju se. Kod na top-level-u zato treba da bude predvidljiv: definicije i lagana konfiguracija, ne neočekivani network poziv ili posao koji menja podatke. Side effect import koristi samo kada je namera jasna, na primer registracija polyfill-a.',
'Circular dependency nastaje kada A zavisi od B, a B direktno ili posredno od A. Simptom može biti `undefined` export samo u određenom redosledu učitavanja. Rešenje je obično izdvajanje zajedničkog tipa ili helper-a u treći modul, ili obrtanje zavisnosti kroz prosleđeni interface.',
'Granica modula je dobro mesto za normalizaciju grešaka. API service može pretvoriti različite response body-je u `ApiError` sa statusom, kodom i sigurnom porukom. UI tada ne mora na svakoj stranici da zna detalje fetch-a i može konzistentno prikazati 401, 422 i 500.',
'Ne bacaj string (`throw "failed"`); baci `Error` ili specifičnu klasu koja čuva stack i strukturirane podatke. Kada hvataš unknown grešku, proveri `err instanceof Error` pre čitanja message-a. U TypeScript-u je ovo prirodan narrowing umesto `as any`.',
'Dodavanje konteksta ne znači gubljenje originalnog uzroka. Moderni JavaScript podržava `new Error("Učitavanje korisnika nije uspelo", { cause: err })`. Log može sačuvati cause chain, dok korisniku prikazuješ kratku i bezbednu poruku bez stack trace-a ili poverljivih detalja.',
'Custom error klase treba da predstavljaju stabilne kategorije na koje pozivalac može reagovati: `ValidationError`, `UnauthorizedError`, `ConflictError`. Nemoj praviti novu klasu za svaku rečenicu. Machine-readable `code` je pouzdaniji contract od poređenja prevedenog message stringa.',
'Cleanup ide u `finally` kada mora da se izvrši i posle uspeha i posle greške: gašenje spinner-a, oslobađanje resursa ili zatvaranje privremene sesije. `finally` ne treba da sakrije originalnu grešku novim throw-om iz cleanup-a bez dobrog razloga.',
'Pouzdan error flow se testira namerno. Simuliraj network failure, nevalidan JSON, 401, 422 sa field errors i 500 bez body-ja. Ako service i UI daju razuman rezultat u svakom slučaju, error handling je deo dizajna; ako testiraš samo 200, on je pretpostavka.',
],
code: [
{
language: 'javascript',
title: 'Module sa stabilnim API error-om',
code: `export class ApiError extends Error {
 constructor(message, { status, code, cause } = {}) {
 super(message, { cause })
 this.name = 'ApiError'
 this.status = status
 this.code = code
 }
}

export async function apiFetch(path, options) {
 try {
 const response = await fetch(path, options)
 const body = await response.json().catch(() => null)
 if (!response.ok) {
 throw new ApiError(body?.error ?? 'Request failed', {
 status: response.status,
 code: body?.code,
 })
 }
 return body
 } catch (error) {
 if (error instanceof ApiError) throw error
 throw new ApiError('Mrežna greška', { cause: error })
 }
}`,
},
],
mermaid: `flowchart LR
UI[React UI] --> Service[API service module]
Service --> Fetch[fetch]
Fetch -->|2xx| Data[Parsed data]
Fetch -->|4xx/5xx| APIError[ApiError]
Fetch -->|network/parse| APIError
APIError --> UI
Data --> UI`,
callouts: [
{
type: 'warning',
title: 'Ne gutaj grešku',
content:
'Catch koji samo loguje i vraća praznu vrednost često pretvara kvar u netačan UI. Ili oporavi stanje smisleno ili propagiraj strukturiranu grešku pozivaocu.',
},
 ],
},
],
 quiz: [
 {
 question: 'Šta vraća .filter()?',
 options: [
 'Jedan element',
 'Novi niz koji zadovoljava uslov',
 'Broj',
 'Boolean za ceo niz',
 ],
 correctIndex: 1,
 },
 {
 question: 'Zašto try/catch oko await?',
 options: [
 'Brži kod',
 'Hvata network i parse greške',
 'Samo za sync kod',
 'Zamena za TypeScript',
 ],
 correctIndex: 1,
 },
 ],
 },
 typescriptLesson,
 reactLesson,
]
