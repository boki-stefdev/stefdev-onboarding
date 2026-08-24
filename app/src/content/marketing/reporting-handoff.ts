import type { Lesson } from '../../types/lesson'

export const reportingHandoff: Lesson = {
 slug: 'reporting-handoff',
 track: 'marketing',
 title: 'Reporting i predaja developer-u',
 outcome:
 'Pišeš redovan product report, predaješ spec u Linear i usklađuješ se sa developerom — šta mu treba, a šta ne treba da izvlači iz product dokumenta.',
 difficulty: 'intermediate',
 whyMatters: [
 'Bez reporting-a founder i tim nemaju sliku šta se dešava — odluke na osećaju.',
 'Loša predaja = developer gradi pogrešnu stvar ili pita 50 pitanja koje su već u spec-u.',
 'Tvoja uloga je most između discovery/evidence i implementacije — jasnoća je respekt prema dev vremenu.',
 ],
 sections: [
 {
 id: 'weekly-report',
 title: 'WEEKLY_PRODUCT_REPORT template',
 paragraphs: [
 'WEEKLY_PRODUCT_REPORT je kratki, bullet-heavy dokument — šalje se u Slack #product ili Linear project update, petkom do 16h. Cilj: 20 min pisanja ako vodiš notes tokom nedelje, ne roman u nedelju uveče.',
 'Highlights (max 3): najvažniji signal nedelje — jedan broj, jedan insight, jedan blocker. Founder čita ovo prvo.',
 'Acquisition: signups, delta vs prošla nedelja, top source, issue ako pad. Posle launch-a; pre launch-a zameni sa outreach/interview progress.',
 'Activation & retention: activation rate sa linkom na definiciju, D7 ako ima N, drop-off korak sa PostHog linkom. Brojevi TBD eksplicitno pre launch-a.',
 'Customer feedback: broj intervjua, top citat, link INTERVIEW_NOTES. Qualitative hrani spec v1.1.',
 'Funnel/product issue: bug ili UX sa impact procenom (koliko korisnika, da li blokira activation).',
 'Competition: jedan signal — nova cena, feature, lokalni igrač. Ne ceo matrix svake nedelje.',
 'Experiments: A/B ili pilot promene — status, early result. Prazno ako nema.',
 'Risks & blockers: šta blokira tim, owner, ETA rešenja. Es kalacija rano.',
 'Next week actions: 3 checkbox-a konkretna. Links sekcija: PostHog, spec path, Linear.',
 'report template živi u repo-u kao primer; svaka nedelja novi fajl ili Linear update sa istom strukturom.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'WEEKLY_PRODUCT_REPORT.md',
 code: `# Weekly Product Report — [Datum]
Projekat: [ime] | Owner: [ime]

## Highlights (3 bullet max)
- ...

## Acquisition
- Signups: X (Δ vs prošla nedelja)
- Top source: [channel]
- Issue: [ako ima]

## Activation & retention
- Activation rate (7d): X% — definicija: [link]
- D7 retention: X%
- Drop-off korak: [funnel step] — [link PostHog]

## Customer feedback
- Intervjui ove nedelje: N
- Top insight: "..."
- Link: INTERVIEW_NOTES

## Funnel / product issue
- [Opis bug-a ili UX problema sa impact procenom]

## Competition
- [Jedan relevantan signal — nova cena, feature]

## Experiments (ako ima)
- [Test] — status — early result

## Risks & blockers
- [Blocker] — owner — ETA

## Next week actions
1. [ ] ...
2. [ ] ...
3. [ ] ...

## Links
- PostHog dashboard: [url]
- Spec: [repo path]
- Linear: [project url]`,
 },
 ],
 callouts: [
 {
 type: 'tip',
 content: 'Piši report pre petka 16h — 20 min ako vodiš notes tokom nedelje. Ne piši roman. Jedan link ka evidence bolji od 10 paragrafa.',
 },
 {
 type: 'company-rule',
 content:
 'Brojevi u report-u moraju dolaziti iz PostHog ili dokumentovanog izvora — ne iz sećanja. Ako nisi siguran, napiši TBD i proveri pre slanja.',
 },
 ],
 table: {
 headers: ['Sekcija', 'Pre-launch sadržaj', 'Post-launch sadržaj'],
 rows: [
 ['Acquisition', 'Outreach contacted N', 'Signups, sources'],
 ['Activation', 'N/A ili pilot', 'Funnel %, PostHog'],
 ['Customer', 'Intervjui, synthesis', 'Pilot feedback'],
 ['Blockers', 'Open questions', 'Prod bugs, decisions'],
 ],
 },
 },
 {
 id: 'predaja-linear',
 title: 'Predaja spec → Linear',
 paragraphs: [
 'Predaja počinje kada je PRODUCT_SPEC status APPROVED (founder sign-off na Must scope) i EVENT_TRACKING_PLAN pregledan od dev-a.',
 'Svaki Must user story → jedan Linear issue. Naslov uključuje US-ID. Opis koristi template ispod — copy AC iz spec-a, ne parafraza koja menja značenje.',
 'Epic po feature grupi: Onboarding, Appointments, SMS, Dashboard. Epic link u Linear projektu.',
 'Dependencies: SMS issue blocked by provider decision dok open question nije zatvoren. Koristi blocked-by u Linear-u.',
 'Priority: Must — MVP na issue; Should ide u backlog v1.1 projekat ili label. Ne mešaj Must i Could u isti sprint bez founder approval.',
 'Design: Figma link ili screenshot u issue — dev ne traži u Slack DM.',
 'Analytics: lista eventa iz tracking plana za taj feature — dev implementira zajedno sa feature-om, ne „kasnije“.',
 'Handoff meeting 30 min: prođi happy path, edge cases, open questions. Zapisati nove open questions u spec posle sastanka.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'Linear issue template',
 code: `## User story
As a [user], I want [action], so that [benefit].

## Acceptance criteria
- [ ] Given ..., when ..., then ...
- [ ] ...

## Spec link
[PRODUCT_SPEC.md#us-01](repo link)

## Design
[Figma link ili screenshot]

## Analytics
Events: appointment_created, sms_scheduled
(see EVENT_TRACKING_PLAN.md)

## Out of scope
- ...

## Open questions
- [ ] ...

## Priority
Must — MVP`,
 },
 ],
 links: [
 { label: 'Linear Docs', url: 'https://linear.app/docs' },
 ],
 callouts: [
 {
 type: 'warning',
 content:
 'Ne šalji developer-u ceo PRODUCT_SPEC copy-paste u jedan issue — link + AC. Spec je referenca; issue je radna jedinica.',
 },
 ],
 },
 {
 id: 'dev-koordinacija',
 title: 'Šta developer treba od tebe',
 paragraphs: [
 'TREBA od PM-a: jasan AC, prioritet, link na spec anchor, brz odgovor na product pitanja (cilj: sat vremena radnim danom), odluke na open questions, copy za UI stanja, pilot user feedback batch-ovan.',
 'TREBA: EVENT_TRACKING_PLAN pre ili paralelno sa feature implementacijom — ne posle launch-a.',
 'NE TREBA: micromanage implementacije (koji hook, koji fajl), menjanje scope-a mid-sprint bez founder approval i nove issue, 50-page doc bez strukture i anchor-a.',
 'NE TREBA: tehničke odluke (ORM, framework, DB schema) — dev domen, osim ako utiče na user-visible behavior (tada u spec edge case).',
 'Async daily: šta je blocker sa product strane — copy, odluka, pilot feedback. Ne interrupt za svaki commit.',
 'Linear komentari na issue umesto Slack thread-a koji gubi kontekst. Slack za urgent blocker i human sync.',
 'Pilot feedback: grupiši u batch jednom dnevno ili 2x nedeljno — ne menja prioritet svaki sat. Hitno samo production bug ili blocked launch.',
 'Poštuj dev focus vreme — stefdev dogovor o „deep work“ blokovima; urgent flag samo kad stvarno.',
 ],
 mermaid: `flowchart LR
 PM[PM: spec + AC] --> L[Linear issues]
 L --> Dev[Dev: implement]
 Dev --> Q[PM: accept vs AC]
 Q -->|pass| Ship[Release]
 Q -->|fail| Dev`,
 callouts: [
 {
 type: 'company-rule',
 content:
 'Scope change tokom sprinta → nova Linear issue + founder approval. Ne „samo dodaj u isti PR“ u workflow-u.',
 },
 {
 type: 'warning',
 content:
 'Ako dev pita nešto što je u spec-u — signal da spec nije dovoljno jasan. Ažuriraj spec i linkuj iz Linear komentara, ne samo Slack DM odgovor.',
 },
 {
 type: 'tip',
 title: 'Product acceptance',
 content:
 'PM radi acceptance na staging protiv AC — pass/fail po bullet-u. „Skoro radi“ nije pass.',
 },
 ],
 table: {
 headers: ['Situacija', 'PM akcija', 'Ne radi'],
 rows: [
 ['Open question blocker', 'Odluka u 24h, update spec', 'Čekanje bez ETA'],
 ['Dev pita AC', 'Pojašnjenje + spec edit', 'Samo verbalno'],
 ['Pilot bug', 'Linear bug issue + severity', 'DM screenshot only'],
 ['Scope request', 'Founder + nova issue', 'Tihi PR scope'],
 ],
 },
 },
 {
 id: 'acceptance',
 title: 'Product acceptance pre launch-a',
 paragraphs: [
 'Prođi sve Must AC iz spec-a ručno na staging — happy path + minimum 2 error path-a po ključnom flow-u. Checklist u LAUNCH_CHECKLIST.md.',
 'Proveri analytics events u PostHog Live — EVENT_TRACKING_PLAN validation sekcija potpisana.',
 'Edge cases iz spec tabele: empty, error, invalid input — ne samo sunny day demo.',
 'Copy srpski latinica, ton iz PERSONA — typos i pogrešan jezik su product bug.',
 'Pilot korisnici identifikovani pre launch-a (minimum 3) — imena u GTM sekciji checklist-e, onboarding poruka spremna.',
 'Known bugs dokumentovani sa severity — P0 ne launch; P2 može sa explicit founder accept.',
 'Linear: Must issues closed ili premešteni u v1.1 sa razlogom. Nema „skoro gotovo“ Must.',
 'Launch checklist DONE + report template spreman za prve stvarne signale posle launch-a.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'LAUNCH_CHECKLIST.md',
 code: `# Launch Checklist — [Proizvod]

## Product
- [ ] All Must AC verified on staging
- [ ] Edge cases tested (empty, error)
- [ ] Copy na srpskom, latinica

## Analytics
- [ ] EVENT_TRACKING_PLAN validated
- [ ] Activation funnel dashboard live
- [ ] No PII leak review

## GTM
- [ ] 3+ pilot users confirmed
- [ ] Onboarding email/message ready
- [ ] Pricing/pilot terms clear

## Predaja
- [ ] Linear issues closed or moved to v1.1
- [ ] Known bugs documented with severity
- [ ] WEEKLY report template ready`,
 },
 ],
 callouts: [
 {
 type: 'task',
 content:
 'Launch day: PM šalje kratku poruku pilot korisnicima + founder-u sa linkom, known issues, i support kanalom (#product).',
 },
 ],
 },
 {
 id: 'komunikacija',
 title: 'Komunikacija sa dev -om',
 paragraphs: [
 'Odnos PM–dev ovde je partnerski: ti donosiš problem i AC, dev donosi kako. Poštovanje vremena obostrano.',
 'Daily async update u Linear projektu ili kratki Slack — „blocker: čekam odluku SMS provider“ bolje od ćutanja 3 dana.',
 'Ne interrupt-uj za svaki commit — trust + review na PR-u. PM review-uje user-visible, ne svaku liniju koda.',
 'Kad dobiješ pilot feedback, kategorizuj: bug (P0/P1), UX improvement (P2), feature request (backlog). Jedan batch komentar na relevantne issue-e.',
 'Retro 15 min posle prve predaje spec-a: šta je bilo nejasno u spec-u? Ažuriraj PRODUCT_SPEC template i personal checklist za sledeći put.',
 'Uči osnovni dev rečnik — staging, PR, deploy — da komuniciraš precizno. Ne moraš kodirati.',
 'Konflikt prioriteta: founder escalation, ne PM vs dev u DM ratu. Data iz funnel-a i pilot feedback pomaže.',
 'Primer dobre poruke dev-u: „US-03 AC #2 — na mobilnom empty state nema CTA iz spec tabele stanja. Screenshot u komentaru issue #45.“',
 ],
 callouts: [
 {
 type: 'task',
 content:
 'Posle prve predaje: retro 15 min sa dev-om — šta je u spec-u bilo nejasno? Ažuriraj template za sledeći put. Dokumentuj u onboarding-notes ako je generalizable.',
 },
 {
 type: 'important',
 content:
 'PM je odgovoran da spec i tracking plan budu jasni — dev pitanja zbog nejasnog spec-a su PM debt, ne dev krivica.',
 },
 ],
 },
{
id: 'handoff-kontekst',
title: 'Dobar handoff čuva razlog iza zahteva',
paragraphs: [
'Developer ne treba samo listu onoga što treba izgraditi, već razlog iza product ponašanja. Ako reminder retry postoji zato što neuspešna poruka direktno ruši core vrednost, taj kontekst pomaže da se ispravno procene edge case i prioritet.',
'Za svaki Must issue prenesi četiri stvari: korisnički scenario, expected behavior, dokaz zašto je važan i granicu scope-a. Bez granice developer može pretpostaviti dodatne role, kanale ili admin ekrane koji nisu deo testa.',
'Linkovi treba da vode na tačan anchor, ne samo na vrh velikog dokumenta. Issue za invalid phone treba da linkuje odgovarajući AC i edge-case red. Mali napor pri handoff-u štedi traženje i smanjuje pogrešno tumačenje.',
'Kada postoji open question, objasni posledicu čekanja. „SMS provider TBD“ je slab signal; „blokira reliability AC i procenu retry ponašanja“ govori zašto je odluka važna i koji rad može da nastavi bez nje.',
'Na walkthrough-u traži da developer prepriča core flow svojim rečima i navede najrizičniji edge case. To nije ispit, već provera da li dokument i razgovor proizvode isti mentalni model.',
'Dobar Slack handoff je kratak pointer: „Spec i tri Must issue-a su spremni. Najveća neizvesnost je retry ponašanje; odluka i dve opcije su u Open Questions. Ostali issue-i nisu blokirani.“ Detalji ostaju u repo-u i Linear-u.',
'Posle predaje meri kvalitet kroz pitanja koja se pojavljuju. Pitanje koje otkriva novu situaciju je normalno; pitanje na koje spec već navodno odgovara signal je za bolji naslov, anchor ili AC. Ažuriraj izvor istine, ne samo odgovor u thread-u.',
],
},

],
quiz: [
 {
 question: 'Šta ide u svaki Linear issue?',
 options: [
 'Samo naslov',
 'Story, AC, spec link, analytics events',
 'Ceo PRODUCT_SPEC copy-paste',
 'Ništa',
 ],
 correctIndex: 1,
 },
 {
 question: 'Scope change tokom sprinta?',
 options: [
 'Tiho u istom PR',
 'Nova issue + founder approval',
 'Ignoriši',
 'Obriši spec',
 ],
 correctIndex: 1,
 },
 {
 question: 'Ko validira analytics pre launch-a?',
 options: [
 'Samo dev',
 'PM + dev zajedno (tracking plan)',
 'Niko',
 'Investitor',
 ],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'Predaja paket',
 description:
 'Za svoj PRODUCT_SPEC: napravi 3 Linear-ready issue opisa, WEEKLY_PRODUCT_REPORT primer (može sa placeholder brojevima označenim TBD), i LAUNCH_CHECKLIST popunjen za svoj proizvod.',
 },
}
