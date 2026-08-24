import type { Lesson } from '../../types/lesson'

export const marketResearch: Lesson = {
 slug: 'market-research',
 track: 'marketing',
 title: 'Analiza tržišta — TAM, SAM, SOM i bottom-up',
 outcome:
 'Znaš kako da proceniš veličinu tržišta bottom-up metodom, razumeš TAM/SAM/SOM, i prepoznaš AI-generated market sizing trap-ove.',
 difficulty: 'intermediate',
 whyMatters: [
 'Founder i investitori ponekad traže market size — ali loš TAM je gori od nikakvog (lažna sigurnost).',
 'Bottom-up sizing zasnovan na stvarnom broju kupaca × ARPU je branljiv; „1% od globalnog tržišta“ nije.',
 'Za male firme u Srbiji, APR i Google Maps često daju bolje podatke od generičkih industry report-a.',
 ],
 sections: [
 {
 id: 'tam-sam-som',
 title: 'TAM, SAM, SOM — definicije',
 paragraphs: [
 'TAM (Total Addressable Market) je ukupna teorijska potražnja ako bi 100% relevantnog sveta kupilo tvoj proizvod po tvojoj ceni. Za startup u ranoj fazi, TAM je skoro uvek preširok za operativne odluke — koristi se za kontekst, ne za revenue forecast.',
 'SAM (Serviceable Addressable Market) je deo TAM-a koji možeš realno servisirati: tvoja geografija, segment, jezik, kanal prodaje, regulatory fit. Za salon app u Srbiji, SAM nije „global beauty tech“ — to su frizerski/kozmetički saloni u target gradovima koji imaju smartphone i SMS.',
 'SOM (Serviceable Obtainable Market) je deo SAM-a koji možeš osvojiti u 1–3 godine sa trenutnim resursima (tim, marketing budget, sales capacity). Za stefdev MVP, SOM Y1 često znači desetine kupaca, ne hiljade — i to je OK ako je unit economics smislen.',
 'Tri nivoa moraju biti konzistentni: SOM ≤ SAM ≤ TAM. Ako SOM > SAM, model je pogrešan. Ako SAM = ceo TAM bez obrazloženja filtera, nisi definisao SAM.',
 'Investitori koji razumeju startup traže bottom-up put do SOM-a, ne samo tri krugova na slajdu. Top-down TAM može stajati u appendix-u sa napomenom „referenca only“.',
 'Za interne odluke pitanje nije „da li je tržište $50B“ već „da li možemo doći do 30 plaćajućih salona u 12 meseci sa našim kanalom i cenom“. To je SOM + GTM, ne TAM magija.',
 'Primer: TAM = svi salon software korisnici u EU (referenca). SAM = frizerski saloni 2–10 zaposlenih u Srbiji sa mobilnim telefonom. SOM Y1 = 36 salona × 3000 RSD/mes × 12 (bottom-up iz outreach + conversion ASSUMPTION).',
 ],
 table: {
 headers: ['Nivo', 'Pitanje koje odgovara', 'Tipična greška', 'Koristi za'],
 rows: [
 ['TAM', 'Koliko je ukupno „na papiru“?', 'Preširok segment', 'Kontekst, pitch appendix'],
 ['SAM', 'Koga stvarno možemo da dosegne?', 'Zaboravljen substitute', 'Strategija, ICP'],
 ['SOM', 'Šta osvajamo u 1–3 god?', 'Optimističan conversion', 'Ciljevi, pilot plan'],
 ],
 },
 callouts: [
 {
 type: 'warning',
 title: 'Top-down trap',
 content:
 '„Global payroll software market is $50B. We need 0.01%.“ — ovo je gotovo uvek nonsense za startup. Investor koji razume traži bottom-up. U deliverable-u, top-down ide sa labelom REFERENCE ONLY.',
 },
 {
 type: 'tip',
 title: 'Jedan broj za odluku',
 content:
 'Za go/no-go, fokusiraj se na SOM revenue Y1 i da li je dovoljan da opravda build. TAM od milijardi ne spasi loš SOM.',
 },
 ],
 },
 {
 id: 'bottom-up',
 title: 'Bottom-up metod (preferirani)',
 paragraphs: [
 'Osnovna formula: Broj target account-a u geografiji × procenat koji ima problem × konverzija u kupca × ARPU × 12 meseci (za godišnji revenue pool). Svaki množilac je poseban red u tabeli sa izvorom i pouzdanošću.',
 'Primer za salon SMS: 2.400 frizerskih salona u Srbiji (APR šifra delatnosti + cross-check Maps) × 30% ima značajan no-show problem (8/10 intervjua — LOW dok N<30) × 5% conversion Y1 (ASSUMPTION, benchmark SMB SaaS) × 3.000 RSD/mes ARPU (6/10 intervjua WTP range — MEDIUM).',
 'Ne množi sve optimistično. Ako conversion nema izvor, stavi 2% i 5% scenarijo u sensitivity tabeli. Founder treba da vidi best/base/worst, ne jedan hero broj.',
 'ARPU mora dolaziti iz pricing hypothesis ili intervjua — ne iz „šta bismo voleli da naplatimo“. Ako konkurent naplaćuje 99 EUR, tvoj 500 RSD mora imati obrazloženje (drugačiji scope, pilot, lokalni fokus).',
 'Broj account-a: APR daje registrovane firme, ne aktivne salone. Google Maps count u gradovima + ručna provera duplikata daje bolju sliku za lokalni B2B. Uvek dokumentuj metod count-a.',
 '„% sa problemom“ dolazi iz discovery, ne iz AI-a. Ako nisi radio intervjue, taj input je ASSUMPTION 50% ili UNKNOWN — i market sizing je LOW confidence, što pišeš eksplicitno.',
 'SOM Y1 u primeru: 720 SAM accounts × 5% = 36 kupaca; 36 × 3.000 × 12 = 1.296.000 RSD godišnje revenue pool. Da li to opravdava procenjeni development trošak? To je founder odluka uz CAC i cost — sizing sam ne odgovara.',
 'U stefdev MARKET_SIZING.md, sekcija Confidence je obavezna: koja 2–3 pretpostavke najviše pomeraju broj i kako ih testiraš u narednih 14 dana.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'MARKET_SIZING.md',
 code: `# Market Sizing — [Ideja]

## Bottom-up model
| Input | Vrednost | Izvor | Pouzdanost |
|-------|----------|-------|------------|
| Target accounts (Srbija) | 2,400 | APR šifra 96.02 | medium |
| % sa problemom no-show | 30% | 8/10 intervjua | low — treba N=30 |
| Conversion rate Y1 | 5% | ASSUMPTION — benchmark SaaS | low |
| ARPU (mesečno) | 3,000 RSD | 6/10 intervjua WTP range | medium |

## Kalkulacija
SAM accounts = 2,400 × 30% = 720
SOM Y1 = 720 × 5% = 36 kupaca
SOM revenue Y1 = 36 × 3,000 × 12 = 1,296,000 RSD

## Sensitivity
| Scenario | Conversion | SOM kupaca | Revenue Y1 |
|----------|------------|------------|------------|
| Worst | 2% | 14 | 504,000 RSD |
| Base | 5% | 36 | 1,296,000 RSD |
| Best | 8% | 58 | 2,088,000 RSD |

## Top-down (referenca samo)
Industry report kaže X — NE koristiti za odluku bez bottom-up.

## Confidence
Overall: LOW — treba više intervjua i APR validacija.`,
 },
 ],
 callouts: [
 {
 type: 'ai-trap',
 content:
 'AI će dati savršenu tabelu sa lažnim APR brojevima. Uvek otvori apr.gov.rs i proveri šifru delatnosti i metod pretrage. Ako ne možeš replicirati — UNKNOWN.',
 },
 ],
 },
 {
 id: 'izvori-srbija',
 title: 'Izvori za mala tržišta (Srbija / region)',
 paragraphs: [
 'APR (Agencija za privredne registre): broj registrovanih firmi po šifri delatnosti. Korisno za B2B count, ali ne razlikuje aktivne od „mrtvih“ firmi. Kombinuj sa Maps ili uzorkom poziva.',
 'Google Maps: broj lokacija po kategoriji u gradu — ručni count u 3–5 gradova pa ekstrapolacija, ili sistematski export (pažljivo na ToS). Označi datum count-a jer se biznisi otvaraju/zatvaraju.',
 'LinkedIn Sales Navigator / search: broj ljudi sa određenim title-om u Srbiji (npr. „vlasnik frizerskog salona“ — loš title coverage, bolje industrija + ručna validacija).',
 'Statistički zavod Srbije: makro podaci, sektorski izveštaji — retko dovoljno granularno za niche SaaS, ali korisno za kontekst.',
 'Industrijske asocijacije, komore, javni tenderi, godišnji izveštaji javnih kompanija ako postoje u vertikali.',
 'Perplexity sa zahtevom za primary source link — uvek verifikuj klikom. Ako link vodi na paywall ili nepodudaranje, označi LOW trust.',
 'Za PRojekte u regionu, često je najbolji izvor kombinacija APR count × 0.6 (aktivnost faktor ASSUMPTION) + 20 ručnih provera na terenu ili telefonom.',
 'Primer workflow-a: APR pretraga šifra 96.02 → export broj po okrugu → Maps „frizerski salon Beograd“ count → uporedi redom 10 salona da vidiš koliko je u oba izvora → dokumentuj metod u EVIDENCE.md.',
 ],
 table: {
 headers: ['Izvor', 'Šta daje', 'Limitacija', 'Pouzdanost za niche B2B'],
 rows: [
 ['APR', 'Registrovane firme po šifri', 'Ne zna aktivnost', 'Medium'],
 ['Google Maps', 'Lokacije, recenzije', 'Duplikati, ne sve firme', 'Medium-High za lokalno'],
 ['LinkedIn', 'Ljudi, uloge', 'Loš coverage malih biznisa', 'Low-Medium'],
 ['Intervjui', 'Problem %, WTP', 'Mali uzorak', 'High za kvalitet, Low za N'],
 ['Industry report', 'TAM referenca', 'Generičko, staro', 'Low za SOM'],
 ],
 },
 links: [
 { label: 'APR pretraga', url: 'https://pretraga.apr.gov.rs/' },
 { label: 'Statistički zavod Srbije', url: 'https://www.stat.gov.rs/' },
 ],
 callouts: [
 {
 type: 'tip',
 content:
 'Za outreach listu ciljaj 50–100 account-a u SAM-u pre nego što tvrdiš da „nema tržišta“ ili da „je ogromno“. Prazan pipeline sa velikim TAM-om je kontradikcija.',
 },
 ],
 },
 {
 id: 'outreach-lista',
 title: 'Od market research-a do outreach liste',
 paragraphs: [
 'Market research nije samo brojke u Excel-u — operativni output je lista account-a za customer discovery i outbound. Bez liste, sizing je akademska vežba.',
 'Kolone minimum: company_name, city, category, icp_fit_1_5, contact_method, source, status, notes. Opciono: phone, instagram, last_contacted, owner.',
 'ICP fit 1–5 se dodeljuje pre kontakta na osnovu javnih signala: veličina (recenzije, fotke tima), tech (ima online booking link?), geografski fit. Fit 4–5 ide u prvi talas outreach-a.',
 'Status workflow: new → researched → contacted → replied → interviewed → nurture / disqualified. Svaka promena statusa ima datum u notes ili posebnoj koloni.',
 'Lista živi u repo-u (OUTREACH_LIST.csv ili .md tabela) — ne u privatnom spreadsheet-u. Tim i mentor mogu review-ovati coverage.',
 'Cilj za discovery fazu: 50–100 redova u SAM-u, 15–20 contacted, 8–10 completed intervjua. Ako ne možeš naći 50 account-a, SAM definicija je možda preuska ili pogrešna vertikala.',
 'Notes kolona nosi qualitative signal: „vlasnik odgovara na IG“, „Booksy link u bio“, „no-show pominju u review“. Ovo hrani PERSONA i COMPETITOR_MATRIX kasnije.',
 'Primer reda: Salon XYZ, Beograd, frizerski, fit 4, Instagram DM, Google Maps, new, „15 recenzija, nema online booking, vlasnik u bio“.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'OUTREACH_LIST.csv struktura',
 code: `company_name,city,category,icp_fit_1_5,contact_method,source,status,notes
Salon XYZ,Beograd,frizerski salon,4,Instagram DM,Google Maps,new,
Studio ABC,Novi Sad,kozmetički salon,3,phone,APR,contacted,no-show ~20%`,
 },
 ],
 table: {
 headers: ['Status', 'Značenje', 'Sledeća akcija'],
 rows: [
 ['new', 'Identifikovan, nije kontaktiran', 'Research + personalizacija'],
 ['contacted', 'Poslat email/DM/poziv', 'Follow-up D3'],
 ['interviewed', 'Završen discovery poziv', 'INTERVIEW_NOTES u repo'],
 ['disqualified', 'Van ICP-a', 'Arhiviraj sa razlogom'],
 ],
 },
 },
 {
 id: 'ai-trapovi',
 title: 'Market sizing česte AI greške',
 paragraphs: [
 'AI generiše ubedljive CAGR brojke iz nepostojećih ili pogrešno citiranih report-a. Uvek otvori izvor i proveri da li broj stoji u dokumentu.',
 '„There are 500,000 SMEs in Balkans“ — odakle? Koja definicija SME? Koje zemlje? Bez odgovora, input je zero za model.',
 'Miješanje B2B i B2C market-a u jedan TAM — npr. salon software (B2B) + consumer beauty apps (B2C) u jedan krug.',
 'Zaboravljanje da „free“ konkurenti (WhatsApp, Excel, papir) jedu deo SAM-a. Bottom-up treba korak „% koji bi platili za softver vs ostaju na free workaround“.',
 'Korišćenje global ARPU za lokalni SOM — US SaaS cene nisu direktno prenosive; WTP iz lokalnih intervjua ili competitor lokalne cene.',
 'Stari podaci prezentovani kao current — uvek datum na pricing i count podacima.',
 'U code review-u, MARKET_SIZING bez sensitivity tabele i Confidence sekcije vraća se na doradu. Jedan broj bez opsega nije dovoljan.',
 'Primer ispravke: umesto „TAM $2B beauty tech“, piši „SOM Y1 base case 1.3M RSD, worst 504K — go ako worst i dalje pokriva pilot cost; inače pivot pricing ili segment“.',
 ],
 callouts: [
 {
 type: 'ai-trap',
 content:
 'Ako Perplexity da market size bez linka na primary report — tretiraj kao ASSUMPTION sa vrednošću ZERO dok ne verifikuješ. Lažni link je čest — klikni pre nego što citiraš u founder doc-u.',
 },
 {
 type: 'company-rule',
 content:
 'Market sizing ovde dolazi POSLE customer i competition evidence, osim mini sanity check-a da segment uopšte postoji (APR count).',
 },
 ],
 },
{
id: 'scenario-model',
title: 'Scenario model umesto jednog magičnog broja',
paragraphs: [
'Scenario model postoji zato što su najvažniji inputi u ranom market sizing-u nesigurni. Umesto da sakriješ tu nesigurnost iza jednog SOM broja, prikaži kako rezultat izgleda sa konzervativnom, osnovnom i optimističnom pretpostavkom.',
'Ne menjaj sve inpute odjednom između scenarija. Ako istovremeno uvećaš broj account-a, procenat sa problemom, conversion i cenu, ne znaš šta zapravo pokreće razliku. Napravi sensitivity pregled koji menja jedan ili dva najrizičnija inputa.',
'Za lokalni B2B kreni od dosega, ne od ukupne populacije. Ako tim može kvalitetno kontaktirati 200 salona kroz Maps, preporuke i Instagram, model treba da pokaže koliko razgovora, pilota i kupaca realno može nastati iz tog dosega.',
'Svaki input dobija izvor i datum. Broj registrovanih firmi može doći iz APR-a, aktivnost iz ručnog uzorka, procenat problema iz intervjua, a cena iz WTP testa. Kada input nema dokaz, nazovi ga pretpostavkom i pokaži koliko menja rezultat.',
'Scenario koji izgleda loše nije greška u tabeli. Ako konzervativni slučaj ne opravdava trošak akvizicije i podrške, to je koristan signal za uži segment, višu cenu, drugi kanal ili no-go. Nemoj popravljati model optimističnijim procentima samo da bi ideja izgledala bolje.',
'Poruka za founder review može biti: „Base case zavisi najviše od 5% konverzije, za koju još nemamo dokaz. Ako padne na 2%, model ne pokriva očekivani CAC. Predlažem pilot koji prvo meri taj input.“ Tako tabela postaje alat za odluku.',
'Na kraju napiši koje ponašanje bi ažuriralo model: broj odgovora na outreach, procenat fit account-a koji prihvata razgovor, stvarna pilot cena i ostanak kupaca. Market sizing nije završna istina; to je verzionisan model koji postaje bolji sa stvarnim podacima.',
],
},

],
quiz: [
 {
 question: 'Šta je najbranljiviji pristup market sizing-u?',
 options: ['Top-down 1% of TAM', 'Bottom-up od broja account-a × ARPU', 'AI estimate', 'Founder gut feeling'],
 correctIndex: 1,
 },
 {
 question: 'Šta je SOM?',
 options: [
 'Ceo svetski market',
 'Realno dostižan deo u 1–3 godine',
 'Samo profit',
 'Broj zaposlenih',
 ],
 correctIndex: 1,
 },
 {
 question: 'Koji izvor je koristan za broj firmi po delatnosti u Srbiji?',
 options: ['Random blog', 'APR', 'TikTok', 'ChatGPT bez izvora'],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'Bottom-up market sizing',
 description:
 'Za svoju ideju napravi MARKET_SIZING.md sa bottom-up tabelom. Minimum 4 inputa sa izvorom. Označi confidence level. Dodaj 20 account-a u outreach listu.',
 },
}
