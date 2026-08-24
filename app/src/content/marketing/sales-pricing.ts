import type { Lesson } from '../../types/lesson'

export const salesPricing: Lesson = {
 slug: 'sales-pricing',
 track: 'marketing',
 title: 'Prodaja i pricing — od discovery do ponude',
 outcome:
 'Razumeš 5 ključnih sales pitanja, modele pricing-a, i unit economics sa eksplicitnim pretpostavkama — bez magic numbers.',
 difficulty: 'intermediate',
 whyMatters: [
 'Dobar proizvod sa lošim pricing-om neće preživeti — cena mora odražavati vrednost i tržište.',
 'Sales u ranoj fazi je validacija WTP (willingness to pay), ne agresivno zatvaranje.',
 'Unit economics (CAC, LTV, churn) pokazuju da li biznis model ima smisla pre nego što scale-ujete.',
 ],
 sections: [
 {
 id: 'pet-pitanja',
 title: '5 pitanja pre nego što „prodaš“',
 paragraphs: [
 'Pre nego što pređeš iz discovery u pilot „prodaju“, moraš imati evidence za pet pitanja. U stefdev ranoj fazi, „prodaja“ je validacija WTP i commitment-a (pilot, plaćanje, LOI) — ne enterprise sales playbook.',
 '1. Da li imaju problem? — SYNTHESIS i intervjui, ne tvoja hipoteza. Minimum medium+ signali iz 8+ razgovora za B2B niche.',
 '2. Da li im je problem dovoljno važan da reše sada? — cost of inaction, frekvencija, poslednji incident. „Možda jednog dana“ = ne.',
 '3. Da li mogu platiti našu cenu? — WTP range iz intervjua (šta plaćaju danas) + pilot sa stvarnom cenom. Besplatno zauvek ne validira.',
 '4. Da li možemo ih servisirati? — onboarding vreme, podrška na srpskom, tech fit (smartphone, SMS). Ako pilot zahteva 10h onboarding po salonu, model puca.',
 '5. Šta je sledeći korak? — konkretan datum: pilot start, plaćanje, potpis LOI. Bez next step, razgovor je hobby.',
 'Ako ne možeš odgovoriti DA na sva 5 sa evidence — još uvek radiš discovery, ne sales. Nema sramote u „nismo spremni za pilot pricing“.',
 'Primer: Problem DA (7/10 intervjua), urgent DA (gube novac mesečno), WTP možda (range 2–5k, treba pilot), servis DA (web, 1h onboarding), next step = 3 salona pristalo na pilot od 1. februara.',
 'Dokumentuj odgovore u PRICING_MODEL.md ili pilot one-pager — founder review pre slanja ponude.',
 ],
 callouts: [
 {
 type: 'tip',
 content:
 'Ako ne možeš odgovoriti DA na sva 5 sa evidence — nisi spreman za „sales“, još uvek radiš discovery. Pilot sa 0 plaćanja nije WTP validacija.',
 },
 {
 type: 'company-rule',
 content:
 'pricing za pilot mora biti u PRICING_MODEL.md sa ASSUMPTION tagovima pre nego što se pošalje kupcu — nema „na brzinu u Viberu“.',
 },
 ],
 table: {
 headers: ['Pitanje', 'Evidence tip', 'Reject signal'],
 rows: [
 ['Problem?', 'Intervjui, citati', '≥70% REJECTED'],
 ['Urgent?', 'Cost of inaction', '„Nije hitno“'],
 ['WTP?', 'Plaćaju danas / pilot', 'Samo free'],
 ['Servis?', 'Onboarding procena', '>4h per account'],
 ['Next step?', 'Datum, imena', '„Javite se“ bez datuma'],
 ],
 },
 },
 {
 id: 'pricing-modeli',
 title: 'Pricing modeli',
 paragraphs: [
 'Subscription (mesečno/godišnje): standard za SaaS sa ongoing value. Predvidljiv revenue, churn rizik. Za mali B2B u regionu često flat mesečno po lokaciji.',
 'Per-seat: timski alati gde svaki user dodaje vrednost. Rizik under-monetization za solo/mali tim gde 1 login = cela firma.',
 'Freemium: free tier + paid — zahteva jasan conversion funnel i razliku tier-a. Rizik da free ostane dovoljan.',
 'Usage-based: po SMS-u, po transakciji — dobar kad potrošnja varira; revenue nepredvidiv, kupci vole transparency.',
 'One-time: setup fee, hardware — retko core za stefdev SaaS MVP, ponekad onboarding fee.',
 'Za mali B2B SaaS u Srbiji/regionu: flat monthly po lokaciji (npr. 2.990 RSD/mes) često radi bolje nego per-seat za 2–5 zaposlenih — jednostavnije za vlasnika koji plaća.',
 'Uporedi sa COMPETITOR_MATRIX verified cenama — ne moraš biti najjeftiniji; moraš biti u WTP range-u iz intervjua i imati jasnu vrednosnu priču.',
 'Primer: Booksy ~99 EUR/mes → naš Starter 2.990 RSD fokus no-show only — positioning je jeftiniji entry, ne „jeftiniji Booksy sa svim feature-ima“.',
 ],
 table: {
 headers: ['Model', 'Kada koristiti', 'Primer', 'Rizik'],
 rows: [
 ['Subscription (mesečno/godišnje)', 'SaaS, ongoing value', '3.000 RSD/mes', 'Churn'],
 ['Per-seat', 'Timski alat', '500 RSD/korisnik', 'Under-monetization solo'],
 ['Freemium', 'Viral, network effects', 'Free + Pro tier', 'Konverzija free→paid'],
 ['Usage-based', 'Varijabilna potrošnja', 'Po SMS-u', 'Nepredvidiv revenue'],
 ['One-time', 'Setup, hardware', '10.000 RSD setup', 'Nema recurring'],
 ],
 },
 callouts: [
 {
 type: 'warning',
 content:
 'Cena ispod troška SMS-a + hosting + support vremena nije strategija — proveri unit economics pre race to bottom.',
 },
 ],
 },
 {
 id: 'pricing-template',
 title: 'PRICING_MODEL template',
 paragraphs: [
 'PRICING_MODEL.md dokumentuje preporučeni model, tier-ove, obrazloženje, pretpostavke i šta testiramo u pilotu. Živi u repo-u pored PRODUCT_SPEC i COMPETITOR_MATRIX.',
 'Preporučeni model: jedna rečenica (npr. subscription flat po salonu). Tier-ovi: ime, cena, šta uključeno, target segment. Minimum 2 tier-a za test (Starter/Pro) ili jedan pilot tier.',
 'Obrazloženje sekcija: WTP iz intervjua (N, range), konkurent anchor, naša pozicija u jednoj rečenici. Sve ASSUMPTION označeno.',
 'Šta testiramo: broj pilot kupaca, trajanje, metrike (retention M3, NPS, conversion trial→paid). Pilot bez metrike je marketing, ne pricing test.',
 'Godišnji popust (npr. 15% prepay) samo ako ima smisla za cash flow — ASSUMPTION conversion na annual.',
 'Founder approval pre slanja cene pilot korisnicima. Promena cene mid-pilot dokumentovana sa razlogom.',
 'Primer tier-a: Starter 2.990 RSD — 100 SMS/mes, 1 lokacija, target solo-mali salon. Pro 5.990 — unlimited SMS, analytics — 3–5 frizera.',
 'Linkuj PRICING_MODEL iz PRODUCT_SPEC i sales one-pager-a — jedan izvor istine za cifre.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'PRICING_MODEL.md',
 code: `# Pricing Model — [Proizvod]

## Preporučeni model
[Subscription flat / per-seat / freemium]

## Tier-ovi
| Tier | Cena | Uključeno | Target |
|------|------|-----------|--------|
| Starter | 2.990 RSD/mes | 100 SMS, 1 lokacija | Solo salon |
| Pro | 5.990 RSD/mes | Unlimited SMS, analytics | 3-5 frizera |

## Obrazloženje
- WTP iz intervjua: range [X-Y] RSD (N=8)
- Konkurent Booksy: [verified cena]
- Naša pozicija: jeftiniji entry, fokus no-show

## Pretpostavke (ASSUMPTION)
- Conversion free trial → paid: 20%
- Annual prepay discount: 15%

## Šta testiramo
- Pilot: 5 kupaca po Starter ceni 3 meseca
- Metric: retention M3, NPS`,
 },
 ],
 },
 {
 id: 'unit-economics',
 title: 'Unit economics — osnove',
 paragraphs: [
 'Unit economics odgovara: da li jedan kupac ekonomski ima smisla? Ključne metrike: ARPU, CAC, LTV, churn, payback, LTV:CAC.',
 'ARPU (Average Revenue Per User/Account): prosečan mesečni prihod po kupcu. Mix Starter/Pro ako ima više tier-ova — ASSUMPTION dok nema billing podataka.',
 'CAC (Customer Acquisition Cost): marketing + sales vreme + alati / broj novih plaćajućih u periodu. Za early stefdev, često dominira founder/PM vreme na outreach — proceni satnicu ili flat ASSUMPTION.',
 'Churn: % kupaca koji otkažu mesečno. SMB SaaS često 5–8% mesečno ASSUMPTION dok nema pilot podataka — ne 2% iz AI „industry standard“.',
 'Avg lifetime = 1 / monthly churn (pojednostavljeno). LTV = ARPU × lifetime. LTV:CAC target >3:1 za zdrav SaaS; payback <12 meseci poželjno.',
 'Sensitivity tabela: šta ako churn 8% umesto 5%? Da li model još radi? Dokumentuj u UNIT_ECONOMICS.md.',
 'Sve ASSUMPTION vrednosti — model za testiranje, ne istina. Pilot i billing podaci zamenjuju pretpostavke kvartalno.',
 'Primer: ARPU 3.500, churn 5%, lifetime 20 mes, LTV 70.000 RSD, CAC 15.000 (outreach ASSUMPTION), LTV:CAC 4.7:1, payback 4.3 meseca — OK za pilot, meriti stvarno.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'UNIT_ECONOMICS.md',
 code: `# Unit Economics — [Proizvod]

| Metrika | Vrednost | Formula / izvor |
|---------|----------|-----------------|
| ARPU | 3.500 RSD | Starter/Pro mix ASSUMPTION |
| Monthly churn | 5% | Benchmark SaaS SMB ASSUMPTION |
| Avg lifetime | 20 meseci | 1/0.05 |
| LTV | 70.000 RSD | ARPU × lifetime |
| CAC | 15.000 RSD | Outreach cost ASSUMPTION — test |
| LTV:CAC | 4.7:1 | Target >3:1 |
| Payback | 4.3 meseca | CAC/ARPU |

## Sensitivity
Ako churn 8% → LTV pad na X → model [still works / breaks]`,
 },
 ],
 callouts: [
 {
 type: 'ai-trap',
 content:
 'AI će dati „industry standard churn 2%“ bez izvora. Za lokalno tržište koristi ASSUMPTION i planiraj pilot da izmeriš stvarno. SMB u regionu često viši churn od US benchmark-a.',
 },
 {
 type: 'warning',
 content: 'Unit economics sa samo ASSUMPTION vrednostima nisu istina — to je model za testiranje. Označi sve. Founder review pre scale marketing spend-a.',
 },
 ],
 },
 {
 id: 'wtp-test',
 title: 'Kako testirati WTP bez lažne prodaje',
 paragraphs: [
 'WTP (Willingness to Pay) se ne pita direktno „koliko biste platili“ na problem intervjuu — dobijaš lažne brojeve. Bolje: šta plaćaju danas za alternativu, šta su poslednji put platili, šta se desilo kad su probali besplatno.',
 'Van Westendorp (4 pitanja: too cheap, cheap, expensive, too expensive) radi u anketama sa većim N — za 10 intervjua koristi jednostavnije anchor pitanja.',
 'Pilot sa stvarnom cenom — čak i sniženom „founding customer“ cenom — validira više od besplatnog beta. Uslov: jasno da je pilot cena i trajanje.',
 'LOI (Letter of Intent) za B2B: nisu uvek pravni dokument u malom biznisu, ali email „slažem se da platim X od datuma Y ako feature Z radi“ je signal jači od usmenog da.',
 'Pre-order ili depozit za B2C/hardware — retko u prvom stefdev SaaS MVP-u, ali princip isti: skin u igru.',
 'A/B cena u pilotu sa 2 grupe samo ako imaš dovoljno N — inače konfuzija. Jedna cena, 5 kupaca, meri retention.',
 'Dokumentuj WTP nalaze u EVIDENCE.md i PRICING_MODEL — „6/10 spomenulo 2000–4000 RSD range, weak signal, pilot će potvrditi“.',
 'Primer: posle MVP, 5 salona plaća 2.990 RSD/mes 3 meseca — 4 ostaju, 1 churn zbog „nema vremena za unos“ → WTP delimično validiran, onboarding problem, ne nužno cena.',
 ],
 table: {
 headers: ['Metod', 'Kada', 'Snaga signala', 'Etika'],
 rows: [
 ['Šta plaćate danas?', 'Discovery', 'Medium', 'OK'],
 ['Pilot plaćeni', 'Post-MVP', 'Strong', 'Transparent uslovi'],
 ['Direktno „koliko biste platili?“', 'Rano', 'Weak', 'Avoid leading'],
 ['LOI / email commit', 'Pre-build B2B', 'Medium-Strong', 'Bez pritiska'],
 ],
 },
 callouts: [
 {
 type: 'important',
 content:
 'Nikad ne obećavaj feature ili cenu u intervjuu bez founder approval — WTP test ne sme biti lažna prodaja nepoznatog proizvoda.',
 },
 ],
 },
{
id: 'cena-kontekst',
title: 'Cena ima smisla samo u kontekstu vrednosti',
paragraphs: [
'Kupac ne procenjuje cenu u vakuumu, već je poredi sa posledicom problema, postojećim troškom i rizikom promene. Salon koji gubi jedan termin može videti 3.000 RSD kao skupo, dok salon sa čestim no-show problemom istu cenu vidi kao mali deo vraćenog prihoda.',
'Pre cenovnog pitanja mapiraj value metric: broj lokacija, broj aktivnih termina, broj poruka ili nivo usluge. Dobra metrika raste zajedno sa vrednošću i lako se objašnjava. Loša metrika kažnjava korišćenje koje želiš da podstakneš.',
'Razdvoji cenu od pakovanja. Kupac može odbiti Pro paket zbog funkcija koje mu ne trebaju, a ne zbog same cifre. Testiraj koja kombinacija core vrednosti, limita i podrške čini ponudu razumljivom za konkretan ICP.',
'Anchor treba da bude relevantan: trošak postojećeg alata, vreme ručnog rada ili prihod izgubljen na problemu. Globalni enterprise konkurent nije dobar anchor za mali lokalni salon ako scope i način kupovine nisu uporedivi.',
'Popust ne rešava nejasnu vrednost. Ako kupac prihvata samo besplatno, proveri da li problem nije urgentan, da li buyer nije prava osoba ili proizvod traži previše promene. Automatsko spuštanje cene može sakriti važniji product signal.',
'U WTP razgovoru budi transparentan: „Razmatramo pilot cenu od 2.990 RSD za ovaj scope; šta bi vam bilo potrebno da odluka ima smisla?“ Ne obećavaj finalnu cenu ni feature-e koji nisu odobreni, i zapiši uslov iza odgovora.',
'Update timu može biti: „Tri salona prihvataju cenu kada je vezujemo za izgubljene termine, dva je porede sa besplatnim Viberom. Razlika prati frekvenciju problema, pa predlažem da cenu testiramo samo sa high-pain ICP grupom.“',
],
},

],
quiz: [
 {
 question: 'Šta je LTV?',
 options: [
 'Lifetime value — ukupan prihod od kupca tokom odnosa',
 'Broj zaposlenih',
 'Cena servera',
 'Broj emailova',
 ],
 correctIndex: 0,
 },
 {
 question: 'Kada je pricing model validiran?',
 options: [
 'Kad AI predloži cenu',
 'Kad pilot kupci plate stvarnu cenu i ostanu',
 'Kad founder kaže',
 'Nikad',
 ],
 correctIndex: 1,
 },
 {
 question: 'Šta je dobar LTV:CAC odnos za SaaS?',
 options: ['<1:1', '>3:1', '0:1', 'Nebitno'],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'PRICING_MODEL + UNIT_ECONOMICS',
 description:
 'Napravi oba dokumenta za svoju ideju. Minimum 2 tier-a. Sve pretpostavke označi ASSUMPTION. Uporedi sa competitor cenama (verified).',
 },
}
