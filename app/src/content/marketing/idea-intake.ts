import type { Lesson } from '../../types/lesson'

export const ideaIntake: Lesson = {
 slug: 'idea-intake',
 track: 'marketing',
 title: 'Idea intake — od ideje do research plana',
 outcome:
 'Znaš kako da primiš ambiguitetnu ideju i pretvoriš je u IDEA_BRIEF sa jasnim pitanjima, ograničenjima i odlukom koja se traži.',
 difficulty: 'beginner',
 whyMatters: [
 'Prvi korak nije 40-stranični report — već 1-stranični brief koji definiše šta ne znamo i šta moramo da saznamo.',
 'Loš intake vodi u dug research bez odluke; dobar intake brzo daje timu jasan fokus.',
 'IDEA_BRIEF je ugovor između tebe, founder-a i developer-a o scope-u istraživanja.',
 ],
 sections: [
 {
 id: 'proces',
 title: 'Intake proces u 5 koraka',
 paragraphs: [
 'Korak 1: Slušaj ideju bez odmah ocenjivanja — zapiši one-liner tačno kako ga founder kaže, u navodnicima ako treba. Ne „poboljšavaj“ marketing jezik pre nego što razumeš šta se predlaže. Cilj je fidelity, ne polish.',
 'Korak 2: Postavi 3–5 clarifying pitanja: ko plaća? koja geografija? B2B ili B2C? šta već postoji (konkurent, interni alat)? koji je raspoloživi okvir i budget? Ko donosi odluku o kupovini? Odgovori idu u Constraints i Target guess — ili UNKNOWN.',
 'Korak 3: Formuliši hipotezu u formatu: „Verujemo da [segment] ima problem [X] i da bi platio [Y] za [rešenje] jer trenutno rešavaju preko [alternativa].“ Jedna rečenica. Ako ne možeš da je napišeš, ideja je još previše mutna za research plan.',
 'Korak 4: Lista nepoznanica — šta moramo da istražimo da bismo odbacili ili potvrdili hipotezu. Svako pitanje treba da ima metod (intervju, APR, web) i Done when kriterijum. Ovo postaje jezgro RESEARCH_QUESTIONS.md.',
 'Korak 5: Definiši deadline i odluku: go / no-go / pivot sa jasnim kriterijumima. „Go ako 5/10 intervjua potvrdi problem i 3 bi platili pilot cenu.“ Bez success criteria, research nema kraja.',
 'intake se završava founder read-through od 15 minuta, ne prezentacijom od sat vremena. Brief šalješ kao link na repo PR ili MD putanju pre sastanka.',
 'Česta greška: odmah radi competitor research pre hipoteze. Prvo hipoteza i pitanja — pa tek onda gde tražiš odgovore. Obrnut redosled proizvodi lep matrix bez smisla.',
 'Primer lošeg intake-a: „Tržište salon software-a raste 15% CAGR, napravimo app.“ Primer dobrog: „Ne znamo da li mali saloni u BG sa 2–5 frizera imaju no-show >10% i WTP >2500 RSD/mes — to testiramo ciljanim intervjuima i proverom postojećih rešenja.“',
 ],
 table: {
 headers: ['Korak', 'Vreme', 'Output', 'Česta greška'],
 rows: [
 ['Slušanje + one-liner', '15 min', 'Raw zapis', 'Odmah ocenjivanje ideje'],
 ['Clarifying pitanja', '30 min', 'Constraints popunjeni', 'Preskakanje „ko plaća“'],
 ['Hipoteza', '20 min', '1 rečenica hipoteze', 'Preširoka hipoteza'],
 ['Nepoznanice', '45 min', '5+ research pitanja', 'Pitanja bez metoda'],
 ['Success criteria + deadline', '15 min', 'Go/no-go pravila', 'Bez datuma odluke'],
 ],
 },
 callouts: [
 {
 type: 'task',
 title: 'Brz prvi draft',
 content:
 'IDEA_BRIEF v1 napravi dok je razgovor još svež. Bolje nepotpun brief sa jasnim pitanjima nego savršen dokument koji kasni. Founder može dopuniti UNKNOWN polja — ne može čitati tvoje misli.',
 },
 {
 type: 'tip',
 title: 'Snimi razgovor (uz dozvolu)',
 content:
 'Ako founder objašnjava ideju usmeno, notes u realnom vremenu u IDEA_BRIEF draft. Posle poziva 10 min cleanup — ne pokušavaj da se sećaš sutradan.',
 },
 ],
 },
 {
 id: 'template',
 title: 'IDEA_BRIEF template',
 paragraphs: [
 'Kopiraj ovaj template u repo za svaku novu ideju: research/[idea-slug]/IDEA_BRIEF.md. Svako polje mora biti popunjeno — ako ne znaš, napiši UNKNOWN i dodaj u research plan. Prazno polje znači „nismo pitali“, što je gore od UNKNOWN.',
 'One-liner mora biti razumljiv osobi van tima za 10 sekundi. Test: pošalji kolegi bez konteksta — ako pita „šta tačno radi?“, one-liner nije dovoljno jasan.',
 'Hipoteza i Target guess moraju biti usklađeni. Ako target kaže „B2B saloni 2–5 zaposlenih Beograd“, hipoteza ne može govoriti o „svim frizerima u Srbiji“ bez objašnjenja širenja scope-a.',
 'Constraints su hard limits: budget, raspoloživi okvir, tech (mora mobilni web), legal (fiskalizacija, GDPR). Developer čita ovo pre nego što proceni feasibility — zato mora biti tačno, ne optimistično.',
 'Šta već znamo = evidence sa linkom. Čak i jedan članak ili jedan razgovor sa founder-om se broji, sa datumom. Šta NE znamo = numerisana lista koja direktno mapira na RESEARCH_QUESTIONS P0.',
 'Success criteria moraju biti merljivi i dostignivi u dogovorenom research prozoru. „Tržište je veliko“ nije kriterijum. „8/10 intervjua potvrđuje problem sa frekvencijom min nedeljno“ jeste.',
 'Owner i Linear projekat link sprečavaju „izgubljene“ ideje. Svaki brief ima jednu odgovornu osobu i jedan Linear projekat — čak i za no-go ideje (arhiviran sa razlogom).',
 ],
 code: [
 {
 language: 'markdown',
 title: 'IDEA_BRIEF.md',
 code: `# IDEA_BRIEF: [Ime ideje]

## One-liner
[1 rečenica — šta proizvod radi za koga]

## Hipoteza
Verujemo da [ICP] ima problem [opis] i da bi [platili X / koristili Y]
jer trenutno rešavaju preko [alternativa].

## Target guess
- Segment: [npr. mali ugostitelji u Srbiji, 5-20 zaposlenih]
- Geografija: [Srbija / region / global]
- Model: [B2B / B2C / B2B2C]

## Constraints
- Budget: [ako postoji]
- Raspoloživi okvir: [capacity, budžet i hard ograničenja]
- Tech: [mora raditi na mobilnom / integracija sa X]
- Legal: [licence, GDPR, fiskalizacija]

## Šta već znamo (evidence)
- [Izvor 1 + link]
- [Izvor 2 + link]

## Šta NE znamo (research pitanja)
1. [Pitanje 1]
2. [Pitanje 2]
3. [Pitanje 3]

## Konkurenti (prvi guess)
- [Ime] — [zašto relevantan]

## Success criteria
- Go ako: [npr. 5/10 intervjua potvrdi problem + 3 bi platili]
- No-go ako: [npr. svi kažu „već imamo rešenje i zadovoljni smo“]

## Odluka potrebna do
[Datum] — [Go / No-go / Pivot / Više research-a]

## Owner
[Ime] — Linear projekat: [link]`,
 },
 ],
 callouts: [
 {
 type: 'company-rule',
 content:
 'nova ideja bez IDEA_BRIEF-a ne ulazi u full research. Izuzetak: eksplicitni founder spike „samo proveri X za 2h“ — i tada se piše mini-brief.',
 },
 ],
 },
 {
 id: 'primer',
 title: 'Primer: SaaS za zakazivanje u frizerskim salonima',
 paragraphs: [
 'One-liner: „Mobilna web aplikacija za male frizerske salone u Beogradu koja automatski šalje SMS podsetnike i smanjuje no-show.“ Jasno: šta, za koga, koja vrednost. Nema „AI-powered revolution“.',
 'Hipoteza: Vlasnici salona sa 2–5 frizera gube značajan prihod na no-show; trenutno koriste papir, Viber ručno ili Booksy koji im je previše kompleksan/skupljiv. Ovo je testabilno intervjuima — ne TAM-om.',
 'Target guess: B2B, frizerski saloni 2–5 zaposlenih, Beograd prvo (proširenje NS kasnije), vlasnik kao buyer. Constraints: jedan developer i uzak MVP scope, mora srpski SMS, bez fiskalne kase u v1.',
 'Research pitanja P0: Koliki je prosečan no-show % u našem segmentu? Šta koriste danas i zašto nisu zadovoljni? Koliko bi platili mesečno (WTP range)? Da li SMS 24h pre dovoljan ili treba i 2h pre?',
 'Success criteria: Go ako ≥6/10 intervjua potvrdi no-show kao top-3 problem, ≥4 kaže da bi probali pilot, WTP medijan ≥2500 RSD/mes. No-go ako većina koristi Booksy i kaže „zadovoljni smo“.',
 'Konkurenti prvi guess: Booksy, Fresha, ručni Viber+notes, Google Calendar. Ovo se proširuje u COMPETITOR_MATRIX — u brief-u je dovoljno imena i zašto su relevantni.',
 'Odluka potrebna posle zatvaranja ključnih research pitanja — founder review sa synthesis i preporuka go/pivot (npr. pivot na kozmetičke salone ako frizeri nemaju bol).',
 ],
 table: {
 headers: ['Polje brief-a', 'Primer vrednosti', 'Status'],
 rows: [
 ['One-liner', 'SMS podsetnici za male salone BG', 'VERIFIED — founder'],
 ['No-show %', '15–20% (čuje se u razgovorima)', 'ASSUMPTION — treba N=10'],
 ['WTP', '2500–5000 RSD/mes', 'UNKNOWN — intervjui'],
 ['Booksy cena', 'od ~99 EUR/mes', 'VERIFIED — sajt 2026-01'],
 ],
 },
 callouts: [
 {
 type: 'warning',
 title: 'Česta greška',
 content:
 'Ne piši u brief-u „tržište je ogromno“ bez izvora. Ako ne znaš veličinu — napiši UNKNOWN i stavi market sizing u research plan POSLE intervjua.',
 },
 {
 type: 'tip',
 title: 'Pivot signal u brief-u',
 content:
 'Ako founder insista na B2C a evidence ide ka B2B — zapiši obe hipoteze i stavi P0 pitanje „ko stvarno plaća“. Brief je živ dokument do odluke.',
 },
 ],
 },
 {
 id: 'ai-pomoc',
 title: 'Kako AI pomaže na intake-u',
 paragraphs: [
 'Koristi Claude ili Cursor da ti pomogne da formulišeš research pitanja, success criteria i clarifying pitanja za founder-a — ali ti definišeš constraints i success criteria na osnovu razgovora sa founder-om. AI ne zna vaš raspoloživi okvir dok mu ne kažeš.',
 'Dobar prompt uključuje: one-liner, target segment, geografiju, constraints, i eksplicitnu zabranu izmišljanja market size brojki. Traži oznake ASSUMPTION na svakoj tvrdnji bez izvora.',
 'AI može predložiti 10 pitanja u 4 kategorije (market, competition, customer, feasibility) — ti ih sečeš na 5–7 P0 i dodeljuješ metod i owner. Ne sve što AI predloži zaslužuje research vreme.',
 'Cursor @IDEA_BRIEF.md sa „dopuni UNKNOWN polja pitanjima“ radi samo ako već imaš kontekst iz founder razgovora. Inače generiše generička pitanja koja zvuče pametno a ne menjaju odluku.',
 'Posle AI draft-a, uradi 10-minutni self-review: Da li svako P0 pitanje može promeniti go/no-go? Da li success criteria imaju broj i rok? Da li je hipoteza jedna rečenica?',
 'AI output na intake-u ide u repo sa tagom draft — founder review označava approved. Ne šalji AI tekst kao final bez tvoje editovanje.',
 'Primer: AI predloži „Koliki je CAGR salon software-a u EU?“ — to je P2. Ti ga spustiš ili obrišeš dok P0 „Da li vlasnik salona sa 3 frizera ima problem no-show nedeljno?“ nije zatvoren.',
 ],
 code: [
 {
 language: 'text',
 title: 'Prompt: Idea intake pomoć',
 code: `Imam ideju: [one-liner].
Target: [segment], [geografija], [B2B/B2C].
Constraints: [lista].

1. Predloži 10 research pitanja podeljenih u: market, competition, customer, feasibility.
2. Predloži 3 success criteria za go/no-go odluku.
3. Koje su 3 najveće pretpostavke koje moramo testirati prve?

Ne daj market size brojke bez izvora. Označi pretpostavke kao ASSUMPTION.`,
 },
 ],
 callouts: [
 {
 type: 'ai-trap',
 content:
 'AI će ti dati ubedljiv brief sa izmišljenim statistikama. Tvoj posao je da svaku brojku ili tvrdnju označiš kao VERIFIED ili ASSUMPTION. Ako AI kaže „prosečan salon ima 20% no-show“ — to ide u brief samo sa izvorom ili kao ASSUMPTION sa planom validacije.',
 },
 {
 type: 'important',
 title: 'Ti si editor, ne copy-paste',
 content:
 'Founder će čitati brief — ako zvuči kao ChatGPT generički startup jezik, gubiš kredibilitet. Prepiši u svoj glas, kratko, srpski latinica.',
 },
 ],
 },
{
id: 'intake-razgovor',
title: 'Razgovor kojim se ideja izoštrava',
paragraphs: [
'Intake razgovor nije pitch sesija u kojoj ideju odmah činimo lepšom. Njegov prvi cilj je da sačuva originalnu nameru: ko je pomenuo problem, u kojoj situaciji ga je video i zašto misli da sada vredi proveriti. Zapiši konkretne reči pre nego što ih prevedeš u startup terminologiju.',
'Kada čuješ rešenje poput „treba nam AI asistent za salone“, vrati razgovor na problem: „Šta se danas dešava bez tog asistenta?“ i „Ko tačno oseća posledicu?“ Rešenje može biti pogrešno, dok situacija iza njega može biti vredna istraživanja.',
'Razdvoji kupca, korisnika i osobu koja je iznela ideju. Founder može primetiti priliku, recepcioner koristiti proizvod, a vlasnik plaćati. Ako ih spojiš u jednu nejasnu personu, research pitanja i pricing će krenuti u različitim smerovima.',
'Constraints nisu lista želja već granice odluke. Pitaj šta mora ostati tačno čak i ako se ideja promeni: geografija, kanal, raspoloživa integracija, regulativa ili budžet kupca. Ostalo ostavi kao hipotezu, ne kao unapred zaključan scope.',
'Dobar intake završava listom neslaganja i nepoznanica, ne lažnim konsenzusom. Ako jedna osoba misli da je buyer vlasnik, a druga lanac salona, zapiši obe hipoteze i pitanje koje ih razdvaja. Time sprečavaš da research neprimetno potvrđuje glasniju pretpostavku.',
'Prirodna Slack poruka posle intake-a može biti: „Složio sam brief. Najveće rupe su ko stvarno plaća i da li je ručni Viber dovoljno dobar. Predlažem da prvo zatvorimo ta dva pitanja; ostalo sam označio kao P1.“ Poruka daje smer bez kopiranja formulara.',
'Pre slanja brief-a pročitaj samo one-liner, hipotezu i success criteria. Ako te tri stvari opisuju različite segmente ili različite probleme, dokument još nije koherentan. Ispravi logiku pre nego što dodaš još izvora i tabela.',
],
},

],
quiz: [
 {
 question: 'Šta je glavna svrha IDEA_BRIEF-a?',
 options: [
 'Impresionirati investitore',
 'Definisati šta ne znamo i šta treba istražiti',
 'Zameniti customer discovery',
 'Opisati finalni dizajn aplikacije',
 ],
 correctIndex: 1,
 },
 {
 question: 'Šta pišeš kad ne znaš odgovor na polje u brief-u?',
 options: ['Ostavi prazno', 'UNKNOWN + dodaj u research pitanja', 'Izmišlji broj', 'Obriši polje'],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'Napravi IDEA_BRIEF za test ideju',
 description:
 'Izaberi jednu hipotetičnu ideju (ili stvarnu iz tima). Popuni kompletan IDEA_BRIEF.md u repo-u. Minimum 5 research pitanja i 2 success criteria.',
 },
}
