import type { Lesson } from '../../types/lesson'

export const lessonsC: Lesson[] = [
 {
 slug: 'ai-fundamentals',
 track: 'shared',
 title: 'AI osnove',
 outcome:
 'Imaš mentalni model kako LLM radi, strukturiraš promptove i verifikuješ output pre korišćenja.',
 difficulty: 'beginner',
 whyMatters: [
 'Bez mentalnog modela LLM-a ljudi veruju halucinacije i loše promptuju.',
 'Context limit i stale knowledge objašnjavaju zašto AI „ne zna“ najnovije stvari.',
 'Strukturiran prompt daje predvidljiviji output od „napravi mi app“.',
 'Core principle: AI output = draft dok se ne verifikuje.',
 ],
 sections: [
 {
 id: 'llm-mental-model',
 title: 'Mentalni model LLM-a',
 paragraphs: [
 'Large Language Model (LLM) — npr. Claude, GPT — predviđa sledeći token (deo reči) na osnovu ogromnog korpus teksta na kome je treniran. Nije baza podataka sa tačnim faktima, nije search engine sa live indexom, nije „svestan“ — generiše tekst statistički verovatno relevantan kontekstu.',
 'Zato AI može biti briljantno koristan (struktura, boilerplate, objašnjenje) i opasno pogrešan (halucinacija) u istom odgovoru. Mentalni model: AI = veoma brz koji ponekad lže uverljivo. Ti si odgovorni reviewer svakog output-a.',
 'Context window = max tokena koje model „vidi“ odjednom (prompt + history + attached files). Dugačka sesija sa 10 tema = stari kontekst padne van ili zagađuje odgovor. Zato session hygiene lekcija postoji.',
 'Knowledge cutoff = datum posle kog model nema ugrađeno znanje — novi package API, jučerašnji CVE, cena konkurenta danas. Za fresh info: @web, MCP Context7, ili ti ručno proveriš primary source.',
 'Temperature/randomness: viši = kreativniji, niži = determinističniji. Za kod i spec preferiraj precizne promptove sa CONSTRAINTS, ne „budi kreativan sa arhitekturom“.',
 
   'Token nije isto što i reč. Model deli tekst na manje jedinice, pa dužina konteksta zavisi od jezika, koda i formata, ne samo od broja stranica. Veliki logovi, ponovljeni fajlovi i stara diskusija mogu potrošiti prostor koji je potreban za aktuelni problem.',
   'Model ne izvlači gotov odgovor iz jedne memorijske ćelije; svaki odgovor gradi iz obrazaca i trenutnog konteksta. Zato mala promena formulacije ili dodat relevantan fajl mogu dati drugačiji rezultat, čak i kada pitanje izgleda isto.',
   'Samouveren stil nije kalibracija tačnosti. LLM je treniran da proizvede koherentan nastavak, pa može jednako glatko objasniti stvaran API i izmišljenu metodu. Traži citat iz izvora, pokreni kod ili proveri podatak nezavisno od tona odgovora.',
],
 callouts: [
 {
 type: 'ai-trap',
 title: 'Halucinacija',
 content:
 'AI može izmisliti citat, URL, API metodu ili broj. Uvek verifikuj fakte izvornim izvorom.',
 },
 ],
 },
 {
 id: 'prompt-structure',
 title: 'Struktura prompta',
 code: [
 {
 language: 'text',
 title: 'Prompt template',
 code: `GOAL: [šta želiš da postigneš]
CONTEXT: [projekat, stack, ograničenja]
INPUT: [fajlovi, podaci, error log]
CONSTRAINTS: [šta NE sme — npr. bez inline styles]
EXPECTED OUTPUT: [format — MD tabela, diff, plan]
ACCEPTANCE CRITERIA: [kako znaš da je dobro]
VERIFICATION: [kako ćeš proveriti — test, docs link]`,
 },
 ],
 paragraphs: [
 'Strukturiran prompt smanjuje iteracije — GOAL (jedna rečenica), CONTEXT (projekat, stack, uloga), INPUT (error log, @file), CONSTRAINTS (šta NE — no inline styles, no secrets), EXPECTED OUTPUT (format), ACCEPTANCE CRITERIA, VERIFICATION (kako proveravaš).',
 'Product primer: GOAL = competitor pricing matrix za 5 SaaS u niche X; CONSTRAINTS = samo primary source URL; OUTPUT = MD tabela sa kolonama Claim, Source, Date, Confidence.',
 'Developer primer: GOAL = add POST /api/auth/register; CONTEXT = Express + Sequelize repo @folder server/; CONSTRAINTS = thin controller, validation in service; VERIFICATION = curl + unit test passes.',
 'Loš prompt: „napravi mi auth“. Dobar prompt: template ispunjen — AI ne pogađa scope. Copy template iz ove lekcije u Cursor snippet ili personal notes.',
 'Iteracija prompta je normalna — prvi output draft, ti dopuniš CONTEXT sa @file, ponoviš. Ne očekuj one-shot savršenstvo na netrivijalnom task-u.',
 
   'Goal treba da opisuje željeni rezultat, ne samo aktivnost. „Analiziraj konkurenciju“ ostavlja nejasan kraj, dok „uporedi onboarding, cenu i target segment za ova četiri proizvoda, sa izvorima“ daje modelu granice i tebi osnov za proveru.',
   'Context biraj po relevantnosti. Verzija biblioteke, postojeći pattern i ciljna publika često menjaju odgovor; duga istorija projekta koja ne utiče na odluku samo povećava šum. Daj najmanji skup informacija koji uklanja važne pretpostavke.',
   'Constraints treba da štite stvarna ograničenja, ne da postanu lista ukusa. Bez secreta, bez promene javnog API-ja i uz postojeći repository pattern su proverljive granice. „Napravi elegantno“ nije constraint jer različiti čitaoci pod tim razumeju različite stvari.',
],
 },
 {
 id: 'verification',
 title: 'Verifikacija',
 paragraphs: [
 'Verifikacija pre prihvatanja: (1) Izvor — postoji li URL, docs stranica, repo fajl koji potvrđuje tvrdnju? (2) Kod — kompajlira, lint clean, test prolazi? (3) Security — auth check, input validation, nema hardcoded secrets? (4) Scope — da li output odgovara AC iz spec-a?',
 'Research: minimum 2 nezavisna izvora za ključne brojke (market size, pricing). AI summary alone = rang 9 u hijerarhiji = NOT evidence — vidi lekciju Verifikacija izvora.',
 'Developer: Context7 MCP ili @docs za library API — ne veruj AI signature iz 2023. Pokreni kod lokalno. Pročitaj error do kraja pre nego što pitaš AI „fix my code“.',
 '„AI output = draft“ je osnovni princip rada — draft ide u PR, doc, Slack tek posle tvoje provere. Founder review ne zamenjuje tvoju prvu proveru.',
 
   'Različit output traži različitu proveru. Market tvrdnja se proverava izvorom i datumom, kod kompajlerom i testovima, sažetak poređenjem sa originalom, a UX predlog razgovorom sa korisnikom ili eksperimentom. Jedna univerzalna oznaka „izgleda dobro“ nije dovoljna.',
   'Pokušaj da falsifikuješ važnu tvrdnju. Ako AI kaže da endpoint vraća određeni status, pronađi dokumentaciju ili pošalji zahtev koji bi pokazao suprotno. Aktivna potraga za kontra-primerom je jača od čitanja odgovora koji samo potvrđuje početnu ideju.',
   'Proveri i izostavljeno, ne samo napisano. Model može dati ispravan happy path, a preskočiti authorization, prazno stanje, rollback ili izvor podatka. Acceptance criteria i checklist rizika pomažu da odsustvo važne stavke postane vidljivo.',
   'Zabeleži način provere uz rezultat. Link, komanda, test naziv ili screenshot sa datumom omogućavaju drugoj osobi da ponovi procenu. Bez toga reviewer mora ponovo da radi ceo posao ili da veruje tvojoj tvrdnji bez dokaza.',
],
 links: [
 {
 label: 'Anthropic — Prompt Engineering',
 url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering',
 },
 {
 label: 'Cursor dokumentacija',
 url: 'https://docs.cursor.com/',
 },
 ],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri AI osnove.',
],
 },
 ],
 quiz: [
 {
 question: 'Šta je halucinacija u kontekstu LLM-a?',
 options: [
 'Bug u kodu',
 'Uverljivo zvučan ali netačan AI output',
 'Spor internet',
 'Predugačak prompt',
 ],
 correctIndex: 1,
 explanation:
 'Halucinacija = AI generiše lažne činjenice koje zvuče realno.',
 },
 {
 question: 'Šta znači „AI output = draft“?',
 options: [
 'AI uvek greši',
 'Mora se verifikovati pre korišćenja',
 'Ne sme se koristiti AI',
 'Samo founder sme da koristi output',
 ],
 correctIndex: 1,
 explanation:
 'Draft zahteva ljudsku proveru — izvor, test, review.',
 },
 {
 question: 'Zašto je CONTEXT deo prompta bitan?',
 options: [
 'Ukras',
 'Daje modelu relevantne informacije za bolji odgovor',
 'Smanjuje brzinu',
 'Zamenjuje dokumentaciju',
 ],
 correctIndex: 1,
 explanation:
 'Bez konteksta AI pogađa stack, konvencije i scope.',
 },
 ],
 practicalTask: {
 title: 'Strukturirani prompt',
 description:
 'Napiši jedan prompt sa svim relevantnim detaljima (GOAL…VERIFICATION) za realan mali task iz svoje uloge. Pokreni ga u Cursor Chat i oceni da li je output koristio sve sekcije.',
 },
 },
 {
 slug: 'cursor',
 track: 'shared',
 title: 'Cursor',
 outcome:
 'Koristiš Chat, Agent, @mentions, Rules, Skills i MCP kao primarni AI radni alat.',
 difficulty: 'beginner',
 whyMatters: [
 'Cursor je primarni radni alat — mora biti podešen i razumevan pre prvog koda.',
 'Razlika Chat vs Agent određuje da li AI samo savetuje ili menja fajlove.',
 'Rules i Skills daju persistent guidance — ne moraš ponavljati stack konvencije.',
 'MCP povezuje agenta sa Linear, GitHub, docs — ali sa ograničenim pristupom.',
 ],
 sections: [
 {
 id: 'modes',
 title: 'Chat, Agent, Inline',
 table: {
 headers: ['Mod', 'Prečica', 'Kada koristiti'],
 rows: [
 ['Chat', 'Cmd+L', 'Pitanja, plan, objašnjenje koda bez izmena'],
 ['Agent / Composer', 'Cmd+I', 'Multi-file izmene, implementacija po planu'],
 ['Inline Edit', 'Cmd+K', 'Mala lokalna izmena u jednom fajlu'],
 ['Terminal', 'Ugrađen', 'Run, test, debug komande'],
 ],
 },
 paragraphs: [
 'Cursor je primarni AI IDE ovde — fork VS Code sa ugrađenim Chat, Agent (Composer), Inline Edit, terminal integracijom. Pre prvog production koda: pročitaj rules u repo-u, podesi MCP ako tim koristi, razumi razliku modova ispod.',
 'Chat (Cmd+L): pitanja, plan, objašnjenje — ne menja fajlove automatski (osim ako eksplicitno apply). Agent/Composer (Cmd+I): multi-file izmene — opasniji, moćniji. Inline (Cmd+K): selektovani kod + mala izmena.',
 'Pre netrivijalne implementacije: Chat plan → ti verifikuješ plan protiv spec-a i repo strukture → Agent izvršava jedan deo → ti čitaš diff → test → sledeći deo. „Agent napravi ceo feature“ = anti-pattern.',
 'Terminal u Cursor-u: run test, npm, git — Agent može predložiti komande; ti odobriš izvršenje. Ne blind approve `rm -rf` ili production migrate.',
 
   'Biraj mod prema ovlašćenju koje želiš da daš alatu. Za razumevanje nepoznatog koda dovoljan je Chat; za malu lokalnu transformaciju Inline; za koordinisanu izmenu više fajlova Agent. Veća autonomija ima smisla tek kada su scope i provera jasni.',
   'Pre prihvatanja izmene pročitaj predložene fajlove i plan. Agent može da pronađe sličan pattern u pogrešnom delu repoa ili da proširi scope da bi sebi olakšao implementaciju. Zaustavljanje pre pisanja je jeftinije od čišćenja velikog diff-a.',
   'Terminal komanda je deo predloga, ne neutralna poruka. Proveri working directory, flagove, environment i očekivani efekat pre odobrenja. Posebno pažljivo tretiraj migracije, install skripte, brisanje i komande koje komuniciraju sa remote servisom.',
   'Kada Agent napravi neočekivan rezultat, vrati se na poslednji razumljiv korak. Ne pokušavaj da ga popraviš nizom sve širih promptova u istom zagađenom kontekstu. Sačuvaj dobar diff, objasni precizno odstupanje ili otvori čist razgovor.',
],
 links: [{ label: 'Cursor Docs', url: 'https://docs.cursor.com/' }],
 videos: [
 {
 youtubeId: '3289vhOUdKA',
 title: 'Cursor AI Tutorial for Beginners',
 },
 ],
 },
 {
 id: 'mentions',
 title: '@mentions — kontekst',
 paragraphs: [
 '@mentions dodaju kontekst u prompt bez copy-paste celog repo-a. Manje tokena, tačnije — AI vidi tačno fajlove koje navedeš. Uvek preferiraj @file/@folder nad paste 500 linija u chat.',
 '@codebase: semantic search — „gde se auth dešava?“ Agent pronalazi relevantne fajlove. Sporije od @file kad znaš tačan fajl — koristi kad istražuješ nepoznat repo.',
 '@docs: indeksirana dokumentacija (Cursor docs, ponekad custom). @web: live pretraga — za fresh API changes, CVE, competitor pricing page danas.',
 'Ne @codebase + @folder sve odjednom na 500 fajlova — zagađuje context. Start narrow (@file service), proširi ako treba.',
 
   '@file je dobar kada znaš granicu problema, na primer service i njegov test. @folder ima smisla kada konvencija zavisi od nekoliko susednih fajlova. @codebase koristi za pitanje gde nešto živi, ali rezultate pre implementacije otvori i proveri ručno.',
   'Kontekst može da bude kontradiktoran. Stari spec, nova implementacija i zastareo README mogu modelu dati tri različite istine. U promptu navedi koji izvor je autoritativan i prijavi neslaganje umesto da očekuješ da model pogodi najnoviju nameru.',
   'Ne prosleđuj secret ili PII samo zato što je fajl lokalno dostupan kroz mention. Koristi `.env.example`, sanitizovan fixture ili mali reproduktivni primer. Potreba za debug kontekstom ne ukida pravila rukovanja podacima.',
   'Posle odgovora proveri da li je model stvarno koristio navedeni kontekst. Referenca na nepostojeću funkciju ili pattern iz drugog framework-a signalizira da treba suziti input, otvoriti relevantan fajl ili proveriti indeksiranje.',
],
 table: {
 headers: ['Mention', 'Šta dodaje u kontekst'],
 rows: [
 ['@file', 'Konkretan fajl'],
 ['@folder', 'Ceo folder'],
 ['@codebase', 'Semantic search po repo-u'],
 ['@docs', 'Cursor indeksirana dokumentacija'],
 ['@web', 'Web pretraga (gde dostupno)'],
 ],
 },
 callouts: [
 {
 type: 'tip',
 content:
 'Umesto paste-ovanja celog fajla, koristi @file — manje tokena, tačniji kontekst.',
 },
 ],
 },
 {
 id: 'building-blocks',
 title: 'Rules, Skills, MCP',
 table: {
 headers: ['Koncept', 'Šta je', 'Kada'],
 rows: [
 ['Rules', 'Persistent guidance (.cursor/rules)', 'Arhitektura, naming, security'],
 ['Skills', 'Reusable workflow (SKILL.md)', 'Research, PR review, spec pisanje'],
 ['MCP', 'External tools u agentu', 'Linear, GitHub, Context7, Playwright'],
 ['Subagents', 'Izolovan kontekst', 'Review odvojen od implementacije'],
 ['Commands', 'Eksplicitna akcija', '/new-feature-plan'],
 ['Hooks', 'Lifecycle trigger', 'Napredno — posle osnova'],
 ],
 },
 paragraphs: [
 'Rules (.cursor/rules): persistent instrukcije za agenta — stack konvencije, security, naming. Repo-specific; commit-uju se u git — ceo tim deli ista pravila. Pročitaj pre prvog Agent prompt-a na projektu.',
 'Skills (SKILL.md): reusable workflow — research, PR review, spec writing. Invoke kad task match-uje skill opis. Ne zamena za spec — skill vodi proces, spec definiše scope.',
 'MCP (Model Context Protocol): spaja Linear, GitHub, Context7, Playwright u agent loop. default: read/create Linear, read GitHub/PR, library docs — NE production DB write bez approval.',
 'Subagents: izolovan kontekst za review odvojen od implementacije — fresh eyes. Commands i Hooks naprednije — posle osnova.',
 
   'Rule opisuje trajnu konvenciju koja važi za mnogo zadataka, poput arhitekture ili zabranjenog pattern-a. Ne stavljaj specifičan scope jednog feature-a u globalno pravilo; takav kontekst pripada dokumentu i promptu tog zadatka.',
   'Skill je procedura sa jasnim okidačem i očekivanim tokom. Dobar skill vodi kroz korake koje želiš dosledno da ponavljaš, ali ne donosi product odluku umesto tebe. Njegov rezultat i dalje mora da se proveri prema trenutnom zadatku.',
   'MCP alat daje agentu mogućnost da čita ili menja spoljni sistem. Pre korišćenja proveri scope dozvole, target workspace i da li akcija ima side effect. Read access i write access nose različit rizik čak i kada koriste isti servis.',
   'Subagent je koristan za izolovan review ili istraživanje jer ne nosi sve pretpostavke implementacione sesije. Ipak, izolovan kontekst znači da mu moraš dati jasan cilj i relevantne fajlove; „pogledaj sve“ samo prebacuje nejasnoću u drugi razgovor.',
],
 links: [
 { label: 'Cursor Rules', url: 'https://docs.cursor.com/context/rules' },
 { label: 'Cursor MCP', url: 'https://docs.cursor.com/context/mcp' },
 { label: 'Cursor Skills', url: 'https://docs.cursor.com/context/skills' },
 ],
 },
 {
 id: 'exercise-chain',
 title: 'Vežba — lanac vežbi',
 paragraphs: [
 'Lanac vežbi ispod simulira timski workflow u mini formi — uradi u training repo-u ili bilo kom malom repo-u pre prvog pravog task-a. Dokumentuj gde je AI pogodio, gde si morao/la ispraviti.',
 'Korak 2–3: verifikuj AI objašnjenje arhitekture — otvori foldere ručno. AI halucinira folder strukturu ponekad. Korak 4–5: plan pre koda — non-negotiable za netrivijalno.',
 'Korak 6–7: test + diff read — ako ne razumeš liniju, pitaj Chat pre merge-a. Korak 8: self-review checklist (lint, test, no secrets, AC met) pre PR.',
 'Practical task traži korake 1–6 + belešku — ne preskoči test korak „jer radi na mom ekranu“.',
 
   'U prvom koraku zabeleži svoju pretpostavku o arhitekturi pre nego što pitaš Chat. Poređenje tvoje mape, AI objašnjenja i stvarnih foldera pokazuje gde oboje nagađate i koje repo konvencije treba dodatno pročitati.',
   'Plan proceni po fajlovima i dokazima, ne po lepoti formulacije. Za svaki korak pitaj zašto se taj fajl menja, šta ostaje van scope-a i kojom proverom ćeš znati da je korak uspeo. Nejasan test plan obično znači da ni ponašanje nije dovoljno jasno.',
   'Agentu daj najmanji korak koji proizvodi smislen signal. To može biti test koji trenutno pada, jedan service metod ili dokumentovana promena contract-a. Mali korak omogućava da ispraviš smer pre nego što isti pogrešan pattern bude ponovljen kroz više fajlova.',
   'Na kraju uporedi diff sa početnim planom i acceptance criteria. Obeleži neočekivane izmene, neiskorišćene dependency-je i ponašanje koje nema test. Vežba je završena tek kada umeš da objasniš rezultat bez oslanjanja na istoriju chat-a.',
],
 code: [
 {
 language: 'text',
 title: 'Koraci',
 code: `1. Otvori repo u Cursor-u
2. Chat: "Objasni arhitekturu ovog repo-a" (bez izmena)
3. Verifikuj da objašnjenje odgovara stvarnim folderima
4. Chat: "Napravi plan za [mali task]" — NE implementiraj još
5. Odobri plan → Agent: implementiraj jedan mali deo
6. Pokreni test / manual check
7. Pregledaj git diff — razumeš svaku liniju?
8. Self-review checklist → otvori PR`,
 },
 ],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri Cursor koncepte.',
],
 },
 ],
 quiz: [
 {
 question: 'Kada koristiti Agent umesto Chat-a?',
 options: [
 'Uvek',
 'Kada želiš izmene u više fajlova po verifikovanom planu',
 'Nikad',
 'Samo za Markdown',
 ],
 correctIndex: 1,
 explanation:
 'Agent menja fajlove — prvo plan u Chat-u, pa implementacija.',
 },
 {
 question: 'Šta je MCP u Cursor-u?',
 options: [
 'Nova programska jezika',
 'Protokol za spajanje spoljnih alata (Linear, GitHub...)',
 'Tip Git branch-a',
 'Markdown extension',
 ],
 correctIndex: 1,
 explanation:
 'MCP = Model Context Protocol — eksterni tool-i u agent loop-u.',
 },
 {
 question: 'Gde žive Cursor Rules?',
 options: [
 'U Slack-u',
 '.cursor/rules u projektu',
 'Samo u cloud-u',
 'package.json',
 ],
 correctIndex: 1,
 explanation:
 'Rules su fajlovi u .cursor/rules — persistent guidance za agenta.',
 },
 ],
 practicalTask: {
 title: 'Cursor lanac vežbi',
 description:
 'Uradi korake 1–6 iz lanac vežbi sekcije u bilo kom repo-u. Dokumentuj: šta je Chat uradio dobro, šta si morao/la da ispraviš posle Agent-a.',
 },
 },
 {
 slug: 'ai-session-hygiene',
 track: 'shared',
 title: 'AI sesije',
 outcome:
 'Znaš kada otvoriti novu AI sesiju, a kada nastaviti postojeću — i kako držati kontekst čistim.',
 difficulty: 'beginner',
 whyMatters: [
 'Jedna duga sesija sa 10 temama = konfuzan AI i loš kod.',
 'Nova sesija za novi task = svež kontekst i bolji fokus modela.',
 'Research → implementation switch zahteva novu sesiju ili jasan context reset.',
 'Čist kontekst smanjuje „AI je zbunjen“ i pogrešne izmene u pogrešnim fajlovima.',
 ],
 sections: [
 {
 id: 'new-vs-continue',
 title: 'Nova sesija vs nastavak',
 paragraphs: [
 'AI sesija = conversation thread u Cursor Chat/Agent. Kontekst se akumulira — svaka stara tema utiče na novu. Pravilo: novi nepovezan Linear task → nova sesija. Ista sesija OK za mali follow-up na istom fajlu/bug-u.',
 'Signali za novu sesiju: AI ponavlja pogrešan smer, meša dva projekta, kontradiktorni odgovori, prelazak research → implementation, independent review pass (ti si implementirao, sada tražiš „review kao stranger“).',
 'Ista sesija OK: debug istog error-a, refinement plana pre koda, dodavanje @file u isti scope. „Nastavi gde smo stali“ nakon više drugih taskova = nova sesija + kratak sažetak.',
 'Nova sesija ne gubi repo context — @file i rules i dalje rade. Gubi se samo chat history noise — to je feature, ne bug.',
 
   'Korisna sesija ima jednu koherentnu radnu memoriju: isti cilj, isti skup ključnih fajlova i iste odluke. Kada se promeni cilj ili autoritativni dokument, stari zaključci mogu postati negativan kontekst čak i ako model još uvek zvuči dosledno.',
   'Nastavi istu sesiju kada novi podatak direktno testira prethodnu hipotezu, na primer rezultat testa ili sadržaj dodatnog fajla. Tada history čuva razlog prethodnih koraka i sprečava ponavljanje već odbačenih ideja.',
   'Otvori novu sesiju za nezavisan review jer želiš da model ne brani sopstvenu implementaciju. Daj mu spec, diff i kriterijume, ali ne i dugačko opravdavanje autora. Svež kontekst lakše primećuje pretpostavku koju je prethodni razgovor prihvatio prerano.',
   'Pre napuštanja duge sesije izdvoji odluke koje moraju opstati u dokument ili kratak sažetak. Chat history nije stabilan source of truth; važan zaključak koji postoji samo u staroj sesiji teško se proverava i prenosi.',
],
 table: {
 headers: ['Nova sesija ✅', 'Ista sesija ✅'],
 rows: [
 ['Novi nepovezan zadatak', 'Iteracija na istom zadatku'],
 ['Kontekst postao noisy / kontradiktoran', 'Debugging istog bug-a'],
 ['AI „zaglavio“ u pogrešnom smeru', 'Mali follow-up na isti fajl'],
 ['Prelazak research → implementation', 'Refinement plana pre koda'],
 ['Independent review pass (fresh eyes)', 'Dodavanje @file u isti task'],
 ],
 },
 },
 {
 id: 'before-implementation',
 title: 'Pre implementacije',
 paragraphs: [
 'Redosled pre implementacije: (1) Linear task + spec link u prompt ili @file spec, (2) inspect repo — @codebase ili manual folder read, (3) plan u Chat-u — koraci, fajlovi, test strategy, (4) ti verifikuješ plan vs AC, (5) Agent za jedan mali deo, ne ceo epic odjednom.',
 'Plan mora imati OUT OF SCOPE eksplicitno — AI voli da doda „bonus“ feature. Netrivijalno = više od 1 fajl ili dira auth/payments/schema — uvek plan. Trivijalno = typo fix u README — inline edit OK.',
 'Ne preskači plan jer „Agent je pametan“ — sa 500 fajlova u monorepo-u Agent pogodi pogrešan pattern. Plan je jeftin u Chat token-ima, skup u pogrešnom diff-u.',
 'Posle svakog Agent koraka: git diff, test, commit granularno — ne jedan giant commit na kraju dana bez pregleda.',
 
   'Najpre potvrdi da task ima problem i acceptance criteria, a ne samo predloženo rešenje. Ako issue kaže „dodaj Redis“, pitaj koji simptom ili zahtev Redis rešava. AI će inače vrlo brzo implementirati tehnologiju bez dokaza da je potrebna.',
   'Repo inspection treba da pronađe postojeći najbliži primer, test setup i granice modula. Modelu pokaži relevantan pattern umesto da mu samo kažeš naziv framework-a. Lokalna konvencija ima prednost nad generičkim tutorijalom.',
   'Plan treba da navede rizične tačke i redosled koji rano daje feedback. Kod auth promene prvo razjasni trust boundary i test slučajeve; kod migracije kompatibilnost i rollback. Ne ostavljaj najrizičniju pretpostavku za kraj implementacije.',
   'Pre Agent koraka sačuvaj čisto stanje i razumi postojeći diff. Tako možeš razlikovati svoje ranije izmene od novog output-a i bezbedno odbaciti samo problematičan deo. Ne dozvoli da alat prepiše rad koji još nisi pregledao.',
],
 callouts: [
 {
 type: 'ai-trap',
 content:
 '„Nastavi gde smo stali“ nakon više drugih taskova = recept za pogrešan diff. Nova sesija + kratak summary.',
 },
 ],
 },
 {
 id: 'after-implementation',
 title: 'Posle implementacije',
 paragraphs: [
 'Posle implementacije checklist: diff liniju po liniju (razumeš svaku promenu?) → lint/typecheck → unit/integration test → manual smoke happy path + jedan edge case → security smoke (auth route bez tokena?, SQL injection na input?) → human-readable PR description.',
 'Ako test fail-uje posle Agent-a — debug u istoj sesiji OK ako je isti bug scope. Ako Agent u pet pokušaja krvari u pogrešnom smeru — nova sesija sa summary, ne „nastavi lomi“.',
 'Pre PR: self-review kao da si reviewer kolega — AC iz Linear issue-a tick po tick. Nema „AI wrote it“ u PR description — piši šta si uradio i kako si testirao.',
 'Merged ≠ done — Done u Linear tek kad deploy/staging verify i AC met. PR merged ali ne tested na staging = In Review ili Blocked, ne Done.',
 
   'Pregledaj diff po nameri: za svaku grupu promena objasni koji acceptance criterion podržava. Fajl koji ne možeš da povežeš sa ciljem možda je nepotreban scope creep, automatski format ili skrivena promena ponašanja.',
   'Testovi treba da padnu kada ukloniš popravljeno ponašanje, bar u mentalnom ili kontrolisanom testu. AI često napiše test koji potvrđuje mock ili sopstvenu pretpostavku. Proveri da assertion zaista meri korisnički ili poslovni ishod.',
   'Security pregled prati tok podataka od ulaza do čuvanja i odgovora. Validacija formata ne zamenjuje autorizaciju; sakriveno UI dugme ne štiti endpoint; generičan error korisniku ne znači da log sme da sadrži secret.',
   'PR opis napiši iz stvarnog diff-a i izvršenih provera, ne iz početnog plana. Ako implementacija odstupa, objasni zašto i ažuriraj povezani dokument. Reviewer treba da procenjuje ono što postoji, ne ono što je prvobitno zamišljeno.',
],
 },
 {
 id: 'context-predaja',
 title: 'Predaja u novu sesiju',
 paragraphs: [
 'Kad otvaraš novu sesiju, napiši kratak sažetak — ne „nastavi“. AI nema tvoju glavu, ima samo text u prompt-u. Dobar sažetak štedi mnogo pogrešnog rada.',
 'TASK: jedna rečenica scope. DONE: bullet šta je implementirano, testirano. FILES: @mention ključnih fajlova. BLOCKED ON: external dependency ili odluka. NEXT: jedan konkretan sledeći korak — ne „finish feature“.',
 'Attach Linear issue ID i spec @file u istom prompt-u posle summary-ja. Ne očekuj da AI „zna“ šta si radio juče u drugoj sesiji.',
 'Practical task u ovoj lekciji: uporedi kvalitet odgovora same session vs new session + summary — naučiš kad koja strategija pobeđuje.',
 
   'Sažetak treba da razlikuje potvrđeno od pretpostavljenog. DONE navodi samo ono što je stvarno implementirano i provereno, dok otvorena hipoteza ide u BLOCKED ili NEXT. Mešanje ta dva navodi novu sesiju da gradi na nečemu što možda nije tačno.',
   'FILES ne treba da bude spisak svega što je ikada otvoreno. Navedi autoritativni spec, ključne izmenjene fajlove i test koji opisuje očekivano ponašanje. Novi razgovor može kasnije da proširi pretragu ako zaista nedostaje kontekst.',
   'U NEXT stavi jednu odluku ili proverljiv korak. „Završi feature“ krije više pitanja i daje modelu dozvolu da sam odredi redosled. „Dodaj failure test za istekao token bez promene service-a“ ima jasnu granicu i signal.',
   'Pre slanja sažetka proveri `git status` i rezultate testova. Ljudsko sećanje lako proglasi promenu sačuvanom ili test zelenim iako komanda nije pokrenuta. Stanje repoa je pouzdaniji input od utiska iz prethodnog razgovora.',
],
 code: [
 {
 language: 'text',
 title: 'Summary za novu sesiju',
 code: `TASK: [jedna rečenica]
DONE: [šta je već urađeno]
FILES: [@file relevantni]
BLOCKED ON: [ako nešto čeka]
NEXT: [jedan konkretan korak]`,
 },
 ],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri pravila AI sesija.',
],
 },
 ],
 quiz: [
 {
 question: 'Kada OTVORITI novu AI sesiju?',
 options: [
 'Za svaki mali follow-up',
 'Novi nepovezan zadatak ili prelazak sa research-a na kod',
 'Nikad',
 'Samo kada je chat prazan',
 ],
 correctIndex: 1,
 explanation:
 'Nova sesija čisti kontekst za novi scope.',
 },
 {
 question: 'Šta pre netrivijalne implementacije?',
 options: [
 'Odmah Agent na ceo repo',
 'Plan u Chat-u, verifikacija, pa implementacija',
 'Copy-paste Stack Overflow',
 'Ništa',
 ],
 correctIndex: 1,
 explanation:
 'Plan pre koda smanjuje rework i pogrešan scope.',
 },
 ],
 practicalTask: {
 title: 'Session experiment',
 description:
'Uradi dva mala taska u Cursor-u: jedan kao nastavak iste teme, drugi u novoj sesiji sa kratkim sažetkom relevantnog stanja. Uporedi koliko precizno model koristi kontekst i gde se pojavljuju pogrešne pretpostavke.',
 },
 },
 {
 slug: 'ai-verification',
 track: 'shared',
 title: 'Verifikacija izvora',
 outcome:
 'Primenjuješ hijerarhiju izvora pri research-u i ne prihvataš AI summary kao dokaz.',
 difficulty: 'beginner',
 whyMatters: [
 'Fake citations i invented market size su najčešći Product failure mode.',
 'Developer mora verifikovati API/docs — AI često koristi zastarele signature.',
 'Hijerarhija izvora daje objektivan kriterijum „da li ovo verujem“.',
 'AI summary alone = NOT evidence — uvek traži primary source.',
 ],
 sections: [
 {
 id: 'source-hierarchy',
 title: 'Hijerarhija izvora',
 paragraphs: [
 'Kad research-uješ ili verifikuješ AI tvrdnju, rangiraj izvor — ne svi izvori su jednaki. Primary/first-party (kompanijin sajt, zvanični pricing) > official docs > government > filings > industry report > journalism > forum > AI alone.',
 'Rang 9 (AI summary alone) = NOT evidence — može biti starting hypothesis, ne footnote u founder report-u. Minimum za ključnu tvrdnju: rang 1–3 ili dva nezavisna izvora rang 4–6.',
 'Product: competitor pricing — screenshot + URL + datum provere, ne AI „oko $49/mo“. Developer: API method — official docs stranica, ne AI memory.',
 'Contradictory evidence kolona (sledeća sekcija) povećava kredibilitet — sakrivanje suprotstavljenih podataka uništava poverenje na founder review-u.',
 
   'Autoritet izvora zavisi i od vrste tvrdnje. Kompanijin pricing page je najbolji za aktuelnu cenu, ali nije neutralan izvor za tvrdnju da je proizvod najbolji na tržištu. Zvanična dokumentacija je jaka za API contract, ne nužno za realne performance rezultate.',
   'Svežina je deo pouzdanosti. Stari first-party dokument može biti slabiji od novog changelog-a ili aktuelne stranice. Zabeleži datum objave i datum pristupa, naročito za cene, feature-e, zakone i library API-je.',
   'Nezavisnost izvora je važna kada tražiš potvrdu. Deset članaka koji svi prepisuju isti press release nisu deset dokaza. Prati tvrdnju do originala i proveri da li drugi izvor ima sopstvenu metodologiju ili podatke.',
   'Anegdota može biti vredna za otkrivanje problema, ali ne pokazuje učestalost. Reddit komentar ili customer quote koristi kao signal za dalje istraživanje, ne kao dokaz da većina tržišta ima isto ponašanje.',
],
 table: {
 headers: ['Rang', 'Tip izvora', 'Primer'],
 rows: [
 ['1', 'Primary / first-party', 'Kompanijin sajt, app, zvanični pricing page'],
 ['2', 'Official public data', 'API docs, developer dokumentacija'],
 ['3', 'Government / regulator', 'APR, regulatorni registri'],
 ['4', 'Company filings', 'Godišnji izveštaji, SEC ako relevantno'],
 ['5', 'Industry research', 'Gartner, IBISWorld (sa caveat-ima)'],
 ['6', 'Quality journalism', 'Provereni mediji sa citatom'],
 ['7', 'Expert / community', 'Blog poznatog eksperta, konferencija'],
 ['8', 'Forums / social', 'Reddit, Twitter — anegdota'],
 ['9', 'AI summary alone', '❌ NIJE dokaz'],
 ],
 },
 },
 {
 id: 'research-table',
 title: 'Research evidencija — kolone',
 paragraphs: [
 'Evidence tabela je praktičan format za research output — svaka važna tvrdnja jedan red. Olakšava founder review: vidi claim, source, confidence bez čitanja 20 strana prose.',
 'Claim: jedna testabilna tvrdnja po redu — ne „konkurenti su jeftini“ već „Konkurent X Basic plan $29/mo na pricing page 2026-01-15“.',
 'Source: pun URL + datum pristupa. Date: datum podatka (kada je cena važila), ne samo kada si ti gledao. Geography: market scope (RS, EU, global).',
 'Confidence: High = primary source recent; Medium = indirect ili stariji podatak; Low = single forum anegdota — flag za follow-up. Contradictory: iskreno navedi šta drugi izvor kaže suprotno.',
 'Bez evidence tabele, research report je opinion essay — ne prihvatljivo za Decision fazu lifecycle-a.',
 
   'Jedan red treba da sadrži jednu tvrdnju. Kada spojiš cenu, broj korisnika i kvalitet podrške u isti claim, izvori i confidence postaju nejasni. Razdvajanje omogućava da deo bude potvrđen, a drugi ostane otvoren.',
   'Confidence nije osećaj autora, već sažetak kvaliteta dokaza. Definiši šta znači High, Medium i Low za konkretan research: tip izvora, svežina, direktnost i broj nezavisnih potvrda. Tako dve osobe mogu slično da ocene isti red.',
   'Contradictory evidence ne mora automatski da poništi tvrdnju. Može otkriti različit segment, geografiju, datum ili metodologiju. Zapiši mogući razlog razlike i šta bi trebalo dodatno proveriti umesto da biraš broj koji bolje podržava željeni zaključak.',
],
 table: {
 headers: ['Kolona', 'Svrha'],
 rows: [
 ['Claim', 'Šta tvrdiš'],
 ['Source', 'URL ili dokument + datum pristupa'],
 ['Date', 'Datum podatka (ne samo kada si ti čitao)'],
 ['Geography', 'Region tržišta'],
 ['Confidence', 'High / Medium / Low'],
 ['Contradictory evidence', 'Šta drugi izvori kažu suprotno'],
 ],
 },
 },
 {
 id: 'dev-verification',
 title: 'Developer verifikacija',
 paragraphs: [
 'Developer verifikacija: zvanična docs (Context7 MCP, @docs, library github) > AI suggestion. Pokreni kod — compile error ne laže. Unit test za edge case AI često preskoči.',
 'API breaking changes: proveri changelog package-a na npm/PyPI — AI treniran na staroj verziji. Migration SQL: pročitaj pre run — AI može DROP COLUMN predložiti.',
 'Security: auth middleware na svakom protected route — AI ponekad stavi samo na „glavni“ router. Permission check u service, ne samo UI hide button.',
 'Copy-paste AI kod bez razumevanja = tech debt + security risk. Ako ne možeš objasniti reviewer-u liniju — ne merge-uj je.',
 
   'Prvo utvrdi tačnu verziju dependency-ja iz lockfile-a ili package manifest-a. Dokumentacija za najnoviju verziju može biti jednako pogrešna za repo kao zastarelo AI sećanje. Primer mora da odgovara instaliranom API-ju i konfiguraciji projekta.',
   'Typecheck i build hvataju strukturne greške, ali ne dokazuju behavior. Dodaj test ili manual zahtev koji prolazi kroz stvarnu granicu: router, autorizaciju, bazu ili UI interakciju prema riziku promene.',
   'Proveri failure path namerno. Isključi zavisnost, pošalji nevalidan input, koristi korisnika bez permisije ili simuliraj timeout. AI output često izgleda dobro na happy path-u dok ostavlja neobrađenu grešku ili curenje detalja.',
   'Kod koji koristiš iz dokumentacije takođe zahteva uklapanje u lokalnu arhitekturu. Zvaničan primer može biti minimalan radi objašnjenja i preskočiti logging, dependency injection ili repository sloj. Tačnost API-ja ne znači automatski dobar project pattern.',
],
 links: [
 {
 label: 'MDN — Verifying data',
 url: 'https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web mechanics',
 },
 {
 label: 'Anthropic — Reducing hallucinations',
 url: 'https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations',
 },
 ],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri source hierarchy.',
],
 },
 ],
 quiz: [
 {
 question: 'Da li AI-generated market size može biti jedini izvor?',
 options: ['Da', 'Ne — mora primary ili verified source', 'Samo za B2B', 'Da ako zvuči realno'],
 correctIndex: 1,
 explanation:
 'AI često inventira brojke — uvek provera u više izvora.',
 },
 {
 question: 'Šta je najjači tip izvora u hijerarhiji?',
 options: ['Reddit thread', 'Primary / first-party', 'AI summary', 'Random blog'],
 correctIndex: 1,
 explanation:
 'First-party (npr. konkurentov zvanični pricing) je najpouzdaniji.',
 },
 {
 question: 'Šta ide u kolonu „Contradictory evidence“?',
 options: [
 'Ništa',
 'Podaci koji osporavaju tvoju tvrdnju',
 'Samo pozitivni review-i',
 'AI mišljenje',
 ],
 correctIndex: 1,
 explanation:
 'Iskrenost o kontradikcijama povećava kredibilitet report-a.',
 },
 ],
 practicalTask: {
 title: 'Evidence tabela',
 description:
 'Napiši 3-row evidence tabelu za bilo koju javnu tvrdnju (npr. cena konkurenta). Svaki red mora imati URL primary source — ne samo AI.',
 },
 },
 {
 slug: 'ai-anti-patterns',
 track: 'shared',
 title: 'AI loše prakse',
 outcome:
 'Prepoznaješ loše obrasce rada sa AI i znaš kako izgleda dobar pristup.',
 difficulty: 'beginner',
 whyMatters: [
 'Anti-pattern-i koštaju dane rework-a i mogu ugroziti security.',
 '„Ogroman nejasan prompt“ i „beskonačna sesija“ su najčešći uzroci lošeg output-a.',
 'Product: fake citations uništavaju poverenje u research.',
 'Developer: 500 fajlova pre spec-a i debeo controller su tipični AI failure mode.',
 ],
 sections: [
 {
 id: 'both-roles',
 title: 'Anti-patterns — oba',
 paragraphs: [
 'Anti-pattern = ponavljani loš obrazac koji izgleda produktivno ali košta rework. Ovde učimo prepoznavanje — brže ih izbegneš nego da popravljaš posle merge-a.',
 'Giant vague prompt daje giant vague diff. Endless session meša 10 tema — AI implementira feature A u fajlovima feature B. No verification = production incident waiting.',
 'Secrets u prompt = instant security incident klasa. Destructive commands bez čitanja (`rm -rf`, `DROP TABLE`) = data loss — AI ne zna da li si na prod ili local bez tebe.',
 'Dobra strana tabele: konkretna alternativa za svaki loš obrazac — koristi kao checklist pre slanja prompt-a ili otvaranja PR-a.',
 
   'Automation bias nastaje kada prihvatiš predlog zato što ga je alat proizveo brzo i samouvereno. Usporavanje na tačkama odluke, izvoru i destruktivnoj akciji sprečava da brzina interfejsa postane zamena za procenu.',
   'Prompt chaining bez pregleda može da umnoži prvu grešku. Ako drugi korak koristi pogrešan sažetak prvog, svaki naredni output deluje konzistentno, ali se udaljava od stvarnosti. Verifikuj međurezultat pre nego što postane input sledećem agentu.',
   'Prevelik context dump nije isto što i dobar kontekst. Model može da zanemari važan detalj među stotinama fajlova ili izabere zastareo primer. Počni od autoritativnih dokumenata i najbližeg koda, pa proširi pretragu prema konkretnoj praznini.',
   'Lažna produktivnost se vidi kada raste količina output-a, a ne jasnoća odluke. Mnogo generisanih tabela, commit-ova ili varijanti nije napredak dok ne znaš koje pitanje rešavaju i po kom kriterijumu biraš rezultat.',
],
 table: {
 headers: ['Loš ❌', 'Dobar ✅'],
 rows: [
 ['Giant vague prompt: „napravi mi SaaS“', 'Strukturiran prompt sa GOAL, AC, CONSTRAINTS'],
 ['Endless same session (10 tema)', 'Nova sesija po tasku'],
 ['No verification — copy-paste', 'Diff read + test + source check'],
 ['Secrets u AI prompt-u', 'Mock data, .env.example, redacted logs'],
 ['Destructive command bez razumevanja', 'Pročitaj šta rm -rf / migrate radi'],
 ],
 },
 },
 {
 id: 'product-patterns',
 title: 'Product anti-patterns',
 paragraphs: [
 'Product failure mode #1: fake citations — AI inventira URL, interview quote, statistiku. Founder review hvata — ali ti moraš prvi filter. Svaki citat = klik na URL pre nego što uđe u spec.',
 'Invented customer quotes bez stvarnog intervjua = etički i business rizik. Stvarni interview notes sa dozvolom za internal use — anonymized ako treba.',
 'AI-only TAM/SAM bez metodologije = odbijeno na Decision fazi. TAM sa formulom + izvorima + assumptions explicit = reviewable.',
 'Outdated pricing: SaaS menja cene — uvek datum na screenshot-u. „Competitor je jeftiniji“ bez datuma = neupotrebljivo za pricing odluku.',
 
   'AI persona nije zamena za stvarnog korisnika. Simulirani odgovor može pomoći da smisliš pitanja ili hipoteze, ali ne može potvrditi bol, budžet ni ponašanje tržišta. Jasno označi sintetički materijal da se kasnije ne pomeša sa intervjuom.',
   'Summary može da izgubi važan caveat iz izvora. Kada broj ili citat ulazi u odluku, pročitaj okolni pasus, metodologiju i definiciju uzorka. Precizno prepisan broj može biti pogrešno primenjen na drugi segment.',
   'Confirmation prompting nastaje kada modelu sugerišeš željeni zaključak, na primer da pronađe razloge zašto će ideja uspeti. Traži i najjače argumente protiv, konkurentske alternative i dokaz koji bi promenio odluku.',
   'Generisana segmentacija često koristi lepe, ali neoperativne etikete. Segment je koristan tek kada možeš da ga pronađeš, razlikuješ po ponašanju i testiraš ponudu. Proveri svaku personu stvarnim kanalima, podacima ili intervjuima.',
],
 table: {
 headers: ['Loš ❌', 'Dobar ✅'],
 rows: [
 ['Fake citations', 'URL + datum + primary source'],
 ['Invented customer quotes', 'Stvarni interview notes sa dozvolom'],
 ['AI-only market size', 'TAM sa metodologijom + izvorima'],
 ['Outdated pricing kao current', 'Screenshot ili link + datum provere'],
 ],
 },
 },
 {
 id: 'developer-patterns',
 title: 'Developer anti-patterns',
 paragraphs: [
 '500 fajlova pre spec-a: Agent generiše half-working monolith. bolji pristup: plan → mali PR-ovi (200–400 linija max idealno za review) → iteracija.',
 'Fat controller: SQL + business logic u HTTP handler — AI default. Refactor u Service + Repository pre review request-a — reviewer neće merge-ovati fat controller.',
 '`any` everywhere: TypeScript bez tipova = JS sa korakom duže. catch {} empty: gutanje error-a = debug nightmare. Auth bez authz: user logged in ali pristupa tuđim resursima.',
 'Migration bez inspekcije: AI SQL može obrisati kolonu. Tests that prove nothing: assert true === true. Svaki red u tabeli ispod ima desnu kolonu — to je očekivano ponašanje u PR-u.',
 
   'AI može da uvede novu apstrakciju jer izgleda uredno u izolaciji, iako repo već ima jednostavan pattern. Pre prihvatanja proveri broj stvarnih use case-ova. Generalizacija bez druge konkretne potrebe povećava API površinu i otežava promenu.',
   'Mock-heavy test može proći dok integracija ne radi. Ako test mockuje ORM, auth i HTTP klijent, možda dokazuje samo da su mockovi pozvani. Za rizičnu granicu dodaj bar jedan test sa stvarnom konfiguracijom ili contract-om.',
   'Error handling koji hvata sve i vraća podrazumevanu vrednost pretvara kvar u netačan podatak. Razlikuj očekivanu poslovnu grešku od neočekivanog failure-a, zadrži uzrok u logu i nemoj korisniku otkrivati interni stack ili secret.',
   'Dependency koji AI doda radi jedne male funkcije nosi update i security trošak. Proveri da li standardna biblioteka ili postojeći paket već rešava potrebu, zatim pročitaj održavanje, licencu i veličinu pre instalacije.',
],
 table: {
 headers: ['Loš ❌', 'Dobar ✅'],
 rows: [
 ['500 fajlova pre spec-a', 'Plan → mali PR-ovi'],
 ['Fat controller sa SQL', 'Service + Repository'],
 ['`any` everywhere', 'Proper TypeScript tipovi'],
 ['catch (e) {} — ignore errors', 'Log + handle ili rethrow'],
 ['Auth bez authz check', 'Permission na svakom endpoint-u'],
 ['Migration bez inspekcije', 'Pročitaj SQL pre run'],
 ['Tests that prove nothing', 'Test edge cases i error paths'],
 ],
 },
 callouts: [
 {
 type: 'ai-trap',
 content:
 '„Cursor je napravio, valjda radi“ — loš stav. Ti si odgovoran za diff koji merge-uješ.',
 },
 ],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Prepoznaj anti-pattern-e.',
],
 },
 ],
 quiz: [
 {
 question: 'Koji je primer Product anti-pattern-a?',
 options: [
 'Evidence tabela sa URL-ovima',
 'Invented customer quote bez intervjua',
 'Cross-check 2 izvora',
 'Datum na pricing screenshot-u',
 ],
 correctIndex: 1,
 explanation:
 'Izmišljeni citati su etički i faktički problem.',
 },
 {
 question: 'Šta je „fat controller“ anti-pattern?',
 options: [
 'Controller sa business logikom i SQL unutra',
 'Tanak controller koji delegira na Service',
 'React komponenta',
 'README fajl',
 ],
 correctIndex: 0,
 explanation:
 'AI često stavi sve u controller — mi refaktorišemo u slojeve.',
 },
 {
 question: 'Zašto je „beskonačna sesija“ problem?',
 options: [
 'Skupo je',
 'Kontekst se zagađuje — AI meša teme',
 'Cursor se gasi',
 'Nije problem',
 ],
 correctIndex: 1,
 explanation:
 'Duga sesija = konfuzan model i pogrešan fokus.',
 },
 ],
 },
 {
 slug: 'blocker-protocol',
 track: 'shared',
 title: 'Protokol za blokere',
 outcome:
 'Eskaliraš blocker strukturirano posle razumnog pokušaja rešenja — tim dobija kontekst za brzu pomoć.',
 difficulty: 'beginner',
 whyMatters: [
 '„Ne radi“ bez konteksta troši satima vremena tima na pitanja umesto na rešenje.',
 'Jasan opis problema forsira tvoj razmišljanje pre eskalacije — često sam rešiš problem.',
 'Evidence (error log, screenshot) eliminiše „možeš li da podeliš screen?“ ping-pong.',
 'Linear link povezuje komunikaciju sa task-om — nema gubljenja u Slack scroll-u.',
 ],
 sections: [
 {
 id: 'before-escalation',
 title: 'Pre nego što pitaš tim',
 paragraphs: [
 'Kad nešto ne radi, korisno je prvo: pročitati error do kraja, pogledati docs, probati kratko, fokusirano vreme sa beleškom šta si radio, pitati AI (bez secrets u prompt-u). Tek onda Slack thread + eventualno Linear Blocked.',
 '„Probao sam sve“ ne pomaže — bolje par konkretnih koraka: „brew services start mysql“, „restart“, „lsof -i :3306“.',
 'Ne moraš čekati predugo u panic modu, ali ni pingovati na prvi error bez pokušaja. Balans.',
 'Ako koristiš Linear, Blocked status + Slack thread pomažu da task ne izgubi se — ali nije magija, samo organizacija.',
 
   'Prvi cilj debug-a nije odmah popravka, već precizniji opis. Utvrdi najmanji korak koji reprodukuje problem, šta si očekivao i koji signal odstupa. Dobro sužen problem često sam pokaže sledeću hipotezu.',
   'Proveri nedavne promene i environment pre dubljeg kopanja. Pogrešan branch, ugašen servis, nova env varijabla ili neinstaliran dependency češći su uzroci od složene greške framework-a. Ipak, ne menjaj sve odjednom samo zato što su česti.',
   'Postavi granicu samostalnog pokušaja prema riziku i napretku, ne prema rigidnom satu. Ako ponavljaš iste korake bez novih informacija, vreme je za drugi par očiju. Ako svaka provera sužava uzrok bez opasne akcije, razumno je nastaviti još jedan korak.',
   'Odmah uključi druge kada problem uključuje produkciju, mogući incident, gubitak podataka ili pristup koji samo druga osoba može da dodeli. Samostalnost ne znači odlaganje informacije koja timu omogućava da ograniči štetu.',
],
 callouts: [
 {
 type: 'tip',
 content:
 'Thread u Slack-u + link na Linear issue (ako postoji) obično daju dovoljno konteksta.',
 },
 ],
 },
 {
 id: 'how-to-ask',
 title: 'Kako pisati poruku kad zaglaviš',
 paragraphs: [
 'Nema formalnog formulara koji moraš kopirati. Prirodna poruka sa kontekstom je dovoljna. Korisno je uključiti:',
 'Šta radiš (ili Linear link), šta očekuješ da se desi vs šta se dešava, šta si već probao, error log ili screenshot, i šta ti konkretno treba.',
 'Primer dobrog pitanja: „LIN-42 — očekujem mysql na 3306, dobijam ERROR 2002. Probao brew services start i restart. Screenshot u thread-u. Da li ovaj repo koristi brew ili Docker za MySQL?“',
 'Primer lošeg: „Ne radi mi mysql pomozite??“ — nema konteksta, tim mora da pita isto što si mogao/la napisati odmah.',
 'Ako si poslao nepotpunu poruku, edit u thread-u je OK — ne spamuj main kanal.',
 
   'Dobra poruka omogućava primaocu da reprodukuje tvoju perspektivu bez poziva za deljenje ekrana. Navedi repo ili dokument, branch ili issue, komandu ili akciju i tačan rezultat. Izostavi detalje koji ne utiču na problem.',
   'Ako imaš više hipoteza, reci koja je trenutno najjača i zašto, ali ostavi prostor da bude pogrešna. To pokazuje tok razmišljanja bez usmeravanja svih da slepo popravljaju tvoj prvi zaključak.',
   'Kada dobiješ predlog, odgovori rezultatom provere, ne samo sa „ne radi“. Napiši šta se promenilo, novi error ili signal koji je ostao isti. Svaki odgovor treba da suzi stablo mogućih uzroka.',
],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri kako pitati kad zaglaviš.',
],
 },
 ],
 quiz: [
 {
 question: 'Šta pomaže kad pitaš tim za pomoć?',
 options: [
 'Samo @channel',
 'Kontekst: šta radiš, error, šta si probao',
 'Samo screenshot bez teksta',
 'Poruka u main kanalu bez thread-a',
 ],
 correctIndex: 1,
 explanation:
 'Kontekst u thread-u ubrzava odgovor — ne mora biti formalni šablon.',
 },
 {
 question: 'Kada eskalirati blocker?',
 options: [
 'Odmah na prvi error',
 'Posle read error → docs → razuman debug → AI hipoteze',
 'Nikad — moraš sam',
 'Samo petkom',
 ],
 correctIndex: 1,
 explanation:
 'Eskalacija dolazi posle razumnog samostalnog pokušaja.',
 },
 ],
 practicalTask: {
 title: 'Napiši mock blocker',
 description:
 'Izmisli realističan scenario (setup, Git, API call) i napiši pun blocker sa svim relevantnim detaljima. Postavi u thread u #engineering ili sačuvaj za review sa mentorom. Postavi Linear issue u Blocked status (mock OK).',
 },
 },
]
