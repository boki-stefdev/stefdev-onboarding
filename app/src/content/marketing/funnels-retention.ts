import type { Lesson } from '../../types/lesson'

export const funnelsRetention: Lesson = {
 slug: 'funnels-retention',
 track: 'marketing',
 title: 'Funneli, activation i retention',
 outcome:
 'Definišeš funnel korake, activation metric, retention cohort-e i dijagnostiku drop-off-a — sa konkretnim primerom za SaaS MVP.',
 difficulty: 'intermediate',
 whyMatters: [
 'Funnel pokazuje gde gubite korisnike — bez njega optimizujete pogrešan korak.',
 'Activation definicija određuje da li mislite da imate product-market fit signal ili samo signups.',
 'Retention je pravi test vrednosti — acquisition bez retention je leaky bucket.',
 ],
 sections: [
 {
 id: 'funnel-primer',
 title: 'Primer funnel-a — SaaS salon app',
 paragraphs: [
 'Tipičan B2B SaaS funnel za stefdev salon MVP: landing visit → signup_started → signup_completed → appointment_created (7d) → sms_sent (ACTIVATION) → payment_completed (14d) → retention D7/D30.',
 'Svaki korak ima definisan event ili pravilo iz EVENT_TRACKING_PLAN. Ne mešaj korake bez jasnog trigger-a — „koristio app“ nije korak.',
 'Gledaj conversion rate između koraka I absolute numbers. 80% conversion od 5 korisnika je 4 ljudi — ne hero metrika.',
 'Target conversion u FUNNEL_DEFINITION.md označi ASSUMPTION pre launch-a — posle launch-a zameni Current baseline stvarnim brojevima iz PostHog. Ne izmišljaj baseline.',
 'Owner action if low: za svaki korak napiši šta PM/marketing radi ako conversion padne — SEO, form simplification, onboarding email, UX fix.',
 'Funnel nije samo marketing — product drop (sms_failed rate) je funnel problem isto kao landing CTA.',
 'Dijagram ispod vizuelizuje tok; MD tabela je operativni dokument za weekly review.',
 'Primer baseline kada pilot prikupi dovoljno prvih sesija: signup_completed 70% of started OK; appointment_created 40% of signup — fokus onboarding, ne ads.',
 ],
 mermaid: `flowchart TD
 A[Landing visit] --> B[signup_started]
 B --> C[signup_completed]
 C --> D[appointment_created]
 D --> E[sms_sent — ACTIVATION]
 E --> F[payment_completed]
 E --> G[D7 retained]
 G --> H[D30 retained]`,
 code: [
 {
 language: 'markdown',
 title: 'FUNNEL_DEFINITION.md',
 code: `# Funnel — [Proizvod]

| Step | Event / definicija | Target conv. | Owner action if low |
|------|-------------------|--------------|---------------------|
| 1 | landing_page_view | — | SEO, messaging |
| 2 | signup_started | 15% of visits | CTA, page speed |
| 3 | signup_completed | 70% of started | Form simplification |
| 4 | appointment_created (7d) | 60% of signup | Onboarding email |
| 5 | sms_sent — ACTIVATION | 80% of appt users | UX, phone validation |
| 6 | payment_completed (14d) | 30% of activated | Pricing, trial end |

## Current baseline
TBD posle launch-a — ne izmišljaj brojeve.`,
 },
 ],
 table: {
 headers: ['Korak', 'Event', 'Šta meri', 'Tipični owner'],
 rows: [
 ['Acquisition', 'signup_started', 'Interes', 'Marketing'],
 ['Registration', 'signup_completed', 'Commitment', 'Product/onboarding'],
 ['Setup', 'appointment_created', 'First action', 'Product'],
 ['Value', 'sms_sent', 'Activation', 'Product + eng'],
 ['Revenue', 'payment_completed', 'Monetization', 'PM + founder'],
 ],
 },
 },
 {
 id: 'activation',
 title: 'Activation — nije „logged in“',
 paragraphs: [
 'Activation je aha moment kada korisnik/account doživi obećanu vrednost iz PRODUCT_SPEC — ne kada napravi nalog. Za salon app: sms_sent (prvi uspešan podsetnik), ne signup.',
 'Za project management tool: first project with 3 tasks completed. Za analytics tool: first dashboard with live data. Jedan primary activation event — ne pet „mini activations“ bez hijerarhije.',
 'Zašto jedan: tim fokusira onboarding na jedan ishod; funnel ima jasan cilj; retention cohorts su čitljivi.',
 'Secondary metrics (npr. appointment_created) su leading indicators pre activation — korisni za dijagnostiku, ne zamenjuju activation u board report-u.',
 'Time-to-activation: meri medijan sati/dana signup → activation. Dugačko = onboarding friction ili product complexity.',
 'Activated retention: prati samo one koji su activated — inače mešaš ljude koji nikad nisu videli vrednost sa onima koji jesu.',
 'MAU kao jedina metrika je zamka — korisnik se uloguje jednom mesečno bez value delivery. Board: activation rate + activated D30 retention.',
 'U stefdev ACTIVATION.md, dokumentuj anti-patterns: zašto NE signup, zašto NE login — da novi član tima ne uvodi pogrešnu metriku.',
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Česta greška',
 content:
 '„MAU“ (monthly active users) kao jedina metrika — korisnik se uloguje jednom i nikad više. Prati activated retention i key action frequency.',
 },
 {
 type: 'tip',
 content: 'Time-to-activation: koliko sati/dana od signup do activation? Cilj: što kraće — onboarding optimizacija, ne više feature-a.',
 },
 {
 type: 'company-rule',
 content:
 'Activation definicija u spec-u, ACTIVATION.md i PostHog funnel mora biti identična — ista reč, isti event.',
 },
 ],
 },
 {
 id: 'retention',
 title: 'Retention i churn',
 paragraphs: [
 'D1/D7/D30 retention: % activated users/account-a koji su uradili key action (npr. appointment_created ili dashboard_viewed) na dan 1/7/30 posle activation ili signup — definisi anchor u dokumentu.',
 'Cohort analiza: januar signup cohort vs februar — da li se D7 retention poboljšava sa product izmenama? Poređenje cohort-a je dokaz da onboarding fix radi.',
 'Churn (subscription): % account-a koji otkažu mesečno. Gross churn = otišli / start of month. Net revenue retention (NRR) — expansion minus churn — više v2 concern za stefdev MVP.',
 'Leading indicator pre churn: nedeljni pad key action (npr. saloni koji nisu kreirali appointment 7 dana) — trigger za outreach pre otkazivanja.',
 'Pilot faza: churn sample mali — 1 od 5 otišao = 20% — ne paniči ali dokumentuj razlog u INTERVIEW_NOTES follow-up.',
 'Retention strategije (onboarding, notifications, value report) su product levers — ne samo marketing email blast.',
 'Dobar signal MVP pilota: D7 activated retention >40% ASSUMPTION target; time-to-activation <48h; monthly churn <8% posle mesec 3 kada imaš N>20.',
 'Primer: cohort „pilot januar“ 8 salona, 6 activated, 4 uradilo key action na D7 → 67% D7 activated retention — jak signal za mali N.',
 ],
 table: {
 headers: ['Metrika', 'Formula (pojednostavljeno)', 'Dobar signal MVP', 'Anchor'],
 rows: [
 ['D7 retention (activated)', '% activated sa key action u dan 7', '>40% pilot', 'Activation date'],
 ['Time to activation', 'Medijan sati signup → activation', '<48h', 'Signup'],
 ['Monthly churn', 'Churned / start of month paid', '<8% SMB SaaS', 'Billing'],
 ['NRR', 'Expansion - churn revenue', 'V2 concern', 'MRR'],
 ],
 },
 callouts: [
 {
 type: 'important',
 content:
 'Mali N u pilotu — ne donosi statističke zaključke sa sigurnošću. Retention trend + qualitative razlovi odlaska su važniji od jedne procentualne brojke.',
 },
 ],
 },
 {
 id: 'diagnostika',
 title: 'Dijagnostika drop-off-a',
 paragraphs: [
 'Korak 1: Identifikuj korak sa najvećim relativnim drop-om (npr. 60% pad signup → appointment) — ne uvek prvi korak sa malim N.',
 'Korak 2: PostHog funnel breakdown po segmentu — grad, plan, utm_source, icp_segment. Možda problem samo za jedan kanal.',
 'Korak 3: Session replay 5–10 korisnika koji su drop-ovali na tom koraku — gde klikću, gde napuste, error poruke.',
 'Korak 4: Customer interview ili email 3 korisnika: „Šta vas je zaustavilo?“ — qualitative potvrda hipoteze.',
 'Korak 5: Hipoteza → mala promena (jedan onboarding email, jedan form field manje) → meri dok ne prikupiš dovoljno uporedivih sesija pre sledeće promene. Ne menjaj sve odjednom.',
 'Anti-pattern: optimizuj landing page dok 80% drop-a je pre activation — problem je product/onboarding, ne SEO.',
 'Dokumentuj dijagnostiku u WEEKLY_PRODUCT_REPORT ili kratkom FUNNEL_INVESTIGATION.md — šta si probao, rezultat.',
 'U stefdev weekly ritualu, 20 min funnel review u PostHog pre pisanja report-a — brojevi sveži, ne iz sećanja.',
 ],
 links: [
 { label: 'PostHog — Retention', url: 'https://posthog.com/docs/product-analytics/retention' },
 { label: 'PostHog — Cohorts', url: 'https://posthog.com/docs/data/cohorts' },
 ],
 callouts: [
 {
 type: 'ai-trap',
 content: 'Ne optimizuj landing page ako 80% drop-a je pre activation — problem je onboarding ili product value. AI će predložiti SEO; ti gledaj funnel.',
 },
 ],
 },
 {
 id: 'retention-strategije',
 title: 'Šta utiče na retention (product levers)',
 paragraphs: [
 'Onboarding: guided first appointment + SMS u prvoj sesiji — cilj activation u istom danu kao signup. Checklist u app-u „3 koraka do prvog SMS“.',
 'Notifications: email/SMS kad neaktivan 3 dana — „Imate termina sutra — dodajte podsetnik“. Ne spam; value reminder.',
 'Value reporting: in-app ili email „Ovog meseca poslato X podsetnika“ — vlasnik vidi ROI, manje churn.',
 'Support: brzi odgovor prvih 7 dana pilot korisnicima — Slack #product ili dedicated kanal. Loš support ubija retention brže od lošeg feature-a.',
 'Product reliability: sms_failed rate visok → churn bez obzira na UX. Funnel + reliability events zajedno.',
 'Pricing i trial end jasno komunicirani — iznenađenje na fakturi = churn sa lošim NPS.',
 'Pilot korisnici uključeni u feedback loop — osećaj suvlasništva povećava retention u ranoj fazi.',
 'Primer stefdev pilot playbook: dan 0 onboarding call 15 min, dan 3 check-in poruka, dan 7 value summary, dan 14 feedback intervju.',
 ],
 table: {
 headers: ['Lever', 'Kada', 'Metrika uspeha', 'Owner'],
 rows: [
 ['Guided onboarding', 'Dan 0–1', 'Time to activation', 'PM'],
 ['Re-engagement email', 'Neaktivan 3d', 'Return key action', 'PM'],
 ['Value report', 'Nedeljno', 'Churn risk down', 'PM'],
 ['Support SLA', 'Pilot 7d', 'Response time', 'Tim'],
 ],
 },
 callouts: [
 {
 type: 'tip',
 content:
 'Retention intervju sa korisnikom koji je otkazao (exit interview) — 15 min, šta je nedostajalo. Zlatni input za v1.1 prioritizaciju.',
 },
 ],
 },
{
id: 'funnel-kao-prica',
title: 'Funnel je priča o ponašanju, ne samo grafikon',
paragraphs: [
'Funnel čitaj kao niz odluka korisnika. Landing poseta znači da je video obećanje, signup da je prihvatio početni trud, kreiran termin da je uneo stvarne podatke, a poslat SMS da je dobio core vrednost. Svaki prelaz ima drugačiji razlog za odustajanje.',
'Pre analize nacrtaj očekivanu priču jednog account-a. Ako salon registruje nalog, ali nema termin koji uskoro dolazi, možda ne može odmah da aktivira proizvod. To nije isti problem kao forma koja puca; context menja tumačenje drop-off-a.',
'Apsolutni broj i stopa moraju stajati zajedno. Pad sa 80% na 50% deluje dramatično, ali ako se radi o razlici između četiri i dva account-a, razgovori sa tim ljudima daju više vrednosti od statističkog zaključka.',
'Segmentiraj tek kada imaš razlog. Izvor akvizicije, veličina salona ili postojanje recepcionera mogu objasniti ponašanje; nasumično sečenje po deset properties stvara priče iz šuma. Segment treba da se naslanja na ICP ili konkretnu hipotezu.',
'Retention dodaje drugi deo priče: da li korisnik ponavlja key action kada se situacija ponovo pojavi. Jedan poslati SMS može biti uspešan demo; redovno kreiranje termina i slanje podsetnika pokazuje da je proizvod ušao u radni tok.',
'Kada funnel padne, napiši radnu hipotezu pre promene: „Korisnici ne kreiraju prvi termin jer forma traži previše podataka.“ Zatim pogledaj replay, error evente i razgovaraj sa drop-off account-ima. Bez hipoteze tim lako menja tri stvari odjednom.',
'Update timu može biti: „Najveći gubitak je između signup-a i prvog termina, 7 od 12 account-a staje tamo. Replay pokazuje problem na telefonu, a dva korisnika pominju predugu formu. Testiram kraću formu pre bilo kakvog povećanja acquisition-a.“',
],
},

],
quiz: [
 {
 question: 'Šta je activation za salon SMS app (iz lekcije)?',
 options: ['Signup', 'Prvi uspešan SMS podsetnik poslat', 'Login', 'Payment'],
 correctIndex: 1,
 },
 {
 question: 'Šta je cohort analiza?',
 options: [
 'Grupa korisnika po vremenu signup-a — pratiš ponašanje kroz vreme',
 'Broj zaposlenih',
 'Lista emailova',
 'SEO metrika',
 ],
 correctIndex: 0,
 },
 {
 question: 'Gde gledati kad funnel conversion pada?',
 options: [
 'Samo vanity metrike',
 'Korak sa najvećim drop-om + segment breakdown + replay',
 'Ništa',
 'Samo competitor sajt',
 ],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'FUNNEL_DEFINITION + activation',
 description:
 'Napiši funnel sa minimum 5 koraka, definicijom activation, target conversion-ima (označi ASSUMPTION), i planom dijagnostike za najslabiji korak.',
 },
}
