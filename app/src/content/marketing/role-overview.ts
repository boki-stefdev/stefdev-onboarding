import type { Lesson } from '../../types/lesson'

export const roleOverview: Lesson = {
 slug: 'role-overview',
 track: 'marketing',
 title: 'Opis pozicije — Product & Marketing',
 outcome:
 'Razumeš šta se od tebe očekuje svakodnevno, kako uspevaš u ulozi i gde tvoj rad ulazi u product lifecycle.',
 difficulty: 'beginner',
 whyMatters: [
 'Bez jasnog mentalnog modela uloge, lako možeš potrošiti vreme na pogrešne deliverable-e (prezentacije umesto evidence, pitch umesto discovery).',
 'Tvoj output direktno hrani developer-a i founder review — loša dokumentacija usporava ceo tim.',
 'U ovoj ulozi AI je multiplikator, ali ti si odgovoran za verifikaciju, strukturu i odluke zasnovane na dokazima.',
 ],
 sections: [
 {
 id: 'sta-radis',
 title: 'Šta radiš svakodnevno',
 paragraphs: [
 'Product & Marketing u timu nije „social media manager“ niti „PowerPoint maker“. Tvoj posao je da pretvoriš nejasnu ideju u strukturisan, proverljiv plan: research pitanja, konkurentska analiza, ICP, customer discovery, product spec i analytics plan. Svaki od tih deliverable-a mora biti u Markdown fajlu u repo-u, sa linkovima na izvore i jasnom oznakom šta je VERIFIED a šta ASSUMPTION.',
 'Tipičan dan uključuje čitanje i sintezu izvora — web, intervjui, APR, LinkedIn, Google Maps — zatim pisanje MD dokumenata u repo-u, koordinaciju sa developer-om preko Linear-a, i pripremu founder review materijala. Ne radiš sve odjednom; radiš ono što je sledeći korak u workflow-u za aktivni projekat.',
 'Jutarnji blok često ide na research: web (ChatGPT, Claude, Perplexity ili Cursor), ažuriranje evidence tabele, ili čitanje notes sa intervjua. Posle podne pisanje i sinteza — IDEA_BRIEF, COMPETITOR_MATRIX, PRODUCT_SPEC draft. Kratki Slack sync rešava blokere.',
 'Ne čekaš da ti neko kaže sledeći korak — proaktivno predlažeš šta treba istražiti sledeće na osnovu evidence gap-ova. Ako si završio competitor matrix ali nemaš customer intervjue, sledeći korak je outreach, ne market sizing iz AI-a. Ako spec čeka odluku o SMS provideru, eskaliraš open question, ne ignorišeš.',
 'Tvoj rad ima tri „klijenta“ unutar tima: founder (odluke i strategija), developer (buildable spec i jasni AC), i budući korisnik (koji nikad ne vidi tvoj doc direktno, ali oseća posledice lošeg ili dobrog discovery-ja). Korisno je balansirati sve tri perspektive bez da pokušava da bude CEO ili CTO.',
 'U ovom pristupu, kvalitet se meri dokazima, ne obimom. Jedan dobro dokumentovan intervju sa citatom i ICP fit skorom vredi više od deset strana generičkog market report-a. Ako ne možeš da pokažeš izvor — napiši UNKNOWN i stavi u research plan.',
 'Primer dnevnog output-a za aktivnu ideju „SMS podsetnici za salone“: ažuriran OUTREACH_LIST sa 5 novih kontakata, INTERVIEW_NOTES za jedan poziv, i draft sekcije Problem u PRODUCT_SPEC sa linkom na SYNTHESIS.md. To je realan, merljiv dan rada.',
 ],
 table: {
 headers: ['Aktivnost', 'Tipično vreme', 'Output', 'Alat'],
 rows: [
 ['Web research + evidence', '1–2h', 'EVIDENCE.md redovi', 'ChatGPT, Claude, Perplexity, APR'],
 ['Customer discovery', '2–3h', 'INTERVIEW_NOTES', 'Telefon, Zoom'],
 ['Pisanje spec / matrix', '2–3h', 'PRODUCT_SPEC, COMPETITOR_MATRIX', 'Cursor, Claude'],
 ['Koordinacija', '30–60 min', 'Linear komentari, Slack', 'Linear, Slack'],
 ['Founder prep', '30 min', 'Review deck ili summary', 'MD u repo-u'],
 ],
 },
 callouts: [
 {
 type: 'tip',
 title: 'Osnovni workflow',
 content:
 'Ideja → IDEA_BRIEF → research plan → evidence → spec → Linear issues → build → analytics → iteracija. Svaki korak ima MD deliverable u repo-u. Preskakanje koraka bez dogovora obično vodi u rework.',
 },
 {
 type: 'tip',
 title: 'Pravilo kraćeg dokumenta',
 content:
 'Bolje 2 strane sa tabelom evidence i 3 citata nego 20 strana bez izvora. Founder čita brzo — struktura i linkovi su tvoj prijatelj.',
 },
 ],
 },
 {
 id: 'ocekivanja',
 title: 'Šta od ove pozicije obično pomaže',
 paragraphs: [
 'Nema fiksnog plana „prvo ovo, pa zatim ono“ — projekti i prioriteti se menjaju. Evo šta od Product/Marketing pozicije generalno pomaže da tim radi glatko.',
 'Dokumentacija u Markdown-u u repo-u sa izvorima i jasno označenim VERIFIED vs ASSUMPTION — da developer i founder mogu čitati bez 20 pitanja.',
 'Research pre velikih brojeva: intervjui i konkurencija pre TAM iz AI-a. Jedan dobar intervju sa citatom često vredi više od deset strana generičkog report-a.',
 'Proaktivnost: predlaži sledeći korak kad vidiš gap u evidence-u, ne čekaj da ti neko kaže „sad radi outreach“.',
 'Koordinacija sa developer-om preko Linear-a i Slack thread-a — spec i open questions vidljivi pre nego što neko krene u kod.',
 'AI (ChatGPT, Claude, Cursor, Perplexity za web sa linkovima…) za brzinu — uvek proveri izvore pre nego što staviš broj u founder doc.',
 'Kvalitet se meri dokazima: da li sledeća osoba u lancu može nastaviti bez dugog objašnjenja, ne „koliko si zauzet“.',
 ],
 callouts: [
 {
 type: 'tip',
 title: 'Kako uspevaš',
 content:
 'Dokumentuj u MD fajlovima. Pitaj kad zaglaviš (posle kratkog pokušaja rešenja). Koristi AI za brzinu, ali verifikuj izvore. Komercijalni smisao > akademska teorija.',
 },
 ],
 },
 {
 id: 'sta-ne',
 title: 'Šta NE očekujemo',
 paragraphs: [
 'Ne očekujemo da samostalno donosiš arhitekturalne odluke ili deploy-uješ kod. Ako spec utiče na user-visible ponašanje (npr. šta se dešava kad SMS padne), ti definišeš expected behavior — developer bira implementaciju. Granica je u PRODUCT_SPEC sekciji Edge cases, ne u izboru framework-a.',
 'Ne očekujemo 80-stranične business planove, vanity metrike (followers bez konverzije), ili TAM od „1% od $50B tržišta“ bez bottom-up obrazloženja. Investor-style deck može doći kasnije iz evidence — nije tvoj prvi deliverable.',
 'Ne očekujemo da lažiraš podatke, citate ili „customer feedback“ koji nisu stvarno prikupljeni. Fabricated intervju je instant trust breaker ovde. Ako nemaš dovoljno intervjua, reci to i predloži plan — ne popunjavaj praznine AI citatima.',
 'Ne očekujemo da budeš dizajner, ali očekujemo da u spec-u definišeš flow, stanja (empty/loading/error) i reference. Pixel-perfect Figma nije obavezan za MVP; jasan happy path + error path jeste.',
 'Ne očekujemo agresivnu „prodaju“ u discovery fazi. Cold outreach služi za zakazivanje intervjua, ne za zatvaranje deal-a pre nego što znaš da proizvod rešava problem. WTP se testira pažljivo, ne pritiskom.',
 'Ne očekujemo da radiš u izolaciji — ali ne očekujemo ni da čekaš na dozvolu za svaki Google search. Default je: istraži, dokumentuj, podeli u Slack-u ili Linear-u, traži review na checkpoint-ima.',
 'Primer onoga što NIJE tvoj posao: odluka da koristimo PostgreSQL umesto SQLite; pisanje unit testova; merge PR-a bez review-a. Primer onoga što JESTE: definisati da dashboard mora raditi na mobilnom Chrome-u i da empty state ima CTA „Dodaj prvi termin“.',
 ],
 callouts: [
 {
 type: 'ai-trap',
 title: 'AI nije zamena za teren',
 content:
 'AI može da napiše lep spec ili market report — ali ako nisi pročitao izvore i razgovarao sa ljudima, deliverable je fiction. VERIFIED i ASSUMPTION oznake pomažu da svi znaju šta je potvrđeno.',
 },
 {
 type: 'warning',
 title: 'Na šta da paziš',
 content:
 'Lažni citati, lažno predstavljanje u outreach-u, slanje PII u analytics bez dogovora, i veliki scope change bez sync-a sa timom — to su stvari koje ozbiljno kvare pouzdanost.',
 },
 ],
 },
 {
 id: 'lifecycle',
 title: 'Gde si u product lifecycle-u',
 paragraphs: [
 'Ti si vlasnik faza: Discovery → Definition → (delimično) Delivery planning. Developer vlasnički Delivery i Technical quality. Founder vlasnički Strategy i finalne odluke. Tvoj output završava tamo gde počinje Linear issue sa jasnim AC — ne tamo gde kod ide u produkciju.',
 'Discovery znači: IDEA_BRIEF, research pitanja, intervjui, competitor matrix, market sizing (bottom-up), ICP/persona, go/no-go preporuka. Definition znači: PRODUCT_SPEC, MVP prioritizacija, EVENT_TRACKING_PLAN, PRICING_MODEL draft. Delivery planning znači: Linear breakdown, launch checklist, pilot lista — ne pisanje koda.',
 'Posle launch-a ostaješ u petlji Measure → Learn → Iterate: nedeljni report, funnel analiza, customer feedback batch, predlog spec izmena za v1.1. Ne „prebacuješ se na drugi projekat“ i zaboravljaš metrike.',
 'Kad founder kaže „pivot“, ti ažuriraš dokumente i evidence — ne brišeš istoriju. Stari INTERVIEW_NOTES i matrix su i dalje vredni; dodaješ sekciju „Šta se promenilo i zašto“.',
 'U workflow-u, handoff ka developer-u je formalan: spec approved, Must scope zaključan, tracking plan pregledan, open questions imaju owner-a. Bez toga dev ne počinje sprint — to štedi obe strane.',
 'Primer lifecycle-a za jednu ideju: IDEA_BRIEF → research i intervjui → spec i prioritizacija → build (dev) → launch i analytics. Ti si aktivan u discovery i definition fazama; build implementacija je developer.',
'Kada se lifecycle vrati iz Measure u Research, ne otvaraš sve ispočetka. Precizno zapiši koji signal je pokrenuo novu iteraciju, koji deo hipoteze se menja i koji postojeći dokaz ostaje važeći. Tako istorija odluka ostaje čitljiva, a pivot ne izgleda kao nasumična promena pravca.',
 ],
 mermaid: `flowchart LR
 A[Idea] --> B[Research]
 B --> C[Spec]
 C --> D[Build]
 D --> E[Launch]
 E --> F[Measure]
 F --> B`,
 table: {
 headers: ['Faza', 'Vlasnik', 'Tvoj deliverable', 'Nije tvoja odgovornost'],
 rows: [
 ['Discovery', 'PM/Marketing', 'IDEA_BRIEF, intervjui, matrix', 'Tech arhitektura'],
 ['Definition', 'PM/Marketing', 'PRODUCT_SPEC, tracking plan', 'Implementacija'],
 ['Build', 'Developer', 'Odgovori na product pitanja', 'Pisanje koda'],
 ['Launch', 'Zajedno', 'Launch checklist, piloti', 'Deploy'],
 ['Measure', 'PM/Marketing', 'Weekly report, funnel', 'Infra monitoring'],
 ],
 },
 links: [
 {
 label: 'Product lifecycle (shared lekcija)',
 url: '/shared/product-lifecycle',
 },
 ],
 },
 {
 id: 'alati',
 title: 'Alati koje koristiš',
 paragraphs: [
 'Perplexity i Claude za research i pisanje — ChatGPT, Claude ili Perplexity za web sa linkovima, Claude za dugu sintezu i draft spec-a iz više MD fajlova. Cursor za organizaciju MD fajlova u repo-u, batch edit evidence tabele, i Git workflow. Linear za taskove i handoff developer-u. PostHog za analytics kad proizvod postoji.',
 'GitHub repo je izvor istine za sve product dokumente — ne Google Docs koji niko ne vidi. Svaka izmena ide kroz branch i PR kad mentor traži review, ili direktno na main za male MD fix-ove po dogovoru. Verzija u Git-u je audit trail.',
 'Slack za komunikaciju: #general za pitanja, #product za discovery nalaze, DM za brze unblock-ove. Ne šalji 50 poruka umesto jednog MD fajla — Slack je za signal, repo je za substance.',
 'Google Maps i APR su primary data alati za mala tržišta u Srbiji — ne zamenjuju ih generički AI odgovori. LinkedIn za B2B prospecting i validaciju uloga (ko je economic buyer).',
 'Figma view-only za review mockup-a ako dizajner ili dev napravi wireframe. Mobbin/Dribbble za reference u spec-u — „checkout flow sličan X“, ne kopiranje piksela.',
 'Alati koje NE koristiš za core posao: Excel kao CRM (koristi OUTREACH_LIST u repo-u), random note app bez deljenja, AI chat bez čuvanja output-a u EVIDENCE.md.',
 'Primer dnevnog stack-a: jutro web research (ChatGPT, Claude ili Perplexity) → evidence u Cursor-u → popodne intervju → INTERVIEW_NOTES u repo → veče Claude sinteza u SYNTHESIS.md. Linear issue ažuriran sa linkom na notes.',
 ],
 table: {
 headers: ['Alat', 'Primarna upotreba', 'Ne koristi za'],
 rows: [
 ['Perplexity', 'Web research sa citatima', 'Finalne odluke bez cross-check'],
 ['Claude', 'Sinteza, draft spec/email', 'Invented quotes'],
 ['Cursor', 'MD u repo-u, Git', 'Zamena za intervjue'],
 ['Linear', 'Issues, handoff', 'Duga dokumentacija'],
 ['PostHog', 'Funnel, retention', 'Definisanje proizvoda pre launch-a'],
 ['APR / Maps', 'Broj firmi, lokacije', 'Global TAM bez izvora'],
 ],
 },
 links: [
 { label: 'Perplexity', url: 'https://www.perplexity.ai/' },
 { label: 'Linear', url: 'https://linear.app/' },
 { label: 'PostHog', url: 'https://posthog.com/docs' },
 ],
 callouts: [
 {
 type: 'company-rule',
 content:
 'deliverable koji nije u repo-u ne postoji za review. Slack screenshot evidence tabele nije zamena za EVIDENCE.md.',
 },
 ],
 },
{
id: 'mentor-principi',
title: 'Kako razmišlja dobar product marketer',
paragraphs: [
'Dobar product marketer ne počinje od kanala ili feature-a, već od odluke koju tim treba da donese. Pre svakog zadatka napiši jednu rečenicu: „Posle ovog rada treba da znamo da li…“ Tako competitor scan, intervju ili analytics pregled dobija jasnu svrhu.',
'Razlikuj tri vrste rada: prikupljanje signala, tumačenje signala i pretvaranje zaključka u plan. Na primer, pet citata o no-show problemu su signal; zaključak da je problem jači kod salona sa više zaposlenih je tumačenje; promena ICP filtera je odluka.',
'Kada biraš sledeći korak, biraj aktivnost koja smanjuje najveću neizvesnost. Ako ne znaš ko plaća, dodatno doterivanje landing copy-ja ne pomaže; razgovor sa vlasnikom i recepcionerom pomaže. Ovaj način izbora čuva fokus bez rigidnog kalendara.',
'Nauči da napišeš kratak update koji kolegama daje orijentaciju: „Potvrdili smo problem u 6 razgovora, WTP je još nejasan, sledeće proveravam šta saloni već plaćaju.“ To je korisnije od liste svih aktivnosti koje si uradio.',
'Kvalitet handoff-a proveravaš tako što zamisliš da nisi dostupan. Da li developer iz spec-a razume expected behavior? Da li founder iz synthesis-a vidi izvore i rizike? Ako odgovor zavisi od usmenog prepričavanja, dokument još nije spreman.',
'Nemoj mešati samostalnost sa donošenjem svake odluke sam. Samostalnost znači da prikupiš kontekst, predložiš opciju i jasno kažeš gde ti treba odluka. Slack poruka može biti: „Imam dve realne opcije za pilot cenu; u dokumentu su trade-off-i. Treba mi izbor pre slanja ponude.“',
'Na kraju svakog većeg deliverable-a uradi kratak komercijalni test: da li ovo pomaže da bolje izaberemo kupca, proizvod, cenu ili kanal? Ako ne pomaže nijednom od ta četiri, verovatno je sporedan materijal, a ne glavni rezultat rada.',
],
},

],
quiz: [
 {
 question: 'Koji je primarni deliverable Product & Marketinga?',
 options: [
 'Viralni TikTok kampanja',
 'Strukturisan MD research + product spec zasnovan na evidence',
 'Samo PowerPoint za investitore',
 'Kod aplikacije',
 ],
 correctIndex: 1,
 explanation:
 'Tvoj core output su dokumenti koji omogućavaju odluke i build — research, spec, analytics plan.',
 },
 {
 question: 'Šta je najčešća AI greška u ovoj ulozi?',
 options: [
 'Korišćenje spell-checkera',
 'Invented market size i fake citations bez verifikacije',
 'Korišćenje Linear-a',
 'Pisanje na srpskom',
 ],
 correctIndex: 1,
 explanation:
 'AI lako generiše ubedljive brojke i citate koji ne postoje — uvek proveri primary sources.',
 },
 {
 question: 'Kada treba da pitaš za pomoć?',
 options: [
 'Nikad — moraš sve sam',
 'Tek kada se problem sam reši',
 'Kada kratak samostalni pokušaj ne donese pomak, podeli kontekst i traži pomoć',
 'Samo na sastancima',
 ],
 correctIndex: 2,
 explanation:
 'Rano eskaliranje blokera štedi vreme celom timu.',
 },
 ],
 practicalTask: {
 title: 'Mapiraj svoj početni fokus',
 description:
 'Napiši u onboarding-notes/ PERSONAL_PLAN.md: koje lekcije su ti prvi prioritet, koji alat setup-uješ prvi, i jedno pitanje koje imaš za mentora. Podeli link u #general.',
 },
}
