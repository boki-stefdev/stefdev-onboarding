import type { Lesson } from '../../types/lesson'

export const customerDiscovery: Lesson = {
 slug: 'customer-discovery',
 track: 'marketing',
 title: 'Customer discovery — problem intervjui',
 outcome:
 'Vodiš problem intervjue (ne sales pitch), izbegavaš leading pitanja, i dokumentuješ u INTERVIEW_NOTES sa strukturom za sintezu.',
 difficulty: 'intermediate',
 whyMatters: [
 'Većina startup grešaka dolazi od gradnje proizvoda koji niko ne želi — discovery je najjeftiniji način da to saznaš.',
 'Loši intervjui (pitch, leading questions) daju lažno pozitivne signale.',
 'Strukturisane notes omogućavaju timu i AI sintezi bez gubitka konteksta.',
 ],
 sections: [
 {
 id: 'principi',
 title: 'Principi problem intervjua',
 paragraphs: [
 'Cilj customer discovery intervjua je da naučiš o njihovom problemu i ponašanju — NE da prodaš proizvod, NE da „validiraš“ ideju koju si već odlučio da voliš. Ti si istraživač, ne prodavac. intervju koji završi sa „evo vam link za beta“ pre nego što si čuo tri konkretne priče iz prošlosti je loš intervju.',
 'Traži konkretne priče iz prošlosti, ne hipotetičke budućnosti. „Poslednji put kad se desio no-show, šta ste tačno uradili od jutra do popodne?“ daje signal. „Da li biste koristili app sa SMS?“ daje kompliment i lažnu nadu.',
 'Ćuti — pusti ih da pričaju. Ne prekidaš sa „ali naš proizvod rešava to!“ ili „da, baš, mi smo kao Booksy ali bolji“. Follow-up „recite mi više o tome“ je tvoje najjače oružje.',
 'Minimum 8–10 intervjua pre jakih zaključaka za go/no-go; pattern se često vidi posle 5–6, ali jedan ili dva outlier-a mogu obmanuti. Segmentiraj notes po ICP fit — možda problem postoji samo za fit 5/5, ne za celu listu.',
 'Svaki intervju ima kontekst pre poziva: LinkedIn, Google Maps, Instagram — jedna personalizacija u uvodu pokazuje poštovanje. To nije stalking; to je profesionalnost.',
 'Snimanje samo uz eksplicitnu saglasnost. Ako ne snimaš, piši notes u realnom vremenu — memorija posle 10 intervjua meša citate. Doslovni citat u navodnicima je zlato za PERSONA i spec.',
 'Posle intervjua u roku od 2h popuni INTERVIEW_NOTES template — dok je sveže. Kasnije dopune idu u „Sirove notes“, ne menjaju tabelu hipoteza bez oznake UPDATE.',
 'Primer jakog signala: „Prošlog petka tri no-show-a, izgubio sam 12.000 din i ostao posle radnog vremena da popunim termine.“ Primer slabog: „Pa da, no-show je problem svima.“',
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Mom Test pravila',
 content:
 'Ne pitaj „Da li biste koristili...?“ — pitaj „Kako to radite danas?“ i „Šta ste poslednji put platili za slično?“ Compliments nisu data. Money and time spent jesu.',
 },
 {
 type: 'company-rule',
 content:
 'citat u spec-u ili PERSONA mora imati INTERVIEW_NOTES referencu. AI-generisan citat bez intervjua je ne koristi.',
 },
 ],
 videos: [
 {
 youtubeId: 'MT4Ig2uqjTc',
 title: 'The Mom Test — osnove (Rob Fitzpatrick)',
 },
 ],
 },
 {
 id: 'guide',
 title: 'Interview guide (30 min)',
 paragraphs: [
 'Koristi ovaj guide kao osnovu — prilagodi industriji, ali zadrži strukturu: uvod → kontekst → problem deep-dive → wrap. Trajanje 25–35 minuta; duže gubi pažnju, kraće ne stižeš do WTP signala.',
 'Pre poziva: pročitaj profil, definiši 3 hipoteze za test (npr. H1 problem je bolan, H2 plaćaju SaaS, H3 ručni Viber je glavni workaround), pripremi notes template u repo-u.',
 'Uvod (2 min): transparentnost — „Radim istraživanje, nisam u prodaji. Interesuje me kako vi danas radite X.“ Traži dozvolu za notes i vreme.',
 'Kontekst (5 min): biznis model, veličina tima, tipičan dan — da razumeš da li su uopšte tvoj ICP pre nego što kopaš problem.',
 'Problem deep-dive (15 min): poslednji incident, frekvencija, cost (vreme/novac), šta su probali, šta plaćaju danas, ko još u firmi care-uje. Ovo je srce intervjua.',
 'Wrap (5 min): referral („koga biste preporučili?“), dozvola za follow-up, zahvalnica. Ne pitch-uj roadmap osim ako oni pitaju — i tada kratko „istražujemo, vaš input definiše šta gradimo“.',
 'NE PITATI listu drži vidljivom tokom poziva — leading pitanja su navika, treba svesno izbegavati.',
 'Za stefdev pilot projekte, čuvaj INTERVIEW_GUIDE.md u research folderu i verzioniši kad menjaš hipoteze — developer i founder mogu čitati šta si pitao.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'INTERVIEW_GUIDE.md',
 code: `# Customer Discovery Guide — [Ideja]
Trajanje: 25–35 min | Tip: problem interview (NE demo)

## Pre poziva
- [ ] Pročitaj LinkedIn/Google profil
- [ ] Definiši 3 hipoteze za test
- [ ] Pripremi notes template

## Uvod (2 min)
"Hvala na vremenu. Radim istraživanje o [tema] — nisam ovde da prodajem.
Interesuje me kako vi danas radite [X]. Možemo 25 min? Mogu snimati notes?"

## Kontekst (5 min)
1. Recite mi kratko o vašem biznisu — koliko imate zaposlenih, kako izgleda tipičan dan?
2. Kako trenutno upravljate [zakazivanjem / problemom]?

## Problem deep-dive (15 min)
3. Poslednji put kad se desio [problem] — šta se tačno desilo? (priča, ne opšte)
4. Koliko često se to dešava? (nedeljno/mesečno)
5. Šta to košta — vreme, novac, nervi? (pokušaj brojku)
6. Šta ste probali da rešite? Zašto nije radilo?
7. Da li plaćate nešto danas za slično? Koliko?
8. Ko još u firmi je zainteresovan za ovo rešenje?

## Wrap (5 min)
9. Ko još bi mogao imati ovaj problem — koga biste preporučili za razgovor?
10. Mogu li se javiti za follow-up ako napravimo prototype?

## NE PITATI
- "Da li vam se sviđa naša ideja?"
- "Koliko biste platili?" (bez konteksta vrednosti)
- "Da li biste kupili ako napravimo X?"`,
 },
 ],
 callouts: [
 {
 type: 'tip',
 title: 'Tri hipoteze max',
 content:
 'Više hipoteza = površan intervju. Za svaku hipotezu na kraju označi CONFIRMED / REJECTED / UNCLEAR sa jednom rečenicom evidence.',
 },
 ],
 },
 {
 id: 'notes',
 title: 'INTERVIEW_NOTES template',
 paragraphs: [
 'INTERVIEW_NOTES je standardizovan format da 10 intervjua možeš sintetisati u SYNTHESIS.md bez gubitka citata. Svaki fajl: INTERVIEW_NOTES — [Ime ili Anonim #3, datum].',
 'Header: izvor (kako ste došli do njih), ICP fit 1–5, trajanje. Ako je anonimizovano, koristi Anonim #N konzistentno kroz projekat.',
 'Kontekst sekcija: biznis, trenutno rešenje, tech zrelina — kratak bullet, ne esej.',
 'Ključni nalazi tabela: Tema | Citat doslovno | Snaga signala (weak/medium/strong). Snaga: weak = opšte reči, strong = brojke, novac, poslednji incident.',
 'Hipoteze test: za svaku H označi CONFIRMED / REJECTED / UNCLEAR. UNCLEAR znači treba follow-up pitanje, ne „na pola smo“.',
 'Follow-up checklist: thank-you, referral intro, pilot lista ako su zainteresovani. Ne zaboravi admin — outreach lista status → interviewed.',
 'Sirove notes: bullet tokom razgovora, može biti haotično. Ne briši — ponekad citat u sirovim notes spašava synthesis.',
 'U stefdev repo strukturi: research/[idea]/interviews/INTERVIEW_NOTES-2026-01-15-salon-xyz.md',
 ],
 code: [
 {
 language: 'markdown',
 title: 'INTERVIEW_NOTES — [Ime, datum]',
 code: `# Intervju: [Ime / uloga] — [Datum]
**Izvor:** [kako smo došli do njih] | **ICP fit:** [1-5] | **Trajanje:** [min]

## Kontekst
- Biznis: ...
- Trenutno rešenje: ...

## Ključni nalazi
| Tema | Citat (doslovno) | Snaga signala |
|------|------------------|---------------|
| No-show freq | "Imam 3-4 mesečno" | medium |
| WTP | "Do 3000 din mesečno" | weak — treba test |

## Hipoteze test
- H1: Problem je bolan → CONFIRMED / REJECTED / UNCLEAR
- H2: Plaćaju za SaaS → ...

## Follow-up
- [ ] Poslati thank-you
- [ ] Intro na [referral]

## Sirove notes
[bullet points tokom razgovora]`,
 },
 ],
 table: {
 headers: ['Snaga signala', 'Kriterijum', 'Primer'],
 rows: [
 ['Strong', 'Broj, novac, konkretan datum', '"Izgubio 15k prošli mesec"'],
 ['Medium', 'Frekvencija, ime alata', '"2-3 puta mesečno, Viber"'],
 ['Weak', 'Opšte prihvatanje', '"Da, to je problem"'],
 ],
 },
 },
 {
 id: 'leading',
 title: 'Leading vs open pitanja',
 paragraphs: [
 'Leading pitanje navodi intervjuisanog ka odgovoru koji ti želiš čuti. „Da li vam smeta no-show?“ gotovo uvek dobija „da“. „Poslednji no-show — šta ste uradili?“ otkriva da li uopšte imaju problem i koliko ga shvataju ozbiljno.',
 'Open pitanja počinju sa Kako, Šta, Recite mi, Poslednji put. Izbegavaj Da li biste, Da li želite, Zar ne bi bilo super ako — osim za permission i zatvaranje.',
 'WTP pitanja: ne „koliko biste platili za našu app?“ već „šta plaćate danas za [Booksy / SMS / bilo šta]?“ i „šta se desilo kad ste probali besplatnu alternativu?“',
 'Ako pokažeš mockup ili pitch pre problem deep-dive, kontaminiraš odgovore. Demo ide u kasniju fazu (solution interview), ne u prve 8–10 problem intervjua.',
 'Tabela ispod je cheat sheet — odštampaj ili drži otvorenu tokom prvih 5 intervjua dok ne postane navika.',
 'Posle 10 intervjua napravi SYNTHESIS.md: top 3 pattern-a, koliko CONFIRMED vs REJECTED po hipotezi, preporuka go/pivot/no-go sa linkom na svaki jak citat.',
 'U synthesis, broji samo medium+ signal za quantitative claims. Tri weak „da, problem“ ne zamenjuju jedan strong sa brojem.',
 'Primer transformacije: Loše „Da li želite automatski SMS?“ → Dobro „Kako danas podsećate klijente i šta se desi kad zaborave?“',
 ],
 table: {
 headers: ['Loše (leading)', 'Dobro (open/past behavior)', 'Zašto'],
 rows: [
 ['Da li vam smeta no-show?', 'Poslednji no-show — šta ste uradili?', 'Konkretna priča vs da/ne'],
 ['Da li želite app sa AI?', 'Kako danas podsećate klijente?', 'Ne prodaješ feature'],
 ['Naša cena je 3000 — OK?', 'Šta plaćate za slične alate?', 'Njihov anchor, ne tvoj'],
 ['Sviđa li vam se ideja?', 'Šta ste poslednji put platili za X?', 'Novac > kompliment'],
 ],
 },
 callouts: [
 {
 type: 'tip',
 content:
 'Posle 10 intervjua napravi SYNTHESIS.md: top 3 pattern-a, koliko CONFIRMED vs REJECTED po hipotezi, preporuka go/pivot. Linkuj svaki INTERVIEW_NOTES fajl.',
 },
 {
 type: 'ai-trap',
 content:
 'Ne koristi AI da „proširi“ citate u notes — ako nisi siguran u reč, označi [parafraza]. Samo navodnici za doslovno.',
 },
 ],
 links: [
 { label: 'The Mom Test', url: 'https://momtestbook.com/' },
 ],
 },
{
id: 'slusanje-sinteza',
title: 'Od dobrog slušanja do korisnog uvida',
paragraphs: [
'Dobro slušanje počinje tolerisanjem tišine. Kada sagovornik zastane posle opšteg odgovora, sačekaj umesto da ponudiš svoju interpretaciju. Često upravo posle te pauze dobiješ konkretnu priču, broj ili razlog koji nije stao u prvi odgovor.',
'Prati reči koje označavaju ponašanje: „poslao sam“, „zvao sam“, „platio sam“, „odustao sam“. One su jači signal od prideva poput „važno“, „korisno“ ili „zanimljivo“. Follow-up pitanje treba da vrati razgovor na poslednju konkretnu situaciju.',
'Razdvoji citat od svoje beleške. Doslovne reči stavi u navodnike, a svoje tumačenje u posebnu kolonu. Ako ne znaš tačnu formulaciju, označi parafrazu; nemoj da uredan zapis postane lažni citat.',
'Sinteza nije samo brojanje tema. Uporedi jačinu, kontekst i ICP fit: jedan vlasnik koji je stvarno izgubio prihod i platio workaround može biti vredniji od tri ljubazna sagovornika koji kažu da ideja „zvuči super“.',
'Traži odstupanja. Ako većina ručno šalje poruke, a jedan salon je proces potpuno automatizovao, pitaj šta je drugačije u veličini, timu ili navikama. Outlier može otkriti granicu segmenta ili budući competitor benchmark.',
'Posle nekoliko razgovora napiši kratku Slack poruku bez preuveličavanja: „Četiri od šest fit salona opisuju isti ručni korak, ali samo dva su navela merljiv gubitak. Još nemamo jak WTP signal.“ Takav update čuva nijansu bolje od „problem potvrđen“.',
'Pre preporuke proveri trag do izvora: svaki obrazac treba da linkuje na notes, svaki citat na intervju, a svaki broj na jasno definisan uzorak. Ako kolega ne može da rekonstruiše kako si došao do zaključka, sinteza je previše sažela stvarnost.',
],
},

],
quiz: [
 {
 question: 'Šta je primarni cilj customer discovery intervjua?',
 options: ['Zatvoriti prodaju', 'Naučiti o problemu i ponašanju', 'Demo proizvoda', 'Sakupljati emailove za spam'],
 correctIndex: 1,
 },
 {
 question: 'Koje pitanje je leading?',
 options: [
 'Kako danas rešavate X?',
 'Da li biste koristili našu aplikaciju?',
 'Poslednji put kad se desilo X?',
 'Šta ste platili za Y?',
 ],
 correctIndex: 1,
 },
 {
 question: 'Minimum koliko intervjua pre jakih zaključaka?',
 options: ['1', '2-3', '8-10', '100'],
 correctIndex: 2,
 explanation: 'Patterni se vide ranije, ali 8-10 daje pouzdanije signale.',
 },
 ],
 practicalTask: {
 title: '3 problem intervjua',
 description:
 'Sprovedi minimum 3 intervjua (može sa poznanicima u target industriji). Dokumentuj svaki u INTERVIEW_NOTES. Napravi SYNTHESIS.md sa pattern-ima.',
 },
}
