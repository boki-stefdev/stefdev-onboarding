import type { Lesson } from '../../types/lesson'

export const competitorAnalysis: Lesson = {
 slug: 'competitor-analysis',
 track: 'marketing',
 title: 'Konkurentska analiza — matrix i positioning',
 outcome:
 'Mapiraš direktne, indirektne i substitute konkurente, praviš COMPETITOR_MATRIX, i identifikuješ diferencijaciju zasnovanu na evidence.',
 difficulty: 'intermediate',
 whyMatters: [
 '„Nemamo konkurenciju“ je skoro uvek laž — konkurencija uključuje Excel, WhatsApp i „ništa ne radimo“.',
 'Dobra matrix pomaže spec-u (šta moramo imati Day 1) i pricing-u (gde se pozicioniramo).',
 'Founder review očekuje konkretne imena, cene (verified), i slabosti — ne generičke SWOT paragrafe.',
 ],
 sections: [
 {
 id: 'tipovi',
 title: 'Tipovi konkurencije',
 paragraphs: [
 'Direktni konkurenti rešavaju isti problem za isti segment na sličan način — npr. Booksy za zakazivanje u salonima. Oni definišu table stakes feature-e i price anchor. Ignorisanje direktnih konkurenata vodi u „iznenadno“ odbijanje od kupaca koji ih već koriste.',
 'Indirektni konkurenti rešavaju isti job drugačijim alatom — Google Calendar + ručni SMS, Notion board za taskove umesto PM softvera. Često su „dovoljno dobri“ za deo segmenta.',
 'Substitutes uključuju „doing nothing“ — korisnik toleriše problem jer nije dovoljno bolan ili nema vremena da menja naviku. Ovo je najpodcenjeniji konkurent u ranoj fazi.',
 'Manual workflow (papir, Excel, Viber grupe) je često najjači „konkurent“ u Srbiji za male biznise — besplatan, fleksibilan, poznat. Tvoja diferencijacija mora biti jasnija od „imamo app“.',
 'U stefdev COMPETITOR_MATRIX, uvek uključi bar jedan red „Ručni proces / Excel / WhatsApp“ sa kolonom Current workaround iz intervjua — ne iz AI-a.',
 'Tip konkurencije određuje sales argument: protiv direktnog — diferencijacija i cena; protiv indirektnog — ušteda vremena i manje grešaka; protiv nothing — cost of inaction iz citata.',
 'Primer mapiranja za salon app: Direktan — Booksy, Fresha. Indirektan — Google Calendar. Substitute — Viber + notes, „klijenti dolaze ili ne“. Mi — SMS fokus, jeftiniji entry.',
 'Ako u 8 intervjua 6 kaže „koristimo samo Viber i to nam odgovara“, konkurent nije Booksy — konkurent je zadovoljstvo sa workaround-om. Matrix mora to reflektovati.',
 ],
 callouts: [
 {
 type: 'tip',
 content:
 'Uvek dodaj kolonu „Current workaround“ u matrix — to je često tvoj pravi product insight iz terena, ne iz G2 review-a.',
 },
 {
 type: 'warning',
 content:
 '„Nemamo konkurenciju jer smo jedini sa AI“ nije positioning — to je red flag za founder review ovde.',
 },
 ],
 },
 {
 id: 'matrix',
 title: 'COMPETITOR_MATRIX template',
 paragraphs: [
 'Minimum 5 konkurenata u matrix-u, uključujući substitute/manual. Svaka cena mora imati datum provere i link na pricing stranicu ili screenshot arhive. UNKNOWN je bolje od pogrešnog broja.',
 'Kolone: Konkurent, Tip (direktan/indirektan/substitute), Cena verified, Ključni feature-i, Slabosti (samo sa evidence), Target segment, Izvor, Datum check.',
 'Slabosti ne smeju biti „loš UX“ bez dokaza — iz App Store review-a, intervjua („previše komplikovano“), ili tvog demo testa. AI-generated slabosti su ne koristie u deliverable-u.',
 'Red „[Mi]“ sa TBD cenama i planiranim MVP feature-ima pomaže vizuelnom gap analizi. Ne lažiraj feature-e koje nisu u Must listi.',
 'Positioning statement format: Za [ICP] koji [problem], [proizvod] je [kategorija] koji [key benefit]. Za razliku od [glavni konkurent], mi [diferencijacija — testabilna]. Jedna rečenica + jedna kontrastna rečenica.',
 'Feature gap tabela poredi Must za launch vs konkurent — šta moramo imati Day 1 da testiramo hipotezu, ne paritet sa svim Booksy modulima.',
 'Matrix se ažurira kad competitor promeni cenu ili launch-uje feature — minimum kvartalno ili pre svakog pricing odluke. Datum „Poslednje ažuriranje“ na vrhu fajla.',
 'Primer positioning-a: „Za vlasnike salona sa 2–5 frizera koji gube prihod na no-show, SalonSMS je alat za automatske podsetnike koji smanjuje ručni Viber. Za razliku od Booksy, fokusirani smo samo na podsetnike — setup ispod 10 minuta, cena ispod 4000 RSD/mes.“',
 ],
 code: [
 {
 language: 'markdown',
 title: 'COMPETITOR_MATRIX.md',
 code: `# Competitor Matrix — [Ideja]
Poslednje ažuriranje: [datum]

| Konkurent | Tip | Cena (verified) | Ključni feature-i | Slabosti | Target | Izvor | Datum check |
|-----------|-----|-----------------|-------------------|----------|--------|-------|-------------|
| Booksy | Direktan | od 99 EUR/mes | Zakazivanje, POS | Skupo za 1-osobne | Saloni 3+ | booksy.com/pricing | 2026-01-10 |
| Ručni (Viber+notes) | Substitute | 0 | Fleksibilno | No-show, haos | Svi mali | Intervjui | — |
| Fresha | Direktan | Freemium + provizija | Global, booking | Manje lokalizacije RS | Saloni | fresha.com | 2026-01-10 |
| Google Calendar | Indirektan | 0 | Poznat | Nema SMS automation | Solo | — | — |
| [Mi] | — | TBD | SMS no-show focus | — | 2-5 frizera | — | — |

## Positioning statement
Za [ICP] koji [problem], [proizvod] je [kategorija] koji [key benefit].
Za razliku od [glavni konkurent], mi [diferencijacija — mora biti testabilna].

## Feature gap analiza
| Feature | Booksy | Mi (MVP) | Must for launch? |
|---------|--------|----------|------------------|
| SMS podsetnik | Da | Da | Da |
| Fiskalna kasa | Da | Ne (Won't) | Ne |`,
 },
 ],
 table: {
 headers: ['Konkurent', 'Tip', 'Cena', 'Naša prednost', 'Rizik za nas'],
 rows: [
 ['Booksy', 'Direktan', '~99 EUR/mes', 'Jeftinije, fokus no-show', 'Brand, feature depth'],
 ['Ručni proces', 'Substitute', '0', 'Automatizacija, manje grešaka', 'Navika, besplatno'],
 ['Fresha', 'Direktan', 'Freemium', 'Lokalna podrška, jezik', 'Global scale'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 content:
 'COMPETITOR_MATRIX je input za PRODUCT_SPEC i PRICING_MODEL — founder review očekuje link iz spec-a na matrix anchor.',
 },
 ],
 },
 {
 id: 'research-metod',
 title: 'Kako istražuješ konkurente',
 paragraphs: [
 'Korak 1: Product Hunt, G2, Capterra za SaaS kategoriju — skupljaj imena i prve utiske. Filter po geografiji ako alat nudi region filter.',
 'Korak 2: Google „[problem] software Serbia“ i lokalni jezik („program za zakazivanje frizer“). Lokalni igrači često nisu na PH.',
 'Korak 3: Demo signup / free trial — screenshot ključnih ekrana, onboarding dužina, da li traže karticu. Dokumentuj datum probe.',
 'Korak 4: Pricing stranica + Wayback Machine ako sumnjaš da je cena skrivena ili promenjena. Screenshot cene u repo ili link sa datumom.',
 'Korak 5: LinkedIn — broj zaposlenih, funding, hiring (signal rasta). Ne za feature listu, za kontekst.',
 'Korak 6: App Store / Play Store reviews — stvarne slabosti u rečima korisnika, posebno 1–3 zvezdice.',
 'Korak 7: Intervjui: „Šta koristite danas? Zašto ste prestali sa X?“ — najjači signal zadovoljstva konkurencijom.',
 'Perplexity competitor scan prompt je start, ne kraj — svaki red matrix-a moraš moći da verifikuješ ručno za top 3 konkurenta.',
 ],
 links: [
 { label: 'Product Hunt', url: 'https://www.producthunt.com/' },
 { label: 'G2', url: 'https://www.g2.com/' },
 ],
 code: [
 {
 language: 'text',
 title: 'Perplexity prompt — competitor scan',
 code: `List direct and indirect competitors for [product] in [Serbia/Balkans].
Include pricing page URLs. Include manual/workaround alternatives.
Format as table. Mark any unverified price as UNKNOWN.
Include launch year and approximate company size if public.`,
 },
 ],
 table: {
 headers: ['Korak', 'Izlaz', 'Vreme', 'Dokaz'],
 rows: [
 ['Web lista', '5–10 imena', '1h', 'Linkovi u matrix'],
 ['Pricing verify', 'Cena + datum', '30 min/konkurent', 'Screenshot/URL'],
 ['Demo/trial', 'Feature notes', '1h top 3', 'Screenshots folder'],
 ['Intervjui', 'Workaround %', 'ongoing', 'SYNTHESIS citati'],
 ],
 },
 },
 {
 id: 'diferencijacija',
 title: 'Diferencijacija — ne wishful thinking',
 paragraphs: [
 'Dobra diferencijacija je testabilna i relevantna za kupca: „Jedini fokusirani na SMS no-show za salone sa <5 frizera, setup <10 min“ — kupac može proveriti setup i cenu; hipoteza je jasna.',
 'Loša diferencijacija: „Bolji UX, AI-powered, revolucionarno, personalizovano“ — bez evidence, bez MVP scope, bez razloga zašto kupac care-uje.',
 'Pitaj se: da li kupac u intervjuima pominje ovu diferencijaciju kao decision criteria? Ako ne, nije diferencijacija — to je tvoja želja.',
 'Da li možemo isporučiti diferencijaciju u raspoloživom okviru za MVP? „24/7 phone support“ nije diferencijacija za tim od dva čoveka.',
 'Diferencijacija po ceni mora imati unit economics — najjeftiniji sa negativnim marginom nije strategija.',
 'Ponekad je diferencijacija segmentacija: ne „bolji Booksy“, već „Booksy za one kojima je Booksy previše“. To je validno ako je segment dovoljno velik u SOM-u.',
 'U stefdev spec-u, sekcija Competitive context linkuje na matrix i jednu rečenicu positioning-a — developer ne mora čitati ceo matrix, ali mora znati šta NE gradimo (paritet sa enterprise).',
 'Primer testa diferencijacije u pilotu: 5 salona probaju samo SMS feature — ako retention zavisi od POS-a koji nemamo, diferencijacija „samo SMS“ je pogrešna ili segment pogrešan.',
 ],
 callouts: [
 {
 type: 'warning',
 content:
 'Ne kopiraj feature listu konkurenta u MVP. Identifikuj 1–2 Must feature-a koji testiraju hipotezu. Paritet sa Booksy POS-om nije MVP za stefdev salon pilot.',
 },
 {
 type: 'ai-trap',
 content:
 'AI će izmisliti „slabosti“ konkurenata. Slabost mora doći iz review-a, intervjua, ili tvog demo testa. Ako nema izvora — kolona Slabosti ostaje prazna ili UNKNOWN.',
 },
 {
 type: 'tip',
 title: 'Diferencijacija = odluka',
 content:
 'Positioning statement je input za landing copy, cold email i pricing tier — ne dekoracija na kraju matrix-a.',
 },
 ],
 },
{
id: 'alternative-kupca',
title: 'Konkurent je i ono što kupac radi danas',
paragraphs: [
'Kupac ne poredi uvek tvoj proizvod sa drugim SaaS alatom. Češće poredi promenu sa poznatim tokom rada: papirnom sveskom, Viber porukom, Google Calendar-om ili sopstvenim pamćenjem. Zato razgovor počinje pitanjem „Kako ste poslednji put rešili ovo?“',
'Za svaki workaround zapiši njegove stvarne prednosti. Papir nema onboarding, Viber je već instaliran, a recepcioner poznaje postojeću rutinu. Ako matrix navodi samo mane alternativa, propuštaš razlog zbog kog kupac još nije prešao na softver.',
'Trošak promene je deo konkurencije: unos postojećih termina, učenje tima, promena broja telefona ili strah od gubitka podataka. Proizvod može biti bolji na papiru, a ipak izgubiti jer migracija deluje rizičnije od trenutnog problema.',
'Posmatraj trenutak prebacivanja. Salon možda trpi ručni proces dok nema dovoljno termina, a počinje da traži alat kada zaposli recepcionera ili otvori drugu lokaciju. Takav trigger je korisniji za positioning i outbound od opšte tvrdnje da je postojeći proces „haotičan“.',
'U matrix dodaj kolone „Zašto ostaju“ i „Šta bi ih nateralo da promene“. Popuni ih citatima i ponašanjem iz intervjua. Time konkurentska analiza postaje input za onboarding, pricing i prodajnu poruku, a ne samo katalog feature-a.',
'Ako dva segmenta biraju različite alternative, nemoj ih prosečiti. Solo frizer možda koristi notes, a veći salon Booksy; isti proizvod i ista cena neće nužno odgovarati oboma. Razlika je signal za uži ICP ili odvojene ponude.',
'Slack update može biti: „Booksy nije glavni protivnik u našem uzorku; šest salona ostaje na Viberu jer nema setup-a i besplatan je. Predlažem da testiramo import termina i poruku o uštedi admin vremena.“ To povezuje nalaz sa konkretnom product odlukom.',
],
},

],
quiz: [
 {
 question: 'Ko je često najjači konkurent za male biznise?',
 options: ['Enterprise SAP', 'Ručni proces / Excel / WhatsApp', 'Samo direktni SaaS', 'Nema konkurencije'],
 correctIndex: 1,
 },
 {
 question: 'Šta mora svaka cena u matrix-u imati?',
 options: ['Samo broj', 'Datum provere i izvor/link', 'AI estimate', 'Ništa'],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'COMPETITOR_MATRIX',
 description:
 'Napravi matrix sa minimum 5 redova (uključujući substitute). Verifikuj cene sa linkom. Napiši positioning statement i feature gap tabelu.',
 },
}
