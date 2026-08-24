import type { Lesson } from '../../types/lesson'

export const callsOutbound: Lesson = {
 slug: 'calls-outbound',
 track: 'marketing',
 title: 'Pozivi i outbound — outreach sa etikom',
 outcome:
 'Pišeš cold email i call script, gradiš outreach sekvencu, i sprovodiš field research profesionalno — bez spama i lažnih partnership-a.',
 difficulty: 'intermediate',
 whyMatters: [
 'Customer discovery i prodaja često zahtevaju cold outreach — loš outreach uništava reputaciju brenda pre launch-a.',
 'Strukturisan script drži te u discovery modu umesto sales pitch-a.',
 'Dokumentacija svakog kontakta hrani CRM/listu i omogućava follow-up bez haosa.',
 ],
 sections: [
 {
 id: 'pipeline',
 title: 'Od lead-a do pipeline-a',
 paragraphs: [
 'Outbound pipeline u discovery procesu: Lead (iz OUTREACH_LIST) → Account research → ICP fit score → Personalizovan outreach → Response → Discovery call → INTERVIEW_NOTES → Next step (referral / pilot / archive).',
 'Lead nije „bilo ko sa emailom“ — lead je account koji prolazi ICP filter pre prvog touch-a. Fit <3 ne zaslužuje email; fit 4–5 ide u prvi talas.',
 'Account research: 5 min po account-u — Google Maps recenzija, Instagram poslednji post, APR ako B2B. Jedna konkretna rečenica personalizacije u email-u dokazuje da nisi bot.',
 'Ne šalji 500 identičnih emailova. Volume bez personalizacije je spam; u malom tržištu (Beograd saloni) reputacija se širi brzo.',
 'Response handling: pozitivan → book call u roku 24h; negativan → thank you + archive; „kasnije“ → nurture sa datumom follow-up u listi.',
 'Pipeline metrike koje pratiš: contacted, reply rate, interview booked, completed. Ne samo „poslato 100 emailova“.',
 'Sve u OUTREACH_LIST.csv u repo-u — status, notes, last_contacted. Slack DM „razgovarao sam sa Markom“ bez update liste je gubitak podataka.',
 'Primer dnevnog cilja: 5 personalizovanih emailova fit 4+, 30 min admin update liste, 1–2 discovery poziva. Kvalitet > kvantitet.',
 ],
 mermaid: `flowchart LR
 A[Outreach list] --> B[ICP fit 4-5]
 B --> C[Email 1]
 C --> D{Reply?}
 D -->|Da| E[Discovery call]
 D -->|Ne| F[Follow-up D3]
 F --> G[Follow-up D7]
 G --> H[Archive / nurture]`,
 table: {
 headers: ['Faza', 'Akcija', 'Cilj', 'Dokument'],
 rows: [
 ['Research', 'ICP fit, 1 personal detail', 'Spreman email', 'OUTREACH_LIST'],
 ['Touch 1', 'Cold email/DM', 'Book call', 'OUTREACH_SEQUENCE'],
 ['Call', 'Problem interview', 'INTERVIEW_NOTES', 'INTERVIEW_GUIDE'],
 ['Follow-up', 'Thank you + referral', 'Pipeline', 'OUTREACH_LIST status'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 content:
 'outbound predstavljaš transparentno — stefdev / tvoje ime, istraživanje, opt-out. Nikad lažno partnerstvo ili „tim iz [poznata firma]“.',
 },
 ],
 },
 {
 id: 'cold-email',
 title: 'Cold email primer',
 paragraphs: [
 'Cold email u discovery fazi: max 120 reči, jedan pain point (iz ICP research), jedno pitanje na kraju, opt-out, bez attachment-a i bez hype-a. Cilj je 15-min razgovor, ne prodaja.',
 'Subject line: konkretan, ne clickbait — „Pitanje o zakazivanju u [Salon XYZ]“ bolje od „Revolucionarna prilika“.',
 'Prvi pasus: personalizacija (recenzija, Instagram, lokalni detalj). Drugi: ko si i zašto pišeš (istraživanje, ne prodaja). Treći: jedno pitanje + predlog vremena. Potpis: ime, telefon opciono.',
 'Opt-out: „Ako niste zainteresovani, javite ‚ne hvala‘ — neću više pisati.“ Poštuj odmah. GDPR i reputacija.',
 'Ne lažiraj da ste već partneri, klijenti, ili da „pratite njihov rad godinama“ ako nije tačno. Jedna laž = burn ceo segment u malom gradu.',
 'A/B test subject-a tek ako šalješ 50+ — inače ručno prilagodi. Za pilot outreach, 5 savršenih emailova > 50 generičkih.',
 'AI draft + ti edituješ personalizaciju i proveravaš ime/salon. AI ne zna da li je Salon XYZ zatvoren.',
 'Primer ispod — prilagodi segmentu; zadrži strukturu i ton PRofesionalnog, ljudskog.',
 ],
 code: [
 {
 language: 'text',
 title: 'Cold email — discovery (ne prodaja)',
 code: `Predmet: Pitanje o zakazivanju u [Salon XYZ]

Zdravo [Ime],

Video sam na Google Maps da [Salon XYZ] ima odlične recenzije —
čestitam na [konkretno iz review-a].

Radim kratko istraživanje o tome kako saloni u Beogradu
rešavaju propuštene termine (no-show). Nisam u prodaji —
samo bih 15 minuta čuo kako vi to radite danas.

Da li bi vam odgovarao kratki poziv ove nedelje?

Ako niste zainteresovani, samo javite "ne hvala" — neću više pisati.

Pozdrav,
[Ime]
[Telefon]`,
 },
 ],
 callouts: [
 {
 type: 'company-rule',
 content:
 'Nikad ne lažiraj da smo već partneri, klijenti, ili „tim iz [poznata firma]“. Transparentnost je obavezna u stefdev outreach-u.',
 },
 {
 type: 'tip',
 title: 'DM vs email',
 content:
 'Za aktivne IG biznis naloge, DM ponekad bolji reply rate — isti ton, kraće, jedno pitanje. Max 2 DM bez odgovora.',
 },
 ],
 },
 {
 id: 'call-script',
 title: 'Call script — discovery poziv (5–15 min)',
 paragraphs: [
 'Call script drži te u discovery modu — uvod, permission, core pitanja, zatvaranje. Ne čitaš robotski; koristiš kao checklist. Trajanje 15 min za prvi poziv, 5 min za follow-up.',
 'Pre poziva (2 min): otvori INTERVIEW_GUIDE + notes template, proveri ime i jedan personal detail, mirno okruženje.',
 'Uvod (30 sec): ime, hvala, podsetnik na email, „nisam ovde da prodajem, istraživanje o [tema]“, potvrda vremena.',
 'Permission (15 sec): notes/snimanje, mogu preskočiti pitanja.',
 'Core (10 min): kako zakazuju, poslednji incident, frekvencija, alati, pain — iz INTERVIEW_GUIDE, open pitanja.',
 'Zatvaranje (2 min): hvala, referral pitanje, dozvola za follow-up kad imate ranu verziju.',
 'Ako pitaju za cenu/proizvod: „Još istražujemo — vaš input definiše šta gradimo. Rana verzija besplatna za 3–5 salona koji testiraju“ — samo ako founder odobrio pilot uslove.',
 'NE RADITI: monolog >2 min, kritika njihovog rešenja, obećanja feature-a, sales pritisak.',
 'Posle poziva: INTERVIEW_NOTES u 2h, outreach lista status → interviewed.',
 ],
 code: [
 {
 language: 'text',
 title: 'CALL_SCRIPT.md',
 code: `## Discovery call — [Segment]

### Pre poziva (2 min)
- Otvori INTERVIEW_GUIDE + notes template
- Proveri ime, salon, jedan personal detail

### Uvod (30 sec)
"Zdravo [Ime], ja sam [Ime] — hvala na vremenu.
Kao što sam pisao, radim istraživanje o [tema] —
nisam ovde da prodajem. Imamo 15 minuta?"

### Permission (15 sec)
"Možda ću pisati notes — da li vam to odgovara?
Možete preskočiti bilo koje pitanje."

### Core pitanja (10 min)
1. Kako danas zakazujete klijente?
2. Poslednji put kad je klijent propustio termin — šta ste uradili?
3. Koliko često se to dešava?
4. Da li koristite neki alat ili aplikaciju?
5. Šta vam najviše smeta u tom procesu?

### Zatvaranje (2 min)
"Hvala puno — ovo mi je jako pomoglo.
Da li biste preporučili nekoga drugog sa kim bih mogao da razgovaram?
Mogu li vam se javiti kad imamo ranu veru za test?"

### Ako pitaju za cenu/proizvod
"Još uvek istražujemo — vaš input definiše šta gradimo.
Rana verzija bi bila besplatna za 3-5 salona koji žele da testiraju."

### NE RADITI
- Ne monolog više od 2 min
- Ne kritikovati njihovo trenutno rešenje
- Ne obećavati feature-e bez founder approval`,
 },
 ],
 },
 {
 id: 'sekvenca',
 title: 'OUTREACH_SEQUENCE template',
 paragraphs: [
 'OUTREACH_SEQUENCE.md definiše kanale prioritet, dnevne akcije, template verzije, i etiku. Jedan dokument po kampanji/ideji — ne mešaj sekvence za dva proizvoda.',
 'Kanali prioritet: warm intro (najjači) → Instagram DM (aktivni lokalni biznis) → email (javno) → telefon (samo fit 5, nema odgovora na email).',
 'Sekvenca D0 email → D3 follow-up bump → D7 final → D8+ archive ili nurture lista. Max 3 touchpoint-a bez odgovora — poštuj inbox.',
 'Svaki template ima verziju (cold-discovery-v1) — kad menjaš copy posle niskog reply rate, verzioniši i beleži reply rate u notes.',
 'Etika sekcija: opt-out odmah, max 3 touch, bez kupljenih lista bez consent-a, GDPR minimal PII u listi (ne čuvaj više nego treba).',
 'Koordinacija sa timom: ako dva člana kontaktiraju isti account — katastrofa. OUTREACH_LIST owner kolona ili „claimed by“.',
 'Primer D3 follow-up: „Samo bump — da li je 15 min ove nedelje moguće? Ako ne, ‚ne hvala‘ je OK.“ Kratko.',
 'Primer D7 final: „Poslednji put se javljam u vezi istraživanja — slobodno ignorišite ako nije prioritet. Hvala na vremenu.“ Zatvara petlju profesionalno.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'OUTREACH_SEQUENCE.md',
 code: `# Outreach Sequence — [Kampanja]

## Kanali (prioritet)
1. Warm intro (poznanik preporuči)
2. Instagram DM (aktivni biznis nalog)
3. Email (ako javno)
4. Telefon (samo ako ICP fit 5 i nema odgovora na email)

## Sekvenca
| Dan | Akcija | Template | Cilj |
|-----|--------|----------|------|
| D0 | Email 1 | cold-discovery-v1 | Book call |
| D3 | Follow-up | bump-short | Reply |
| D7 | Final | last-touch | Close loop |
| D8+ | Archive | — | Nurture list |

## Etika
- Opt-out odmah po zahtevu
- Max 3 touchpoint-a bez odgovora
- Ne koristiti kupljene liste bez consent-a
- GDPR: ne čuvati više PII nego što treba`,
 },
 ],
 callouts: [
 {
 type: 'warning',
 content: 'Cold calling bez research-a i personalizacije = spam. ICP fit <3 ne zaslužuje poziv. Telefon je poslednji kanal, ne prvi.',
 },
 ],
 },
 {
 id: 'field',
 title: 'Field research — poseta lokaciji',
 paragraphs: [
 'Ponekad moraš fizički otići: broj paketa u pošti, cene na licu mesta, kako izgleda checkout, kako salon prima walk-in. Web ne zamenjuje 15 min posmatranja.',
 'Uvek predstavi se transparentno: „Radim istraživanje za [tema], da li mogu par pitanja?“ Ne predstavlja se kao tajni kupac osim ako metodologija eksplicitno zahteva i etički je OK.',
 'Pitaj dozvolu za notes; ne snimaj video/audio bez saglasnosti. Poštuj zaposlene koji su zauzeti — kratko, van špice ako moguće.',
 'Dokumentuj: datum, lokacija, adresa, šta si video/čuo, foto samo ako dozvoljeno. FIELD_NOTES.md u research folderu.',
 'Field + intervju combo: poseta daje kontekst pre poziva sa vlasnikom — „bio sam u okolini, primetio sam X“ samo ako je tačno i nije creepy.',
 'Bezbednost i profesionalnost: ne ulazi u zatvorene prostore bez poziva; poštuj „ne smetajte“.',
 'field notes idu u evidence log kao izvor „field observation“ sa medium pouzdanošću — ne zamenjuju intervjue, dopunjuju.',
 'Primer: poseta 5 salona u istoj ulici — 3 koriste samo telefon za zakazivanje, 1 ima Booksy sticker — qualitative signal za COMPETITOR_MATRIX penetration.',
 ],
 callouts: [
 {
 type: 'task',
 content:
 'Posle svakog outbound dana: ažuriraj outreach listu (status, notes, next action). Minimum 30 min admin vremena. Bez admin-a, pipeline je iluzija.',
 },
 {
 type: 'tip',
 content:
 'Batch outreach u istom delu grada — field + email follow-up istog dana povećava personalizaciju („bio sam u blizini vašeg salona na Bulevaru“).',
 },
 ],
 links: [
 { label: 'CAN-SPAM / email best practices', url: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business' },
 ],
 },
{
id: 'prirodna-komunikacija',
title: 'Poruke koje zvuče kao čovek',
paragraphs: [
'Prirodna outreach poruka pokazuje zašto pišeš baš toj osobi. Jedan tačan detalj o salonu ili načinu zakazivanja vredi više od uvoda „nadam se da ste dobro“. Personalizacija nije kompliment; to je dokaz relevantnosti.',
'Koristi reči koje bi izgovorio u normalnom razgovoru. „Istražujem kako saloni rešavaju propuštene termine“ zvuči jasnije od „sprovodimo inovativnu validaciju tržišne potrebe“. Ako moraš da čitaš poruku dva puta, verovatno je previše uglađena.',
'Jedna poruka ima jedan cilj. U discovery fazi to je odgovor na kratko pitanje ili dogovor za razgovor, ne demo, cenovnik i newsletter signup odjednom. Više CTA-ova povećava napor i smanjuje verovatnoću odgovora.',
'Ne pretvaraj personalizaciju u neprijatno praćenje. Javni podatak poput booking linka ili recenzije je dovoljan; nema potrebe da navodiš privatne detalje ili svaki post koji je osoba objavila. Relevantnost mora ostati profesionalna.',
'Follow-up dodaje kontekst ili olakšava izlaz, ne samo „bump“. Na primer: „Javljam se još jednom jer me zanima da li termine vodite ručno ili kroz alat. Ako tema nije relevantna, slobodno napišite ne.“',
'Pre slanja pročitaj poruku naglas i proveri ime, firmu, tvrdnju i opt-out. AI može napraviti draft, ali greška u nazivu salona ili izmišljeni kompliment odmah pokazuje automatizaciju i kvari poverenje.',
'Kada tražiš review od kolege, napiši: „Pogledaj da li poruka zvuči kao research, ne prodaja, i da li je pitanje dovoljno lako za odgovor.“ Takav zahtev dobija korisniji feedback od opšteg „kako ti se čini copy?“',
],
},

],
quiz: [
 {
 question: 'Šta je cilj cold email-a u discovery fazi?',
 options: ['Zatvoriti prodaju odmah', 'Zakazati kratki problem intervju', 'Poslati 1000 emailova', 'Spam'],
 correctIndex: 1,
 },
 {
 question: 'Koliko follow-up-a bez odgovora pre archive?',
 options: ['10', '3', '0', '50'],
 correctIndex: 1,
 },
 {
 question: 'Šta je ne koristi u outreach-u?',
 options: [
 'Personalizacija',
 'Lažno predstavljanje kao partner',
 'Opt-out opcija',
 'Dokumentovanje kontakta',
 ],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'OUTREACH_SEQUENCE + 5 kontakata',
 description:
 'Napiši OUTREACH_SEQUENCE.md, cold email i call script za svoju ideju. Kontaktiraj 5 ICP fit 4+ account-a. Dokumentuj u outreach listi.',
 },
}
