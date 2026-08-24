import type { Lesson } from '../../types/lesson'

export const mvpPrioritization: Lesson = {
 slug: 'mvp-prioritization',
 track: 'marketing',
 title: 'MVP i prioritizacija — MoSCoW i hipoteza',
 outcome:
 'Prioritizuješ feature-e MoSCoW metodom, definišeš MVP kao najmanji test hipoteze — ne „lošu verziju celog proizvoda“.',
 difficulty: 'intermediate',
 whyMatters: [
 'Scope creep ubija MVP raspoloživi okvir — Must lista mora biti brutalno kratka.',
 'MVP testira jednu core hipotezu; sve ostalo je distraction.',
 "Jasna Won't lista štiti developera od „možda samo dodamo još jednu stvar“.",
 ],
 sections: [
 {
 id: 'mvp-definicija',
 title: 'Šta je MVP (kod nas)',
 paragraphs: [
 'MVP (Minimum Viable Product) u praksi je najmanji proizvod koji omogućava učenje o core hipotezi sa stvarnim korisnicima — ne demo za investitore, ne „beta“ koja traje dve godine.',
 'NIJE: kompletan proizvod sa svim feature-ima konkurenta. Booksy ima POS, marketing, inventory — tvoj MVP ne mora paritet ako hipoteza testira samo SMS no-show.',
 'NIJE: „beta“ bez definisanih success criteria i pilot korisnika. Launch bez metrike je samo deploy.',
 'JESTE: npr. SMS podsetnik + kalendar + unos termina sa telefonom za 5 pilot salona, web-only, srpski UI, bez POS-a i bez app store-a.',
 'MVP mora stati u dogovoreni raspoloživi okvir za jednog developera. Ako ne staje — sečeš scope (Should → Could → simplifikuj Must), ne produžavaš deadline bez founder approval.',
 'Viable znači da korisnik može doživeti obećanu vrednost end-to-end — ne polu-funkcionalan stub. „SMS reminder“ MVP mora stvarno poslati SMS u pilotu.',
 'Minimum = što manje, ali dovoljno za signal retention i feedback kada piloti prođu core flow više puta. Jedan jak signal > pet slabih feature-a.',
 "Primer hipoteze za salon MVP: „Vlasnici salona sa 2–5 frizera će koristiti automatski SMS podsetnik 24h pre termina i smanjiti no-show u odnosu na ručni Viber.“ Sve što ne testira tu rečenicu je Should ili Won't.",
 ],
 callouts: [
 {
 type: 'warning',
 content:
 'Ako MVP ne možeš izgraditi u dogovorenom okviru — sečeš scope, umesto da automatski pomeraš dogovor. Datum je obaveza, ali evidence može pokazati da Must lista mora biti manja.',
 },
 {
 type: 'tip',
 title: 'Pilot pre scale',
 content:
 'MVP cilja 3–10 pilot account-a, ne hiljade korisnika. Infrastruktura i polish slede posle signala.',
 },
 ],
 table: {
 headers: ['MVP jeste', 'MVP nije'],
 rows: [
 ['Test jedne hipoteze', 'Paritet sa enterprise konkurentom'],
 ['End-to-end value za pilote', 'Samo landing page'],
 ['Merljiv success u 30 dana', '„Kasnije dodamo analytics“'],
 ["Won't lista dokumentovana", 'Sve iz backlog-a u v1'],
 ],
 },
 },
 {
 id: 'moscow',
 title: 'MoSCoW metod',
 paragraphs: [
 "MoSCoW deli feature-e u Must, Should, Could, Won't. Must = bez ovoga MVP nema smisla ili ne testira hipotezu. Pravilo stefdev MVP: max 3–5 Must feature-a (ne 15).",
 "Should = važno za v1.1, ne blokira prvi pilot launch. Could = nice to have backlog. Won't = eksplicitno ne radimo sada — sa razlogom (scope, regulativa, ne testira hipotezu).",
 'Svaki Must red u MVP_PRIORITIZATION.md ima kolonu „Zašto Must“ i „Hipoteza link“ — direktna veza sa IDEA_BRIEF hipotezom.',
 'Cut line sekcija: ako kasnimo, prvo seče se Should, pa simplifikuj Must (npr. manual „Pošalji SMS“ dugme umesto full auto schedule) — dokumentuj simplifikaciju u spec changelog.',
 'MoSCoW nije glasanje tima — PM predlaže, founder potvrđuje Must listu na 30-min sastanku pre sprinta. Developer prisutan da uporedi veličinu i rizik stavki.',
 'Feature koji svi „vole“ ali ne testira hipotezu ide u Could — npr. dark mode za salon SMS app dok hipoteza nije UI preference.',
 "Won't primeri za salon: POS/fiskalna, native app, multi-location, CRM marketing modul — svaki sa razlogom u tabeli.",
 'Posle launch-a, Should postaje kandidat za v1.1 na osnovu funnel drop-off-a i pilot feedback-a — ne automatski sve Should u sprint 2.',
 ],
 table: {
 headers: ['Kategorija', 'Značenje', 'Pravilo'],
 rows: [
 ['Must', 'Bez ovoga MVP nema smisla / ne testira hipotezu', 'Max 3-5 feature-a'],
 ['Should', 'Važno ali ne blokira launch', 'V1.1'],
 ['Could', 'Nice to have', 'Backlog'],
 ["Won't", 'Eksplicitno ne radimo sada', 'Dokumentuj zašto'],
 ],
 },
 code: [
 {
 language: 'markdown',
 title: 'MVP_PRIORITIZATION.md',
 code: `# MVP Prioritization — [Proizvod]
Core hipoteza: [npr. Saloni će koristiti SMS podsetnik i smanjiti no-show]

## Must (launch blockers)
| Feature | Zašto Must | Hipoteza link |
|---------|------------|---------------|
| Appointment + phone | Bez telefona nema SMS | Core job |
| SMS 24h reminder | Testira core value | H1 |
| Today dashboard | Owner vidi value daily | Retention |

## Should (kandidati posle prvih pilot signala)
| Feature | Zašto ne Must |
|---------|---------------|
| No-show stats | Analytics, ne blocker za prvi pilot |
| Email reminder | SMS je dovoljan za test |

## Could
- Google Calendar sync
- Branding custom SMS

## Won't (v1)
| Feature | Razlog |
|---------|--------|
| POS / fiskalna | Scope, regulativa |
| Native mobile app | Web-first dovoljan |
| Multi-language | Samo SR za pilot |

## Cut line
Ako kasnimo: prvo seče se Should, pa simplifikuj Must (npr. manual SMS trigger umesto auto)`,
 },
 ],
 callouts: [
 {
 type: 'company-rule',
 content:
 'Must lista bez founder sign-off ne ulazi u dev sprint ovde. Jedan sastanak, 30 min, finalna cut line zapisana u MVP_PRIORITIZATION.md.',
 },
 ],
 },
 {
 id: 'hipoteza-feature',
 title: 'Mapiranje feature → hipoteza',
 paragraphs: [
 'Svaki Must feature mora odgovoriti: koju hipotezu testira? Ako ne možeš da napišeš jednu rečenicu veze — feature nije Must.',
 'Mapiranje ide u oba smera: od hipoteze nadole (šta minimalno gradimo) i od feature liste nagore (šta sečeš). Dijagram ispod: hipoteza SMS → Must SMS send, phone capture, appointment create.',
 'Should feature-i mogu podržavati hipotezu ali nisu neophodni za prvi test — npr. no-show analytics pomaže učenju ali pilot može bez grafikona.',
 "Won't feature-i eksplicitno ne testiraju hipotezu ili su preveliki rizik — POS ne testira SMS no-show u v1.",
 "Kad founder predloži „dodajmo AI chatbot“, pitanje je: koja hipoteza? Ako nema odgovora u IDEA_BRIEF — Could ili Won't.",
 'Developer capacity: svaki Must treba rough estimate (S/M/L) od dev-a pre finalizacije — PM ne prioritizuje u vakuumu.',
 "Primer mapiranja: Hipoteza H1 „SMS smanjuje no-show“ — Must: phone field, schedule job, send SMS, confirm u UI. Should: report koliko SMS poslato. Won't: AI predikcija no-show.",
 'PRODUCT_SPEC user stories moraju mapirati na Must redove — orphan story bez hipoteze linka je red flag na review-u.',
 ],
 mermaid: `flowchart TD
 H[Hipoteza: SMS smanjuje no-show] --> M1[Must: SMS send]
 H --> M2[Must: Phone capture]
 H --> M3[Must: Appointment create]
 S1[Should: Analytics] --> H
 W1[Won't: POS] --> X[Ne testira H]`,
 table: {
 headers: ['Feature', 'Hipoteza', 'Must?', 'Ako izbacimo'],
 rows: [
 ['SMS 24h reminder', 'H1 core value', 'Da', 'Ne testiramo hipotezu'],
 ['Today dashboard', 'Daily habit / retention', 'Da', 'Slabiji pilot signal'],
 ['Dark mode', 'Nijedna', 'Ne', 'Nema uticaja na test'],
 ['POS', 'Nijedna u v1', "Won't", 'Scope explosion'],
 ],
 },
 },
 {
 id: 'ai-prioritizacija',
 title: 'AI za prioritizaciju',
 paragraphs: [
 'AI (Claude/MoSCoW prompt iz ai-for-research lekcije) može sortirati feature listu — korisno kad imaš 20 kandidata iz intervjua i competitor matrix-a.',
 "Uvek attach: core hipoteza, raspoloživi okvir, broj developera, postojeći Must iz spec draft-a. Prompt: „Max 5 Must, eksplicitna Won't sa razlozima, predloži cut line ako ne staje u dogovoreni okvir“.",
 'AI će skoro uvek staviti previše u Must — tvoja obaveza je sečenje. Founder i dev capacity su realni limiti; AI ne zna vaš sprint.',
 'Posle AI output-a: uporedi sa COMPETITOR_MATRIX — da li Must pokriva table stakes ili samo diferencijator? Table stakes minimum, ne sve što Booksy ima.',
 'Diskutuj AI predlog sa developer-om na 15 min — „šta je najkraći put do prvog sms_sent event-a?“ To često definiše pravi Must redosled.',
 'Ne koristi AI za prioritizaciju bez liste feature-a iz evidence — inače generiše generički SaaS feature set (notifications, admin, API).',
 'Dokumentuj finalnu odluku u MVP_PRIORITIZATION.md sa datumom i „Approved by“ — AI draft history nije approval.',
 "Primer: AI stavi „user roles“ u Must — ti sečeš na Won't v1 jer pilot ima samo vlasnika kao jedinog user-a.",
 ],
 code: [
 {
 language: 'text',
 title: 'MoSCoW prompt',
 code: `Evo liste feature-a: [paste]
Core hipoteza: [paste]
Raspoloživi okvir: [opiši capacity i ograničenja], 1 developer.

Prioritizuj MoSCoW. Max 5 Must.
Za svaki Must objasni koja hipoteza.
Eksplicitna Won't lista sa razlozima.
Ako lista ne stane u raspoloživi okvir — predloži cut line.`,
 },
 ],
 callouts: [
 {
 type: 'ai-trap',
 content: 'AI će staviti sve u Must. Ti sečeš — founder i dev capacity su realni limiti. Max 5 Must je pravilo, ne sugestija.',
 },
 {
 type: 'task',
 content: 'Pre predaje developer-u: review Must liste sa founder-om. Jedan sastanak, 30 min, finalna cut line zapisana u repo.',
 },
 ],
 },
{
id: 'rezanje-scopea',
title: 'Kako se scope seče bez gubitka smisla',
paragraphs: [
'Scope se ne seče ravnomerno po svim delovima proizvoda. Prvo napiši end-to-end put do vrednosti i zaštiti njegove neophodne korake. Za SMS podsetnik to su unos termina, validan telefon, zakazivanje i potvrda slanja; bez jednog od njih test više nije celovit.',
'Razlikuj uklanjanje feature-a od pojednostavljivanja implementacije. Automatsko slanje može postati ručni trigger u pilotu ako i dalje testira da li podsetnik donosi vrednost. Nasuprot tome, uklanjanje samog SMS-a uništava core hipotezu.',
'Za svaki Must pitaj šta se dešava ako ga nema. Ako odgovor glasi „izgleda manje profesionalno“, to verovatno nije Must. Ako odgovor glasi „korisnik ne može da doživi obećanu vrednost ili ne možemo da izmerimo rezultat“, argument je mnogo jači.',
'Sečenje treba da uzme u obzir operativni rad. Feature može biti ručan iza scene ako tim može bezbedno da ga podrži za mali pilot. Concierge korak nije varanje; to je način da testiraš vrednost pre automatizacije, uz jasno dokumentovanu granicu.',
'Ne prebacuj rizik na korisnika pod izgovorom MVP-a. Nedostatak custom teme je prihvatljiv, ali gubitak termina, nejasno slanje ili curenje telefona nije. Viability uključuje pouzdanost core puta i osnovnu bezbednost.',
'Kada tražiš cut odluku, pošalji opcije: „A čuva automatsko slanje, ali izbacuje analytics ekran; B čuva ekran, ali slanje ostaje ručno. Preporučujem A jer direktnije testira core vrednost.“ Trade-off je lakše pregledati od duge backlog liste.',
"Won't lista treba da objasni i uslov za povratak. „Multi-location se vraća kada pilot pokaže da fit account-i zaista imaju više lokacija“ je korisnije od „kasnije“. Time backlog ostaje vezan za evidence, a ne za najglasniji feature request.",
],
},

],
quiz: [
 {
 question: 'Šta MVP testira?',
 options: ['Sve feature-e konkurenta', 'Jednu core hipotezu', 'Samo dizajn', 'Ništa'],
 correctIndex: 1,
 },
 {
 question: 'Koliko Must feature-a je realno za mali MVP?',
 options: ['20+', '3-5', '0', 'Svi iz backlog-a'],
 correctIndex: 1,
 },
 {
 question: "Zašto Won't lista?",
 options: [
 'Da zaboravimo feature-e',
 'Da eksplicitno sprečimo scope creep',
 'Nije potrebna',
 'Samo za marketing',
 ],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'MVP_PRIORITIZATION',
 description:
 "Napravi MoSCoW dokument za svoj PRODUCT_SPEC. Max 5 Must sa hipoteza linkom. Minimum 3 Won't sa obrazloženjem.",
 },
}
