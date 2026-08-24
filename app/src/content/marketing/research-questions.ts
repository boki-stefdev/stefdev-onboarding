import type { Lesson } from '../../types/lesson'

export const researchQuestions: Lesson = {
 slug: 'research-questions',
 track: 'marketing',
 title: 'Research pitanja — dekompozicija nepoznanica',
 outcome:
 'Znaš kako da razbiješ široko pitanje „da li ima tržišta?“ na testabilna, prioritizovana research pitanja sa jasnim izvorima odgovora.',
 difficulty: 'beginner',
 whyMatters: [
 '„Da li ima tržišta?“ je preširoko — ne možeš naći jedan izvor koji odgovara. Moras razbiti na manja pitanja.',
 'Dobra dekompozicija štedi nedelje — znaš šta tražiš u Perplexity, šta pitaš na intervjuu, šta gledaš u APR-u.',
 'Svako pitanje treba da ima: izvor odgovora, metod, i kriterijum „dovoljno znamo“.',
 ],
 sections: [
 {
 id: 'framework',
 title: 'Research Question Framework',
 paragraphs: [
 'Široko pitanje „da li ima tržišta?“ razbij na četiri kategorije: Market (veličina, trend, regulativa), Competition (ko rešava, kako, cene), Customer (ko pati, koliko, ko plaća), Feasibility (možemo li izgraditi MVP, diferencijacija, integracije).',
 'Svako pitanje u RESEARCH_QUESTIONS.md ima ID, tekst pitanja, Priority (P0/P1/P2), Method (web / interview / data / demo), Source (gde tražiš odgovor), Done when (šta znači zatvoreno), i Owner.',
 'P0 pitanja su ona koja direktno blokiraju go/no-go. Ako P0 nije odgovoreno, ne prelaziš na PRODUCT_SPEC. P1 važi za spec kvalitet. P2 je nice-to-know — ne radi P2 dok P0 nisu zatvorena ili eksplicitno deprioritizovana od founder-a.',
 'Done when mora biti merljiv: „N=10 intervjua sa ≥6 potvrda problema“ bolje je od „razumemo kupca“. „Pricing verified sa linkom za 3 konkurenta“ bolje od „znamo konkurenciju“.',
 'Evidence log je živa tabela — svaki odgovor dobija red sa datumom i pouzdanošću (high/medium/low). Jedan intervju = low za quantitative claim; tri nezavisna izvora = medium; N=30 + primary data = high.',
 'RESEARCH_QUESTIONS.md se kreira u istom folderu kao IDEA_BRIEF i linkuje se obostrano. Promena hipoteze u brief-u povlači review P0 liste.',
 'Primer dekompozicije: umesto „da li salon app ima tržište“, P0 postaje: (1) Da li no-show košta vlasnika >2h nedeljno ili merljiv prihod? (2) Da li ≥50% target salona nema digitalni booking? (3) WTP ≥2500 RSD? (4) SMS API feasible za RS?',
 'Framework nije checklista od 50 pitanja — za MVP discovery ciljaj 8–12 P0, 5–8 P1. Više od toga znači da hipoteza nije dovoljno fokusirana.',
 ],
 table: {
 headers: ['Kategorija', 'Primer pitanja', 'Metod', 'Izvor', 'Done when'],
 rows: [
 ['Market', 'Koliko ima registrovanih salona u Srbiji?', 'Web + APR', 'APR, statistika', 'Broj sa šifrom i datumom'],
 ['Competition', 'Ko su top 3 direktna konkurenta u regionu?', 'Web + demo', 'Product Hunt, sajtovi', 'Matrix 5 redova sa cenama'],
 ['Customer', 'Koliki je prosečan no-show %?', 'Interview (10+)', 'Vlasnici salona', 'N≥10, medijan dokumentovan'],
 ['Feasibility', 'Da li SMS API pokriva Srbiju pouzdano?', 'Tech research', 'Twilio/Infobip docs', 'Provider izabran ili risk zapisan'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 content:
 'Svako P0 pitanje mora imati vlasnika i rok. Pitanje bez owner-a u stefdev repo-u tretira se kao nije prioritet — ne radi ga „tim“.',
 },
 ],
 },
 {
 id: 'pitanja-lista',
 title: 'Univerzalna lista research pitanja',
 paragraphs: [
 'Koristi ovu checklistu za svaku novu ideju u projektima. Ne moraš odgovoriti na sve — kopiraj u RESEARCH_QUESTIONS.md i označi P0/P1/P2 za konkretnu hipotezu.',
 'P0 blokira odluku: segment definicija, frekvencija problema, bol (cost of inaction), trenutno rešenje, WTP, direktna konkurencija, MVP feasibility, realna diferencijacija. Ako bilo koji od ovih padne na REJECTED u synthesis, go je opasan.',
 'P1 važi za kvalitetan spec: deal-breaker feature-i, regulativa, akvizicioni kanal, sales cycle dužina. Možeš launch-ovati pilot sa P1 otvorenim samo ako founder eksplicitno prihvata rizik.',
 'P2 je kontekst: trend, partnership, seasonality. Korisno za pitch, ne za prvu odluku.',
 'Evidence log na dnu fajla je obavezan — bez log-a, RESEARCH_QUESTIONS je samo lista želja. Svaki checkbox u listi treba da ima odgovarajući red u log-u pre nego što se čekira.',
 'Format pitanja u log-u: # | Pitanje | Odgovor | Izvor | Datum | Pouzdanost. Link na INTERVIEW_NOTES ili URL obavezan.',
 'Kada zatvaraš pitanje sa ASSUMPTION odgovorom, dodaj plan validacije i datum. Inače sledeći čitalac misli da je VERIFIED.',
 'Primer P0 zatvaranja: „Ko plaća?“ → Odgovor: „Vlasnik salona, recepcioner nema budget authority“ → Izvor: intervjui #2,#5,#7 → medium pouzdanost → Done.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'RESEARCH_QUESTIONS.md',
 code: `# Research Questions — [Ime ideje]

## P0 — Blokira odluku
- [ ] Ko tačno ima ovaj problem? (segment definicija)
- [ ] Koliko često se problem dešava? (frekvencija)
- [ ] Koliko je problem bolan? (1-10, cost of inaction)
- [ ] Kako rešavaju danas? (current solution / workaround)
- [ ] Ko plaća i koliko bi platili? (willingness to pay)
- [ ] Postoje li direktni konkurenti? Ko pobeđuje i zašto?
- [ ] Možemo li izgraditi MVP u raspoloživom okviru?
- [ ] Šta nas diferencira — realno, ne wishful thinking?

## P1 — Važno za spec
- [ ] Koji su deal-breaker feature-i?
- [ ] Regulativa / compliance (GDPR, fiskalizacija)?
- [ ] Koji kanal akvizicije ima smisla?
- [ ] Koliki je tipičan sales cycle?

## P2 — Nice to know
- [ ] Market trend (rast/pad)?
- [ ] Partnership mogućnosti?
- [ ] Seasonality?

## Evidence log
| # | Pitanje | Odgovor | Izvor | Datum | Pouzdanost |
|---|---------|---------|-------|-------|------------|
| 1 | ... | ... | interview #3 | 2026-01-15 | medium |`,
 },
 ],
 callouts: [
 {
 type: 'tip',
 title: 'Jedno pitanje = jedan izvor tipa',
 content:
 'Ne mešaj u jednom pitanju „koliki je market i šta konkurenti naplaćuju“. Dva pitanja, dva metoda, dva Done when kriterijuma.',
 },
 ],
 },
 {
 id: 'prioritizacija',
 title: 'Prioritizacija — šta prvo',
 paragraphs: [
 'P0 pitanja testiraju core hipotezu iz IDEA_BRIEF. Ako 8/10 intervjua kaže „nemam taj problem“ — ostala pitanja su irrelevantna; pišeš no-go synthesis, ne nastavljaš TAM.',
 'Redosled rada u discovery procesu: (1) customer problem + trenutno rešenje, (2) competition + substitutes, (3) feasibility Must scope, (4) market sizing bottom-up, (5) P1 za spec. TAM iz Perplexity pre intervjua je loš pattern.',
 'Ako pitanje ne može promeniti go/no-go odluku — nije P0. „Koja boja UI-a?“ nikad nije P0. „Da li SMS mora biti na ćirilici?“ može biti P1 ili P0 ako legal/UX blocker.',
 'Paralelizuj pametno: dok čekaš odgovore na outreach, radi competitor web research. Ne paralelizuj dva P0 koja zavise jedno od drugog — prvo „da li problem postoji“, pa „koliko veliki market“.',
 'Kad imaš 3+ P0 zatvorena sa CONFLICTING evidence (npr. pola intervjua kaže da problem ne postoji), eskaliraj founder-u pre nego što trošiš vreme na ostatak liste.',
 'Timebox: svako P0 pitanje ima max 3–5 dana aktivnog rada pre eskalacije. Ako za 5 dana ne možeš doći do Done when — metod je pogrešan ili pitanje je loše formulisano.',
 'Primer lošeg redosleda: prvo radiš ceo TAM iz AI-a, pa tek kasnije intervjui otkriju da kupac ne postoji. Bolje: prvo zatvori problem i workaround razgovorima, zatim radi sizing samo za segment koji je potvrdio problem.',
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Redosled je bitan',
 content:
 'Često počinju sa TAM/SOM iz Perplexity. To dolazi POSLE što si razgovarao sa 5–10 ljudi i mapirao konkurenciju. U code review-u, sizing bez interview linka se vraća.',
 },
 {
 type: 'tip',
 content:
 'Ako pitanje ne može promeniti go/no-go odluku — nije P0. Ne gubi vreme na P2 dok P0 nisu zatvorena ili founder ne odobri eksplicitno.',
 },
 ],
 },
 {
 id: 'reject-evidence',
 title: 'Pitanja koja traže evidence za odbacivanje',
 paragraphs: [
 'Dobri product ljudi ovde aktivno traže razloge da NE rade ideju. Optimizam bez falsifikacije vodi u skuplje greške kasnije. Svaki research plan treba 2–3 „kill questions“.',
 '„Šta bi moralo biti istinito da ova ideja NE uspe?“ — napiši 3 uslova. Ako jedan već izgleda tačan iz evidence, no-go ili pivot ranije.',
 '„Ko je već probao ovo i propao — zašto?“ — Perplexity + lokalni kontekst. Nije uvek javno, ali često postoje forum threadovi, stariji startupi, ili „mi smo probali app i vratili se na Viber“ u intervjuima.',
 '„Da li kupci već plaćaju konkurentu i zadovoljni su?“ — ako je da za većinu SAM-a, diferencijacija mora biti brutalno jasna, ne „malo bolji UX“.',
 '„Da li workaround (Excel, WhatsApp) dovoljan za 80% segmenta?“ — substitute je konkurent. Ako je workaround besplatan i dovoljan, WTP pada na nulu.',
 '„Da li regulativa blokira MVP u roku?“ — fiskalizacija, GDPR consent za SMS, licenca — jedan P0 reject može uštedeti mesecima dev-a.',
 'Dokumentuj reject evidence isto kao pozitivno — u SYNTHESIS sekcija „Zašto možda NE“ sa citatima. Founder poštuje iskrenost više od hype-a.',
 'Primer kill pitanja za salon app: „Da li Booksy već pokriva 70% target salona sa zadovoljstvom?“ Done when: N=10, ako ≥7 kaže zadovoljstvo sa postojećim — pivot ili no-go.',
 ],
 links: [
 {
 label: 'The Mom Test (knjiga)',
 url: 'https://momtestbook.com/',
 },
 ],
 table: {
 headers: ['Kill pitanje', 'Reject signal', 'Sledeći korak'],
 rows: [
 ['Problem ne postoji', '≥70% intervjua REJECTED', 'No-go ili pivot segment'],
 ['Nema WTP', 'Svi na free workaround', 'Pivot pricing ili value prop'],
 ['Konkurent zadovoljava', 'Nema clear gap', 'Diferencijacija ili no-go'],
 ['Feasibility fail', 'Legal/tech blocker', 'Scope cut ili stop'],
 ],
 },
 callouts: [
 {
 type: 'important',
 title: 'No-go je validan output',
 content:
 'Zatvoriti ideju čim imaš dovoljno jak dokumentovan reject signal je uspeh. Nastaviti bez kill evidence samo zato što je research već počeo predstavlja nepotreban trošak.',
 },
 ],
 },
{
id: 'kvalitet-pitanja',
title: 'Kako prepoznaješ kvalitetno research pitanje',
paragraphs: [
'Kvalitetno research pitanje može da promeni odluku. „Koliki je globalni CAGR?“ često samo dopunjava prezentaciju, dok „Da li vlasnici target salona gube dovoljno prihoda da promene naviku?“ može da zaustavi ili usmeri ideju.',
'Pitanje treba da bude dovoljno usko da znaš koji dokaz ga zatvara. „Da li je tržište dobro?“ nema jasan kraj. „Koliko aktivnih salona u Beogradu odgovara ICP kriterijumima i kako smo ih prebrojali?“ vodi ka konkretnoj metodi i proverljivom odgovoru.',
'Ne pokušavaj jednim pitanjem da pokriješ veličinu tržišta, konkurenciju i WTP. Razdvoji ih jer svaki odgovor traži drugačiji izvor: APR ili Maps za broj firmi, demo i pricing stranice za konkurente, razgovori ili plaćeni pilot za WTP.',
'Dodaj pitanje koje traži dokaz protiv ideje. Za salon alat to može biti: „Koliko fit salona je zadovoljno postojećim rešenjem i nema nameru da ga menja?“ Ako ne tražiš takav signal, lista pitanja lako postane mašina za potvrđivanje početne priče.',
'Done when kriterijum ne mora uvek biti broj intervjua. Može biti „otvoren je zvanični API dokument i potvrđeno je da provider podržava Srbiju“, „tri cene proverene na zvaničnim stranicama“ ili „decision maker imenovan u pet relevantnih account-a“.',
'Kada odgovor stigne, zapiši i njegovu granicu. Zaključak iz salona u centru Beograda možda ne važi za solo salone u manjim gradovima. Ova napomena sprečava da mali uzorak neprimetno postane tvrdnja o celom tržištu.',
'Za review pošalji kratko: „P0 lista je spremna. Posebno pogledaj RQ-03, jer nisam siguran da li trenutni metod zaista meri spremnost na plaćanje.“ Dobar zahtev za review usmerava pažnju na logiku pitanja, ne na format tabele.',
],
},

],
quiz: [
 {
 question: 'Koje pitanje je P0 za go/no-go?',
 options: [
 'Koja boja loga?',
 'Da li target segment stvarno ima problem i bi platio?',
 'Koliki je TAM u Indiji?',
 'Da li founder voli ideju?',
 ],
 correctIndex: 1,
 },
 {
 question: 'Kada radiš market sizing (TAM/SAM/SOM)?',
 options: [
 'Prvo, pre svega',
 'Posle customer i competition evidence',
 'Nikad',
 'Samo za investitore',
 ],
 correctIndex: 1,
 explanation: 'Market sizing bez customer evidence je često AI-generated fiction.',
 },
 {
 question: 'Šta ide u Evidence log?',
 options: [
 'Samo finalni zaključak',
 'Svaki odgovor sa izvorom, datumom i pouzdanošću',
 'Samo pozitivni nalazi',
 'Ništa — drži u glavi',
 ],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'RESEARCH_QUESTIONS za svoj IDEA_BRIEF',
 description:
 'Za ideju iz prethodne lekcije napravi RESEARCH_QUESTIONS.md sa minimum 8 P0 pitanja, metodom i izvorom za svako. Popuni Evidence log sa bar 2 stvarna web izvora.',
 },
}
