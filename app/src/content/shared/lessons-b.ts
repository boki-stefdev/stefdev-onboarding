import type { Lesson } from '../../types/lesson'

export const lessonsB: Lesson[] = [
 {
 slug: 'slack',
 track: 'shared',
 title: 'Slack',
 outcome:
 'Koristiš Slack kanale, thread-ove i jasan opis problema za efikasnu timsku komunikaciju.',
 difficulty: 'beginner',
 whyMatters: [
 'Slack je komunikacija — ne zamena za Linear ili dokumentaciju. Loša komunikacija = izgubljen dan.',
 'Thread-ovi drže kanale čitljivim; reply u main kanalu spamuje ceo tim.',
 'Strukturiran jasan opis problema ubrzava pomoć — „ne radi“ bez konteksta ne pomaže nikome.',
 'Pravilna upotreba mention-a i statusa poštuje fokus kolega.',
 ],
 sections: [
 {
 id: 'basics',
 title: 'Osnove Slack-a',
 paragraphs: [
 'Slack je real-time komunikacija tima ovde — ali nije izvor istine za posao (Linear) niti za spec (MD u repo-u). Slack je za koordinaciju, brza pitanja, blocker eskalaciju i culture. Loša Slack disciplina = izgubljen dan u scroll-u i propušteni mention-i.',
 'Workspace = ceo tim; kanali = tematski prostori (#engineering, #product); DM = direktna poruka jednoj osobi. Workspace switcher (gore levo) bitan samo ako si u više workspace-ova — obično samo stefdev.',
 'Search (Cmd+K ili Cmd+G u starijim verzijama): pronađi poruke, fajlove, kanale, ljude. „from:@ime in:#engineering mysql“ je moćan filter kad tražiš staru diskusiju. Starred channels i Saved items (bookmark poruka) pomažu da ne izgubiš važne odluke u noise-u.',
 'Status: 🟢 Active = dostupan, 🌴 Away = AFK, 🔕 DND = ne želim notifikacije (deep work). Postavi status kad si na fokus bloku ili odsutan — poštuješ kolegin fokus. Huddle (audio/video u kanalu) za brzi sync 5–10 min — rezultat huddle-a ipak u Linear komentar ili MD, ne samo „rekli smo usmeno“.',
 'Notifikacije: custom per channel — #announcements all messages, #engineering mentions only, #random mute unless mentioned. Notification overload vodi u ignorisanje Slack-a — podesi na početku.',
 
   'Slack poruka treba da bude dovoljno kratka za brzo čitanje, ali dovoljno potpuna da ne zahteva niz pitanja za osnovni kontekst. Naslovna rečenica ili prvi red neka kažu temu i očekivanu akciju, a detalji mogu da nastave u thread-u.',
   'Search je korisniji kada tim dosledno koristi nazive projekta, issue ID i linkove. Poruka „popravljeno“ je skoro nepretraživa, dok „LIN-42: MySQL konekcija radi posle promene porta“ ostaje koristan trag za sledeću osobu sa istim simptomom.',
   'Asinhrona komunikacija znači da ne očekuješ da svi odgovore odmah. Napiši poruku tako da kolega može da je obradi kada se vrati u fokus, i jasno označi ako postoji stvarna hitnost. Prisustvo zelene tačke nije obećanje trenutnog odgovora.',
],
 links: [{ label: 'Slack Help Center', url: 'https://slack.com/help' }],
 },
 {
 id: 'channels',
 title: 'Kanali i konvencije',
 paragraphs: [
 'Kanali su organizovani po nameni — ne pravi novi kanal bez dogovora sa timom. Previše kanala = niko ne prati. Projektni kanal `#project-<ime>` otvara se kad projekat krene ozbiljno i ima dnevnu aktivnost — ne za svaku ideju u fazi brainstorm-a.',
 '#general: predstavljanja, team news, povremeno ne-work — ne za dugačke tech debug thread-ove. #announcements: founder/lead obaveštenja — read-only za većinu, ne reply osim ako eksplicitno traženo.',
 '#product: research nalazi, spec review, pricing diskusije, analytics interpretacija. #engineering: PR linkovi, deploy, setup problemi, arhitektura. Cross-post istog pitanja u oba kanala = spam — izaberi jedan primary.',
 '#sales-marketing: klijenti, outreach, komercijalne stvari — pazi sa PII u porukama. #random: memes, hobbies — culture bitan, ali ne mešaj sa blocker eskalacijom.',
 'Odluke koje važe duže od jednog dana moraju u Linear issue komentar ili MD doc u repo-u — Slack thread se gubi u search-u kada prođe dovoljno vremena. Slack link u Linear komentaru = OK kao pointer; Slack alone = NOT dokumentacija.',
 
   'Pre slanja pitaj ko treba da pronađe ovu informaciju kasnije. Projektna odluka pripada projektnom kanalu i trajnom dokumentu, dok pitanje o opštem razvojnom alatu može pomoći širem engineering kanalu. Pravi kanal povećava šansu za koristan odgovor i buduću pretragu.',
   'Novi kanal ima smisla kada postoji trajna tema, jasna grupa učesnika i dovoljno aktivnosti da zaseban prostor smanjuje šum. Kanal za jednu kratku diskusiju rasipa kontekst; thread ili dokument su često bolji izbor.',
   'Kada razgovor pređe iz ideje u odluku, sažmi zaključak i linkuj mesto gde je odluka zabeležena. Ljudi koji nisu pratili ceo thread tada vide rezultat bez čitanja svake poruke, a dokument ostaje autoritativan kada se detalji kasnije promene.',
],
 table: {
 headers: ['Kanal', 'Namena'],
 rows: [
 ['#general', 'Opšte, predstavljanja, ne-work chat umereno'],
 ['#announcements', 'Samo važna obaveštenja — read-only za većinu'],
 ['#product', 'Product, research, spec diskusije'],
 ['#engineering', 'Tech, PR, deploy, debug'],
 ['#sales-marketing', 'Outreach, klijenti, komercijalno'],
 ['#random', 'Ne-work, team building'],
 ['#project-<name>', 'Jedan kanal po aktivnom projektu'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 content:
 'Odluke koje važe duže od jednog dana — u Linear ili MD doc, ne samo u Slack thread-u koji se izgubi u scroll-u.',
 },
 ],
 },
 {
 id: 'threads',
 title: 'Thread-ovi i mention-i',
 paragraphs: [
 'Thread je obavezan za nastavak teme — klik Reply in thread na originalnoj poruci. Main channel message treba da bude: nova tema, announcement, ili kratak pointer „detalji u thread-u ispod“. Reply u main kanalu na staru poruku gura kontekst i zbunjuje ljude koji nisu bili tu od početka.',
 '`@channel` ping-uje sve u kanalu — koristi samo za production incident, security, ili deadline koji svi moraju znati sada. `@here` ping-uje online članove — i dalje agresivno. Zloupotreba = boy who cried wolf — kad stvarno treba urgent, niko ne reaguje.',
 '`@ime` za jednu osobu kad eksplicitno treba njena odluka ili input. Ne `@channel` kad ti treba samo developer A. `@everyone` praktično ne koristi osim extreme slučajeva.',
 'Linkuj Linear issue (`LIN-123`) i GitHub PR u poruci — Slack unfurl pokazuje preview. Jedan link = jedan kontekst; kolega klikne i vidi scope bez „možeš li da pošalješ link?“ ping-pong-a.',
 'Reakcije (emoji) su OK za ACK (👀 vidim, ✅ urađeno) — smanjuju noise od „OK“ poruka. Ne koristi reakciju umesto odgovora kad pitanje zahteva odgovor.',
 
   'Dobar početak thread-a navodi temu dovoljno precizno da replies ostanu povezani. Ako se tokom razgovora pojavi drugi problem sa drugim vlasnikom ili ishodom, otvori novu poruku i poveži je linkom umesto da jedan thread postane mešavina nekoliko odluka.',
   'Mention koristi kada je potrebna konkretna akcija, ne kao zamenu za izbor pravog kanala. Uz ime napiši šta tražiš: odluku, review, podatak ili potvrdu. Sam tag bez pitanja tera osobu da rekonstruiše očekivanje iz duge diskusije.',
   'Emoji reakcija može biti lagan statusni signal kada je značenje dogovoreno, na primer 👀 za „video sam“ i ✅ za „završeno“. Za odluke sa posledicama ipak napiši rečenicu, jer reakcija ne objašnjava šta je prihvaćeno niti pod kojim uslovima.',
],
 },
 {
 id: 'blocker-format',
 title: 'Kad zaglaviš — kako pitati',
 paragraphs: [
'Kada si blokiran nakon što si pročitao error, proverio dokumentaciju i testirao nekoliko smislenih hipoteza, piši u odgovarajućem Slack thread-u. Ne treba ti formalni formular; važno je da drugi razumeju situaciju, posledicu i šta ti konkretno nedostaje.',
 'Korisno je uključiti: šta radiš (ili Linear link), šta očekuješ vs šta se dešava, šta si već probao, error log ili screenshot, i šta konkretno ti treba (npr. „da li ovaj repo koristi Docker za MySQL?“).',
 'Linear status na Blocked pomaže da task ne izgubi se u scroll-u — ako koristiš Linear, ažuriraj status kad si zaista blokiran.',
 'Detalji u lekciji „Protokol za blokere“ u sidebar-u — ali ne drži se šablona kao zakona; prirodna poruka sa kontekstom je OK.',
 
   'Počni od posledice: šta trenutno ne možeš da nastaviš i koji task je pogođen. To pomaže ljudima da procene prioritet. Greška u opcionom lokalnom alatu i prekid production deploy-a mogu imati sličan log, ali zahtevaju potpuno drugačiju reakciju.',
   'Odvoji činjenice od pretpostavke. „Port 3306 ne sluša“ je zapažanje koje možeš pokazati output-om; „MySQL je pokvaren“ je hipoteza. Kada ih pomešaš, razgovor lako ode u popravljanje komponente koja možda nije uzrok.',
   'Priloži najmanji relevantan deo loga, uz komandu koja ga je proizvela i okolnost u kojoj se javlja. Ogroman screenshot terminala bez teksta je težak za pretragu, dok tajne i klijentski podaci moraju biti redigovani pre slanja.',
   'Završi konkretnim pitanjem ili odlukom koja ti nedostaje. Možda ti treba potvrda da repo koristi Docker, pristup servisu ili drugi par očiju za hipotezu. Prirodna, precizna poruka je korisnija od rigidnog formulara koji je popunjen bez razmišljanja.',
],
 callouts: [
 {
 type: 'tip',
 content:
 'Loše: „Ne radi mi mysql pomozite??“ Dobro: „LIN-42, očekujem mysql na 3306, dobijam ERROR 2002, probao brew services start — screenshot u thread-u.“',
 },
 ],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri Slack konvencije.',
],
 },
 ],
 quiz: [
 {
 question: 'Gde treba da odgovoriš na postojeću diskusiju o bug-u?',
 options: ['Novi post u #general', 'U thread-u na originalnoj poruci', 'U DM svima', 'U Linear-u samo'],
 correctIndex: 1,
 explanation: 'Thread drži kontekst zajedno i ne spamuje kanal.',
 },
 {
 question: 'Šta NE treba u Slack blocker poruci?',
 options: [
 'Očekivano vs stvarno',
 'Samo "ne radi, pomozi"',
 'Šta sam probao',
 'Linkovi ka Linear issue',
 ],
 correctIndex: 1,
 explanation: 'Blocker mora biti strukturiran — "ne radi" nije dovoljno.',
 },
 ],
 practicalTask: {
 title: 'Slack vežbe',
 description:
 '1) Predstavi se u #general (ako već nisi). 2) Reply u thread na nečiju poruku. 3) Napiši u thread primer kad si zaglavi/la (lažni scenario) — šta radiš, error, šta si probao, šta ti treba.',
 },
 },
 {
 slug: 'linear',
 track: 'shared',
 title: 'Linear',
 outcome:
 'Kreiraš i održavaš kvalitetne issue-e, razumeš project/cycle i pratiš status workflow.',
 difficulty: 'beginner',
 whyMatters: [
 'Linear je izvor istine za posao — bez discipline u issue-ima gubimo prioritet i kontekst.',
 'Dobar issue = jasan scope, acceptance criteria, assignee — loš issue = „build backend“ bez kraja.',
 'Project i cycle daju strukturu sprintu; document link-uje duge spec-ove.',
 'Statusi omogućavaju timu da vidi gde je svaki task bez pitanja u Slack-u.',
 ],
 sections: [
 {
 id: 'mental-model',
 title: 'Mentalni model',
 paragraphs: [
 'Linear je izvor istine za šta radimo sada — ne Slack lista, ne Google Doc bez linka. Svaki task ima status, owner-a i (kad je Ready) jasan opis. Tim gleda Linear board da vidi napredak bez „gde si sa tim?“ poruka svaki sat.',
'Issue = atom rada — jedna dovoljno mala i pregledna jedinica koja može zasebno da se završi i proveri. Project je kolekcija issue-a ka zajedničkom outcome-u, dok Cycle predstavlja dogovoreni execution prozor za trenutno odabrani rad.',
 'Initiative = strategijski nivo iznad project-a — kvartalni cilj, ne dnevni task. Document u Linear-u linkuje dugačke spec-ove u repo-u — ne copy-paste 20 strana u issue description; link + summary u issue-u.',
 'Disciplina: ažuriraj status kad počneš, kad blokiraš, kad otvoriš PR (In Review), kad završiš. Stale „In Progress“ issue-i bez svežeg konteksta bez komentara = red flag na standup-u.',
 
   'Issue nije samo podsetnik autora; on je ugovor o sledećoj proverljivoj promeni. Osoba koja ga uzme treba da razume problem, granice i signal završetka bez privatnog razgovora koji niko drugi ne može da pronađe.',
   'Project grupiše rad po outcome-u, a ne samo po tehnologiji. „Backend taskovi“ nije dobar product outcome, dok „korisnik može sam da resetuje lozinku“ povezuje API, email, UI i analytics u jednu razumljivu celinu.',
   'Priority odgovara na pitanje šta radimo pre čega, ali ne popravlja nejasan scope. Visoko prioritetan issue bez acceptance criteria i dalje nije spreman. Razdvoji hitnost od spremnosti kako tim ne bi počeo rad samo zato što oznaka izgleda važna.',
   'Linear ne treba da preslikava svaki sitan korak. Beleške tokom debug-a mogu ostati u komentaru, dok issue predstavlja smislen rezultat. Previše mikro-taskova skriva outcome jednako kao jedan ogroman issue koji nikad nije jasno završen.',
],
 table: {
 headers: ['Koncept', 'Šta je', 'Primer'],
 rows: [
 ['Issue', 'Jedan reviewable unit rada', 'Add forgot-password endpoint'],
 ['Project', 'Definisan outcome', 'MVP v1 — Booking SaaS'],
 ['Cycle', 'Execution window (sprint)', 'dogovoreni period'],
['Initiative', 'Širi strategijski cilj', 'Validate 3 SMB ideas'],
 ['Document', 'Duga spec, runbook', 'Link ka PRODUCT_SPEC.md'],
 ],
 },
 links: [{ label: 'Linear Docs', url: 'https://linear.app/docs' }],
 },
 {
 id: 'good-vs-bad',
 title: 'Dobar vs loš issue',
 table: {
 headers: ['Loš ❌', 'Dobar ✅'],
 rows: [
 ['Build backend', 'Add POST /api/auth/register with email validation'],
 ['Do marketing', 'Interview 10 dental clinics in Belgrade'],
 ['Fix bug', 'Fix duplicate signup event on double-click submit'],
 ['Analytics', 'Instrument signup_completed event in PostHog'],
 ],
 },
 paragraphs: [
 'Loš issue je neizvršiv — assignee ne zna gde počinje i gde se završava. Dobar issue ima glagol u naslovu (Add, Fix, Instrument, Interview), ne apstraktan sustantiv (Backend, Marketing, Analytics).',
 'Svaki issue treba: opis konteksta (zašto), acceptance criteria (šta znači done — checklist ili bullet), assignee, label/priority po potrebi, link ka PRODUCT_SPEC sekciji ili TECH_SPEC. Screenshot ili mock opciono — ne umesto AC.',
 'AC mora biti testabilno — „radi dobro“ nije AC. „User može submit-ovati formu i vidi success toast“ jeste. Developer piše test ili manual check listu iz AC; reviewer proverava AC jedan po jedan na PR-u.',
 'Sub-issue-i OK za task koji je prevelik za jedan pregledan korak — parent issue drži epic kontekst, child issue-i su mergeable chunk-ovi. Ne jedan issue „implement entire auth“ — razbij na register, login, forgot password.',
 
   'Naslov issue-a treba da opisuje promenu ponašanja ili konkretan nalaz. „Auth“ ne govori da li istražujemo, popravljamo ili gradimo, dok „Spreči reset token posle isteka“ daje jasan objekat i očekivanu akciju.',
   'Kontekst objašnjava zašto je task potreban i gde je primećen problem. Ne prepisuj ceo spec; navedi kratak razlog i linkuj autoritativnu sekciju. Tako issue ostaje čitljiv, a detalji se ne razilaze između dve kopije.',
   'Acceptance criteria opisuju spolja vidljiv rezultat i važne granice, ne tačan redosled implementacije. „Dodaj funkciju X u fajl Y“ može prerano zaključati rešenje, dok „istekao token vraća 401 i ne menja lozinku“ može da se proveri bez vezivanja za internu strukturu.',
   'Prevelik issue prepoznaješ po tome što ima više nezavisnih ishoda, različite vrste review-a ili ne može bezbedno da se vrati jednim potezom. Razbijanje nije administracija; ono omogućava raniji feedback i smanjuje količinu promena koju reviewer mora odjednom da drži u glavi.',
],
 },
 {
 id: 'statuses',
 title: 'Statusi (predlog workflow)',
 paragraphs: [
 'Statusi su dogovor tima — svi moraju razumeti isto značenje. Backlog = ideja ili task bez dovoljno definicije — ne uzima se u sprint. Ready = definisano, može assignee da krene — bez Ready ne počinje implementacija.',
 'In Progress = aktivno radiš — jedan čovek, jedan primary issue u fokusu (ne 5 In Progress istovremeno). In Review = PR otvoren ili čeka code/spec review. Blocked = eksterni input potreban — obavezno Slack blocker + komentar šta čekaš.',
 'Done = završeno i verifikovano po AC — ne „merged ali nismo testirali na staging“. Canceled = eksplicitna odluka da ne radimo — sa razlogom u komentaru, ne tiho zatvaranje.',
 'Weekly hygiene: founder ili lead pregleda Blocked i stale In Progress — unblock ili reprioritize.',
 
   'Status treba da opisuje stvarnost, ne želju. Issue nije In Progress samo zato što je dodeljen, niti Done samo zato što je kod napisan. Promena statusa treba da odgovara događaju koji drugi mogu da prepoznaju: početak rada, otvoren review, potvrđena isporuka.',
   'Blocked koristi kada postoji konkretna zavisnost koja sprečava smislen napredak. U komentaru napiši šta se čeka i linkuj razgovor ili odluku. Bez toga status samo signalizira problem, ali nikome ne daje put da ga ukloni.',
   'Ako se issue vrati iz review-a, status treba ponovo da pokaže aktivan rad. To nije neuspeh niti razlog da se problem sakrije; board služi koordinaciji. Tačno stanje pomaže da reviewer zna kada je nova verzija spremna.',
   'Redovno pregledanje board-a uklanja zastarele taskove, ali nije vezano za fiksni kalendar. Uradi ga kada statusi više ne predstavljaju realnost, pre planiranja novog rada ili kada se promeni prioritet projekta. Cilj je pouzdan signal, ne ritual.',
],
 table: {
 headers: ['Status', 'Značenje'],
 rows: [
 ['Backlog', 'Planirano, nije spremno za rad'],
 ['Ready', 'Definisano, može da se uzme'],
 ['In Progress', 'Aktivno se radi'],
 ['In Review', 'PR otvoren ili čeka review'],
 ['Blocked', 'Čeka input — koristi blocker u Slack'],
 ['Done', 'Završeno i verifikovano'],
 ['Canceled', 'Odlučeno da se ne radi'],
 ],
 },
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri Linear koncepte.',
],
 },
 ],
 quiz: [
 {
 question: 'Šta je razlika između Project i Issue?',
 options: [
 'Isto je',
 'Project = širi outcome; Issue = jedan konkretan task',
 'Issue je veći od Project-a',
 'Project je samo za developere',
 ],
 correctIndex: 1,
 explanation:
 'Project grupiše issue-e ka zajedničkom cilju; issue je atom rada.',
 },
 {
 question: 'Koji status koristiš kada čekaš odgovor od nekog da nastaviš?',
 options: ['Done', 'In Progress', 'Blocked', 'Canceled'],
 correctIndex: 2,
 explanation:
 'Blocked signalizira timu da task ne može dalje bez spoljnog input-a.',
 },
 {
 question: 'Šta issue MORA imati da bi bio „Ready“?',
 options: [
 'Samo naslov',
 'Jasan opis i acceptance criteria',
 'PR link',
 'Screenshot',
 ],
 correctIndex: 1,
 explanation:
 'Bez AC i opisa, assignee ne zna šta tačno isporučiti.',
 },
 ],
 practicalTask: {
 title: 'Kreiraj issue',
 description:
 'U Linear-u kreiraj test issue (npr. „Pročitaj onboarding lekciju Slack“) sa acceptance criteria, assign na sebe, dodaj komentar. Ako imaš mock PR — linkuj u komentar.',
 },
 },
 {
 slug: 'github-git',
 track: 'shared',
 title: 'Git i GitHub',
 outcome:
 'Razumeš Git mentalni model (repo, commit, branch, PR) i znaš gde da učiš dalje.',
 difficulty: 'beginner',
 whyMatters: [
 'Git = istorija promena + paralelni rad + review boundary. Bez Gita nema PR review-a ni sigurnog rollback-a.',
 'Marketing pregleda docs u repo-u i PR diff — razume šta se menja u proizvodu.',
 'Developer koristi Git svakodnevno — loš Git = izgubljen kod, merge hell.',
 'PR je quality gate — niko ne push-uje direktno na main.',
 ],
 sections: [
 {
 id: 'mental-model',
 title: 'Mentalni model',
 paragraphs: [
 'Repository (repo) = folder projekta + puna Git istorija svih promena. Svaki commit je snapshot sa porukom — audit trail ko je šta promenio i kada. GitHub hostuje remote copy — backup, collaboration, PR UI, CI.',
 'Branch = paralelna linija rada — feature branch ne dira main dok nisi spreman. `main` (ili `master`) je protected produkcijska linija — niko ne push-uje direktno; merge samo preko PR sa review-om.',
 'Commit = logička jedinica promene — „fix typo“ i „add auth“ ne sme u isti commit ako može odvojeno. Dobra commit poruka: imperativ, kratko (`feat: add forgot password endpoint`). Loša: „wip“, „fix“, „asdf“.',
 'Diff = razlika između dve verzije — osnova code review-a. PR prikazuje diff branch-a vs main + diskusiju + CI check-ove. Merge integriše branch u main posle approval-a.',
 'Conflict nastaje kad dve promene diraju isti deo fajla — Git ne može automatski da odluči; čovek rešava u editoru, commit, push. Conflicts su normalni u timu — ne panika, ali ne ignorisi marker-e `<<<<<<<`.',
 
   'Git ima tri lokalna stanja koja vredi razlikovati: working tree sa trenutnim izmenama, staging area sa sadržajem sledećeg commit-a i istoriju sa već snimljenim commit-ovima. `git status` pokazuje prelaze između njih i sprečava da slučajno snimiš pogrešan fajl.',
   'Remote nije isto što i backup svake lokalne izmene. Tek commit koji je push-ovan postoji na udaljenom repozitorijumu. Necommitovan rad može nestati kvarom diska, a lokalni commit kolege ne vide dok ga ne pošalješ.',
   'Branch je pomerajući pokazivač na niz commit-ova, ne posebna kopija svakog fajla. Zato je kreiranje branch-a jeftino, a prebacivanje menja sadržaj working tree-ja. Necommitovane izmene mogu sprečiti switch ili preći sa tobom, pa prvo proveri status.',
],
 mermaid: `gitGraph
 commit id: "init"
 branch feature
 checkout feature
 commit id: "add feature"
 commit id: "add tests"
 checkout main
 merge feature`,
 table: {
 headers: ['Koncept', 'Šta je', 'Zašto bitno'],
 rows: [
 ['Repository', 'Folder + istorija', 'Jedan izvor istine za kod'],
 ['Commit', 'Snapshot promena', 'Rollback, audit, review po koraku'],
 ['Branch', 'Paralelna linija', 'Ne razbijemo main'],
 ['Diff', 'Razlika verzija', 'Osnova code review-a'],
 ['PR', 'Predlog merge-a + diskusija', 'Quality gate'],
 ['Merge', 'Spajanje branch-a', 'Integracija feature-a'],
 ['Conflict', 'Dve promene istog mesta', 'Mora ručno rešiti'],
 ],
 },
 },
 {
 id: 'shared-commands',
 title: 'Komande — shared nivo',
 paragraphs: [
 'Ove komande pokrivaju 80% svakodnevnog rada nekoga u timu na shared nivou. Developer track dodaje rebase, stash, cherry-pick — ne uči sve odjednom. Fokus: clone → branch → edit → status → add → commit → push → PR.',
 '`git status` pre svakog commit-a — vidiš šta je modified vs staged. Slučajno staged `.env` ili `node_modules` = pre push proveri. `git diff` pre `git add` za review sopstvenog rada.',
 '`git pull` pre početka novog rada na branch-u — sync sa remote. `git pull --rebase` na feature branch-u nekad čistije — advanced, pitaj mentora. Nikad force push na shared branch bez eksplicitnog OK.',
 'Branch naming: `feat/lin-42-forgot-password`, `docs/onboarding-update`, `fix/duplicate-signup`. Prefix + ticket ID pomaže traceability.',
 
   '`git add` ne znači trajno čuvanje; on bira tačnu verziju sadržaja za sledeći commit. Ako ponovo izmeniš staged fajl, možeš imati i staged i unstaged razliku. Pregledaj `git diff --staged` da vidiš ono što će zaista ući u commit.',
   '`git pull` kombinuje preuzimanje i integraciju, pa pre izvršenja proveri branch i lokalne izmene. Kada nisi siguran šta se promenilo na remote-u, `git fetch` je mirniji prvi korak jer osvežava reference bez automatske promene working tree-ja.',
   'Commit poruka treba da objasni nameru promene dovoljno da istorija bude korisna bez otvaranja svakog diff-a. Izbegavaj poruke poput „changes“ ili „fix“. Kratak glagol i predmet, usklađeni sa stilom repoa, olakšavaju review i kasnije traženje uzroka.',
   'Pre push-a prođi sopstveni diff i proveri da nema secreta, generated fajlova ili debug logova. Git uredno čuva i pogrešne odluke; alat ne zna da `.env`, veliki dump ili privremeni screenshot nisu namenjeni repozitorijumu.',
],
 table: {
 headers: ['Komanda', 'Šta radi', 'Kada'],
 rows: [
 ['git clone <url>', 'Klonira repo', 'Prvi put'],
 ['git status', 'Šta je promenjeno', 'Pre commit-a'],
 ['git add <file>', 'Stage za commit', 'Pre commit-a'],
 ['git commit -m "msg"', 'Snimi snapshot', 'Logična jedinica rada'],
 ['git push', 'Šalje na remote', 'Posle commit-a'],
 ['git pull', 'Preuzmi + merge', 'Pre novog rada'],
 ['git log --oneline -10', 'Istorija', 'Orientacija'],
 ['git diff', 'Unstaged razlike', 'Pre add'],
 ],
 },
 code: [
 {
 language: 'bash',
 title: 'Minimalni workflow',
 code: `git clone git@github.com:org/repo.git
cd repo
git switch -c docs/update-readme
# edit README.md
git add README.md
git commit -m "docs: update onboarding link"
git push -u origin docs/update-readme
# Otvori PR na GitHub`,
 },
 ],
 },
 {
 id: 'marketing-vs-dev',
 title: 'Marketing naspram developera nivo',
 paragraphs: [
 'Marketing ovde: clone/read repo, pregled PR diff-a na GitHub (Files changed tab), edit Markdown u `docs/`, commit na feature branch, otvori PR za spec izmene. Ne moraš merge-ovati — reviewer merge-uje. Razumevanje diff-a = razumevanje šta se menja u proizvodu.',
 'Developer: sve marketing nivo plus daily branch workflow, rebase/merge main, resolve conflicts, interactive rebase za cleanup pre PR (optional), tag/release pod mentorstvom. Git workflow lekcija u Developer track-u ide duboko.',
 'Oba: nikad commit secrets, nikad push na main direktno, uvek link PR u Linear issue komentar kad otvoriš PR. PR description objašnjava WHY, ne samo WHAT — reviewer nema tvoj kontekst u glavi.',
 'GitHub UI: Pull requests tab, Review changes (approve/request changes), Checks tab za CI. Crveni CI = ne merge dok ne popraviš ili objasniš false positive.',
 
   'Product ili marketing review dokumentacije treba da gleda značenje diff-a, ne samo gramatiku. Promena jedne reči u scope-u, ceni ili acceptance criteria može promeniti implementaciju više nego veliki tehnički refactor. GitHub prikaz jasno pokazuje šta je uklonjeno i dodato.',
   'Developer mora da razume istoriju dovoljno da bezbedno integriše main i reši konflikt, ali složenija komanda nije automatski bolji workflow. Predvidljiv branch, mali commit-i i rano usklađivanje često sprečavaju potrebu za agresivnim prepisivanjem istorije.',
   'Reviewer ne merge-uje samo zato što autor kaže da radi. Čita opis, proverava povezani issue, razume diff i gleda test signal. Autor sa druge strane odgovara na komentare promenom ili obrazloženjem, ne tihim zatvaranjem diskusije.',
   'Kada više uloga menja isti dokument, jasno vlasništvo nad odlukom i dalje postoji. Git rešava istoriju teksta, ali ne odlučuje da li je product tvrdnja tačna ili tehnička obaveza realna. Konflikt u sadržaju rešava se razgovorom, pa tek onda Git konfliktom.',
],
 },
 {
 id: 'resources',
 title: 'Resursi za učenje',
 paragraphs: [
 'Learn Git Branching (learngitbranching.js.org) — interaktivni vizuelni tutorijal, najbolji prvi korak posle ove lekcije. Pro Git book — besplatna online referenca za dubinu kad zapneš na rebase.',
 'GitHub Skills — guided lab-ovi na GitHub-u. Traversy/Fireship video u ovoj lekciji za audio-visual learner-e — 20 min pregled pre nego što uroniš u branching simulaciju.',
 'Praksa > teorija: practical task ispod (3 nivoa Learn Git Branching) + kasnije prvi pravi PR u training repo-u. Greška u sandbox-u je besplatna — greška na main bez PR nije.',
 'Kad Git error zbunjuje — copy tačan error u AI sa kontekstom „ šta sam pokušao“, ne „git ne radi“. Git poruke su često precizne ako ih pročitaš do kraja.',
 
   'Vežbaj u repozitorijumu koji možeš bez posledica da obrišeš. Namerno napravi branch, dva različita commit-a i jednostavan konflikt. Kontrolisana greška gradi mentalni model bolje od pamćenja komandi koje nikad nisi video u stvarnom stanju.',
   'Kada tutorijal koristi drugačiji workflow od projekta, prvo razumi koncept, a zatim prati pravilo repoa. Neki timovi koriste merge commit, neki squash, a neki rebase. Nije cilj da jednu strategiju proglasiš univerzalnom, već da znaš posledice i lokalni dogovor.',
   'Za Git grešku sačuvaj komandu, ceo tekst poruke i `git status`. Nemoj odmah pokretati niz komandi za „popravku“, posebno force push ili reset. Git često precizno opisuje zaštićeno stanje, a brz pokušaj može ukloniti trag koji je pomagao oporavku.',
   'Vizuelni alati mogu pomoći da vidiš graf grana, ali terminal komande ostaju važan zajednički jezik za dokumentaciju i pomoć. Koristi UI kada pojašnjava stanje, ne kao način da sakriješ šta operacija radi sa istorijom.',
],
 links: [
 { label: 'Pro Git Book', url: 'https://git-scm.com/book/en/v2' },
 { label: 'GitHub Skills', url: 'https://skills.github.com/' },
 { label: 'Learn Git Branching', url: 'https://learngitbranching.js.org/' },
 { label: 'GitHub Docs — Pull Requests', url: 'https://docs.github.com/en/pull-requests' },
 ],
 videos: [
 {
 youtubeId: 'vA5TTz6BXhY',
 title: 'Git & GitHub Crash Course 2025 — Traversy Media',
 },
 {
 youtubeId: 'hwP7WQkmECE',
 title: 'Git Explained in 100 Seconds — Fireship',
 },
 ],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri Git osnove.',
],
 },
 ],
 quiz: [
 {
 question: 'Zašto ne push-ujemo direktno na main?',
 options: [
 'GitHub to ne dozvoljava',
 'main je protected — PR omogućava review pre merge-a',
 'main ne postoji',
 'Samo founder može commit-ovati',
 ],
 correctIndex: 1,
 explanation:
 'PR + review je quality gate; main ostaje stabilan.',
 },
 {
 question: 'Šta je Pull Request?',
 options: [
 'Download koda sa servera',
 'Predlog da se branch merge-uje u main + mesto za diskusiju',
 'Brisanje branch-a',
 'Backup na cloud',
 ],
 correctIndex: 1,
 explanation:
 'PR je predlog integracije sa review procesom pre merge-a.',
 },
 {
 question: 'Šta radi `git status`?',
 options: [
 'Briše promene',
 'Prikazuje šta je modified/staged',
 'Push-uje na GitHub',
 'Pravi novi branch',
 ],
 correctIndex: 1,
 explanation:
 '`git status` pokazuje stanje working directory i staging area.',
 },
 ],
 practicalTask: {
 title: 'Learn Git Branching',
 description:
 'Završi prvih 3 nivoa na learngitbranching.js.org (Introduction + Basics). Screenshot ili kratka beleška šta si naučio/la o branch i merge.',
 },
 },
 {
 slug: 'documentation',
 track: 'shared',
 title: 'Dokumentacija',
 outcome:
 'Pišeš čitljiv Markdown, razumeš zašto docs-first pristup i znaš koje template-e koristimo.',
 difficulty: 'beginner',
 whyMatters: [
 'Dokumentacija pre koda = manje rework-a, jasni acceptance criteria, bolji AI kontekst.',
 'MD u repo-u je jedan izvor istine — Slack thread nije dokumentacija.',
 'Dobar README ubrzava onboarding novog člana tima za 10x.',
 'Spec template-i (IDEA_BRIEF, PRODUCT_SPEC, TECH_SPEC) standardizuju kvalitet input-a.',
 ],
 sections: [
 {
 id: 'why-docs-first',
 title: 'Zašto docs first',
 paragraphs: [
 'Docs-first znači: pre koda ili dubokog research-a, napiši šta pitaš, šta znaš, šta planiraš — u Markdown fajlu u repo-u. Founder review spec-a je jeftiniji od review-a hiljade linija pogrešnog koda. Spec je ugovor između product i dev — promena scope-a = promena spec-a, ne whisper u Slack-u.',
 'AI agent u Cursor-u indeksira MD iz repo-a — bolji docs = bolji codegen, manje halucinacija stack-a. Kada pišeš spec, piši i za AI čitaoca: eksplicitni CONSTRAINTS (Tailwind only, no inline styles), eksplicitni OUT OF SCOPE.',
 'Slack thread, Google Doc bez linka u repo-u, Cursor chat history — nisu verzionisani izvor istine. Odluka koja važi > 1 dan → MD u `docs/` ili Linear Document link + commit. Git history docs fajlova pokazuje evoluciju odluke.',
 'Dokumentacija je živa — ažuriraj spec kad se scope promeni pre nego što dev nastavi. Stale spec + fresh kod = „šta si hteo?“ na review-u. PR koji menja ponašanje bez doc update-a (kad je user-facing) treba da uključi doc diff.',
 
   'Pisanje pre implementacije otkriva nejasne imenice i skrivene odluke. Rečenica „dodaj bolji onboarding“ odmah otvara pitanja ko je korisnik, koje ponašanje menjamo i kako merimo napredak. Ta pitanja su jeftinija u dokumentu nego posle više povezanih PR-ova.',
   'Dokument nije garancija da se plan neće promeniti. Njegova vrednost je što promena postaje vidljiva: možeš da uporediš staru pretpostavku, novi dokaz i posledice po scope. Bez zapisa se različita sećanja predstavljaju kao ista odluka.',
   'Za AI je dokumentacija deo runtime konteksta. Model ne zna usmene dogovore ni nameru iza kratkog issue-a. Precizne definicije, primeri, negativni slučajevi i postojeće konvencije smanjuju prostor u kome model nagađa.',
   'Docs-first ne znači da svaka sitnica dobija veliki spec. Količina zavisi od neizvesnosti, rizika i broja ljudi koji zavise od odluke. Kratak, tačan dokument je bolji od duge forme koja krije da ključna pitanja još nemaju odgovor.',
],
 callouts: [
 {
 type: 'company-rule',
 content:
 'Odluka koja važi > 1 dan → u MD ili Linear, ne samo u chat-u.',
 },
 ],
 },
 {
 id: 'markdown-basics',
 title: 'Markdown osnove',
 code: [
 {
 language: 'markdown',
 title: 'Primer strukture',
 code: `# Naslov projekta

## Problem
Korisnici ne mogu da resetuju lozinku.

## Rešenje (MVP)
- Email link za reset
- Token ističe za 1h

## Acceptance criteria
- [ ] User može zatražiti reset
- [ ] Email stiže u < 2 min

| Endpoint | Method | Opis |
|----------|--------|------|
| /api/auth/forgot | POST | Šalje reset email |

\`\`\`typescript
// Primer koda u doc-u
const token = generateResetToken(userId);
\`\`\``,
 },
 ],
 paragraphs: [
 'Markdown je plain text format — renderuje se lepo na GitHub-u, u Cursor preview-u i u portalu. Headings (# ## ###) grade hijerarhiju — jedan H1 po dokumentu. Liste: `-` unordered, `1.` ordered. Checklist `- [ ]` / `- [x]` za AC tracking.',
 'Tabele: pipe syntax `| col | col |` — idealno za endpoint listu, competitor matrix, evidence tabelu. Code blocks: triple backtick + language (`typescript`, `bash`, `json`) za syntax highlighting.',
 'Mermaid dijagrami u MD (flowchart, sequence) — podržani u našim template-ima i na GitHub-u. Linkovi `[label](url)` — uvek pun URL za external, relative path za internal docs.',
 'Ne preteruj sa formatiranjem — čitljivost > ukras. Kratki pasusi, bullet liste za scanability. Dugačak wall of text u spec-u = niko ne čita, uključujući AI koji truncate-uje context.',
 
   'Hijerarhija naslova treba da prati logiku dokumenta. Ne preskači nivoe samo zbog veličine fonta; H2 je podtema H1, a H3 razrada H2. Dobar outline omogućava čitaocu da iz naslova razume strukturu pre čitanja detalja.',
   'Liste su dobre za paralelne stavke, dok pasus bolje objašnjava uzrok i posledicu. Ako svaki pasus pretvoriš u bullet, dokument postaje zbir kratkih tvrdnji bez veze. Ako sve ostane u prose, teško je pronaći kriterijume i akcije.',
   'Code block treba da bude minimalan, tačan i označen jezikom. U dokumentu objasni zašto primer postoji i šta je važno u njemu. Veliki dump koda brzo zastareva i duplira source of truth koji već živi u stvarnom fajlu.',
   'Pre slanja otvori rendered preview. Tako hvataš pokvarene tabele, nezatvorene backtick-ove, pogrešne relativne linkove i heading strukturu. Plain text može izgledati ispravno dok se rezultat na GitHub-u teško čita.',
],
 links: [
 {
 label: 'GitHub — Markdown Guide',
 url: 'https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax',
 },
 {
 label: 'Mermaid dokumentacija',
 url: 'https://mermaid.js.org/intro/',
 },
 ],
 },
 {
 id: 'doc-types',
 title: 'Tipovi dokumentacije',
 paragraphs: [
 'Svaki tip doc-a ima template u portal Templates sekciji — kopiraj, ne piši od nule. Template forsira sekcije koje founder očekuje na review-u (Problem, Scope, AC, Out of scope).',
 'README = ulazna tačka repo-a — setup, run, test, folder struktura. IDEA_BRIEF = početna hipoteza pre research-a. PRODUCT_SPEC = šta gradimo i zašto. TECH_SPEC = kako gradimo (API, schema, arhitektura).',
 'ADR = zapis arhitektonske odluke (zašto Sequelize a ne Prisma). EVENT_TRACKING_PLAN = analytics pre launch-a. RUNBOOK = operativni koraci (deploy, rollback, incident).',
 'API_SPEC može živeti u TECH_SPEC ili odvojeno za veće API-je. Održavaj jedan source of truth — ne dupliraj endpoint listu u tri fajla bez sync plana.',
 
   'IDEA_BRIEF čuva početnu hipotezu i razlog za istraživanje; ne treba da glumi odobren product spec. Kada dokazi promene ideju, brief može ostati istorijski trag, dok spec opisuje trenutno odabrano ponašanje.',
   'PRODUCT_SPEC govori jezikom korisnika, scope-a i ishoda. TECH_SPEC govori o granicama sistema, podacima, API-ju, rizicima i migraciji. Preklapanje je normalno, ali kontradikcija između njih mora da se razreši pre implementacije.',
   'ADR je koristan kada je odluka teško reverzibilna ili će budući čitalac pitati zašto očigledna alternativa nije izabrana. Zapiši kontekst, razmatrane opcije, odluku i posledice. ADR nije reklama izabrane tehnologije; trade-off-i ostaju vidljivi.',
   'Runbook je pisan za trenutak kada je pažnja ograničena: deploy, rollback ili incident. Koraci moraju biti proverljivi, sa precondition-ima i signalom uspeha. Ne oslanjaj se na privatno znanje osobe koja je proceduru prvi put izvela.',
],
 table: {
 headers: ['Tip', 'Svrha', 'Template (portal)'],
 rows: [
 ['README', 'Setup, run, struktura repo-a', 'U svakom repo-u'],
 ['IDEA_BRIEF', 'Početna hipoteza', 'templates/IDEA_BRIEF.md'],
 ['PRODUCT_SPEC', 'Šta gradimo i zašto', 'templates/PRODUCT_SPEC.md'],
 ['TECH_SPEC', 'Kako gradimo', 'templates/TECH_SPEC.md'],
 ['ADR', 'Architecture decision record', 'templates/ADR.md'],
 ['API notes', 'Endpoint dokumentacija', 'templates/API_SPEC.md'],
 ['Analytics plan', 'Event tracking', 'templates/EVENT_TRACKING_PLAN.md'],
 ['Runbook', 'Operativni postupci', 'templates/RUNBOOK.md'],
 ],
 },
 callouts: [
 {
 type: 'tip',
 content:
 'Template fajlovi su dostupni u portal sekciji Templates — kopiraj i popuni, ne piši od nule svaki put.',
 },
 ],
 },
 {
 id: 'readme-standard',
 title: 'README standard',
 paragraphs: [
 'README je prva stvar koju otvara novi član tima ili AI agent. Minimum: project name + one-liner, prerequisites (Node version, brew services), install steps numbered, `.env.example` reference, dev server command, test command, folder structure tree ili opis.',
 'Bad README: „run npm start“ bez install koraka. Good README: copy-paste block koji radi na clean Mac-u sa checklist verifikacije.',
 'Link ka `docs/` za dublje spec-ove — README ne mora duplirati PRODUCT_SPEC, ali mora linkovati gde je spec. Changelog optional za MVP — ne prazan README sa „TODO“.',
 'Kad menjaš setup (nova env var, novi brew dependency) — README update u istom PR-u koji menja kod. Stale README košta svakog sledećeg nekoga u timu sat vremena.',
 
   'README počinje kratkim odgovorom šta projekat radi i kome služi. Bez toga čitalac vidi install komande, ali ne zna koju aplikaciju pokreće, koji deo sistema je u repou niti gde da traži dublji product kontekst.',
   'Prerequisites navedi sa verzijama i razlogom gde je koristan. „Instaliraj Node“ je preširoko; `.nvmrc` i proverena komanda daju ponovljiv setup. Za servis poput Redis-a reci da li je obavezan za sve tokove ili samo određenu funkciju.',
   'Install i run korake testiraj na čistom okruženju ili bar novom clone-u. Lokalna mašina autora često ima globalni paket, postojeću bazu ili env vrednost koja slučajno popunjava rupu u uputstvu.',
   'Sekcija za troubleshooting treba da sadrži poznate, potvrđene probleme i jasan signal, ne nasumičnu listu komandi. Ako isti setup problem više puta traži pomoć, to je znak da README ili automatizovana provera treba da postanu precizniji.',
],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri Markdown i docs konvencije.',
],
 },
 ],
 quiz: [
 {
 question: 'Gde pišemo PRODUCT_SPEC?',
 options: [
 'Samo u Slack-u',
 'U Markdown fajlu u repo-u (docs/)',
 'U email-u founder-u',
 'U Cursor chat history',
 ],
 correctIndex: 1,
 explanation:
 'Spec-ovi žive u repo-u kao MD — verzionisani i dostupni AI-u.',
 },
 {
 question: 'Šta je svrha acceptance criteria u doc-u?',
 options: [
 'Ukras',
 'Jasno definiše šta znači „done“ za task',
 'Zamena za kod',
 'Samo za QA tim',
 ],
 correctIndex: 1,
 explanation:
 'AC su testabilni uslovi završetka — koriste i dev i reviewer.',
 },
 ],
 practicalTask: {
 title: 'Napiši kratak doc',
 description:
 'Marketing: 1-stranični product brief u MD (problem, rešenje, 3 MVP feature-a). Developer: README sekcija sa install koracima i tabelom endpoint-a (može mock). Commit u lični notes repo ili pripremi za PR.',
 },
 },
 {
 slug: 'product-lifecycle',
 track: 'shared',
 title: 'Product lifecycle',
 outcome:
 'Razumeš 9 faza product delivery-ja i znaš ko je odgovoran i šta je output svake faze.',
 difficulty: 'beginner',
 whyMatters: [
 ' vidi gde je u lancu i šta očekuje od drugog nekoga u timu / founder-a.',
 'Jasne predaje između Product i Dev smanjuju „šta si hteo?“ momente.',
 'Founder review — kontrolne tačke su na pravim fazama — ne na svakom commit-u.',
 'Analytics faza zatvara petlju — bez nje ne znamo da li je launch uspeo.',
 ],
 sections: [
 {
 id: 'nine-phases',
 title: '9 faza — pregled',
 paragraphs: [
 'Svaki proizvod ovde prolazi kroz 9 definisanih faza — mapa ispod je operativni jezik tima. „Gde smo?“ = koja faza, koji output, ko je owner. Preskakanje faze zbog „žurbe“ stvara skuplji rework — spec nije birokratija, spec je osiguranje.',
 'Faza 1 Opportunity: forma ideje — problem, ko plaća, zašto sada. Output IDEA_BRIEF.md. Faza 2 Research: dokaz ili opovrgavanje hipoteze — interviews, competitor matrix, pricing scan. Output strukturiran report, ne samo notes.',
 'Faza 3 Decision: Build / Reject / Park — eksplicitna odluka founder + product. Bez odluke ne ulazi se u spec. Faza 4–5 Product + Tech Spec — paralelno mogu da se doteravaju, ali oba moraju biti approved pre Linear breakdown-a za development.',
 'Faza 6 Planning: Linear project + issues sa AC. Faza 7 Development: kod, test, PR. Faza 8 Release: deploy + smoke. Faza 9 Learn: analytics, feedback, backlog za iteraciju — petlja nazad u Research ili Planning.',
 
   'Svaka faza smanjuje drugačiju vrstu neizvesnosti. Opportunity proverava da li problem vredi pažnje, Research da li postoje dokazi, Spec šta tačno gradimo, Development da li rešenje može pouzdano da radi, a Learn da li je promena ostvarila očekivani efekat.',
   'Owner faze ne mora sam da izvrši svaki korak. Product može tražiti tehnički input tokom research-a, a developer product pojašnjenje tokom spec-a. Ownership znači odgovornost da output bude kompletan i da otvorena pitanja ne ostanu nevidljiva.',
   'Decision treba da navede osnov za izbor, ne samo etiketu Build ili Park. Koji dokaz je presudio, koji rizik prihvatamo i šta bi promenilo odluku? Taj zapis sprečava da se ideja ponovo otvori bez novih informacija.',
   'Learn faza mora biti planirana pre release-a. Ako event, baseline i kriterijum uspeha nisu definisani, kasnije će se birati metrika koja najlepše izgleda. Instrumentacija i product pitanje treba da se sretnu pre nego što korisnici vide funkcionalnost.',
],
 table: {
 headers: ['Faza', 'Input', 'Output', 'Owner'],
 rows: [
 ['1 — Opportunity', 'Ideja, klijent, problem', 'IDEA_BRIEF.md', 'Founder + Product'],
 ['2 — Research', 'Brief', 'Report, matrix, interviews', 'Product'],
 ['3 — Decision', 'Research nalazi', 'Build / Reject / Park', 'Founder + Product'],
 ['4 — Product Spec', 'Approved research', 'PRODUCT_SPEC.md', 'Product + Founder review'],
 ['5 — Tech Spec', 'Product spec', 'TECH_SPEC.md', 'Dev + Founder review'],
 ['6 — Planning', 'Specs', 'Linear project + issues', 'Oba'],
 ['7 — Development', 'Issue', 'Code, tests, PR', 'Dev'],
 ['8 — Release', 'Merged PRs', 'Deployed + smoke test', 'Dev + Founder'],
 ['9 — Learn & Iterate', 'Live product', 'Analytics, feedback, backlog', 'Product + Dev'],
 ],
 },
 callouts: [
 {
 type: 'tip',
 content:
 'U praksi faza H (Learn) vodi nazad u B (Research) ili E (Planning) — iterativni product development.',
 },
 ],
 },
 {
 id: 'lifecycle-diagram',
 title: 'Lifecycle dijagram',
 paragraphs: [
 'Dijagram ispod je linearan prikaz — u praksi Learn (I) grana nazad u Research (B) ili Planning (F), ne uvek straight line. Decision (C) Reject grana ide u Park/Archive — važno eksplicitno zatvoriti ideju, ne ostaviti zombie project.',
 'Product lifecycle ≠ software development lifecycle samo — uključuje tržište, korisnike, pricing, analytics. Developer ulazi jače od faze 5; product vodi faze 1–4 i co-owns 9.',
 'Koristi dijagram u kickoff sastancima: „Danas smo između E i F — tech spec approved, sledeće Linear issues.“ Jasnoća smanjuje duplicate work između nekoga u timu.',
 
   'Dijagram je koristan kada uz svaki čvor možeš da pokažeš stvarni artefakt. Ako tim kaže da je u Planning fazi, treba da postoje odobreni spec-ovi; ako kaže da je u Learn fazi, proizvod mora biti dostupan i merenje aktivno.',
   'Paralelan rad je moguć samo uz jasne zavisnosti. Developer može istraživati tehnički rizik dok se product detalji doteruju, ali ne treba da zaključava konačnu šemu na pretpostavci koja još nije odobrena. Obeleži šta je eksperiment, a šta obavezujuća odluka.',
   'Grana Reject čuva kapacitet tima jednako kao uspešan Build. Zaustavljanje slabe ideje je produktivan ishod research-a. Bitno je sačuvati razlog i dokaze kako se odluka ne bi tumačila kao neuspeh osobe koja je istraživala.',
   'Povratna strelica iz Learn faze ne vodi uvek na isto mesto. Novi problem korisnika vraća u Research, mali dokazani usability problem može direktno u Planning, dok ozbiljan tehnički rizik može zahtevati novu tech odluku pre nastavka.',
   'Kada se ne slažete gde je projekat, verovatno nedostaje jasan exit kriterijum faze. Umesto rasprave o procentu gotovosti, proverite koji output postoji, ko ga je prihvatio i koje otvoreno pitanje još sprečava sledeći prelaz.',
],
 mermaid: `flowchart LR
 A[Opportunity] --> B[Research]
 B --> C{Decision}
 C -->|Build| D[Product Spec]
 D --> E[Tech Spec]
 E --> F[Planning]
 F --> G[Development]
 G --> H[Release]
 H --> I[Learn]
 I --> B`,
 },
 {
 id: 'predaje-uloga',
 title: 'Predaja između uloga',
 paragraphs: [
 'Product → Dev predaja je kritična tačka. Product isporučuje: approved PRODUCT_SPEC (scope, AC, out of scope), link na research evidence, EVENT_TRACKING_PLAN draft. Dev isporučuje: approved TECH_SPEC, schema diagram ako relevantno, pitanja pre implementacije u Linear komentarima — ne pretpostavke u kodu.',
 'Dev → Product predaja posle release: staging/prod URL, release notes šta je u MVP, known limitations (šta namerno nije urađeno), instrukcije kako testirati. Product ne otkriva klijentu feature koji nije na listi „included“.',
 'Posle launch-a Product vodi analytics interpretaciju i user feedback prioritization. Dev instrumentira PostHog evente po planu, fix-uje P0/P1 bug-ove, refaktor u follow-up issue-ima — ne „hot fix na main bez PR“.',
 'Scope change mid-sprint: nova Linear issue + founder approval + spec amendment — ne tiho proširenje u istom PR-u. „Mala izmena“ bez AC update-a je #1 uzrok rework-a.',
 
   'Predaja nije sastanak na kome jedna strana čita dokument drugoj. Dobar handoff omogućava primaocu da postavlja pitanja nad stabilnim artefaktom i potvrdi razumevanje scope-a, rizika i očekivanog rezultata.',
   'Product treba da istakne odluke koje nisu očigledne iz ekrana: ko ima pristup, šta se dešava u edge case-u, šta namerno nije uključeno i koji event predstavlja uspeh. Developer zatim proverava da li su te odluke tehnički konzistentne.',
   'Developer pri predaji ne navodi samo da je feature live. Treba da objasni gde je dostupan, kako se proverava, koje ograničenje ostaje i da li postoje operativni signali ili migracije na koje product mora da obrati pažnju.',
   'Kada se pitanje pojavi tokom implementacije, odgovor dopuni u spec ili issue, ne samo u privatni razgovor. Ta mala navika sprečava da test, support ili sledeća osoba rade sa starim tumačenjem.',
],
 },
 {
 id: 'founder-checkpoints',
 title: 'Founder review — kontrolne tačke',
 paragraphs: [
 'Founder review nije na svakom commit-u — na prelazima gde greška košta. Product: research plan (da li pitamo pravo pitanje?), research conclusion (build?), spec (scope OK?), pricing, analytics plan pre launch-a.',
 'Dev: tech plan/schema pre velike implementacije, prvi značajan PR (pattern check), security-sensitive areas (auth, payments, PII), release checklist pre prod deploy-a.',
 'Pripremi review paket: link MD + 3 bullet pitanja za founder-a — ne „pogledaj sve“. Brz founder OK > spor founder dubok dive na 40 strana bez strukture.',
 'Feedback iz review-a ide u doc komentar ili spec revision — implementacija ne nastavlja na stale spec.',
 
   'Kontrolna tačka treba da ima jasan predmet odluke. „Pogledaj projekat“ je preširoko, dok „da li prihvatamo rizik da MVP nema self-service refund“ omogućava fokusiran odgovor i vidljiv zaključak.',
   'Pripremi opcije sa posledicama, naročito za pricing, arhitekturu i scope. Review je kvalitetniji kada se vidi šta dobijamo i gubimo svakom opcijom, umesto da reviewer mora sam da izmisli alternative.',
   'Security-sensitive review uključuje više od čitanja happy path-a. Pokaži trust boundary, način autorizacije, tretman PII-ja, failure ponašanje i plan rotacije ili rollback-a. Mala rupa u ovim oblastima može imati nesrazmerno veliku posledicu.',
   'Posle odluke zatvori petlju: ažuriraj dokument, issue i sledeći korak. Review bez prenosa zaključka u source of truth samo dodaje još jedan razgovor koji ljudi mogu različito da pamte.',
],
 table: {
 headers: ['Strana', 'Review tačke'],
 rows: [
 [
 'Product',
 'Research plan, conclusion, spec, pricing, analytics plan',
 ],
 [
 'Dev',
 'Tech plan, schema (if non-trivial), first meaningful PR, security-sensitive code, release',
 ],
 ],
 },
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri razumevanje lifecycle faza.',
],
 },
 ],
 quiz: [
 {
 question: 'Koji dokument nastaje u fazi 4 (Product Spec)?',
 options: ['TECH_SPEC.md', 'PRODUCT_SPEC.md', 'IDEA_BRIEF.md', 'RUNBOOK.md'],
 correctIndex: 1,
 explanation:
 'PRODUCT_SPEC definiše šta gradimo; TECH_SPEC dolazi u fazi 5.',
 },
 {
 question: 'Ko je primarni odgovorni za fazu 2 (Research)?',
 options: ['Developer', 'Founder only', 'Product', 'DevOps'],
 correctIndex: 2,
 explanation:
 'Product/Marketing vodi research i vraća strukturiran report.',
 },
 {
 question: 'Šta je output faze 9 (Learn & Iterate)?',
 options: [
 'Samo bug fix',
 'Analytics, feedback i input za sledeću iteraciju',
 'Novi IDEA_BRIEF uvek',
 'Kraj projekta',
 ],
 correctIndex: 1,
 explanation:
 'Learn faza meri uspeh i hrani backlog za iteraciju.',
 },
 ],
 practicalTask: {
 title: 'Mapiraj sebe u lifecycle',
 description:
 'Za svoju ulogu (Product ili Dev), napiši 2-3 rečenice šta radiš u fazama B, C, E, F i H. Podeli u Slack thread #product ili #engineering.',
 },
 },
]
