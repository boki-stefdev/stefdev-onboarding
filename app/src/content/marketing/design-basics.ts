import type { Lesson } from '../../types/lesson'

export const designBasics: Lesson = {
 slug: 'design-basics',
 track: 'marketing',
 title: 'UI/UX osnove — flow, hijerarhija, stanja',
 outcome:
 'Čitaš i komentarišeš UI flow-ove, razumeš hijerarhiju i empty/loading/error stanja, i daješ developer-u korisne design reference — bez da si dizajner.',
 difficulty: 'beginner',
 whyMatters: [
 'Loš UX u MVP-u ubija retention pre nego što analytics uopšte pokaže problem.',
 'Product mora prepoznati missing states (empty, error) u spec-u — developer ih inače zaboravi.',
 'Reference sajtovi i wireframe-i u spec-u štede sate debate na Slack-u.',
 ],
 sections: [
 {
 id: 'flow',
 title: 'User flow — mentalni model',
 paragraphs: [
 'User flow je putanja korisnika od ulaska do cilja — npr. signup → onboarding → first appointment → first SMS scheduled → activation. U stefdev spec-u, flow se crta pre piksela: Figma wireframe, Mermaid u MD, ili čak numbered lista koraka sa trigger/screen/outcome.',
 'Svaki korak ima: trigger (šta pokreće), ekran (šta korisnik vidi), akcija (šta klikne/unese), success/failure outcome (šta se dešava posle). Bez outcome-a, dev ne zna šta prikazati kad API padne.',
 'Happy path je najkraći put do activation event-a iz PRODUCT_SPEC. Za salon app: login → add appointment sa telefonom → save → SMS scheduled confirmation. Sve ostalo je sekundarno u v1.',
 'Error path-ovi: minimum 2–3 u spec-u za ključne korake — invalid phone, network fail, empty lista. „Happy path + 2 error path-a“ pravilo sprečava blank screen u produkciji.',
 'Flow review pitanja: Gde korisnik može da se izgubi? Koliko koraka do prve vrednosti? Da li se može preskočiti onboarding ako nije obavezan? Mobile: da li palac doseže primary CTA?',
 'Ne crtaj 20 ekrana za MVP — 5–8 ključnih dovoljno. Ostatak ide u backlog sa linkom na flow „future“.',
 'Primer Mermaid flow-a u spec-u pomaže developer-u i PM acceptance testu — isti dijagram koristiš u LAUNCH_CHECKLIST „prođi happy path“.',
 'U stefdev B2B mobilnom kontekstu (salon, teren), flow mora raditi jednom rukom na telefonu — desktop-only flow je bug za našu ICP.',
 ],
 mermaid: `flowchart LR
 A[Landing] --> B[Signup]
 B --> C[Onboarding]
 C --> D[First appointment]
 D --> E[SMS scheduled]
 E --> F[Activation ✓]`,
 callouts: [
 {
 type: 'tip',
 content: '„Happy path“ + 2-3 error path-a u spec-u = developer zna šta graditi kad nešto pođe po zlu. Bez toga, error UI nastaje u 23:00 pred deploy.',
 },
 {
 type: 'task',
 content:
 'Za svaki Must epic u PRODUCT_SPEC, dodaj mini-flow (Mermaid ili numbered list) u spec ili linked FLOW.md.',
 },
 ],
 table: {
 headers: ['Korak', 'Trigger', 'Success', 'Error primer'],
 rows: [
 ['Signup', 'CTA klik', 'Account kreiran', 'Email zauzet'],
 ['Add appointment', 'Form submit', 'SMS zakazan', 'Invalid phone'],
 ['Dashboard', 'Login', 'Lista termina', 'API timeout → retry'],
 ],
 },
 },
 {
 id: 'hijerarhija',
 title: 'Vizuelna hijerarhija',
 paragraphs: [
 'Vizuelna hijerarhija vodi oko korisnika ka najvažnijoj akciji. Jedna primarna akcija po ekranu — npr. „Sačuvaj termin“ kao prominent full-width button na mobilnom; sekundarne akcije (Otkaži, Nazad) manje kontrastne ili text link.',
 'Tipografija: naslov (šta je ova stranica) > podnaslov (kontekst) > body (sadržaj) > helper text (format telefona, error hint). Ne više od 2 font weight-a u MVP-u — konzistentnost > kreativnost.',
 'Grupisanje: povezana polja blizu (ime klijenta + telefon); nepovezane akcije dalje. Forma sa 12 polja bez sekcija je UX greška za zaposlenog u salonu između klijenata.',
 'Mobile-first: većina stefdev B2B korisnika koristi telefon u salonu/na terenu. Touch target minimum ~44px; primary CTA na dnu ekrana (thumb zone) za jednoručnu upotrebu.',
 'Kontrast i čitljivost: error poruke crvene ali sa tekstom, ne samo boja; label uvek na input polju, ne samo placeholder koji nestane.',
 'Whitespace nije praznina — daje fokus. Pretrpan dashboard sa 8 widget-a gubi „ko dolazi danas“ poruku.',
 'Reference u spec-u: „Primary CTA kao Stripe checkout — jedan korak, jedan button.“ Developer i dizajner razumeju bez 10 slika.',
 'Primer lošeg hijerarhije feedback-a: „Ne sviđa mi se.“ Dobro: „Na mobilnom, Sačuvaj je ispod fold-a — predlažem sticky bottom bar full-width.“',
 ],
 callouts: [
 {
 type: 'warning',
 content:
 'Ne blokiraj MVP zbog „savršenog“ dizajna. Funkcionalan, čist UI > pixel-perfect bez korisnika. Hijerarhija i stanja su must; custom ilustracije su Could.',
 },
 ],
 },
 {
 id: 'stanja',
 title: 'Obavezna stanja (često zaboravljena)',
 paragraphs: [
 'Svaki ekran sa podacima ima pet stanja: empty, loading, error, success, partial (nedostaju podaci za punu vrednost). Developer često implementira samo „data loaded“ — spec mora eksplicitno definisati ostala.',
 'Empty state: nema podataka + objašnjenje zašto + CTA šta dalje. „Nemate zakazanih termina danas. Dodajte prvi termin.“ + button. Prazan beli ekran = korisnik misli da je app pokvaren.',
 'Loading: skeleton ili spinner, nikad blank. Za listu termina — 3 skeleton reda. Za dug API, timeout poruka posle N sekundi.',
 'Error: human-readable poruka + akcija (Pokušaj ponovo, Kontaktiraj podršku). „Nešto nije u redu“ bez retry-a je dead end.',
 'Success: toast ili inline confirmation posle save — „Termin sačuvan, SMS zakazan za sutra 10h.“ Korisnik mora znati da je akcija uspela.',
 'Partial: npr. termin bez telefona — „Dodajte broj za SMS podsetnik“ inline, ne blokiraj save ako spec dozvoljava appointment bez SMS.',
 'U PRODUCT_SPEC, tabela stanja po ključnom ekranu (Dashboard, Appointment form) sa copy na srpskom latinica — dev copy-paste ili prilagodi, PM proverava na acceptance.',
 'Primer tabele za „Danas termini“ ekran u practical task-u — empty/loading/error/success sa tačnim stringovima.',
 ],
 table: {
 headers: ['Stanje', 'Kada', 'Primer copy', 'CTA'],
 rows: [
 ['Empty', 'Nema podataka', '„Nemate zakazanih termina danas. Dodajte prvi.“', 'Dodaj termin'],
 ['Loading', 'Čeka API', 'Skeleton lista', '—'],
 ['Error', 'API fail / validacija', '„SMS nije poslat. Pokušajte ponovo.“', 'Pokušaj ponovo'],
 ['Success', 'Akcija uspela', '„Termin sačuvan.“', '—'],
 ['Partial', 'Nedostaju podaci', '„Dodajte broj telefona za SMS podsetnik“', 'Dodaj telefon'],
 ],
 },
 callouts: [
 {
 type: 'task',
 content:
 'U PRODUCT_SPEC za svaki ključni ekran dodaj tabelu stanja. Copy na srpskom, latinica. PM validira na staging pre launch-a.',
 },
 ],
 },
 {
 id: 'figma',
 title: 'Figma — view-only workflow',
 paragraphs: [
 'Ne moraš biti Figma ekspert — u timu često nema dediciranog dizajnera na MVP-u. Koristi view-only link za review, komentare na frame-ovima, i reference za developera.',
 'Wireframe pre high-fidelity: boxes i labels dovoljni za spec handoff. Cilj je alignment na flow i hijerarhiju, ne finalna paleta boja.',
 'Dev predaja: link na frame + export PNG za spec ako nema dizajnera; ili Figma Dev Mode ako dev koristi. Jedan frame = jedan ekran sa stanjima (variants ili posebni frame-ovi).',
 'Komponente: button primary/secondary, input, modal — konzistentnost kroz app. Ako dev koristi UI kit (shadcn, itd.), referenciraj komponente po imenu iz kita.',
 'Komentari u Figma: pin na element + tekst („full width mobile“). Slack screenshot nije zamena — link je u Linear issue.',
 'Mobbin i Dribbble za inspiraciju pattern-a, ne za kopiranje. U spec: „Mobbin #12345 — empty state pattern“.',
 'Ako nema Figma uopšte, Mermaid + ASCII wireframe u MD + 1 reference screenshot je prihvatljivo za stefdev MVP — bolje nego ništa.',
 'Practical task traži 1 reference link — navikni se da uvek priložiš vizuelni primer uz flow dokumentaciju.',
 ],
 links: [
 { label: 'Figma — osnove', url: 'https://help.figma.com/hc/en-us' },
 { label: 'Dribbble — inspiracija', url: 'https://dribbble.com/' },
 { label: 'Mobbin — mobile patterns', url: 'https://mobbin.com/' },
 ],
 callouts: [
 {
 type: 'tip',
 content:
 'Jedan Figma file po proizvodu, frame imena = ekran iz flow-a (01-signup, 02-dashboard-empty). Developer navigira brže.',
 },
 ],
 },
 {
 id: 'reference',
 title: 'Kako davati design feedback',
 paragraphs: [
 'Loše feedback: „Ne sviđa mi se“, „Nije moderno“, „Može lepše“. Dobro: konkretno, actionable, vezano za korisnika i hijerarhiju — „Primary CTA nije vidljiv na mobilnom ispod fold-a; predlažem sticky full-width button.“',
 'Referenciraj konkretan sajt/pattern: „Checkout flow kao Stripe — jedan korak po ekranu.“ „Empty state kao Notion — ilustracija + jedan CTA.“ Developer ima target.',
 'Accessibility basics u MVP-u: kontrast teksta (WCAG AA gde može), touch target min 44px, label na input poljima (ne samo placeholder), focus state za keyboard ako web.',
 'Feedback prioritet: (1) blokira activation? (2) blokira razumevanje? (3) estetika. U sprintu, reši 1 pre 3.',
 'Snimi screenshot ili kratak Loom za bug UX-a na staging-u — „ovde kliknem X, očekujem Y, dobijem Z“. Bolje od opšteg „ne radi dobro“.',
 'Poštuj dev vreme: batch design feedback u jednom Linear komentaru posle pregleda celog ekrana, ne 15 poruka po commit-u.',
 'U stefdev retro-u posle prvog feature-a, pitaj dev-a šta je u spec-u nedostajalo za UI — ažuriraj template stanja za sledeći projekat.',
 'Primer: umesto „forma je ružna“, napiši „polje Telefon nema format hint +381…; korisnici u intervjuu #4 pominju greške pri unosu.“',
 ],
 videos: [
 {
 youtubeId: 'YqQx75OPRa0',
 title: 'Beginning Graphic Design: Fundamentals',
 },
 ],
 callouts: [
 {
 type: 'warning',
 content:
 'Ne blokiraj MVP zbog „savršenog“ dizajna. Funkcionalan, čist UI > pixel-perfect bez korisnika. Pilot feedback će reći šta zaista smeta.',
 },
 {
 type: 'important',
 title: 'Copy je deo UX-a',
 content:
 'Srpski, latinica, ton kao u PERSONA — ne Google Translate. Error poruke piše PM u spec-u, ne dev u poslednjem času.',
 },
 ],
 },
{
id: 'ux-odluke',
title: 'UX odluke kroz pitanja korisnika',
paragraphs: [
'Za svaki ekran napiši pitanje koje korisnik pokušava da odgovori. Na dashboard-u je to možda „Ko dolazi danas?“, a na formi „Da li je termin sačuvan i podsetnik zakazan?“ Element koji ne pomaže tom pitanju treba pomeriti, umanjiti ili ukloniti.',
'Posmatraj flow pod realnim uslovima korišćenja. Vlasnik salona možda unosi termin jednom rukom između klijenata, na slabijem telefonu i uz prekide. Dizajn koji radi samo u mirnom desktop scenariju nije prilagođen tom kontekstu.',
'Pre nego što dodaš pomoćni tekst, proveri da li labela, redosled i default vrednost mogu sprečiti grešku. Na primer, format telefona uz polje i primer +381… smanjuju potrebu za error porukom tek posle submit-a.',
'Povratna informacija mora odgovarati posledici akcije. Toast „Sačuvano“ je preslab ako korisnik treba da zna kada ide SMS; poruka „Termin sačuvan, podsetnik zakazan za 10:00“ zatvara mentalnu petlju.',
'Za error stanje definiši sledeću moguću akciju. Ako provider ne radi, korisniku treba informacija da li će sistem pokušati ponovo, da li treba ručno da pošalje poruku i gde vidi status. Samo crveni tekst ostavlja ga bez plana.',
'Design feedback veži za zadatak i evidence: „CTA je ispod tastature na mobilnom i blokira brzo čuvanje termina“ je bolji komentar od „dugme mi deluje čudno“. Dodaj screenshot, expected behavior i prioritet po uticaju na activation.',
'Slack poruka za UX odluku može biti: „Na testu je nejasno da li je SMS samo sačuvan ili stvarno zakazan. Predlažem precizniji success copy i status uz termin; screenshot i tekst su u issue-u.“ Time razgovor ostaje konkretan i proverljiv.',
],
},

],
quiz: [
 {
 question: 'Šta je empty state?',
 options: [
 'Ekran kad nema podataka + CTA šta dalje',
 'Loading spinner',
 'Error 500',
 'Login forma',
 ],
 correctIndex: 0,
 },
 {
 question: 'Koliko primarnih akcija po ekranu?',
 options: ['5-10', '1', '0', 'Koliko god stane'],
 correctIndex: 1,
 },
 {
 question: 'Zašto mobile-first za naše B2B proizvode?',
 options: [
 'Jer developer voli',
 'Korisnici često rade sa telefona u terenu/salonu',
 'Nije bitno',
 'Samo za B2C',
 ],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'Flow + stanja za jedan ekran',
 description:
 'Za „Danas termini“ ekran iz PRODUCT_SPEC: nacrtaj flow (Mermaid), tabelu 4 stanja (empty/loading/error/success), i 1 reference link sa Mobbin/Dribbble.',
 },
}
