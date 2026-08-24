import type { Lesson } from '../../types/lesson'

export const lessonsA: Lesson[] = [
 {
 slug: 'how-we-work',
 track: 'shared',
 title: 'Kako radimo',
 outcome:
 'Razumeš puni kompanijski workflow od ideje do analitike i znaš šta se očekuje od tebe u svakoj fazi.',
 difficulty: 'beginner',
 whyMatters: [
 'Bez zajedničkog workflow-a svako radi po svom — gubimo vreme, dupliramo posao i propuštamo review tačke.',
 'Znaš gde si u lancu i šta treba da isporučiš pre nego što predaš rad sledećoj osobi.',
 'AI ubrzava rad, ali ne menja redosled faza — spec pre koda, verifikacija pre merge-a.',
 'Founder review tačke postoje iz razloga — razumevanje faza sprečava „preskakanje“ kritičnih koraka.',
 ],
 sections: [
 {
 id: 'overview',
 title: 'Pregled workflow-a',
 paragraphs: [
 'Naš operativni model nije „zaposli ljude u timu i nauči ih random toolove“. Mi gradimo proizvode kroz jasan lanac: ideja → istraživanje → specifikacija → kod → PR → analitika → iteracija. Svaka faza ima jasnog vlasnika, definisan output i tačku prelaza ka sledećoj fazi. Cilj je da niko ne radi „u prazno“ — uvek znaš zašto radiš ono što radiš i ko čeka tvoj rezultat.',
 'Product/Marketing pretvara grubu ideju u istraženu, strukturiranu input. Developer pretvara odobrenu specifikaciju u funkcionalan softver. Oba koriste AI kao multiplikator brzine — ali ostaju odgovorna za kvalitet output-a. AI nije zamena za razmišljanje; on je alat koji ubrzava draft, istraživanje i implementaciju dok ti donosiš odluke i verifikujes rezultat.',
 'Workflow nije birokratija radi birokratije. On postoji jer smo naučili da preskakanje faza košta više nego što uštedi vremena. Spec pre koda smanjuje rework. PR pre produkcije hvata greške dok su jeftine. Analytics posle launch-a zatvara petlju učenja — bez merenja ne znamo da li smo pogodili problem.',
 'Kada si nov u timu, prvo savladaj ovaj lanac — ne pojedinačne alate. Git, Linear, Cursor i Slack imaju smisla tek kada razumeš gde u workflow-u stoje. koji zna samo „kako otvoriti PR“ ali ne zna zašto PR postoji pre merge-a biće spor i frustrirajuće iskustvo i za njega i za tim.',
 'Timski rad ovde znači predaju između uloga. Product ne „baci spec u vazduh“ — predaje strukturiran dokument sa acceptance criteria. Developer ne „merge-uje i nestane“ — predaje deploy, ograničenja i plan za analytics. Svaka predaja je dogovor: ovo sam uradio, ovo očekujem od tebe, ovo je sledeći korak.',
 'Redosled faza je fleksibilan u detaljima, ali ne u principu. Paralelno možeš raditi tech spec dok se product spec doterava — ali ne pišeš production kod pre nego što spec kaže šta gradimo. Iteracija posle launch-a vraća te u research ili planning — to nije neuspeh, to je normalan product development ciklus.',
 
   'Važno je razlikovati fazu od alata. Slack može biti prisutan tokom celog projekta, ali poruka u Slack-u nije sama po sebi research, specifikacija ili review. Faza se prepoznaje po odluci koju pokušavamo da donesemo i artefaktu koji ostaje iza rada.',
   'Kada dobiješ zadatak, prvo ga smesti u ovaj lanac. Ako je problem još nejasan, tražiš dokaze; ako je ponašanje proizvoda već dogovoreno, razrađuješ implementaciju; ako je kod završen, proveravaš kvalitet i rezultat. To sprečava da rešavaš pogrešan problem veoma efikasno.',
],
 callouts: [
 {
 type: 'company-rule',
 title: 'Zlatno pravilo',
 content:
 'Dokumentacija i plan pre implementacije. AI output = draft dok se ne verifikuje. Ti si odgovoran za diff koji merge-uješ.',
 },
 ],
 },
 {
 id: 'workflow-diagram',
 title: 'Vizuelni tok — Idea do Analytics',
 paragraphs: [
 'Svaki projekat prolazi kroz sledeće faze. Neke su paralelne (npr. tech spec dok se product spec finalizuje), ali redosled ostaje logičan. Dijagram ispod nije ukras — to je mapa na koju se tim referiše kada neko pita „gde smo sada?“ ili „šta je sledeće?“.',
 'Faza Ideja je mesto gde se formuliše hipoteza: ko ima problem, koliko je problem bolan, da li vredi graditi rešenje. Bez jasne ideje, research postaje beskonačno širenje — gledaš sve i ne zaključiš ništa. Output je obično kratak IDEA_BRIEF.md sa problemom, ciljnom grupom i početnom hipotezom.',
 'Research i Spec su most između „mislimo da znamo“ i „spremni smo da gradimo“. Research donosi dokaze; spec pretvara dokaze u plan. Kod bez spec-a je kockanje — možeš napisati nešto što radi, ali ne mora biti ono što proizvod treba.',
 'PR faza nije formalnost. To je quality gate gde drugi pogled vidi ono što si ti prevideo — security rupe, edge case-ove, loše imenovanje, nedostajuće testove. Analytics posle release-a odgovara na pitanje „da li smo pogodili“ — ne „da li kod radi“, već „da li korisnici rade ono što očekujemo“.',
 'Iteracija zatvara krug. Podaci iz analitike i feedback iz pilot-a vraćaju se u backlog. Neki taskovi su bug fix-ovi, neki su nove feature ideje, neki su odbacivanje onoga što ne radi. Projekat se ne „završava“ launch-om — launch je početak učenja.',
 
   'Strelica između dve faze predstavlja uslov za predaju, ne samo hronološki red. Prelaz iz Research u Spec znači da postoje dovoljno pouzdani nalazi da se scope može braniti, dok prelaz iz PR u Release znači da su review i dogovorene provere zaista završeni.',
   'Dijagram pomaže i kada projekat zapne. Umesto opšteg osećaja da nema napretka, pitaj koji čvor nema potreban input: možda Decision nema dovoljno dokaza, Planning nema odobren scope ili Release nema operativnu proveru. Tako nejasan zastoj postaje konkretan problem.',
   'U praksi se često vraćaš jedan ili više koraka. Test može otkriti rupu u tech spec-u, a analytics pogrešnu product pretpostavku. Povratak nije kvar procesa; problem je jedino kada se promena desi tiho, bez ažuriranja dokumenta i očekivanja ljudi koji nastavljaju rad.',
],
 mermaid: `flowchart LR
 A[Ideja] --> B[Research]
 B --> C[Spec]
 C --> D[Kod]
 D --> E[PR]
 E --> F[Analytics]
 F --> G[Iteracija]
 G --> B`,
 },
 {
 id: 'phases-detail',
 title: 'Zašto svaka faza postoji',
 paragraphs: [
 'Tabela ispod sumira svaku fazu workflow-a — koristi je kao referencu kad planiraš svoj rad. „Tipičan output“ kolona nije opcioni — to je artefakt koji sledeća osoba ili sledeća faza očekuje od tebe. Ako nema output-a, faza nije završena.',
 'Ideja bez research-a je pretpostavka. Research bez spec-a je gomila notes bez akcije. Spec bez Linear breakdown-a je dokument koji niko ne implementira. Kod bez PR-a je rizik za main branch. Release bez analytics-a je launch u mraku.',
 'Product je vlasnik output-a u ranim fazama (IDEA_BRIEF, research report, PRODUCT_SPEC). Developer preuzima vlasništvo od TECH_SPEC nadalje za implementacioni deo. Oba učestvuju u analytics i iteraciji — product tumači podatke, dev instrumentira i fix-uje.',
 'Kad ne znaš u kojoj si fazi — pitaj u Slack sa kontekstom projekta. Pogrešna faza = pogrešan očekivani output (npr. pišeš kod dok spec nije approved). Founder review tačke mapiraju se na prelaze između faza — vidi sekciju Founder review u ovoj lekciji.',
 
   'Dobar output ima vlasnika, lokaciju i kriterijum kvaliteta. Research beleška bez izvora nije spremna za odluku, kao što branch bez testova i objašnjenja nije spreman za review. Sam naziv fajla ili status issue-a ne dokazuje da je sadržaj upotrebljiv.',
   'Input sledeće faze određuje koliko dubok prethodni output mora biti. Developeru nisu potrebne sve sirove research beleške, ali su mu potrebni scope, acceptance criteria i važne poslovne pretpostavke. Product-u posle release-a nije potreban svaki commit, već jasno ponašanje, ograničenja i eventi koji se mere.',
   'Česta greška je da se aktivnost poistoveti sa napretkom. Broj sastanaka, promptova ili commit-ova nije merilo ako odluka i dalje nije jasna. Napredak se vidi po smanjenoj neizvesnosti i artefaktu koji neko drugi može da koristi bez dodatnog usmenog prevođenja.',
   'Pre predaje uradi mali handoff test: otvori output kao da ga vidiš prvi put i pokušaj da odrediš sledeću akciju. Ako moraš da nagađaš šta je odobreno, šta je van scope-a ili kako se proverava uspeh, faza još nije završena.',
],
 table: {
 headers: ['Faza', 'Šta radimo', 'Zašto je bitna', 'Tipičan output'],
 rows: [
 [
 'Ideja',
 'Hipoteza, problem, prilika',
 'Bez jasne ideje research ide u sve strane',
 'IDEA_BRIEF.md',
 ],
 [
 'Research',
 'Tržište, konkurencija, korisnici',
 'Sprečava gradnju nečega što niko neće platiti',
 'Research report, competitor matrix',
 ],
 [
 'Spec',
 'Product + tech definicija',
 'Smanjuje rework — AI dobija bolji kontekst',
 'PRODUCT_SPEC.md, TECH_SPEC.md',
 ],
 [
 'Kod',
 'Implementacija po issue-ima',
 'Funkcionalan softver u tehnološkom stack-u',
 'Branch, commit-ovi, testovi',
 ],
 [
 'PR',
 'Review, diskusija, merge',
 'Quality gate pre produkcije',
 'Pull request + Linear link',
 ],
 [
 'Analytics',
 'Merenje, feedback, učenje',
 'Bez podataka ne znamo da li smo uspeli',
 'Event tracking, funnel, report',
 ],
 ],
 },
 },
 {
 id: 'full-lifecycle',
 title: 'Puni lifecycle dijagram',
 mermaid: `flowchart TD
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
 L --> F`,
 paragraphs: [
 'Nakon launch-a, nalazi iz analitike i feedback-a vraćaju se u backlog. Ciklus se ponavlja — to je normalan product development, ne „kraj projekta“. Mnogi ljudi očekuju da posle deploy-a „projekat završava“ — ovde deploy je checkpoint, ne finish line.',
 'Decision tačka posle research-a je kritična. Build, Reject ili Park — tri jasne opcije umesto beskonačnog „još malo istraživanja“. Park znači „možda kasnije, ne sada“; Reject znači „ne gradimo ovo“; Build znači „idemo u spec i planning“. Bez eksplicitne odluke, tim troši resurse na neodlučne ideje.',
 'Linear breakdown dolazi posle spec-a — ne pre. Issue-i se pišu kada znaš šta tačno gradiš, ne kada imaš samo osećaj. Svaki issue treba da bude reviewable jedinica: jasan scope, acceptance criteria, link ka spec-u. „Build backend“ nije issue — to je placeholder koji niko ne može da završi.',
 'Implementation + AI znači da developer koristi Cursor i agente za brzinu, ali diff ostaje ljudska odgovornost. Tests/QA i PR Review su obavezni koraci pre release-a. Security-sensitive kod, prvi značajan PR i release često imaju founder review — ne zato što founder voli da kontroliše, već zato što greška u tim tačkama košta mnogo.',
 'Petlja Learn → Planning → Development ponavlja se dok proizvod ne postigne product-market fit ili dok eksplicitno ne odlučimo da parkiramo. Svaka iteracija je manja i informisanija od prethodne — imaš podatke, ne samo pretpostavke.',
 
   'Reject i Park nisu isto. Reject beleži da dokazi trenutno govore protiv ideje, dok Park čuva potencijalnu vrednost uz jasan razlog zašto sada nije prioritet. U oba slučaja sačuvaj nalaze, jer ponavljanje istog research-a bez novih informacija samo troši energiju.',
   'Planning petlja treba da proizvodi male, proverljive jedinice rada. Kada analytics pokaže problem u funnel-u, sledeća iteracija ne mora biti novi veliki projekat; može biti precizna promena poruke, validacije ili jednog koraka toka, sa sopstvenom hipotezom i merenjem.',
   'Lifecycle ima dve vrste kvaliteta: kvalitet isporuke i kvalitet odluke. Testovi i review štite isporuku, dok research, spec i analytics štite odluku da gradimo pravu stvar. Odličan kod ne može nadoknaditi pogrešan problem, niti dobra ideja može nadoknaditi nebezbednu implementaciju.',
],
 },
 {
 id: 'founder-checkpoints',
 title: 'Founder review tačke',
 paragraphs: [
 'Founderi review-uju kritične odluke — ne svaki commit, već tačke gde greška košta mnogo. Cilj nije micromanagement, već zaštita od skupe greške na početku faze. Jedna pogrešna arhitekturna odluka ili pogrešan pricing model može koštati mnogo rework-a — founder review hvata to pre nego što uđe u kod.',
 'Product strana: research plan (da li istražujemo pravo pitanje?), zaključak research-a (build/reject/park), product spec (šta gradimo i zašto), pricing (ako je relevantno), analytics plan (šta merimo posle launch-a). Dev strana: tech plan, schema dizajn (ako nije trivijalna), prvi značajan PR (da li pattern odgovara stack-u), security-sensitive kod, release checklist.',
 'Review nije „daj founder-u da odobri svaku rečenicu“. Pripremi konkretan artefakt — MD fajl, Linear link, PR — i postavi jasno pitanje: „Da li ovo ide u pravom smeru pre nego što nastavim?“ Founder preferira kratke, fokusirane review zahteve, ne dump od 50 strana bez strukture.',
 'Ako nisi siguran da li nešto treba founder review — pitaj. Bolje jedna Slack poruka pre mnogo rada u pogrešnom smeru. Tipični signali da treba review: menja se scope projekta, uvodi se nova tehnologija, dira se auth/payments/PII, prvi put radiš nešto što niko u timu nije radio ranije.',
 'Posle founder review-a, dokumentuj feedback u MD ili Linear komentaru — ne samo u glavi. „Founder je rekao da promenimo pristup“ bez detalja je recept za ponavljanje iste greške. Ako review menja spec, ažuriraj spec fajl pre nego što developer nastavi implementaciju.',
 
   'Review je najkorisniji dok još postoje realne opcije. Ako tražiš mišljenje tek kada je veliki deo implementacije gotov, razgovor postaje skup i defanzivan. Rani pregled skice, rizika i otvorenih odluka omogućava promenu pravca bez bacanja mnogo rada.',
   'Dobar zahtev za review odvaja činjenice od odluka. Navedi šta je potvrđeno, šta pretpostavljaš i između kojih opcija biraš. Reviewer tada ne mora prvo da rekonstruiše problem, već može da proceni trade-off i ukaže na rizik koji nedostaje.',
   'Nije svaki feedback obavezna promena istog tipa. Neki komentar otkriva blocker, neki traži dodatni dokaz, a neki je samo predlog. Zapiši zaključak i vlasnika sledeće akcije kako se razgovor ne bi završio sa nekoliko različitih tumačenja.',
],
 callouts: [
 {
 type: 'tip',
 title: 'Kada tražiti review',
 content:
 'Ako nisi siguran da li nešto treba founder review — pitaj. Bolje ranije nego posle mnogo rada u pogrešnom smeru.',
 },
 ],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
 paragraphs: [
 'Ovaj kviz je opcioni — koristi ga da proveriš razumevanje workflow-a pre nego što nastaviš na sledeće lekcije. Nije test za ocenu; niko ne vidi rezultat osim tebe u browseru.',
 'Pročitaj svako pitanje pa sve opcije pre nego što izabereš. Pogrešan odgovor nije problem — pročitaj explanation ispod pitanja i vrati se u sekciju lekcije koja pokriva tu temu.',
 'Ako si pogodio/la sve iz prvog puta, probaj da nacrtaš workflow iz glave (practical task) pre nego što klikneš dalje. Ako si pogrešio/la više od jednog — ponovo pročitaj sekcije Pregled workflow-a i Zašto svaka faza postoji.',
 'Posle kviza uradi practical task „Nacrtaj workflow“ — to je važniji dokaz razumevanja od kviza sa multiple choice pitanjima.',
 
],
 },
 ],
 quiz: [
 {
 question: 'Koja faza dolazi PRE pisanja koda?',
 options: ['PR Review', 'Product Spec', 'Analytics', 'Release'],
 correctIndex: 1,
 explanation:
 'Product spec (i tech spec) definišu šta gradimo pre implementacije.',
 },
 {
 question: 'Šta se dešava posle Release faze?',
 options: [
 'Projekat se završava zauvek',
 'Analytics + feedback vode u sledeću iteraciju',
 'Samo developer radi dalje',
 'Research se preskače',
 ],
 correctIndex: 1,
 explanation:
 'Posle launch-a merimo, učimo i iteriramo — analytics vraća signale u backlog.',
 },
 {
 question: 'Ko je odgovoran za AI output koji merge-uješ u repo?',
 options: ['Cursor', 'Founder', 'Ti', 'GitHub'],
 correctIndex: 2,
 explanation:
 'AI ubrzava rad, ali ti si odgovoran za verifikaciju i kvalitet diff-a.',
 },
 ],
 practicalTask: {
 title: 'Nacrtaj workflow',
 description:
 'Na papiru ili u Markdown fajlu nacrtaj 7 faza (Ideja → Research → Spec → Kod → PR → Analytics → Iteracija) i napiši jednu rečenicu šta TI radiš u svakoj fazi, u zavisnosti od svoje pozicije (Product/Marketing ili Developer).',
 },
 },
 {
 slug: 'welcome',
 track: 'shared',
 title: 'Dobrodošli',
 outcome:
 'Znaš kako da koristiš ovaj portal, šta se od tebe očekuje i kako da tražiš pomoć kada zaglaviš.',
 difficulty: 'beginner',
 whyMatters: [
 'Bez jasnih očekivanja gubiš vreme ili čekaš da ti sve kažu — proaktivnost je ključna.',
 'Portal je tvoj primarni izvor istine za onboarding — ne računaj na „nekad ću te naučiti usmeno“.',
 'Dobra komunikacija od na početku postavlja ton za ceo tim.',
'Redovna praksa i praktični zadaci grade temelj pre rada na stvarnom projektu.',
 ],
 sections: [
 {
 id: 'portal-usage',
 title: 'Kako koristiti portal',
 paragraphs: [
 '**Napomena:** Većina teksta na ovom portalu je AI-generisan overview — nije bukvalni plan rada. Stvarni projekti i tempo se dogovaraju uživo. Koristi ovo da se brže uputiš u način rada i alate, ne da porediš svaku rečenicu sa realnostom. Ako nešto ne štima — pitaj, to je OK. D:D',
 'Ovaj onboarding portal vodi te kroz zajedničke osnove (shared track) i track za tvoju ulogu: Product/Marketing ili Developer. Sadržaj je prilagođen našem stack-u i workflow-u, ali život na projektu uvek ima svoje izmene.',
 'Sidebar levo je tvoja mapa. Grupe su organizovane po temama: Zajedničke osnove, AI alati, komunikacija, pa tvoj specijalizovani track. Klik na lekciju otvara sadržaj; progress bar na vrhu pokazuje koliko si prošao kroz trenutni track. Progress se čuva lokalno u browseru (localStorage) — ne na GitHub-u ili Linear-u — pa ako promeniš browser ili obrišeš cache, moraćeš ponovo da označavaš pročitano.',
 'Svaka lekcija ima strukturiran sadržaj: naslov, sekcije sa tekstom, tabele, code block-ove, Mermaid dijagrame, callout box-ove (tip, warning, company-rule), linkove ka spoljnim resursima i ponekad video embed. Mnoge lekcije imaju kviz na kraju — opcioni, ali koristan za self-check. Skoro uvek postoji praktičan zadatak (practical task) koji te tera da primeniš ono što si pročitao/la.',
 'Preporučen tok: pročitaj lekciju od početka do kraja, ne skroluj samo naslove. Za duže lekcije, pravi beleške u ličnom `onboarding-notes.md` — šta ti je bilo novo, šta nije jasno, šta ćeš primeniti sutra. Uradi practical task pre nego što označiš lekciju kao završenu. Practical task nije opcioni deo onboarding-a — to je dokaz da razumeš, ne samo da si pročitao/la.',
 'Redosled lekcija u shared sekciji je namerno postavljen. Počni od „Kako radimo“ — razumećeš ceo workflow pre alata. Zatim „Dobrodošli“ (ova lekcija), pa „Kompanija i stack“, Mac osnove, setup radne stanice, bezbednost. Tek posle toga Slack, Linear, Git, dokumentacija, product lifecycle, pa AI lekcije. Preskakanje osnova vodi u „znam Cursor ali ne znam zašto PR postoji“ situaciju.',
 'Portal se ažurira — verzija u footer-u ili changelog-u (ako postoji) pokazuje da li ima novih lekcija. Ako nešto u lekciji deluje zastarelo (npr. stara verzija alata), pitaj u Slack sa linkom na lekciju — to pomaže i tebi i timu da održimo academy tačnom. Typos i predlozi za poboljšanje su dobrodošli u thread, ne u DM founder-u bez konteksta.',
 'Keyboard navigacija: možeš koristiti browser back/forward između lekcija ako si ih već posetio/la. Bookmark-uj portal u Chrome-u. Na mobilnom portal radi, ali practical task-ovi (terminal, Cursor) zahtevaju Mac — planiraj učenje za radnu stanicu, ne za telefon.',
 ],
 callouts: [
 {
 type: 'tip',
 content:
 'Ako nešto nije jasno u lekciji — pitaj u Slack thread-u sa linkom na lekciju. To pomaže i drugima koji će imati isto pitanje.',
 },
 ],
 },
 {
 id: 'expectations',
 title: 'Šta ti generalno pomaže',
 paragraphs: [
 'Nema univerzalnog kalendara „prvo ovo, pa zatim ono“ — projekti i tempo se menjaju. Ovde su stvari koje od tvoje pozicije obično pomažu, ne rokovi koje moraš ispuniti.',
 'Učenje: prođi lekcije u razumnom tempu (npr. 1–2 dnevno ako imaš vreme), uradi practical task kad možeš — to je praksa, ne test.',
 'Kad ne znaš: istraži malo (docs, AI, error poruka), pa pitaj u Slack thread-u sa kontekstom. Ne moraš imati savršen format poruke — bitno je da napišeš šta radiš, šta ne radi i šta si već probao.',
 'AI (Cursor, ChatGPT, Claude…): koristi svakodnevno za brzinu, ali proveri output pre nego što ga tretiraš kao istinu ili merge-uješ kod.',
 'Dokumentovanje: korisno je zapisati odluke i nalaze u MD ili Linear-u da drugi (i ti sutra) ne moraju da pitaju isto ponovo.',
 'Greške su normalne dok učiš. Bitno je da ih priznaš i popraviš — ne da se kriješ ili ponavljaš istu bez beleške.',
 
   'Proaktivnost ne znači da sve rešavaš sam. Znači da prepoznaš nejasnoću, prikupiš osnovni kontekst i učiniš sledeći korak vidljivim. Ponekad je najbolja proaktivna akcija rano pitanje, naročito kada odluka menja scope, pristup podacima ili bezbednost.',
   'Kvalitet rada se ne meri time koliko brzo nešto označiš kao završeno. Pouzdaniji signal je da druga osoba može da razume rezultat, proveri ga i nastavi bez vraćanja na početak. Zato su kratka beleška, link ka izvoru i jasna provera deo rada, a ne dodatak.',
],
 table: {
 headers: ['Očekujemo', 'Ne očekujemo'],
 rows: [
 [
 'Proaktivnost — pitaš, istražuješ, dokumentuješ',
 'Da čekaš da ti svaki korak kažu',
 ],
 [
'Redovno učenje uz praktične zadatke',
 'Da preskočiš osnove i odmah „radiš pravi projekat“',
 ],
 [
 'Pitanje u Slack thread-u kad zaglaviš',
 '„Ne radi“ bez ikakvog konteksta',
 ],
 [
 'Verifikaciju AI output-a pre nego što ga prihvatiš',
 '„Cursor je napravio, valjda radi“',
 ],
 [
 'Dokumentovanje odluka i nalaza',
 'Sve u glavi ili samo u AI chat history',
 ],
 ],
 },
 },
 {
 id: 'getting-help',
 title: 'Kada i kako tražiti pomoć',
 paragraphs: [
'Zaglavio si? To je normalno — posebno na početku. Prvo pročitaj error poruku do kraja, jer često kaže tačno šta nedostaje: permission, port ili typo u env varijabli. Zatim proveri zvaničnu dokumentaciju alata ili biblioteke, pre nasumičnog blog posta.',
'Odvoji fokusiran pokušaj za debug i beleži šta si probao/la. Restart servisa, provera env fajla, `git status` ili ponovna instalacija dependency-ja imaju smisla samo kada znaš koju hipotezu proveravaš. AI može da predloži sledeće hipoteze ako mu pošalješ redigovan error i relevantan kontekst.',
'Ne pitaj na prvi znak greške bez čitanja, ali nemoj ni vrteti iste komande kada više ne dobijaš novu informaciju. Tada napiši prirodnu poruku sa taskom, očekivanim i stvarnim rezultatom, pokušajima i konkretnim pitanjem. Cilj je zajedničko rešavanje, ne savršena forma.',
 'Kanali: `#general` za predstavljanja i opšte stvari. `#product` za research, spec, pricing, analytics. `#engineering` za kod, PR, deploy, setup probleme. `#sales-marketing` za klijente i outreach. `#random` za ne-work. Projektni kanali `#project-<ime>` kada radiš na konkretnom projektu — tamo ide većina dnevne komunikacije za taj projekat.',
 'Uvek koristi thread na postojeću poruku kad nastavljaš tu temu. Reply u main kanalu gura stare poruke i gubi kontekst. `@channel` i `@here` samo za stvarno urgentno (production down, security incident) — inače kršiš fokus celog tima. `@ime` za jednu osobu kad eksplicitno treba njena pažnja.',
 'DM founder-u ili iskusnijem kolegi: OK za osetljive teme ili kad ne znaš koji kanal. Ali za tehnički blocker, prvo `#engineering` thread sa punim kontekstom — drugi u timu mogu pomoći brže i uče iz tvog pitanja. Kad dobiješ pomoć, javi šta je rešilo problem — zatvara loop i pomaže sledećem nekome u timu.',
'Mentorstvo ti daje prostor da pitaš i proveriš razumevanje. Donesi kontekst umesto praznog pitanja: „Probao/la sam X i Y, error je Z; da li ovo više liči na SSH key ili repo permissions?“ omogućava mnogo korisniji razgovor od opšteg „pokaži mi Git“.',
    'Kada dobiješ odgovor, proveri rešenje umesto da samo izvršiš predloženu komandu. Zapiši šta je bio uzrok i koji signal je potvrdio popravku. Tako pomoć postaje znanje koje možeš ponovo da primeniš, a ne jednokratno gašenje simptoma.',
],
 links: [
 {
 label: 'Slack Help Center',
 url: 'https://slack.com/help',
 },
 ],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
 paragraphs: [
 'Opcioni kviz na kraju ove lekcije proverava da li razumeš kako portal funkcioniše, gde se čuva progress i kako tražiti pomoć. Koristi ga posle što si pročitao/la sekcije Portal, Očekivanja i Pomoć.',
 'Pitanja su namerno praktična — odgovori koje ćeš koristiti svaki dan (localStorage progress, blocker protokol pre eskalacije). Ako nisi siguran/na, vrati se u odgovarajuću sekciju umesto da pogađaš.',
 'Kviz ne zamenjuje practical task „Predstavljanje u Slack-u“ — oba su deo onboarding-a. Kviz = self-check; practical task = stvarna akcija u timskom alatu.',
 'Možeš ponoviti kviz koliko puta želiš — nema limita. Cilj je razumevanje, ne brzina.',
 
],
 },
 ],
 quiz: [
 {
 question: 'Gde se čuva tvoj progress kroz lekcije?',
 options: [
 'Na GitHub-u',
 'U Linear-u',
 'Lokalno u browseru',
 'U Slack-u',
 ],
 correctIndex: 2,
 explanation: 'Progress se čuva u localStorage browsera na ovom portalu.',
 },
 {
 question: 'Šta treba uraditi PRE nego što eskaliraš blocker?',
 options: [
 'Odmah pingovati founder-a',
 'Pročitati error, docs, razuman debug, AI hipoteze',
 'Prebaciti se na drugi task bez objašnjenja',
 'Obrisati kod i početi ispočetka',
 ],
 correctIndex: 1,
 explanation:
 'Protokol za blokere zahteva da prvo pokušaš razumno rešenje — eskalacija dolazi sa kontekstom.',
 },
 ],
 practicalTask: {
 title: 'Predstavljanje u Slack-u',
 description:
 'U kanalu `#general` napiši kratko predstavljanje (ime, pozicija, odakle dolaziš, jedna stvar koju želiš da naučiš tokom rada). Koristi thread ako neko odgovori — ne reply u main kanalu.',
 },
 },
 {
 slug: 'company',
 track: 'shared',
 title: 'Kompanija i stack',
 outcome:
 'Razumeš naš tehnološki stack, MVC arhitekturu i kako Rad uz pomoć AI funkcioniše u praksi.',
 difficulty: 'beginner',
 whyMatters: [
 ' mora razumeti „kako mi stancamo projekte“ pre nego što uči pojedinačne toolove.',
 'Stack konvencije (Tailwind, ne inline styles; Sequelize/Doctrine; ne Next.js u fazi 1) sprečavaju haos u kodu.',
 'MVC pattern je osnova oba backenda — AI često generiše debeo controller; mi to eksplicitno odbijamo.',
 'Rad uz AI ≠ rad bez ljudske provere — razlika određuje kvalitet i bezbednost isporuke.',
 ],
 sections: [
 {
 id: 'workflow-md',
 title: 'Workflow: dokumentacija pre koda',
 paragraphs: [
 'Naš standardni tok: MD dokumentacija → Plan → Verifikacija (founder) → Linear breakdown → AI implementacija → Test → Samopregled → PR → Senior review → Release → Analytics → Feedback → Iteracija. Svaki korak ima svrhu — preskakanje bilo kog koraka stvara dug koji se plaća kasnije sa kamatom.',
 'Dokumentacija nije „extra posao“ za ljude u timu da im damo domaći. Ona je input za AI agente u Cursor-u — bolji MD u repo-u znači bolji codegen. Istovremeno, docs su acceptance criteria za developera i audit trail za tim: zašto smo doneli odluku X u martu?',
 'Plan faza može biti kratak bullet list u TECH_SPEC ili PRODUCT_SPEC — ne mora biti roman. Ali mora odgovoriti: šta gradimo, šta ne gradimo (out of scope), kako znamo da je gotovo. Founder verifikacija na planu je jeftinija od review-a 2000 linija pogrešnog koda.',
 'Linear breakdown pretvara spec u izvršive issue-e. AI implementacija znači da developer koristi Agent mode sa jasnim planom — ne „napravi mi ceo backend“. Test i samopregled su obavezni pre PR-a: lint, unit testovi gde postoje, manual smoke. PR je predlog merge-a, ne formalnost.',
 'Release nije samo `git push`. Deploy, smoke test na staging/prod, provera da analytics eventi rade — to je deo release-a. Feedback loop vraća product i dev u planning. ovde „gotov feature“ znači „live i merimo“, ne samo „merged u main“.',
 
   'Dokument pre koda treba da bude proporcionalan riziku. Mala promena može imati nekoliko jasnih stavki, dok auth, plaćanja ili promena šeme traže dublji plan. Cilj nije broj stranica, već da važne odluke budu vidljive pre nego što postanu skupe za promenu.',
   'Verzionisanje dokumentacije omogućava da se odluka menja kontrolisano. Kada PR promeni ponašanje proizvoda, odgovarajući spec ili README treba da se promeni zajedno sa kodom. U suprotnom nastaju dve istine: ono što piše i ono što sistem stvarno radi.',
   'AI posebno koristi eksplicitne granice. Ako dokument kaže samo šta treba dodati, model će često popuniti praznine svojim pretpostavkama. Out of scope, postojeći pattern, bezbednosna ograničenja i način testiranja su kontekst koji sprečava nepotrebne izmene.',
],
 callouts: [
 {
 type: 'company-rule',
 content:
 'Ako odluka važi i kasnije — ne u glavi, ne samo u AI chat history. U MD fajl ili Linear.',
 },
 ],
 },
 {
 id: 'stack-table',
 title: 'Tehnološki stack',
 paragraphs: [
 'Tim koristi definisan stack da bi tim radio konzistentno — manje „kod mene radi“, više predvidljivih PR-ova. ne bira tehnologije po ukusu; uči postojeći stack i predlaže promene kroz ADR (Architecture Decision Record) ako ima jak razlog.',
 'Backend A (Node.js + Express + TypeScript) je primarni put za nove projekte gde tim već ima Node iskustvo. Backend B (PHP + Symfony) pokriva postojeće codebase-ove i enterprise klijente gde Symfony već postoji. Oba prate isti MVC/layered mentalni model — razlika je u sintaksi i ekosistemu, ne u principima.',
 'Frontend: React sa Vite bundler-om, TypeScript obavezan. Ne koristimo Next.js u fazi 1 novih projekata — dodaje kompleksnost (SSR, routing konvencije) koja često nije potrebna za MVP SaaS sa odvojenim API-jem. CSS isključivo preko Tailwind utility klasa — bez inline `style={{}}` u komponentama.',
 'Baza: MySQL je default za relacione podatke; MongoDB samo kad use case zaista traži dokument model (npr. visoko fleksibilni event log). ORM: Sequelize na Node strani, Doctrine na Symfony — oba sa Repository pattern-om, ne raw SQL u controller-ima.',
 'Operativni alati: Linear za PM, Slack za komunikaciju, GitHub za kod, Cursor za AI-assisted dev, PostHog (predlog) za product analytics. Redis za cache, session i queue — ne „možda kasnije“, već deo standardnog local dev setup-a za većinu projekata.',
 
   'Standardni stack nije zabrana razmišljanja, već podrazumevana odluka koja smanjuje broj promenljivih. Kada svi znaju kako se pokreće servis, gde živi business logika i kako se pišu stilovi, review se bavi stvarnim ponašanjem umesto raspravom o osnovnoj strukturi.',
   'Nova tehnologija ima skrivenu cenu: setup, monitoring, security update-e, debugging i znanje potrebno za održavanje. Predlog je jači kada poredi korist sa tim troškovima i objašnjava zašto postojeći alat ne može razumno da reši problem.',
   'Stack čitaj po slojevima, ne kao spisak brendova. React rešava UI, Express ili Symfony HTTP i aplikacionu granicu, ORM mapira podatke, MySQL ih trajno čuva, a Redis rešava kratkotrajno stanje i brze pristupe. Mešanje tih odgovornosti stvara teško održiv sistem.',
],
 table: {
 headers: ['Sloj', 'Tehnologije', 'Napomena'],
 rows: [
 ['Backend A', 'Node.js, Express, TypeScript', 'Primarni za nove Node projekte'],
 ['Backend B', 'PHP, Symfony', 'Postojeći i enterprise path'],
 ['Frontend', 'React (Vite), TypeScript', 'Ne Next.js u fazi 1'],
 ['CSS', 'Tailwind CSS', 'Ne inline styles'],
 ['Baza', 'MySQL (default), MongoDB', 'Mongo po use case-u'],
 ['ORM', 'Sequelize (Node), Doctrine (Symfony)', 'Repository pattern'],
 ['Cache', 'Redis', 'Sessions, cache, queues'],
 ['Docs', 'Markdown u repo-u', 'Jedan izvor istine'],
 ['PM', 'Linear', 'Issues, projects, cycles'],
 ['Komunikacija', 'Slack', 'Thread, jasan opis problema'],
 ['Kod', 'GitHub', 'PR review obavezan'],
 ['AI', 'Cursor (primarni), Claude (sekundarni)', 'Verifikacija obavezna'],
 ['Analytics', 'PostHog (predlog)', 'Event tracking plan'],
 ],
 },
 links: [
 { label: 'React dokumentacija', url: 'https://react.dev/' },
 { label: 'Express', url: 'https://expressjs.com/' },
 { label: 'Symfony', url: 'https://symfony.com/doc/current/index.html' },
 { label: 'Tailwind CSS', url: 'https://tailwindcss.com/docs' },
 ],
 },
 {
 id: 'mvc-architecture',
 title: 'MVC arhitektura (oba backenda)',
 paragraphs: [
 'Koristimo layered arhitekturu sa jasnom separacijom odgovornosti — isti mentalni model na Node i Symfony projektima. Route (ili Symfony routing + controller entry) prima HTTP request. Controller validira input, mapira DTO, poziva service, formatira HTTP response. Controller ne sme da sadrži business logiku niti SQL.',
 'Service sloj sadrži business logiku: pravila, orchestration, pozivi ka više repository-ja, transakcije. Repository apstrahuje pristup bazi — jedan entitet ili agregat po repository klasi. Testovi business logike ciljaju service sloj sa mock repository-jima, ne celu aplikaciju kroz HTTP.',
 'Redis ulazi u dijagram kad cache-ujemo, držimo session ili queue job-ove — service sloj poziva Redis client, ne controller direktno. Frontend React komponente ne zovu bazu — uvek kroz API. Marketing ne piše service kod, ali treba da razume dijagram kad čita TECH_SPEC.',
 'AI često generiše „debeo controller“ — sve u jednoj funkciji od validacije do SQL-a. To je anti-pattern ovde. Code review će tražiti refaktor u Service + Repository pre merge-a. Ako vidiš da Agent napravi fat controller, zaustavi se i refaktoruj pre nego što nastaviš feature.',
 'Folder struktura u repo-u obično prati slojeve: `routes/`, `controllers/`, `services/`, `repositories/`, `models/` ili `entities/`. README i TECH_SPEC objašnjavaju gde šta ide za konkretan projekat — uvek proveri postojeći repo pre nego što dodaš novi pattern.',
 
   'Tanak controller je lak za čitanje jer prevodi HTTP svet u poziv aplikacije: uzme parametre, pozove odgovarajući use case i vrati status i body. Ako controller odlučuje o cenama, permisijama ili transakcijama, ista pravila će se uskoro duplirati u drugom endpoint-u.',
   'Service nije mesto za svu preostalu logiku bez reda. Dobar service opisuje poslovnu radnju i orkestrira zavisnosti, dok male čiste funkcije mogu čuvati izračunavanja i pravila. Repository, sa druge strane, treba da govori jezikom podataka i upita, ne HTTP statusa.',
   'Arhitekturu proveravaj kroz promenu. Ako novi način pozivanja iste operacije, na primer queue handler umesto HTTP rute, zahteva kopiranje poslovne logike iz controllera, granice su loše postavljene. Dobro izdvojen service može da koristi više entry point-a.',
],
 mermaid: `flowchart TD
 R[Route] --> C[Controller]
 C --> S[Service]
 S --> Rep[Repository]
 Rep --> DB[(MySQL)]
 S --> Redis[(Redis)]`,
 callouts: [
 {
 type: 'ai-trap',
 title: 'Česta AI greška',
 content:
 'AI često generiše „debeo controller“ sa SQL upitima i business logikom unutra. U našem stack-u to je anti-pattern — refaktoruj u Service + Repository.',
 },
 ],
 },
 {
 id: 'ai-assisted',
 title: 'Rad uz pomoć AI',
 paragraphs: [
 'AI ubrzava research, pisanje spec-a, generisanje koda, testova i dokumentacije — to je eksplicitno očekivano ne „varanje“. Ali svaki output prolazi kroz ljudsku verifikaciju: čitanje diff-a liniju po liniju, manual test happy path i edge case, security check (auth, input validation, secrets), founder review na kritičnim tačkama.',
 'Product koristi AI za competitor scan, draft interview pitanja, strukturiranje spec-a — ali ne prihvata AI-generated market size bez primary source. Developer koristi AI za boilerplate, test skeleton, refaktor — ali pokreće testove i proverava API docs pre nego što veruje signature.',
 'loš stav: „Cursor je napravio, valjda radi.“ Zahtevani stav: „AI ubrzao implementaciju; ja sam proverio diff, pokrenuo testove i odgovoran sam za merge.“ Ovo nije pedantnost — leaked secret ili pogrešan auth check iz AI koda je realan rizik.',
 'Rules u `.cursor/rules` i Skills u projektu daju AI-u persistent guidance o stack konvencijama — manje ponavljanja „koristi Tailwind, ne inline styles“. treba da pročita postojeće rules u repo-u pre prvog Agent prompt-a na tom projektu.',
 'Rad uz AI ne znači rad bez učenja. Ako ne razumeš diff, ne merge-uj — pitaj u PR review ili Chat-u dok ne razumeš. Cilj je da vremenom razumeš kod koji pišeš (sa AI pomoći) bolje nego da si ga prepisivao/la bez razumevanja.',
 
   'Najveća vrednost AI-a nije samo generisanje teksta, već brzo istraživanje opcija. Možeš tražiti nekoliko pristupa, trade-off-e i test slučajeve pre izmene. Ipak, izbor mora da se osloni na stvarni repo, aktuelnu dokumentaciju i ograničenja proizvoda.',
   'Pregled AI diff-a počinje pitanjem šta se promenilo van traženog scope-a. Model često usput preimenuje, formatira ili uvodi novu apstrakciju. Takve promene povećavaju review površinu i mogu sakriti grešku, pa ih ukloni ili odvoji ako nemaju jasan razlog.',
   'Dobar AI workflow ostavlja dokaze: plan koji odgovara zadatku, mali diff, izvršene provere i objašnjenje odluka. Samouveren ton odgovora nije dokaz. Ako output ne možeš da odbraniš bez pozivanja na model, još nije spreman za predaju.',
],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri razumevanje stack-a i arhitekture.',
],
 },
 ],
 quiz: [
 {
 question: 'Gde treba da živi business logika u našoj arhitekturi?',
 options: ['Controller', 'Service', 'Route', 'React komponenta'],
 correctIndex: 1,
 explanation:
 'Service sloj sadrži business logiku; Controller je tanak HTTP boundary.',
 },
 {
 question: 'Koji CSS pristup koristimo u fazi 1?',
 options: ['Inline styles', 'CSS Modules', 'Tailwind CSS', 'Styled Components'],
 correctIndex: 2,
 explanation: 'Tailwind CSS je primarni pristup — ne inline styles.',
 },
 {
 question: 'Šta znači „Rad uz pomoć AI“?',
 options: [
 'AI radi sve bez review-a',
 'AI ubrzava rad, ali čovek verifikuje output',
 'AI se koristi samo za dokumentaciju',
 'AI zamenjuje Git',
 ],
 correctIndex: 1,
 explanation:
 'AI je multiplikator — odgovornost za kvalitet ostaje na čoveku.',
 },
 ],
 practicalTask: {
 title: 'Pregled GitHub repo-a',
 description:
 'Kada dobiješ pristup company GitHub organizaciji, pregledaj jedan repozitorijum i napiši 3 opsažna zapažanja o strukturi foldera (npr. gde su docs/, client/, server/, .cursor/). Pošalji u Slack thread ili sačuvaj u onboarding notes.',
 },
 },
 {
 slug: 'mac-basics',
 track: 'shared',
 title: 'Mac osnove',
 outcome:
 'Možeš da navigiraš macOS, koristiš Terminal za osnovne operacije i instaliraš alate preko Homebrew-a.',
 difficulty: 'beginner',
 whyMatters: [
 'Oba nekoga u timu dobijaju Mac (M1 16GB) — Developer bez terminala ne može raditi; marketing mora bar navigirati sistem.',
 'M1 16GB je dovoljno za naš rad — AI inference je remote; lokalno pokretanje Node/PHP/MySQL/Redis je razumno.',
 'Razumevanje putanja (`~`, `/Users/...`) je osnova za Git, env fajlove i skripte.',
 'Homebrew je standardni način instalacije dev alata na Mac-u.',
 ],
 sections: [
 {
 id: 'mac-intro',
 title: 'macOS za početnike',
 paragraphs: [
 'Mac koristiš svakodnevno za rad ovde — developer i marketing dobijaju MacBook (M1, 16GB RAM). To je dovoljno za naš rad: AI inference je pretežno remote (Cursor cloud modeli), lokalno pokrećeš Node, PHP, MySQL, Redis bez problema. Ne očekuj gaming performanse, ali očekuj stabilan dev dan.',
 'Finder je file manager — ekvivalent Explorer-a na Windows-u. Sidebar: Favorites (Desktop, Documents, Downloads), Locations (Macintosh HD, network). List vs Column vs Icon view — Column view je koristan za brzo navigiranje dubokih foldera. Cmd+Shift+G u Finder-u otvara „Go to folder“ — korisno za `/usr/local` ili project path.',
 'Spotlight (Cmd+Space) je superpower — app-ovi, fajlovi, System Settings stavke, kalkulator, konverzija valuta. Ako ne znaš gde je nešta u System Settings, Spotlight je brži od kliktanja. Alfred ili Raycast su opcioni upgrade-i — nisu obavezni za onboarding.',
 'System Settings (ranije System Preferences): Wi-Fi, Bluetooth, Displays, Trackpad, Keyboard, Privacy & Security, Software Update. Privacy & Security je kritičan — tu dozvoljavaš app-ovima pristup disk-u, mikrofonu, Full Disk Access za neke dev alate. Software Update drži macOS patch-ovan — security update-i nisu opcioni.',
 'Mission Control i Spaces: više virtual desktop-a — npr. Desktop 1 za browser/docs, Desktop 2 za Cursor, Desktop 3 za Slack. Tri prsta swipe gore na trackpad-u otvara Mission Control. Organizacija smanjuje mental clutter — sa 40 otvorenih tab-ova u jednom desktop-u je sporiji, ne brži.',
 'Trackpad gestovi: scroll dva prsta, right-click dva prsta (ili Control+click), pinch zoom. External miš radi isto — mnogi developeri preferiraju miš za precizniji cursor. External monitor je dobrodošan za Cursor + browser istovremeno — nije obavezan odmah.',
 
   'Na macOS-u zatvaranje prozora crvenim dugmetom često ne gasi aplikaciju. Tačka ispod ikone u Dock-u pokazuje da proces i dalje radi, dok Cmd+Q zaista zatvara aplikaciju. Ova razlika je korisna kada restartuješ alat koji se zaglavio ili drži port.',
   'Nauči razliku između Finder lokacije i stvarne putanje. Folder prikazan kao Documents obično je unutar tvog home direktorijuma, a skriveni fajlovi poput `.env` ili `.git` nisu uvek vidljivi. Cmd+Shift+. u Finder-u privremeno prikazuje skrivene stavke, ali ih ne menjaj bez razloga.',
],
 table: {
 headers: ['Prečica / dugme', 'Šta znači', 'Kada koristiš'],
 rows: [
 ['Cmd (⌘)', 'Command — glavna prečica', 'Kopiranje, čuvanje, pretraga, prebacivanje app-ova'],
 ['Cmd + Space', 'Spotlight', 'Pronađi app, fajl ili postavku za sekundu'],
 ['Cmd + Tab', 'Prebacivanje app-ova', 'Brzo skoči između otvorenih programa'],
 ['Cmd + Q', 'Zatvori app potpuno', 'Ne samo X na prozoru — app i dalje radi u pozadini bez ovoga'],
 ['Cmd + W', 'Zatvori prozor / tab', 'Zatvara trenutni tab u browseru ili prozor u app-u'],
 ['Cmd + C / V / X', 'Kopiraj / nalepi / iseci', 'Standardno — radi u skoro svim app-ovima'],
 ['Cmd + Z', 'Undo — poništi poslednju akciju', 'U editorima, Notes, Mail...'],
 ['Cmd + Shift + 3', 'Screenshot celog ekrana', 'Slika ide na Desktop'],
 ['Cmd + Shift + 4', 'Screenshot dela ekrana', 'Prevuci mišem region koji želiš'],
 ['Cmd + Option + Esc', 'Force Quit', 'Kad se app zaglavi i ne reaguje'],
 ],
 },
 links: [
 {
 label: 'Apple Mac User Guide',
 url: 'https://support.apple.com/guide/mac-help/welcome/mac',
 },
 ],
 },
 {
 id: 'mac-install-apps',
 title: 'Instalacija aplikacija — lakše nego što misliš',
 paragraphs: [
 'Instalacija na Mac-u je u praksi mnogo jednostavnija nego na Windows-u za većinu dev alata. Nema „next, next, finish“ wizard-a u svakom slučaju — često je dovoljno prevući ikonicu u Applications folder ili pokrenuti jednu Homebrew komandu u terminalu.',
 'App Store je najbezbedniji put za poznate app-ove: Slack, 1Password, Xcode Command Line Tools (ponekad). Apple verifikuje app-ove — manji rizik od malware-a. Ograničenje: neki dev alati nisu na App Store-u — onda idu preko brew ili zvaničnog .dmg sa developera.',
 'Sa developera sajta: obično .dmg fajl. Dupli klik → prozor sa app ikonom i Applications folderom → prevuci app u Applications → ejektuj .dmg (desni klik Eject). Prvi put kad otvoriš app sa interneta, Gatekeeper pita da potvrdiš — System Settings → Privacy & Security → „Open Anyway“ ako si siguran u izvor.',
 'Terminal / Homebrew put: `brew install git`, `brew install --cask cursor` itd. Dev alati su često samo CLI — nema GUI installer-a. Ovo je normalno. Ako ne znaš tačnu komandu — pitaj AI „How to install X on Mac M1 with Homebrew?“ i prati zvanični brew formula link.',
 'Najbolji savet za početak: ne pamti sve instalacije. Pitaj ChatGPT ili Cursor chat sa tačnim modelom Mac-a (M1/M2/M3) i macOS verzijom. Sačuvaj uspešne komande u `setup-notes.md` — posle treće instalacije istog tipa postaje automatski. Greška pri instalaciji → jasan opis problema sa punim error output-om.',
 'Za posao instaliraj samo alate iz onboarding checklist-e ili koje tim eksplicitno odobri. Ne skidaj random .dmg sa nepoznatih sajtova — supply chain rizik. Cursor, Chrome, Slack, Linear — uvek sa zvaničnog URL-a, proveri HTTPS i domain.',
 
   'Pre instalacije proveri arhitekturu paketa. Apple Silicon koristi arm64, dok stariji Intel paketi koriste x86_64 i mogu tražiti Rosetta. Universal build podržava oba. Pogrešna varijanta ponekad radi, ali donosi sporiji rad ili čudne probleme sa native dependency-jima.',
   'Deinstalacija zavisi od načina instalacije. Cask aplikaciju možeš ukloniti sa `brew uninstall --cask`, dok ručno instalirana aplikacija ide iz Applications u Trash, uz moguće ostatke u Library folderima. Ne briši nasumično sistemske foldere samo da bi očistio preference.',
],
 table: {
 headers: ['Način', 'Tipično za', 'Primer'],
 rows: [
 ['App Store', 'Poznate app-ove (Slack, Notion...)', 'Pretraži → Get → otvori'],
 ['.dmg + prevlačenje', 'Desktop app-ovi sa sajta', 'Chrome, Figma, Cursor installer'],
 ['Homebrew / terminal', 'Dev alati (git, node, mysql)', 'brew install git'],
 ['AI uputstvo', 'Bilo šta novo ili nejasno', '„Kako da instaliram X na Mac?“ u ChatGPT'],
 ],
 },
 callouts: [
 {
 type: 'tip',
 title: 'Pravilo za početnike',
 content:
 'Ne pamti sve na pamet. Ako ne znaš kako da instaliraš nešto — pitaj AI, prati korake jedan po jedan, i sačuvaj link ili komandu u notes.md. Posle 2–3 puta isti tip instalacije će ti biti automatski.',
 },
 {
 type: 'company-rule',
 content:
 'Za posao instaliraj samo alate iz onboarding liste ili koje tim eksplicitno odobri. Ne skidaj random .dmg fajlove sa nepoznatih sajtova.',
 },
 ],
 },
 {
 id: 'terminal-basics',
 title: 'Terminal — osnovne komande',
 paragraphs: [
 'Terminal je tekstualni interfejs ka macOS-u — app Terminal.app u Applications/Utilities (ili iTerm2 ako preferiraš). Developer ga koristi svakodnevno; marketing bar za navigaciju, mkdir, i osnovne operacije iz onboarding zadataka. Strah od crnog prozora je normalan — nestaje posle redovne prakse.',
 'Shell na modernom Mac-u je zsh (default posle Catalina). Prompt pokazuje trenutni folder. Komanda + Enter izvršava; Tab autocomplete imena fajlova; strelice gore/dole istorija komandi. Ctrl+C prekida trenutnu komandu — ne zatvara terminal.',
 'Putanje: `~` = home directory (`/Users/tvojeime`). `.` = trenutni folder, `..` = parent folder. Apsolutna putanja počinje sa `/` (root). Relativna putanja je u odnosu na gde si stao sa `cd`. Razlika je kritična za Git, `.env` fajlove i skripte — pogrešna putanja = „file not found“ greške.',
 'Developer će kasnije koristiti: `grep` (pretraga u fajlovima), pipe `|` (output jedne komande u drugu), redirect `>` i `>>` (upis u fajl), env vars `export VAR=value`, `chmod` za permissions. Marketing: fokus na pwd, ls, cd, mkdir, touch, cat — dovoljno za onboarding notes zadatak.',
 'Česta greška: copy-paste komande iz interneta sa pogrešnim navodnicima („ smart quotes ""). Uvek kucaj navodnike ručno ili paste u plain text editor prvo. Druga greška: `sudo` bez razumevanja — ne koristi sudo osim kad znaš zašto i docs to traže.',
 
   'Terminal uvek izvršava komandu u konkretnom working directory-ju. Pre komande koja menja fajlove, `pwd` i `ls` su jednostavna provera da si na pravom mestu. Mnoge naizgled misteriozne greške nastaju samo zato što je otvoren pogrešan folder.',
   'Navodnici kontrolišu kako shell čita razmake i posebne znakove. `cd My Project` pokušava da prosledi dva argumenta, dok `cd "My Project"` čuva naziv kao jednu putanju. Single i double quotes nisu uvek isto, naročito kada komanda sadrži promenljive poput `$HOME`.',
   'Izlaz komande i exit code su dva različita signala. Program može ispisati mnogo teksta, ali neuspeh se pouzdano vidi kroz nenulti exit code koji koriste `&&`, skripte i CI. Zato poslednje redove output-a i prvu stvarnu grešku čitaj pažljivije od količine loga.',
],
 table: {
 headers: ['Komanda', 'Šta radi', 'Primer'],
 rows: [
 ['pwd', 'Prikaži trenutni folder', 'pwd → /Users/ana'],
 ['ls', 'Lista fajlova', 'ls -la (detaljno)'],
 ['cd', 'Promeni folder', 'cd ~/Documents'],
 ['mkdir', 'Napravi folder', 'mkdir onboarding-notes'],
 ['touch', 'Napravi prazan fajl', 'touch notes.md'],
 ['cat', 'Prikaži sadržaj fajla', 'cat notes.md'],
 ['open', 'Otvori fajl/app (Mac)', 'open .'],
 ['clear', 'Očisti ekran', 'clear'],
 ],
 },
 code: [
 {
 language: 'bash',
 title: 'Primer sesije',
 code: `# Gde sam?
pwd

# Idi u Documents i napravi folder
cd ~/Documents
mkdir onboarding-notes
cd onboarding-notes
touch hello.txt
echo "Zdravo iz terminala" > hello.txt
cat hello.txt`,
 },
 ],
 },
 {
 id: 'homebrew',
 title: 'Homebrew — package manager za Mac',
 paragraphs: [
 'Homebrew je package manager za macOS — standardni način instalacije CLI alata (git, node, mysql, redis...) bez ručnog download-a i drag-drop. Analogija: app store za terminal alate. Većina setup checklist-e prolazi kroz `brew install` ili `brew install --cask`.',
 'Instalacija Homebrew-a: jedna komanda sa https://brew.sh (copy sa zvaničnog sajta, ne sa random Gist-a). Posle instalacije, terminal može tražiti da dodaš brew u PATH — prati uputstvo na ekranu. Verifikacija: `brew --version` i `brew doctor` (rešava upozorenja pre nego što instaliraš 15 paketa).',
 'Formule vs cask: `brew install git` instalira CLI tool; `brew install --cask google-chrome` instalira GUI .app u Applications. `--cask` koristiš za Cursor, Chrome, TablePlus; običan `brew install` za git, node (ili bolje nvm), mysql, redis.',
 'Održavanje: `brew update` povlači nove formule, `brew upgrade` nadograđuje instalirane pakete. Ne moraš svaki dan — radi kada je potrebno i kada možeš da proveriš posledice. `brew list` pokazuje šta imaš instalirano — korisno kad pišeš setup notes za blocker.',
 'Ako brew instalacija padne: pročitaj error (često Xcode Command Line Tools nedostaju — `xcode-select --install`). Ne pokreći random fix skripte sa Stack Overflow bez razumevanja — blocker sa punim log-om u #engineering.',
 
   'Na Apple Silicon računarima Homebrew obično živi ispod `/opt/homebrew`, pa shell mora da zna tu lokaciju kroz PATH. Ako `brew` radi u jednom terminalu, a ne u novom, proveri shell startup fajl i uputstvo koje je installer ispisao.',
   '`brew services` upravlja procesima koji treba da rade u pozadini, kao MySQL ili Redis. Razlikuj instaliran paket od pokrenutog servisa: `brew list` može pokazati da paket postoji, dok konekcija i dalje pada jer proces nije startovan ili sluša drugi port.',
   'Upozorenje iz `brew doctor` nije automatski razlog za paniku. Pročitaj da li utiče na alat koji instaliraš, proveri predloženi zvanični korak i menjaj jednu stvar odjednom. Nasumično brisanje cache-a, symlink-ova i permissions često napravi veći problem.',
],
 callouts: [
 {
 type: 'tip',
 content:
 'Posle instalacije Homebrew-a, proveri da `brew doctor` ne prijavljuje kritične probleme.',
 },
 ],
 links: [
 { label: 'Homebrew', url: 'https://brew.sh/' },
 ],
 videos: [
 {
 youtubeId: 'uwAqEzhyjtw',
 title: 'Command Line Crash Course — Traversy Media',
 },
 ],
 },
 {
 id: 'dev-extra',
 title: 'Dodatno za developere (opciono za marketing)',
 paragraphs: [
 'Developeri će kasnije aktivno koristiti grep, pipes, env vars i chmod — to dolazi u Developer track lekcijama. Za shared onboarding, razumevanje da terminal postoji i da osnovne komande rade je minimum za obe uloge.',
 'Marketing sa osnovnim terminal veštinama može: klonirati repo (copy komande iz README), otvoriti folder u Cursor-u (`cursor .` ili File → Open), praviti MD notes u repo-u, pokretati jednostavne skripte koje ti neko da sa objašnjenjem. Ne moraš biti sysadmin — moraš biti spreman da učiš.',
 'Korisni resursi: Apple Mac User Guide za OS, Traversy Command Line Crash Course (video u ovoj lekciji) za visual learner-e, `tldr` komanda (`brew install tldr`) za kratke primere komandi. AI je OK za „what does this command do“ — ali ne pokreći `rm -rf` copy-paste bez razumevanja.',
 'Praksa je jedini način: uradi practical task ispod — kratka praktična vežba u terminalu vredi više od dugog pasivnog čitanja. Greške su normalne; screenshot error-a + jasan opis problema ako si stvarno zaglavljen posle razumnog pokušaja.',
 
   'Pipe ne menja fajl sam po sebi; on šalje standardni output jedne komande kao input sledećoj. Na primer, lista procesa može da se filtrira pre nego što je pročitaš. Razumevanje toka podataka je važnije od pamćenja dugačkih kombinacija komandi.',
   'Redirect `>` prepisuje cilj, dok `>>` dopisuje na kraj. Pre korišćenja proveri da li fajl već sadrži nešto važno. Za beleške je često bezbednije otvoriti fajl u editoru nego sastavljati složenu shell komandu koju ne razumeš potpuno.',
   'Permissions greška ne znači automatski da treba `sudo`. Prvo proveri vlasnika fajla, trenutni folder i uputstvo alata. `sudo` pokreće komandu sa širokim pravima i može napraviti root-owned fajlove koji kasnije blokiraju normalan development workflow.',
   'Kada učiš novu komandu, probaj je nad bezopasnim test folderom i pogledaj `--help` ili `tldr`. Posebno obrati pažnju na komande koje brišu, prepisuju ili šalju podatke. Sigurna navika je vrednija od brzog copy-paste rezultata.',
],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri poznavanje terminala i Mac konvencija.',
],
 },
 ],
 quiz: [
 {
 question: 'Šta predstavlja `~` u terminal putanji?',
 options: [
 'Root folder sistema',
 'Home folder trenutnog korisnika',
 'Desktop',
 'Trash',
 ],
 correctIndex: 1,
 explanation: '`~` je skraćenica za /Users/tvojeime (home directory).',
 },
 {
 question: 'Kojom komandom praviš novi folder?',
 options: ['touch', 'mkdir', 'cat', 'brew'],
 correctIndex: 1,
 explanation: '`mkdir` kreira direktorijum; `touch` pravi fajl.',
 },
 ],
 practicalTask: {
 title: 'Terminal zadatak',
 description:
 'Developer: instaliraj Homebrew (ako nemaš), pa `brew install git`. Napravi `~/projects/test/hello.txt` sa jednom rečenicom. Marketing: u terminalu uradi `pwd`, `ls`, napravi `~/Documents/onboarding-notes/` i fajl `notes.md` sa 3 bullet tačke šta si naučio/la.',
 },
 },
 {
 slug: 'workstation-setup',
 track: 'shared',
 title: 'Setup radne stanice',
 outcome:
 'Imaš instalirane i verifikovane sve potrebne alate za rad u tehnološkom stack-u prema checklist-i.',
 difficulty: 'beginner',
 whyMatters: [
 'Početak ne treba da bude „instaliraj 15 stvari bez razumevanja“ — svaka stavka ima razlog.',
 'Konzistentno okruženje smanjuje „kod meni radi“ probleme u timu.',
 'Validacija komandi (`node -v`, `git --version`...) dokazuje da je setup ispravan.',
 'Ne koristimo jedan gigantski bootstrap script pre razumevanja — učiš šta svaki alat radi.',
 ],
 sections: [
 {
 id: 'philosophy',
 title: 'Pristup setup-u',
 paragraphs: [
 'Instaliraj alate jedan po jedan, razumej zašto ti treba svaki, verifikuj komandom pre nego što pređeš na sledeći. Checklist ispod nije „checkbox za checkbox“ — svaka stavka ima razlog vezan za naš stack (npr. Redis jer session/cache koristimo u skoro svakom projektu).',
'Ne koristi jedan gigantski bootstrap script pre nego što razumeš šta se instalira — tako gradiš kontrolu nad svojom mašinom. Automatizacija može doći kada znaš šta svaka linija radi. Ako setup zapne posle razumnog pokušaja, podeli relevantan error i kontekst umesto da tiho preskočiš stavku.',
 'Developer checklist je duži od marketing — to je OK. Marketing ne instalira MySQL lokalno odmah, ali instalira Git (basic), Cursor, Slack, Linear, password manager. Developer mora imati funkcionalan local stack pre prvog training PR-a.',
 'Validacija na kraju: pokreni smoke test komande iz sekcije Validacija. Screenshot ili copy-paste output u onboarding notes — dokaz da setup radi. „Mislim da radi“ bez verifikacije stvara „kod mene radi“ kasnije u timu.',
 'Ažuriranje alata: povremeno `brew upgrade`, nvm install nova LTS, macOS security update. Ne odlaži security patch-eve dugo — kompromitovana dev mašina je rizik za company repo i secrets.',
 
   'Setup ima dva nivoa: alat mora biti instaliran, ali i dostupan tamo gde ga projekat očekuje. GUI aplikacija može da se otvori dok CLI komanda nije u PATH-u; baza može biti instalirana dok servis nije pokrenut. Verifikacija mora pratiti stvarni način korišćenja.',
   'Beleži verzije koje uspešno rade sa projektom. Najnovija verzija nije uvek kompatibilna sa postojećim dependency-jima, zato repo fajlovi poput `.nvmrc`, lockfile-a i README-a imaju prednost nad opštim savetom sa interneta.',
   'Kada setup ne radi, promeni jednu pretpostavku po pokušaju. Zabeleži komandu i rezultat, pa tek onda probaj sledeću hipotezu. Ako istovremeno reinstaliraš paket, menjaš PATH i brišeš config, nećeš znati šta je rešilo ili pogoršalo problem.',
],
 callouts: [
 {
 type: 'warning',
 content:
 'Ne pokreći nepoznate curl | bash skripte sa interneta bez review-a. Homebrew i zvanični installeri su OK.',
 },
 ],
 },
 {
 id: 'checklist',
 title: 'Checklist — developer',
 paragraphs: [
 'Prođi redom — redosled nije striktan, ali macOS update i password manager su prvi jer security. Cursor Pro i GitHub SSH pre kloniranja repo-a. Node preko nvm (ne global brew node bez razloga) — `.nvmrc` u repo-u definiše verziju.',
 'MySQL i Redis: brew services start mysql / redis — proveri da rade posle restarta Mac-a. TablePlus ili DBeaver za vizuelni pregled baze — ne zamena za razumevanje SQL, ali ubrzava debug. Postman/Bruno za API test pre nego što frontend poveže endpoint.',
 'Symfony CLI samo ako radiš na PHP projektu — ne instaliraj „za svaki slučaj“ ako prvi projekat je Node. Slack, Linear, Figma login mora raditi pre prvog timskog standup-a. Figma view-only je OK za developer na početku.',
 'Za svaku stavku u tabeli: instaliraj → verifikaciona komanda → ✓ u notes. Jedna stavka = jedan blocker thread ako zapne — ne jedan mega-thread za 10 različitih problema.',
 
   'GitHub pristup proveravaj odvojeno za SSH i `gh` CLI, jer koriste različite tokove autentifikacije. Uspešan login u browseru ne dokazuje da `git push` radi iz terminala. Testiraj svaki kanal onako kako ćeš ga stvarno koristiti.',
   'Node verziju bira projekat, ne lična preferencija. Posle `nvm use` proveri `node -v`, a zatim instaliraj dependency-je iz lockfile-a. Globalno instalirani paketi mogu sakriti da README ili package scripts nisu kompletni.',
   'Za bazu proveri više od verzije klijenta: da servis radi, da možeš da se povežeš i da koristiš očekivani port i korisnika. Isto važi za Redis; `redis-cli ping` proverava stvarnu komunikaciju, ne samo postojanje executable fajla.',
   'GUI alati poput TablePlus-a i Postman-a služe za pregled i eksperiment, ali nisu source of truth. Sačuvaj važne API primere, migracije i setup korake u repozitorijumu, tako da se rad ne oslanja na privatnu konfiguraciju jedne mašine.',
],
 table: {
 headers: ['Stavka', 'Zašto', 'Verifikacija'],
 rows: [
 ['macOS update', 'Security, compatibility', 'System Settings → Software Update'],
 ['Password manager', 'Unique passwords, MFA', '1Password / Bitwarden instaliran'],
 ['Chrome', 'Dev tools, extensions', 'Otvori chrome://version'],
 ['Cursor Pro', 'Primarni AI IDE', 'cursor --version ili app pokrenut'],
 ['Git', 'Version control', 'git --version'],
 ['GitHub SSH + gh CLI', 'Auth bez lozinke u URL', 'ssh -T git@github.com'],
 ['nvm + Node LTS', 'Konzistentna Node verzija', 'node -v && npm -v'],
 ['PHP + Composer', 'Symfony path', 'php -v && composer -V'],
 ['Symfony CLI', 'Symfony dev server', 'symfony version'],
 ['MySQL', 'Primarna baza', 'mysql --version'],
 ['Redis', 'Cache, sessions, queues', 'redis-cli ping → PONG'],
 ['TablePlus/DBeaver', 'DB GUI', 'Konekcija na lokalni MySQL'],
 ['Postman/Bruno', 'API testiranje', 'App instaliran'],
 ['Slack, Linear, Figma', 'Komunikacija, PM, dizajn', 'Login uspešan'],
 ],
 },
 },
 {
 id: 'checklist-marketing',
 title: 'Checklist — marketing (skraćeno)',
 paragraphs: [
 'Marketing onboarding ne zahteva pun LAMP/Redis stack lokalno — fokus na komunikaciju, research alate i sposobnost da čitaš repo docs. Git basic: clone, edit MD, optional PR za spec izmene pod mentorstvom.',
 'Cursor je obavezan — koristiš ga za MD organizaciju, AI research draft, strukturiranje spec-a. Chrome za research tabove i extension-e (password manager). Password manager + MFA na svim work account-ima pre bilo kakvog pristupa klijentskim podacima.',
 'Slack, Linear, Figma: login i notifikacije podešene da ne gubiš mention-e ali ne dobijaš anxiety od svakog ping-a. Linear mobile app opciono — desktop je primary za issue update.',
 
   'Najvažniji deo setup-a za research je pouzdan identitet: work nalog, password manager i MFA. Tek zatim dolaze browser, Slack, Linear i Figma. Time se smanjuje rizik da materijal završi na privatnom nalogu ili da se pristup kasnije teško prenese.',
   'U Chrome-u odvoji poslovni profil od privatnog. Tako bookmark-i, ekstenzije, istorija i prijavljeni nalozi ostaju u odgovarajućem kontekstu. Posebno proveri u kom profilu otvaraš klijentski dokument pre nego što zatražiš access.',
   'Cursor za netehnički rad nije samo chat prozor. U njemu možeš da organizuješ Markdown beleške, porediš verzije dokumenta i pregledaš Git diff bez menjanja koda. To čini product izmene preglednim isto kao i development izmene.',
   'Osnovni Git setup je koristan čak i kada ne pišeš kod. Omogućava da pročitaš aktuelni README, vidiš istoriju spec-a i predložiš promenu kroz mali PR. Počni u test repozitorijumu dok branch, commit i diff ne postanu jasni.',
   'Notifikacije podesi po značaju, ne po strahu da ćeš nešto propustiti. Direktni mention i važni projektni kanali treba da budu vidljivi, dok svaki odgovor u prometnom kanalu ne mora da prekida fokus. Redovan pregled je pouzdaniji od stalnog prekidanja.',
],
 table: {
 headers: ['Stavka', 'Zašto'],
 rows: [
 ['macOS update', 'Security'],
 ['Password manager + MFA', 'Account safety'],
 ['Chrome', 'Research, docs'],
 ['Cursor', 'MD organizacija, AI research'],
 ['Git (basic)', 'Pregled repo-a, MD edit'],
 ['Slack, Linear, Figma', 'Timski alati'],
 ],
 },
 },
 {
 id: 'validation',
 title: 'Validacija — pokreni ove komande',
 paragraphs: [
 'Smoke test na kraju setup-a — copy-paste output u onboarding notes. Ako bilo koja komanda fail-uje, ne nastavljaj sledeću lekciju kao da je sve OK. Developer mora imati sve zeleno pre training repo clone-a.',
 '`gh auth status` potvrđuje GitHub CLI login — potreban za PR iz terminala i neke Cursor MCP integracije. `ssh -T git@github.com` potvrđuje SSH key — bez toga git push traži password svaki put.',
 'Marketing: minimum `git --version` i uspešan Slack/Linear login. Optional: clone onboarding repo i otvori u Cursor-u da proveriš da Git + Cursor rade zajedno.',
 
   'Pokreni validaciju u novom terminalu, ne samo u sesiji u kojoj si upravo menjao PATH. Novi shell otkriva da li je konfiguracija trajno sačuvana. Ako komanda radi samo u jednom prozoru, setup nije ponovljiv.',
   'Sačuvaj i verziju i ponašanje. `node -v` potvrđuje executable, dok `npm run build` u stvarnom repou potvrđuje da verzija sarađuje sa projektom. Slično, `mysql --version` nije zamena za uspešnu lokalnu konekciju.',
   'Kada jedna provera padne, odvoji problem na slojeve: komanda nije pronađena, proces nije pokrenut, kredencijali nisu dobri ili mrežna adresa nije dostupna. Svaki simptom vodi ka drugačijoj proveri i izbegava nepotrebnu reinstalaciju.',
   'Output za pomoć rediguj pre deljenja. Verzije, exit code i relevantna greška su korisni; tokeni, connection string lozinke i sadržaj `.env` fajla nisu. Ako nisi siguran, zameni osetljive vrednosti jasnim placeholder-om.',
   'Završna provera treba da prati jedan mali realan tok: otvori repo, instaliraj dependency-je, pokreni dogovoreni script i potvrdi pristup timu potrebnim alatima. Pojedinačne zelene komande imaju smisla tek kada zajedno podržavaju taj tok.',
],
 code: [
 {
 language: 'bash',
 title: 'Developer smoke test',
 code: `node -v
npm -v
php -v
mysql --version
redis-cli ping
git --version
gh auth status`,
 },
 ],
 links: [
 { label: 'nvm — Node Version Manager', url: 'https://github.com/nvm-sh/nvm' },
 { label: 'GitHub CLI', url: 'https://cli.github.com/' },
 { label: 'Symfony CLI', url: 'https://symfony.com/download' },
 ],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri razumevanje setup checklist-e.',
],
 },
 ],
 quiz: [
 {
 question: 'Zašto koristimo nvm umesto globalnog Node install-a?',
 options: [
 'Node nije potreban',
 'Konzistentna verzija Node-a između projekata i članova tima',
 'nvm je brži od interneta',
 'GitHub to zahteva',
 ],
 correctIndex: 1,
 explanation:
 'nvm omogućava prebacivanje LTS verzija po projektu — manje „works on my machine“.',
 },
 {
 question: 'Šta treba da vrati `redis-cli ping` ako Redis radi?',
 options: ['OK', 'PONG', '200', 'true'],
 correctIndex: 1,
 explanation: 'Redis odgovara sa PONG na ping komandu.',
 },
 ],
 practicalTask: {
 title: 'Setup checklist',
 description:
 'Prođi kroz checklist za svoju ulogu. Za svaku stavku: instaliraj (ili potvrdi da postoji), pokreni verifikacionu komandu, označi ✓ u ličnoj belešci. Ako nešto ne radi — blocker u Slack sa error output-om.',
 },
 },
 {
 slug: 'security',
 track: 'shared',
 title: 'Bezbednost i nalozi',
 outcome:
 'Primenjuješ MFA, bezbedno rukuješ secret-ima i znaš šta nikad ne sme u Slack, Git ili AI chat.',
 difficulty: 'beginner',
 whyMatters: [
 'Jedan leaked secret u AI/Slack/git može ugroziti klijenta i kompaniju.',
 'Company vs personal accounts — mešanje dovodi do curenja podataka i compliance problema.',
 'MFA i password manager nisu opcioni — to je minimum za pristup company resursima.',
 'Developer mora razumeti .gitignore i .env — marketing mora znati da ne paste-uje credentials nigde.',
 ],
 sections: [
 {
 id: 'accounts-mfa',
 title: 'Nalozi i MFA',
 paragraphs: [
 'Koristi company email (`@stefdev` domen ili onaj koji ti je dat) za sve work account-e: GitHub org invite, Linear workspace, Slack, Figma. Personal Gmail za work account = ne — mešanje dovodi do curenja podataka, lost access kad napustiš lični mail, i compliance probleme.',
 'MFA (multi-factor authentication) na svakom servisu koji to podržava — GitHub, Slack, Google workspace, password manager. Authenticator app (1Password, Authy, Google Authenticator) preferiran nad SMS — SIM swap napadi su realni. Backup codes sačuvaj u password manager-u, ne u screenshot na Desktop-u.',
 'Password manager generiše unique lozinke po sajtu — nikad reuse. Jedna kompromitovana lozinka sa reuse-om otvara sve account-e. Tim može deliti credentials za shared servise kroz password manager vault — ne kroz Slack poruku.',
 'Nikad u AI prompt, Slack ili git: lozinke, API tokeni, private SSH keys, JWT secrets, klijentski PII, production DB connection stringovi. AI chat nije encrypted storage za tvoje tajne — tretiraj ga kao javni whiteboard sa rizikom leak-a.',
 
   'MFA štiti nalog kada lozinka procure, ali samo ako je drugi faktor zaista odvojen i recovery opcije su bezbedne. Push zahtev koji nisi pokrenuo odbij; ponovljeni zahtevi mogu biti pokušaj da te umore do slučajnog odobrenja.',
   'Password manager treba da bude jedino mesto gde čuvaš recovery codes i jake jedinstvene lozinke. Browser autofill može biti praktičan, ali proveri domen pre potvrde. Manager ne može da zaštiti credential ako ga ručno uneseš na phishing stranici.',
   'Pristupe zajedničkim servisima deli kroz kontrolisan vault sa odgovarajućim članovima. Tako se pristup može opozvati i auditovati bez promene poruke u starom chatu. Gde god je moguće, preferiraj individualne naloge umesto jedne deljene lozinke.',
   'Periodično pregledaj aktivne sesije, uređaje i povezane aplikacije na važnim nalozima. Nepoznata sesija ili OAuth integracija može zadržati pristup i posle promene lozinke. Opozovi ono što ne prepoznaješ i prijavi sumnju pre nastavka rada.',
],
 callouts: [
 {
 type: 'company-rule',
 title: 'Nikad u AI ili Slack',
 content:
 'Lozinke, API tokeni, private keys, klijentski PII, production credentials — NIKAD u AI prompt, Slack poruku ili git commit.',
 },
 ],
 },
 {
 id: 'device-security',
 title: 'Device i phishing',
 paragraphs: [
 'Mac hardening: FileVault disk encryption uključen (System Settings → Privacy & Security → FileVault). Auto-lock ekrana posle 5–10 min. Ne ostavljaj otključan Mac na coworking prostoru — screen lock Cmd+Control+Q ili zatvori laptop.',
 'Ne instaliraj random software — piratski crack, „free PDF converter“ sa ads, neprovereni browser extension-i. Supply chain napad na developer mašini = pristup company GitHub org. Ako ti treba alat, pitaj u #engineering pre instalacije.',
 'Phishing: proveri URL pre klika — `github.com.evil.com` nije GitHub. Sumnjaj na urgent „verify account within 1 hour“ mejlove. Niko iz tima neće tražiti lozinku email-om. Ako sumnjaš — forward u #engineering ili pitaj founder pre klika.',
 'Physical security: company Mac ostaje company asset — backup ličnih stvari odvojeno. Pri odlasku iz firme: vraća se mašina, account-i se revoke-uju — zato nema personal email za work servise.',
 
   'FileVault štiti podatke kada je disk fizički izgubljen, ali ne pomaže dok je računar otključan. Zato su kratak auto-lock, jaka lokalna lozinka i Cmd+Control+Q pri udaljavanju komplementarne mere, ne zamene jedna za drugu.',
   'Browser ekstenzija ima pristup stranicama koje posećuješ i može videti osetljive podatke. Instaliraj samo ono što stvarno koristiš, proveri publisher-a i permissions, i ukloni ekstenzije koje više nisu potrebne. Popularnost sama po sebi nije sigurnosna garancija.',
   'Phishing proveravaj kroz nezavisan kanal. Umesto klika na link iz urgent poruke, otvori servis iz bookmark-a ili ručno ukucaj poznati domen i proveri da li isto upozorenje postoji. Ne odgovaraj pošiljaocu credential-om ili screenshot-om osetljivog ekrana.',
   'Ako uređaj nestane ili sumnjaš na malware, brzina prijave je važnija od savršenog objašnjenja. Tim može opozvati sesije, ključeve i pristupe dok se utvrđuju detalji. Nemoj nastaviti da koristiš sumnjiv uređaj za prijavu na dodatne servise.',
],
 links: [
 {
 label: 'Apple — Keep your Mac secure',
 url: 'https://support.apple.com/guide/mac-help/-mh40569/mac',
 },
 ],
 },
 {
 id: 'secrets-env',
 title: 'Secrets i .env (developer fokus)',
 paragraphs: [
 'Tajne konfiguracije žive u `.env` fajlu lokalno i u secret manager-u na serveru (production) — nikad u git istoriji. Repo sadrži `.env.example` sa placeholder vrednostima i komentarima šta svaka varijabla znači. Novi developer kopira `.env.example` → `.env` i popunjava lokalne vrednosti.',
 '`.gitignore` mora uključivati `.env`, `node_modules/`, build artefakte, lokalne DB dump-ove. Pre prvog commit-a na novom repo-u: proveri `git status` da `.env` nije staged. AI ponekad generiše kod sa hardcoded API key — to hvata review, ali ti proveri pre push-a.',
 'API keys, DB passwords, JWT secrets, OAuth client secrets — u env varijablama, pristup preko `process.env.VAR` (Node) ili Symfony `%env(VAR)%`. Rotacija: ako secret leak-uje, rotiraj odmah na provider-u (GitHub, Stripe, AWS) — brisanje commit-a ne revoke-uje već viđen token.',
 'Developer: nikad paste `.env` u Cursor chat „da AI vidi config“. Koristi `.env.example` strukturu ili redactovane vrednosti (`API_KEY=***`). Marketing: ne treba `.env` za posao, ali mora znati da screenshot Slack-a sa env sadržajem = incident.',
 
   '`.env.example` opisuje ime i svrhu promenljive, ali vrednosti moraju biti bezbedni placeholder-i. Primer koji izgleda kao pravi token može aktivirati secret scanning ili navesti nekoga da ga koristi. Dokumentuj format bez kopiranja realnog credential-a.',
   'Secret ima životni ciklus: kreiranje, ograničavanje dozvola, distribuciju, korišćenje, rotaciju i opoziv. Ključ sa pristupom samo jednom servisu i potrebnim operacijama pravi manju štetu od širokog administratorskog tokena ako procure.',
   'Git istorija je trajna i distribuirana. Uklanjanje tajne iz poslednjeg commit-a ne briše kopije iz ranijih commit-ova, fork-ova ili logova. Prva akcija je opoziv ili rotacija, a čišćenje istorije dolazi posle procene uticaja.',
   'Logovi mogu slučajno otkriti secret kroz request header, error object ili debug dump. Redakcija treba da bude centralna i podrazumevana, a ne oslonjena na pažnju svakog pozivaoca. Testiraj da failure path ne ispisuje credential dok proveravaš integraciju.',
],
 code: [
 {
 language: 'bash',
 title: '.env.example (bez pravih vrednosti)',
 code: `# Kopiraj u .env i popuni lokalne vrednosti
DATABASE_URL=mysql://user:password@localhost:3306/myapp
REDIS_URL=redis://localhost:6379
JWT_SECRET=change-me-in-production
API_KEY=your-api-key-here`,
 },
 ],
 callouts: [
 {
 type: 'warning',
 title: 'GitHub secret scanning',
 content:
 'GitHub skenira push za poznate secret formate. Ako slučajno commit-uješ token — rotiraj ga odmah, ne samo obriši commit.',
 },
 ],
 links: [
 {
 label: 'GitHub — Removing sensitive data',
 url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository',
 },
 {
 label: 'OWASP Secrets Management',
 url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html',
 },
 ],
 },
 {
 id: 'customer-data',
 title: 'Klijentski podaci',
 paragraphs: [
 'Customer data handling: minimal exposure — vidiš samo podatke potrebne za task. Least privilege: pristup production bazi samo kad je opravdano i odobreno, ne „za svaki slučaj“. Export production DB lokalno za debug je red flag — koristi sanitizovane fixture-e ili staging.',
 'PII (personally identifiable information): email, telefon, adresa, payment info — ne u Slack, ne u AI, ne u screenshot-ovima bez redaction. Test podaci u dev okruženju treba da budu fake ili anonymized — ne copy-paste pravih korisnika iz prod-a.',
 'Klijentski NDA i ugovori: poštuj scope pristupa. Materijal iz client call-a ide u internal docs sa access control — ne forward van tima bez dozvole. Ako nisi siguran da li smeš da podeliš nešto — pitaj pre slanja.',
 'Incident: ako slučajno pošalješ secret ili PII u Slack/AI/git — odmah javi founder-u, rotiraj credential, ne briši poruku i pravi se da nije ništa. Brzina eskalacije smanjuje štetu.',
 
   'Klasifikuj podatak pre deljenja: javni, interni, poverljiv ili posebno osetljiv. Email korisnika nije bezazlen samo zato što nije lozinka; u kombinaciji sa drugim poljima može identifikovati osobu i otkriti njeno ponašanje.',
   'Redakcija treba da ukloni više od očiglednog polja. Screenshot može sadržati URL sa tokenom, ime u sidebar-u, notification preview ili druge redove tabele. Pre slanja pregledaj celu sliku i, kada možeš, reprodukuj problem sa test podacima.',
   'Least privilege važi i za trajanje pristupa. Ako ti production podatak treba za konkretan incident, pristup ne mora ostati zauvek. Traži najmanji nivo koji rešava zadatak i potvrdi kada više nije potreban.',
   'Kod incidenta sa podacima sačuvaj činjenice: šta je izloženo, gde, kome, kada je primećeno i koje su zaštitne akcije preduzete. Nemoj širiti sam osetljivi sadržaj dok prijavljuješ problem; dovoljan je identifikator i bezbedan kanal za dalju istragu.',
],
 },
 {
 id: 'optional-quiz',
 title: 'Opcioni kviz',
paragraphs: ['Proveri razumevanje security pravila.',
],
 },
 ],
 quiz: [
 {
 question: 'Gde smeju da žive production API ključevi?',
 options: [
 'U Slack poruci timu',
 'U .env fajlu (ne u git-u)',
 'U AI chat-u za debug',
 'U README.md',
 ],
 correctIndex: 1,
 explanation:
 '.env je lokalno/na serveru; .env.example u repo-u ima samo placeholdere.',
 },
 {
 question: 'Šta uraditi ako slučajno commit-uješ token na GitHub?',
 options: [
 'Ništa, GitHub će sakriti',
 'Obriši fajl i nastavi — token je OK',
 'Rotiraj token odmah i eskaliraj po potrebi',
 'Pošalji token u #engineering da znaju',
 ],
 correctIndex: 2,
 explanation:
 'Token mora biti rotiran — brisanje iz git istorije nije dovoljno ako je već leaked.',
 },
 {
 question: 'Da li smeš da paste-uješ .env sadržaj u Cursor chat?',
 options: ['Da, za brži debug', 'Ne, nikad', 'Samo ako je lokalni dev', 'Samo jednom'],
 correctIndex: 1,
 explanation:
 'AI chat nije secure storage — secrets ne idu u prompt, čak ni za lokalni dev.',
 },
 ],
 practicalTask: {
 title: 'Security audit',
 description:
 'Proveri: MFA uključen na GitHub, Slack, Linear? Password manager instaliran? `.env` u `.gitignore` na bilo kom repo-u koji kloniraš? Napiši ✓/✗ listu u onboarding notes.',
 },
 },
]
