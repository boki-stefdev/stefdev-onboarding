import type { Lesson } from '../../types/lesson'

export const aiForResearch: Lesson = {
 slug: 'ai-for-research',
 track: 'marketing',
 title: 'AI za research — workflow i prompt biblioteka',
 outcome:
 'Vodiš research workflow, koristiš ChatGPT/Claude/Cursor/Perplexity po potrebi, i izbegavaš česte AI greške (fake citations, invented data).',
 difficulty: 'intermediate',
 whyMatters: [
 'AI ti daje 10x brzinu na sintezi i pisanju — ali bez procesa i verifikacije, output je ubedljiva laž.',
 'Naš tim očekuje da koristiš AI kao multiplikator, ne kao zamenu za primary sources i intervjue.',
 'Prompt biblioteka i tool mapa štede sate i standardizuju kvalitet deliverable-a.',
 ],
 sections: [
 {
 id: 'workflow',
 title: '15-korakni research workflow',
 paragraphs: [
 'Korak 1–2: Definiši odluku koja se traži (go/no-go/pivot) i izvuci listu nepoznanica iz IDEA_BRIEF. Bez odluke na kraju, research nema svrhu — workflow počinje ciljem, ne alatom.',
 'Korak 3: Research plan — P0 pitanja sa metodom i Done when iz RESEARCH_QUESTIONS.md. AI može predložiti pitanja; ti ih prioritizuješ.',
 'Korak 4–5: Primary sources first (APR, zvanični sajtovi, API dokumentacija), zatim web research (Perplexity, ChatGPT ili Claude) sa citatima sa zahtevom za citate. Redosled je bitan — AI sinteza pre primary data kontaminira model.',
 'Korak 6–8: Evidence tabela — svaki claim sa izvorom; cross-check minimum 2 nezavisna izvora za ključne tvrdnje; oznaka ASSUMPTION vs VERIFIED na svakom redu.',
 'Korak 9: Sinteza u MD (Claude) iz evidence tabele — ne iz memorije chata. Prompt uključuje „koristi samo priloženu tabelu, ne dodaj nove brojke“.',
 'Korak 10–12: Identifikuj gap-ove za intervjue; sprovedi customer discovery (5–10 razgovora); ažuriraj evidence tabelu sa INTERVIEW_NOTES linkovima.',
 'Korak 13–15: Draft zaključak sa confidence level; founder review; ažuriraj spec ili arhiviraj ideju sa dokumentovanim razlogom odbacivanja.',
 'ceo workflow ostaje u research/[idea]/ folderu — EVIDENCE.md, SYNTHESIS.md, linkovi ka ostalim MD fajlovima. Chat istorija nije arhiva.',
 'Ako cross-check fail na ključnoj tvrdnji, vrati se na korak 4 — ne nastavljaj sintezu sa „verovatno je tačno“. Dijagram ispod je skraćeni vizuelni tok.',
 ],
 mermaid: `flowchart TD
 A[Odluka + nepoznanice] --> B[Research plan]
 B --> C[Primary sources]
 C --> D[Web research AI]
 D --> E[Evidence tabela]
 E --> F{Cross-check}
 F -->|OK| G[Sinteza MD]
 F -->|Fail| C
 G --> H[Intervjui]
 H --> I[Ažuriraj evidence]
 I --> J[Zaključak + review]`,
 table: {
 headers: ['Faza', 'Koraci', 'AI uloga', 'Ljudska uloga'],
 rows: [
 ['Plan', '1–3', 'Predlog pitanja', 'P0, rokovi, owner'],
 ['Gather', '4–6', 'Web sa citatima', 'Verifikacija linkova'],
 ['Validate', '7–8', 'Ne', 'Cross-check, ASSUMPTION tag'],
 ['Synthesize', '9', 'Draft MD', 'Edit, cut fluff'],
 ['Field', '10–12', 'Ne za citate', 'Intervjui, notes'],
 ['Decide', '13–15', 'Format zaključka', 'Odluka, founder review'],
 ],
 },
 },
 {
 id: 'tool-mapa',
 title: 'Tool mapa — šta gde',
 paragraphs: [
 'Perplexity: dobar za web research sa linkovima i citatima. ChatGPT i Claude rade isto za mnoge stvari — koristi ono što ti je dostupno. Uvek proveri izvore ručno.',
 'Claude: duga analiza, pisanje spec/email, sinteza iz više MD fajlova. Cursor: MD fajlovi u repo-u, Git, @ reference na fajlove.',
 'Google Maps / APR: primary data za male biznise u Srbiji — broj lokacija, šifre delatnosti. Ne za global market sizing bez lokalne validacije.',
 'LinkedIn: B2B prospecting, validacija uloga (ko donosi odluke). Ne za market size brojke — coverage malih biznisa je loš.',
 'PostHog: posle launch-a — funnel, retention. Pre launch-a definišeš events u planu, ne gledaš dashboard koji ne postoji.',
 'Primer dana: jutro web research (ChatGPT, Claude ili Perplexity) (3 konkurenta) → ručna provera cena → Cursor EVIDENCE.md → popodne intervju → veče Claude SYNTHESIS samo iz notes.',
 'U našem stack-u, AI alati su subscription tima — ne šalji PII kupaca u chat bez policy review. Anonimizuj intervjue u promptovima.',
 ],
 table: {
 headers: ['Alat', 'Kada koristiti', 'Zašto', 'Ne koristi za'],
 rows: [
 ['Perplexity', 'Web research, trendovi, konkurenti', 'Citati i linkovi ka izvorima', 'Finalne odluke bez provere u više izvora'],
 ['Claude', 'Duga analiza, pisanje spec/email', 'Sinteza, struktura, ton', 'Invented quotes ili brojke'],
 ['Cursor', 'MD fajlovi u repo-u, agent za docs', 'Organizacija, batch edit, Git', 'Zamena za intervjue'],
 ['Google Maps / APR', 'Mali biznisi u Srbiji', 'Primary data, broj firmi', 'Global market sizing'],
 ['LinkedIn', 'B2B prospecting, role validation', 'Ko donosi odluke', 'Market size'],
 ],
 },
 links: [
 { label: 'Perplexity', url: 'https://www.perplexity.ai/' },
 { label: 'Claude', url: 'https://claude.ai/' },
 { label: 'Cursor Docs', url: 'https://cursor.com/docs' },
 ],
 callouts: [
 {
 type: 'tip',
 content:
 'Deliverable sa EVIDENCE tabelom je lakši za review — bez obzira koliko je AI lepo napisao prozu.',
 },
 ],
 },
 {
 id: 'prompt-biblioteka',
 title: 'Prompt biblioteka',
 paragraphs: [
 'Kopiraj i prilagodi promptove ispod. Uvek dodaj: geografiju, segment, constraints, i zahtev da označi ASSUMPTION vs VERIFIED sa izvorima. Prompt bez konteksta daje generički startup tekst.',
 'Konkurentska analiza prompt: traži tabelu sa UNKNOWN za neproverene cene — posle AI output-a ručno verifikuj top 3 reda pre nego što uđu u COMPETITOR_MATRIX.',
 'User persona prompt: paste samo INTERVIEW_NOTES — „SAMO iz citata“. Ako polje nema podataka, AI mora napisati INSUFFICIENT DATA, ne izmisliti.',
 'Product brief draft: attach IDEA_BRIEF + EVIDENCE.md. Traži [VERIFIED] / [ASSUMPTION] tag na svakoj tvrdnji u spec draft-u.',
 'Cold email i call script promptovi: srpski, latinica, max reči, zabrana lažnog partnerstva — usklađeno sa stefdev outreach pravilima.',
 'MoSCoW prompt: attach feature listu + hipotezu + raspoloživi okvir. Eksplicitno „max 5 Must“ — AI inače stavlja sve u Must.',
 'Posle svakog prompt output-a, 10-minutni human pass: obrisi fluff, proveri brojke, dodaj linkove koje AI „zaboravi“.',
 'Čuvaj prompt varijante koje rade u research/[idea]/prompts.md — tim uči iz tvojih iteracija.',
 ],
 code: [
 {
 language: 'text',
 title: 'Konkurentska analiza',
 code: `Analiziraj top 5 direktnih konkurenata za [proizvod] u [region/geografija].

Za svakog napravi tabelu:
| Ime | Cena | Ključni feature-i | Slabosti | Target segment | Izvor |

Uključi indirektne alternative i "doing nothing" (ručni proces).
Označi svaku tvrdnju: VERIFIED [link] ili ASSUMPTION.
Ne izmišljaj cene — ako nemaš podatak, napiši UNKNOWN.`,
 },
 {
 language: 'text',
 title: 'User persona (evidence-based)',
 code: `Na osnovu ovih intervjua [paste notes]:
Kreiraj 2-3 persone SAMO iz citata i činjenica iz notes.
Za svaku: ime (fiktivno), uloga, ciljevi, frustracije, trenutno rešenje, citat iz intervjua.
Ako nema dovoljno evidence za polje — napiši INSUFFICIENT DATA.
Bez fictional fluff-a.`,
 },
 {
 language: 'text',
 title: 'Product brief draft',
 code: `Na osnovu IDEA_BRIEF i evidence tabele [paste]:
Napiši PRODUCT_SPEC v0.1 sa: problem, users, MVP scope, out of scope, 
open questions, predloženi analytics events.
Označi svaku tvrdnju sa [VERIFIED] ili [ASSUMPTION].`,
 },
 {
 language: 'text',
 title: 'Cold email draft',
 code: `Napiši cold email (max 120 reči) za [usluga/proizvod] 
target: [tip biznisa, npr. vlasnici frizerskih salona u Beogradu].
Ton: profesionalan, konkretan, bez hype-a.
Uključi: jedan specifičan pain point, jedno pitanje na kraju, opt-out.
Ne lažiraj da smo "partneri" ili da smo već radili sa njima.`,
 },
 {
 language: 'text',
 title: 'Call script',
 code: `Napiši script za 5-min discovery poziv (ne sales pitch) 
za [segment] o problemu [X].
Struktura: uvod (15s), permission (15s), 4 open pitanja, zahvalnica, next step.
Uključi šta NE pitati (leading questions).
Srpski, latinica.`,
 },
 {
 language: 'text',
 title: 'MoSCoW prioritizacija',
 code: `Prioritizuj ovu listu feature-a za MVP koristeći MoSCoW:
[paste lista]

Kriterijumi: testira core hipotezu, staje u dogovoreni okvir, jedan developer.
Objasni za svaki Must zašto je Must. Predloži Won't listu eksplicitno.`,
 },
 ],
 callouts: [
 {
 type: 'tip',
 content:
 'U prompt dodaj: „Ako nisi siguran, napiši UNKNOWN umesto da nagađaš.“ Smanjuje fake citations za 80%.',
 },
 ],
 },
 {
 id: 'ai-zabrane',
 title: 'Šta AI NE sme da radi umesto tebe',
 paragraphs: [
 'Invent quotes od „kupaca“ — svaki citat mora doći iz stvarnog intervjua ili dokumentovanog javnog izvora (npr. Google review sa linkom). AI parafraza nije citat u navodnicima.',
 'Market size bez bottom-up ili citiranog primary izvora — „$20B market, we need 1%“ je automatski reject u code review-u.',
 'Outdated pricing kao current — uvek proveri sajt konkurenta danas; AI training data je stara.',
 'Jedan izvor = istina — Perplexity citat + AI citat iste lažne brojke ne čini dva izvora. Dva nezavisna primary izvora ili jedan intervju + jedan dokument.',
 'Odluka go/no-go bez founder-a — AI može predložiti zaključak, ti preporučuješ sa confidence; founder odlučuje.',
 'Slanje outreach emailova bez ljudskog čitanja — AI draft + ti personalizuješ i šalješ. Automatizovani spam nije stefdev stil.',
 'Zamena za teren — field visit, salon poseta, telefon. AI ne zna kako izgleda checkout u lokalnoj radnji.',
 'Primer incidenta: spec sa „8/10 kupaca kaže X“ bez INTERVIEW_NOTES — founder pita #3, ne postoji. Karijera kredibilitet > brzina.',
 ],
 callouts: [
 {
 type: 'ai-trap',
 title: 'Fake citations',
 content:
 'Perplexity i Claude ponekad citiraju izvore koji ne postoje ili ne podržavaju tvrdnju. Klikni na link. Pročitaj original. Ako ne postoji — obriši claim. Lažni DOI ili 404 URL = crvena zastava.',
 },
 {
 type: 'company-rule',
 content:
 'Svaki research MD ovde mora imati EVIDENCE tabelu. Deliverable bez tabele ne prolazi review — bez izuzetka.',
 },
 {
 type: 'warning',
 title: 'PII u promptovima',
 content:
 'Ne paste-uj puna imena, telefone, emailove kupaca u javne AI chatove. Koristi Anonim #N ili redact u notes pre AI sinteze.',
 },
 ],
 videos: [
 {
 youtubeId: 'aircAruvnKk',
 title: 'Kako neuralne mreže uče (razumevanje limita AI)',
 },
 ],
 },
 {
 id: 'cursor-repo',
 title: 'Cursor za organizaciju research-a',
 paragraphs: [
 'Drži research u repo strukturi: research/[idea-name]/IDEA_BRIEF.md, RESEARCH_QUESTIONS.md, EVIDENCE.md, COMPETITOR_MATRIX.md, interviews/, SYNTHESIS.md. Konzistentna struktura omogućava mentoru i founder-u da navigiraju za 30 sekundi.',
 'Koristi Cursor Agent da grupno ažuriraš evidence tabelu ili napraviš sažetak iz više fajlova — ali ti pregledaš svaku izmenu pre commit-a. Agent greši na brojkama i linkovima.',
 'U Cursor chat-u referenciraj fajlove sa @ — npr. „@IDEA_BRIEF.md ažuriraj evidence na osnovu @INTERVIEW_NOTES-2026-01-15.md“. Kontekst iz repo-a bolji je od copy-paste.',
 'Git commit poruke za research: „research(salon-sms): add 3 interview notes“ — čitljiva istorija. Veliki AI dump u jednom commit-u otežava review.',
 'PR za research milestone (npr. synthesis ready) — mentor ili founder komentariše na diff-u. Nije samo za kod.',
 'Cursor rules ili .cursorrules u projektu mogu podsetiti na stefdev standarde (VERIFIED tag, srpski latinica) — pitaj mentora za team template.',
 'Ne drži paralelne verzije u Downloads i repo — repo wins. Ako edituješ lokalno van Git-a, merge haos je neizbežan.',
 'Primer Agent zadatka: „Iz svih INTERVIEW_NOTES u interviews/, napravi tabelu tema × broj pominjanja — bez novih tvrdnji.“ Zatim ti proveriš brojeve ručno.',
 ],
 callouts: [
 {
 type: 'tip',
 content:
 'U Cursor chat-u referenciraj fajlove sa @ — npr. @IDEA_BRIEF.md ažuriraj evidence na osnovu @INTERVIEW_NOTES.md. Manje halucinacija nego paste fragmenta.',
 },
 {
 type: 'task',
 content:
 'Jednom nedeljno: 15 min repo cleanup — premešteni fajlovi, broken linkovi u MD, ažuriran „Poslednje ažuriranje“ datum na matrix i sizing.',
 },
 ],
 },
{
id: 'ai-kao-saradnik',
title: 'AI kao saradnik kome proveravaš rad',
paragraphs: [
'AI saradniku daješ isti minimum koji bi dao čoveku: cilj, relevantne fajlove, ograničenja i format rezultata. „Istraži konkurenciju“ je preširoko; „iz ovih pet zvaničnih pricing stranica izvuci cenu, target i datum, bez drugih izvora“ je proverljiv zadatak.',
'Biraj alat prema vrsti rada. Perplexity je koristan za pronalaženje web izvora, Claude za dugu sintezu dostavljenih beleški, ChatGPT za kritiku strukture ili alternativna objašnjenja, a Cursor za rad nad povezanim fajlovima u repo-u.',
'Traži od modela da pokaže granice: UNKNOWN za podatak koji nema, citat uz svaku web tvrdnju i odvojenu listu pretpostavki. Ova pravila ne garantuju tačnost, ali čine greške lakšim za uočavanje.',
'Ne proveravaj AI odgovor drugim AI odgovorom kao da su nezavisni izvori. Ako ChatGPT i Claude ponove isti broj sa istog bloga, i dalje imaš jedan slab izvor. Otvori originalni dokument, pronađi tačan pasus i zapiši datum.',
'Za sintezu intervjua daj anonimizovane notes i traži tabelu tema sa referencama na fajlove. Zatim ručno proveri broj pominjanja i citate. Model dobro grupiše jezik, ali može spojiti dve osobe ili pretvoriti parafrazu u citat.',
'Cursor task treba da ograniči dozvoljene izmene: „Ažuriraj samo EVIDENCE.md, ne menjaj notes; svaki novi red mora da linkuje izvor.“ Posle izvršenja pregledaj diff kao research reviewer, posebno brojke, linkove i oznake pouzdanosti.',
'Korisna poruka timu je: „AI je napravio prvu grupaciju tema; ručno sam proverio citate i dva reda odbacio zbog pogrešne atribucije. Synthesis sada linkuje originalne notes.“ Time jasno razdvajaš ubrzanje od ljudske odgovornosti.',
],
},

],
quiz: [
 {
 question: 'Koji alat je najbolji za web research sa citatima?',
 options: ['Excel', 'Perplexity', 'Figma', 'PostHog'],
 correctIndex: 1,
 },
 {
 question: 'Šta radiš kad AI da citat koji ne postoji?',
 options: [
 'Ostavi jer zvuči dobro',
 'Obriši claim ili nađi pravi izvor',
 'Dodaj više AI citata',
 'Sakrij u footnote',
 ],
 correctIndex: 1,
 },
 {
 question: 'Kada u workflow-u idu intervjui?',
 options: [
 'Posle web research-a i identifikovanih gap-ova',
 'Nikad — AI je dovoljan',
 'Pre bilo kakvog plana',
 'Tek posle launch-a',
 ],
 correctIndex: 0,
 },
 ],
 practicalTask: {
 title: 'Mini research sa AI workflow-om',
 description:
 'Za jednu P0 temu iz RESEARCH_QUESTIONS: Perplexity → evidence tabela (min 5 redova) → Claude sinteza → provera kroz najmanje 2 nezavisna izvora. Sačuvaj u EVIDENCE.md.',
 },
}
