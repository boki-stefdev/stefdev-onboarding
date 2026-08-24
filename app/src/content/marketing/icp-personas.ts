import type { Lesson } from '../../types/lesson'

export const icpPersonas: Lesson = {
 slug: 'icp-personas',
 track: 'marketing',
 title: 'ICP, persone i Jobs To Be Done',
 outcome:
 'Razlikuješ ICP (idealni account), personu (uloga u odluci) i JTBD (napredak koji korisnik želi) — bez fictional fluff-a.',
 difficulty: 'intermediate',
 whyMatters: [
 'Bez ICP-a, outreach i ads pucaju u prazno — trošiš vreme na account-e koji nikad neće kupiti.',
 'Persona bez intervjua je fiction; persona sa citatima vodi spec i copy.',
 'JTBD fokusira na „posao“ koji korisnik rešava, ne na demografiju (37-godišnja majka iz Novog Sada).',
 ],
 sections: [
 {
 id: 'icp',
 title: 'ICP — Ideal Customer Profile',
 paragraphs: [
 'ICP (Ideal Customer Profile) opisuje tip account-a ili kompanije koja najbolje odgovara tvom proizvodu — firmographics (industrija, veličina, geografija) plus behavioral signals (šta rade, šta koriste, o čemu se žale). ICP nije persona sa imenom i slikom stock fotke.',
 'Za B2B u projektima, ICP je filter za OUTREACH_LIST: fit 4–5 ide u prvi talas, fit 1–2 se ne kontaktira. Bez ICP-a, svaki salon u gradu izgleda jednako dobar — a nisu.',
 'Firmographics primer: frizerski salon, 2–5 zaposlenih, Beograd/Novi Sad, registrovan APR, aktivan Google Maps profil sa recenzijama u poslednjih 6 meseci.',
 'Positive behavioral signals: žali se na no-show u intervjuu, već plaća neki SaaS (Booksy trial), odgovara na DM u roku 48h, vlasnik vodi Instagram biznis nalog.',
 'Negative signals (disqualify): solo freelancer bez fizičkog salona, samo cash bez smartphone-a, salon u procesu zatvaranja, enterprise lanac sa centralnim IT odlukama van tvog sales reach-a.',
 'Economic buyer mora biti eksplicitan: uloga (vlasnik), budget authority (da/ne), tipičan budget range iz intervjua (ASSUMPTION dok N mali).',
 'ICP se iterira posle svakih 5–10 intervjua. Ako svi najbolji signali dolaze od kozmetičkih studija umesto frizerskih, ažuriraš ICP i outreach kriterijume — dokumentuj promenu u ICP.md changelog sekciji.',
 'Primer ICP fit scoring: +1 ima 2–5 zaposlenih, +1 no-show pomenut u javnom review ili intervjuu, +1 nema online booking, +1 vlasnik direktan kontakt, -2 koristi enterprise Booksy sa zadovoljstvom.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'ICP definicija',
 code: `## ICP — [Proizvod]

### Firmographics
- Industrija: [šifra / opis]
- Veličina: [broj zaposlenih / prihod]
- Geografija: [gradovi, region]
- Tech maturity: [koristi smartphone, ima Instagram biznis nalog]

### Behavioral signals (positive)
- Žali se na no-show u intervjuu
- Već plaća neki SaaS (Booksy trial)
- Aktivan na Google Maps (recenzije)

### Negative signals (disqualify)
- Solo freelancer bez salona
- Samo cash, bez smartphone-a
- U procesu zatvaranja biznisa

### Economic buyer
- Uloga: vlasnik / direktor
- Budget authority: da, do [X RSD/mes]`,
 },
 ],
 table: {
 headers: ['Dimenzija', 'Idealno', 'Disqualify', 'Izvor evidence'],
 rows: [
 ['Veličina', '2–5 zaposlenih', 'Solo ili 20+', 'Intervjui, Maps'],
 ['Geografija', 'BG, NS pilot', 'Van RS v1', 'GTM plan'],
 ['Tech', 'Smartphone, IG biznis', 'Bez digitalnog kanala', 'Outreach'],
 ['Problem', 'No-show top-3 pain', '„Nemam problem“', 'Intervjui'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 content:
 'ICP.md u stefdev repo-u mora imati datum poslednje izmene i broj intervjua na kojima se zasniva. ICP pre prvog intervjua = HYPOTHESIS sekcija.',
 },
 ],
 },
 {
 id: 'persona',
 title: 'Persona — ljudska uloga',
 paragraphs: [
 'Persona = konkretna uloga u buying procesu, ne demografski stereotip. U B2B: Economic buyer (plaća), User (svakodnevno koristi), Champion (gura interno), Blocker (IT, računovodstvo). Jedan čovek može biti buyer + user u malom salonu.',
 'Za mali salon tipično: vlasnik (buyer + user), recepcioner (daily user ako postoji), frizer (indirect — ne odlučuje o softveru). Spec mora rešiti vlasnika flow prvi; recepcioner može biti v2.',
 'Svako polje persona kartice mora imati „evidence from“ — broj intervjua ili doslovni citat. Ciljevi: „smanjiti prazne termine (7/8 intervjua)“. Frustracije: samo citati u navodnicima sa intervju #.',
 'Ime persone može biti fiktivno (Marko) ali ponašanje mora biti realno iz sinteze. „Marko voli AI“ bez citata je fiction.',
 'Persona služi spec-u (ko vidi koji ekran), copy-ju (ton, jezik), i sales-u (koji argument — vreme vs novac vs nervi). Za salon vlasnika često pobedjuje „vrati mi sat vremena dnevno“ pre „AI analytics“.',
 'Više persona samo ako stvarno imaš različite uloge u intervjuima. Jedna persona je bolja od tri generičke.',
 'U stefdev PERSONA.md, sekcija „Kako ga naći“ povezuje marketing kanal sa ICP signalima — Instagram, Maps, preporuka drugih salona.',
 'Primer frustracije sa evidence: „Klijenti zaborave, ja gubim 20% dana“ — intervju #3, strong signal. Ne: „Frustriran je sporim softverom“ bez citata.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'PERSONA.md primer',
 code: `## Persona: Marko — vlasnik frizerskog salona

**Uloga:** Economic buyer + daily user
**ICP fit:** 5/5

### Ciljevi
- Smanjiti prazne termine (evidence: 7/8 intervjua)
- Više vremena za frizerstvo, manje admina

### Frustracije (citati)
- "Klijenti zaborave, ja gubim 20% dana" — intervju #3
- "Booksy mi je previše komplikovan za moj mali salon" — intervju #5

### Trenutno rešenje
Viber grupa + notes u telefonu

### Decision criteria
- Cena < 5.000 RSD/mes
- Setup < 1 sat
- SMS na srpskom

### Kako ga naći
Instagram, Google Maps, preporuka drugih salona`,
 },
 ],
 callouts: [
 {
 type: 'ai-trap',
 content:
 'Ne generiši personu iz AI-a pre intervjua. AI persona je hipoteza — označi HYPOTHESIS dok nemaš 5+ intervjua. Posle intervjua, AI može pomoći da formatiraš citate — ne da ih izmisli.',
 },
 {
 type: 'tip',
 title: 'Buyer vs user',
 content:
 'Ako user nije buyer, spec i pricing moraju adresirati buyer-ov ROI. Recepcioner voli „lakše zakazivanje“; vlasnik voli „manje izgubljenog prihoda“.',
 },
 ],
 },
 {
 id: 'jtbd',
 title: 'Jobs To Be Done',
 paragraphs: [
 'JTBD (Jobs To Be Done) opisuje napredak koji korisnik želi u određenoj situaciji — ne feature listu. Format: „Kada [situacija], želim [motivacija], da bih [expected outcome].“',
 'Primer: „Kada se približi termin, želim automatski podsetnik klijentu, da bih smanjio no-show bez ručnog slanja poruka.“ Ovo direktno mapira na Must feature (SMS reminder), ne na „dashboard sa grafikonima“.',
 'Feature-i su implementacija job-a — ne počinji od feature brainstorm-a. Prvo 3–5 job-ova iz intervjua, pa tek onda koja funkcionalnost isporučuje koji job.',
 'Svaki job ima trenutno rešenje (često ručni workaround), pain, i priliku za tvoj proizvod. Ako je trenutno rešenje „dovoljno dobro“, job nije urgent.',
 'Jobs mogu biti functional (obavi zadatak), emotional (osećaj kontrole), social (izgled profesionalno pred klijentom). Za male salone, functional + emotional često dominiraju.',
 'JTBD tabela u spec-u pomaže developer-u da razume zašto feature postoji — ne samo šta da kuca.',
 'U discovery procesu, minimum 3 JTBD statement-a u PERSONA ili posebnom JTBD.md, svaki sa evidence linkom na intervju ili observacija.',
 'Primer lošeg JTBD: „Korisnik želi moderan UI.“ Primer dobrog: „Kada završim smenu, želim da vidim ko je sutra dolazio, da bih planirao bez pregleda Viber grupe.“',
 ],
 table: {
 headers: ['Job', 'Trenutno rešenje', 'Pain', 'Naša prilika', 'MVP feature'],
 rows: [
 ['Podsetiti klijenta', 'Ručni Viber', 'Zaboravi, gubi vreme', 'Auto SMS', 'sms_scheduled'],
 ['Videti ko dolazi danas', 'Notes app', 'Haos', 'Kalendar dashboard', 'today_view'],
 ['Smanjiti prazne termine', 'Ništa', 'Gubitak prihoda', 'No-show analytics', 'v1.1 Should'],
 ],
 },
 callouts: [
 {
 type: 'important',
 content:
 'Ako job ne mapira na Must u MVP_PRIORITIZATION — pitanje da li uopšte rešavamo pravi problem u v1.',
 },
 ],
 },
 {
 id: 'b2b-vs-b2c',
 title: 'B2B vs B2C razlike',
 paragraphs: [
 'B2B: ICP je firma/account, sales cycle duži, više stakeholder-a, ROI i budget authority su centralni. Metrike na account nivou (active salons). Outreach je ciljan (LinkedIn, email, poziv).',
 'B2C: ICP je segment ponašanja ili demografije + kanal, brža odluka, veća price sensitivity, često viral ili paid ads. Persona je krajnji korisnik koji je često i buyer.',
 'U oba slučaja: ko plaća ≠ uvek ko koristi. B2B spec mora adresirati oba ako su različiti. B2C marketing copy govori korisniku koji plaća.',
 'B2B2C (npr. platforma za salone gde kraj-klijent bookinguje): imaš ICP za salon (B2B) i JTBD za krajnjeg korisnika (B2C) — dokumentuj oba, ne mešaj u jednu personu.',
 'Za stefdev fokus na male B2B u regionu: ICP firmographics + vlasnik persona je default. B2C projekti zahtevaju drugačiji discovery (veći uzorak, drugačiji kanali).',
 'Decision criteria B2B: cena, setup vreme, podrška na srpskom, integracija sa postojećim flow-om. B2C: trenutna korist, društveni dokaz, jednostavnost.',
 'Primer B2B: salon plaća 3000 RSD/mes jer vlasnik vidi ROI na no-show. Primer B2C: korisnik fitness app plaća jer vidi progress — drugačiji JTBD, drugačiji activation event.',
 'ICP dokument za B2B uključuje „procena sales cycle“ (jedan razgovor vs više krugova odluke). Za B2C uključuje „akvizicioni kanal“ (TikTok vs App Store).',
 ],
 links: [
 { label: 'Jobs To Be Done (Christensen)', url: 'https://hbr.org/2016/09/know-your-customers-jobs-to-be-done' },
 ],
 table: {
 headers: ['Aspekt', 'B2B (mali biznis)', 'B2C'],
 rows: [
 ['ICP jedinica', 'Firma/account', 'Korisnik/segment'],
 ['Buyer', 'Često vlasnik', 'Korisnik'],
 ['Sales', 'Outreach, pilot', 'Ads, viral, ASO'],
 ['Metrika', 'Active accounts', 'Active users, retention'],
 ],
 },
 },
{
id: 'segment-granice',
title: 'Dobar segment ima jasne granice',
paragraphs: [
'Segment je koristan tek kada možeš da kažeš ko ne pripada. „Mali biznisi“ nije operativan segment; „saloni sa 2–5 zaposlenih, vlasnikom koji direktno odlučuje i bez centralnog booking sistema“ daje filter za listu i intervju.',
'Granice mogu biti firmografske, ali često su ponašajne važnije. Dva salona iste veličine mogu imati potpuno različit fit ako jedan već plaća Booksy i zadovoljan je, a drugi ručno šalje desetine poruka i aktivno traži alternativu.',
'Ne koristi previše kriterijuma samo da bi opis zvučao precizno. Svaki kriterijum treba da objasni veću verovatnoću problema, kupovine ili uspešnog korišćenja. Ako ne menja izbor account-a, verovatno je dekoracija.',
'Napravi negativni ICP sa razlozima: lanac sa centralnom nabavkom, solo freelancer bez dovoljnog volumena ili account bez načina da primi digitalni podsetnik. Disqualify kriterijumi štede outreach vreme i čine rezultate intervjua uporedivijim.',
'Kada signal postoji samo u podgrupi, suzi tvrdnju. Umesto „saloni imaju no-show problem“, napiši „u našem uzorku problem je najjači kod salona sa više zaposlenih i ručnim zakazivanjem“. Precizniji jezik direktno poboljšava positioning.',
'ICP, persona i JTBD moraju se slagati. Ako je ICP mali salon, persona vlasnik, a JTBD opisuje posao enterprise recepcionera, dokumenti govore o različitim kupcima. Pregledaj ih zajedno pre spec-a i outreach-a.',
'Za review možeš poslati: „Sužio sam ICP jer se jak signal pojavljuje samo kod salona sa recepcionerom. Molim pogledajte disqualify kriterijume; oni menjaju outreach listu i SOM.“ Poruka jasno pokazuje posledicu promene segmenta.',
],
},

],
quiz: [
 {
 question: 'Šta je ICP?',
 options: [
 'Fiktivna osoba sa imenom i slikom',
 'Profil idealnog account-a/tipa kupca',
 'Samo CEO kompanije',
 'Lista svih ljudi na svetu',
 ],
 correctIndex: 1,
 },
 {
 question: 'Odakle dolaze validne persona frustracije?',
 options: ['AI imagination', 'Stvarni intervjui i citati', 'Competitor website', 'Random survey'],
 correctIndex: 1,
 },
 {
 question: 'JTBD fokusira na:',
 options: ['Boju kose korisnika', 'Posao/progress koji korisnik želi', 'Broj feature-a', 'SEO'],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'ICP + 1 persona + 3 JTBD',
 description:
 'Na osnovu intervjua ili javnih izvora (označi): ICP.md, jedna PERSONA.md sa minimum 2 citata, 3 JTBD statement-a.',
 },
}
