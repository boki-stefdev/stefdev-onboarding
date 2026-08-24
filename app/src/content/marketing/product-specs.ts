import type { Lesson } from '../../types/lesson'

export const productSpecs: Lesson = {
 slug: 'product-specs',
 track: 'marketing',
 title: 'Product spec — od evidence do buildable dokumenta',
 outcome:
 'Pišeš PRODUCT_SPEC koji developer i AI mogu graditi od — sa user stories, MVP scope, edge cases, analytics events i acceptance criteria.',
 difficulty: 'intermediate',
 whyMatters: [
 'Dev i AI ne mogu graditi od „napravi app“ — spec je ugovor o šta gradimo i zašto.',
 'Dobar spec smanjuje rework, scope creep i „mislim da si mislio na drugo“.',
 'Spec povezuje discovery evidence sa Linear issue-ima i event tracking planom.',
 ],
 sections: [
 {
 id: 'zasto',
 title: 'Šta spec mora odgovoriti',
 paragraphs: [
 'PRODUCT_SPEC je ugovor između product/marketing, developera i founder-a o šta gradimo u MVP-u i zašto. spec bez linka na discovery evidence (SYNTHESIS, COMPETITOR_MATRIX) se vraća na doradu — „zašto ovo gradimo“ mora biti proverljivo.',
 'Koji problem rešavamo i za koga? Sekcija Problem sa 2–3 pasusa i citatima iz intervjua — ne marketing fluff. Developer čita ovo da razume prioritet kad trade-off feature vs rok.',
 "Šta je u MVP scope-u i eksplicitno van scope-a? In scope i Out of scope (Won't) su jednako važni. Won't sprečava „samo još fiskalnu kasu“ u istom sprintu.",
 'Kako znamo da je uspešno? Success metrics (30 dana post-launch) + analytics events + acceptance criteria na user stories. Bez metrike, launch je samo deploy.',
 'Šta developer NE treba da odlučuje sam? Open Questions sa owner-om (PM, dev, legal, founder). SMS provider, GDPR consent flow, default reminder hours — ako nije u spec-u, dev pogađa.',
 'Spec verzija i status (DRAFT / REVIEW / APPROVED) na vrhu. Linear projekat link. Promene posle APPROVED idu kroz changelog ili novu verziju — ne tihi edit.',
 'Dugačina: kompletan MVP spec je često 5–15 strana MD sa tabelama — ne 50 strana, ne jedna rečenica. Developer treba da može da pročita za 45–60 minuta.',
 'Primer: Problem sekcija počinje citatom „Gubim 3–4 termina mesečno“ (intervju #3), zatim opis trenutnog workaround-a (Viber), zatim zašto MVP fokusira SMS a ne POS.',
 ],
 callouts: [
 {
 type: 'company-rule',
 content:
 'Svaki PRODUCT_SPEC ovde mora imati sekciju Analytics Events — bez toga launch nije kompletan. Eventi su deo proizvoda, ne dodatak.',
 },
 {
 type: 'tip',
 title: 'Jedan spec, jedan izvor istine',
 content:
 'Ne održavaj paralelno Google Doc i repo MD. Repo wins. Linear issue linkuje na anchor u spec-u.',
 },
 ],
 },
 {
 id: 'outline',
 title: 'PRODUCT_SPEC outline',
 paragraphs: [
 'Outline ispod je standardni template za stefdev MVP spec. Sekcije 1–11 pokrivaju problem do success metrics. Kopiraj u PRODUCT_SPEC.md i popuni — prazna sekcija sa „TBD“ je OK u DRAFT-u sa open question.',
 'Sekcija 1 Problem: evidence linkovi. Sekcija 2 Users & ICP: link na ICP.md i PERSONA.md. Sekcija 3 Solution overview: jedan pasus šta proizvod radi — ne kako je implementiran.',
 'Sekcija 4 User stories: format As a / I want / so that + Acceptance criteria (Given/When/Then). Minimum 5 za tipičan MVP. Svaka story ima ID (US-01) za Linear.',
 "Sekcija 5 MVP scope: checkbox In scope i Won't lista. Sekcija 6 Edge cases tabela. Sekcija 7 Roles ako multi-user. Sekcija 8 Analytics events. Sekcija 9 Non-functional (performanse, jezik, mobilni).",
 'Sekcija 10 Open questions sa owner-om. Sekcija 11 Success metrics sa target brojevima (ASSUMPTION označeno).',
 'Code block ispod je pun template — prilagodi vertikali, zadrži strukturu.',
 "Posle pisanja, self-review checklist: Da li svaka Must story testira hipotezu? Da li svaki event ima business question? Da li Won't ima bar 3 stavke?",
 'Developer handoff: spec APPROVED + EVENT_TRACKING_PLAN v1 + link na Figma/wireframe ako postoji.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'PRODUCT_SPEC.md',
 code: `# PRODUCT_SPEC: [Ime proizvoda]
Verzija: 0.1 | Owner: [ime] | Datum: [YYYY-MM-DD]
Status: DRAFT | Linear projekat: [link]

## 1. Problem
[2-3 pasusa sa evidence — link na INTERVIEW_SYNTHESIS, COMPETITOR_MATRIX]

## 2. Users & ICP
- Primary: [ICP link]
- Persona: [PERSONA link]
- Economic buyer: [uloga]

## 3. Solution overview
[One paragraph — šta proizvod radi]

## 4. User stories (MVP)
Format: As a [user], I want [action], so that [benefit].

- US-01: As a salon owner, I want to add appointments with client phone,
 so that I can send SMS reminders.
 **AC:** Given valid phone, when appointment saved, then SMS scheduled 24h before.
- US-02: As a salon owner, I want to see today's appointments,
 so that I know who is coming.
 **AC:** Given logged in owner, when open dashboard, then list sorted by time; empty state if none.

## 5. MVP scope
### In scope
- [ ] Appointment CRUD
- [ ] SMS reminder (24h before)
- [ ] Simple dashboard

### Out of scope (Won't for v1)
- Payment / POS
- Multi-location
- Client mobile app

## 6. Edge cases & errors
| Scenario | Expected behavior |
|----------|-------------------|
| Invalid phone | Show error, block save |
| SMS API down | Queue retry, notify owner |
| No appointments today | Empty state with CTA |

## 7. Roles & permissions
| Role | Can do |
|------|--------|
| Owner | All |
| Staff (v2) | View only |

## 8. Analytics events
| Event | Trigger | Properties | Business question |
|-------|---------|------------|-------------------|
| appointment_created | Save success | source, has_phone | Adoption |
| sms_sent | SMS dispatched | reminder_hours | Core value delivery |

## 9. Non-functional
- Mobile-responsive web
- Srpski UI
- Response < 2s na dashboard

## 10. Open questions
- [ ] Koji SMS provider za RS? (Owner: dev + PM)
- [ ] GDPR consent flow? (Owner: legal review)

## 11. Success metrics (30 days post-launch)
- 10 active salons
- 80% appointments with phone
- <5% SMS failure rate`,
 },
 ],
 table: {
 headers: ['Sekcija', 'Ko čita', 'Kritičnost za dev', 'Česta greška'],
 rows: [
 ['Problem', 'Svi', 'Kontekst', 'Bez citata'],
 ['User stories + AC', 'Dev, QA', 'Implementacija', 'Vague AC'],
 ['Edge cases', 'Dev', 'Robustnost', 'Zaboravljena'],
 ['Analytics', 'Dev, PM', 'Launch', 'Posle koda'],
 ['Open questions', 'Dev, founder', 'Blockeri', 'Prazno'],
 ],
 },
 },
 {
 id: 'user-stories',
 title: 'User stories i acceptance criteria',
 paragraphs: [
 'Svaka user story mora biti testabilna — developer i PM (product acceptance) mogu proveriti AC bez pogađanja. Story bez AC ne ide u Linear.',
 'Format: As a [uloga iz PERSONA], I want [akcija], so that [benefit iz JTBD]. Benefit povezuje story sa hipotezom — ne „želim dugme“.',
 'Acceptance criteria: Given [precondition], when [akcija], then [očekivani ishod]. Loše: „radi dobro“, „UX je prijatan“. Dobro: „Given invalid phone +359abc, when save, then inline error and no SMS scheduled“.',
 'Grupiši stories po epic-u za Linear: Appointments, SMS, Dashboard, Onboarding. Epic naslov = feature grupa iz MVP_PRIORITIZATION Must liste.',
 'Jedna story = jedna testabilna jedinica vrednosti. „SMS i email reminder“ su dve stories ako se nezavisno testiraju i ship-uju.',
 'Edge cases iz tabele u spec-u često postaju dodatni AC bullet-i na postojećoj story — ne uvek nova story.',
 'Koristi Claude sa @PRODUCT_SPEC i @INTERVIEW_NOTES da draft-uješ stories — ti edituješ AC da budu testabilni i sečeš scope. AI voli da doda „admin panel“ — ti brišeš ako nije Must.',
 'Primer AC set za US-01: (1) valid phone saves and schedules SMS (2) invalid phone blocks save (3) missing phone shows warning but allows save without SMS ako je u spec-u.',
 ],
 callouts: [
 {
 type: 'tip',
 content:
 'Koristi Claude sa @PRODUCT_SPEC i @INTERVIEW_NOTES da draft-uješ stories — ti edituješ AC da budu testabilni. AI je draft, ti si QA spec-a.',
 },
 {
 type: 'warning',
 content:
 'Ako dev pita „šta znači uspešno?“ — AC nije dovoljno jasan. Ažuriraj spec, ne samo Slack odgovor.',
 },
 ],
 },
 {
 id: 'predaja-preview',
 title: 'Od spec-a do Linear-a',
 paragraphs: [
 'Svaki Must user story → jedan Linear issue sa linkom na spec sekciju (#us-01). Issue naslov: [US-01] Salon owner adds appointment with phone.',
 'Issue opis template: story tekst + AC copy iz spec-a + mockup link + analytics events + priority Must + dependencies. Ne šalji developer-u 50-page doc bez strukture — pošalji link na spec + ordered backlog.',
 'Prioritet redosled: onboarding/signup → core value path (appointment → SMS) → dashboard. Developer vidi šta prvo gradi za activation funnel.',
 'Dependencies eksplicitne: US-SMS blocked by provider decision u Open Questions. Linear blocked-by link.',
 'Pre sprinta: 30-min spec walkthrough sa dev-om — PM čita problem i happy path, dev pita edge cases. Zapisati nova open questions u spec posle sastanka.',
 'Tokom sprinta: scope change = nova issue + founder approval, ne tihi AC edit u komentaru. Spec se ažurira da odražava novu istinu.',
 'Posle implementacije: PM radi acceptance protiv AC na staging — pass/fail po bullet-u. Fail = bug issue, ne verbal „skoro je“.',
 'prva predaja spec-a uključuje retro sa dev-om posle 1–2 issue-a — šta je u spec-u bilo nejasno? Ažuriraj template za sledeći projekat.',
 ],
 links: [
 { label: 'Linear — best practices', url: 'https://linear.app/docs' },
 ],
 table: {
 headers: ['Linear polje', 'Šta ide', 'Izvor'],
 rows: [
 ['Title', 'US-ID + kratki opis', 'Spec sekcija 4'],
 ['Description', 'Story + AC + links', 'Copy iz spec-a'],
 ['Priority', 'Must/Should', 'MVP_PRIORITIZATION'],
 ['Labels', 'Epic, analytics', 'Tracking plan'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 content:
 'Developer ne počinje Must issue dok spec nije APPROVED i EVENT_TRACKING_PLAN nije pregledan — dogovor u stefdev sprint start-u.',
 },
 ],
 },
{
id: 'spec-razgovor',
title: 'Spec je razgovor, ne predaja preko zida',
paragraphs: [
'Spec počinje pre formalnog handoff-a. Dok pišeš happy path, pitaj developera gde vidi tehničku neizvesnost, a dok developer procenjuje rešenje, objasni koji deo ponašanja je važan korisniku. Rana pitanja su jeftinija od kasnog prepisivanja AC-a.',
'Odvoji product odluke od tehničkih odluka. Product definiše da neuspešan SMS mora biti vidljiv vlasniku i da postoji retry ponašanje; developer bira queue, provider adapter i način čuvanja statusa. Mešanje ove dve vrste odluka čini spec ili nejasnim ili previše tehničkim.',
'Za svaki flow prođite tri razgovora: šta korisnik pokušava, šta sistem radi i šta korisnik vidi ako nešto ne uspe. Na primeru slanja podsetnika, API success nije dovoljan ako UI i dalje prikazuje pogrešan status.',
'Open question dobija owner-a prema vrsti neizvesnosti. Dev preuzima feasibility, product očekivano ponašanje, founder komercijalni trade-off, a pravni review consent. Pitanje bez owner-a lako ostane skriveno sve dok ne blokira implementaciju.',
'Kada se odgovor promeni tokom build-a, promeni spec i Linear issue zajedno. Slack poruka može najaviti odluku, ali ne sme ostati jedini zapis. Developer i acceptance reviewer moraju gledati istu verziju očekivanja.',
"Dobar walkthrough ne čita dokument redom. Prođi core scenario na konkretnom primeru, zatim najveće edge case-ove i na kraju Won't listu. Pitaj developera da svojim rečima prepriča nejasan deo; razlika u tumačenju tada postaje vidljiva.",
'Posle prvih implementiranih issue-a zapiši šta je spec propustio: nejasan trigger, nedostajuće stanje ili konflikt između AC i tabele. Ta povratna informacija poboljšava konkretan dokument, umesto da se pretvori u opštu žalbu da „specovi nikad nisu dovoljni“.',
],
},

],
quiz: [
 {
 question: 'Šta mora svaki user story imati?',
 options: ['Samo naslov', 'Acceptance criteria', 'CEO approval', '500 reči'],
 correctIndex: 1,
 },
 {
 question: 'Zašto Out of scope sekcija?',
 options: [
 'Da zbunimo developera',
 'Da sprečimo scope creep i jasno definišemo MVP',
 'Nije potrebna',
 'Samo za investitore',
 ],
 correctIndex: 1,
 },
 {
 question: 'Ko definiše analytics events u spec-u?',
 options: ['Samo developer', 'Product/marketing — uz dev input', 'Niko', 'AI automatski'],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'PRODUCT_SPEC v0.1',
 description:
 'Napiši kompletan PRODUCT_SPEC za svoju ideju. Minimum 5 user stories sa AC, MVP in/out, 3 analytics events, 3 edge cases.',
 },
}
