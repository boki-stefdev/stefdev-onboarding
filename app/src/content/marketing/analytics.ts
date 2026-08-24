import type { Lesson } from '../../types/lesson'

export const analytics: Lesson = {
 slug: 'analytics',
 track: 'marketing',
 title: 'Analytics osnove — eventi, korisnici, metrike',
 outcome:
 'Razlikuješ page view od event-a, user od account-a, i razumeš funnel, cohort, activation, retention i churn — pre nego što podesiš tracking.',
 difficulty: 'intermediate',
 whyMatters: [
 'Bez analytics-a ne znaš da li MVP uspeva — samo osećaj i anegdote.',
 'Loše definisane metrike vode u pogrešne odluke (npr. „logged in“ kao activation).',
 'Product definiše šta merimo; developer implementira; oba moraju govoriti isti jezik.',
 ],
 sections: [
 {
 id: 'osnove',
 title: 'Page view vs event',
 paragraphs: [
 'Page view (ili screen view) beleži da je korisnik otvorio URL ili rutu — često automatski u web analytics. Kaže „bio je na /dashboard“, ne „uradio nešto vredno“.',
 'Event je namerna akcija koju eksplicitno definišeš i implementiraš: appointment_created, sms_sent, payment_completed. Za SaaS product analytics, eventi su važniji od page view-a — merimo ponašanje i vrednost, ne samo navigaciju.',
 'User property (npr. plan=starter) je atribut korisnika ili account-a koji se set-uje i menja retko — koristi se za segmentaciju funnel-a („samo Starter tier“).',
 'Group (account) u B2B: salon_id — više user-a pod jednim billing-om. Metrika „active salons“ > „user logins“.',
 'U stefdev PostHog setup-u, pageview može ostati za marketing sajt; product deo app-a oslanja se na custom events iz EVENT_TRACKING_PLAN.',
 'Česta greška: brojanje login-a kao uspeh. Login je korak ka vrednosti, ne vrednost sama.',
 'Primer: 100 pageview na /dashboard ali 5 appointment_created — adoption problem, ne traffic problem.',
 'Pre implementacije, PM i dev dogovaraju rečnik: šta je event, šta je property, šta je user vs group — dokument u tracking planu.',
 ],
 table: {
 headers: ['Tip', 'Primer', 'Kada koristiti', 'Implementacija'],
 rows: [
 ['Page view', '/dashboard', 'Marketing sajt, content', 'Često auto'],
 ['Event', 'appointment_created', 'Product adoption, activation', 'Eksplicitna'],
 ['User property', 'plan=starter', 'Segmentacija', 'identify()'],
 ['Group (account)', 'salon_id=123', 'B2B multi-user', 'group() PostHog'],
 ],
 },
 callouts: [
 {
 type: 'tip',
 content:
 'Ako metrika ne menja odluku — ne meri je još. Počni sa activation funnel eventima iz spec-a.',
 },
 ],
 },
 {
 id: 'user-account',
 title: 'User vs account (B2B)',
 paragraphs: [
 'User je pojedinačni login — vlasnik salona, recepcioner, frizer sa nalogom. Ponašanje user-a (ko klikće) može se razlikovati od account ponašanja (da li salon plaća i koristi vrednost).',
 'Account (group) je firma — salon — sa jednim ili više user-a, jednim subscription-om. B2B metrike često na account nivou: active salons this week, churned accounts, ARPA (revenue per account).',
 'Economic buyer (vlasnik) možda se retko loguje; recepcioner kreira termine. Activation na account nivou: „salon poslao prvi SMS“ bez obzira koji user — definisi u ACTIVATION.md.',
 'PostHog group analytics: definiši group type „salon“ od starta ako je B2B — kasnije migration je bolna. salon_id u signup flow-u.',
 'Reporting: WEEKLY_PRODUCT_REPORT „active salons“ ne „MAU users“ ako je B2B — founder pita za biznis, ne za broj logina recepcionera.',
 'Multi-user v2: permissions utiču na ko može trigger-ovati koje evente — spec i tracking plan ažurirati zajedno.',
 'Primer: 3 user-a u salonu, svi login ovu nedelju, ali nijedan novi SMS — account nije engaged iako je „user activity“ visoka.',
 'U ICP.md, dokumentuj tipičan broj user-a po account-u — utiče na per-seat vs flat pricing i na analytics model.',
 ],
 callouts: [
 {
 type: 'tip',
 content: 'PostHog podržava group analytics — definiši group type „salon“ od starta ako je B2B. PM piše u EVENT_TRACKING_PLAN, dev implementira pri signup-u.',
 },
 {
 type: 'warning',
 content:
 'Mešanje user-level i account-level metrika u jednom dashboard-u bez labela vodi u pogrešne zaključke — uvek naznači nivo.',
 },
 ],
 },
 {
 id: 'metrike',
 title: 'Ključne metrike — definicije',
 paragraphs: [
 'Funnel: konverzija kroz definisane korake (signup → first value → paid). Svaki korak ima conversion rate i absolute count — gledaj oba; 50% od 4 korisnika nije isto što 50% od 400.',
 'Cohort: grupa korisnika/account-a po vremenu (npr. januar signup cohort) — pratiš ponašanje kroz vreme. „Da li se retention poboljšava za nove cohort-e?“',
 'Activation: prvi moment kada korisnik/account oseti obećanu vrednost — DEFINIŠI PO PROIZVODU u ACTIVATION.md pre launch-a. Nije signup, nije login.',
 'Retention: % koji se vraćaju i rade key action (D1, D7, D30). Za subscription, retention activated users > raw signups.',
 'Churn: % account-a koji prestaju plaćati / koristiti (obrnuto od retention u billing kontekstu). Gross churn vs net (novi minus otišli).',
 'Time-to-activation: medijan vreme signup → activation event — onboarding KPI. Cilj kratko (<48h za salon pilot).',
 'ACTIVATION.md je obavezan deliverable pored EVENT_TRACKING_PLAN — ista definicija u spec, planu i reportu.',
 'Primer salon app: activation = sms_sent (prvi uspešan podsetnik). Metric: % novih salona activated u 7 dana od signup-a, target >60% pilot ASSUMPTION.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'ACTIVATION definicija — primer',
 code: `## Activation event — [Proizvod]
**Definicija:** Salon je "activated" kada je poslao prvi SMS podsetnik uspešno.

**Zašto ne "signed up":** Signup ne znači value.
**Zašto ne "created appointment":** Appointment bez SMS ne testira core hipotezu.

**Metric:** % novih salona activated u 7 dana od signup-a
**Target:** >60% za MVP pilot`,
 },
 ],
 table: {
 headers: ['Metrika', 'Definicija', 'Česta greška'],
 rows: [
 ['Funnel conv.', '% koji pređu korak', 'Samo relativni % bez N'],
 ['Cohort', 'Grupa po signup mesecu', 'Mešanje segmenata'],
 ['Activation', 'Prva stvarna vrednost', 'Login kao activation'],
 ['D7 retention', 'Key action na dan 7', 'Svi signupovi, ne activated'],
 ['Churn', '% otkazanih account-a', 'Ignoriše seasonality'],
 ],
 },
 },
 {
 id: 'posthog',
 title: 'PostHog — naš predlog alata',
 paragraphs: [
 'PostHog u našem stack-u: product analytics, funnels, retention, cohorts, session replay, feature flags (kasnije), experiments. Open source friendly, jedan alat za više potreba.',
 'Marketing/product : definiše events, activation, gleda dashboard-e, interpretira funnel. Developer: implementira capture, proverava performance.',
 'Ne šalji PII u properties — email u svaki event je anti-pattern. distinct_id dovoljan; PII u vašoj bazi, ne u analytics ako možeš.',
 'Dashboard-i: Activation funnel, Weekly active salons, SMS reliability (sms_sent vs sms_failed) — kreiraj pre launch-a sa placeholder-ima.',
 'Session replay: koristi za UX debug uz poštovanje privatnosti — maskiraj input polja sa PII u PostHog settings.',
 'Feature flags kasnije za A/B onboarding — ne MVP blocker, ali PostHog podržava kad dođete do eksperimenata.',
 'Link iz WEEKLY_PRODUCT_REPORT na PostHog dashboard — founder ne traži screenshot svake nedelje ako ima pristup.',
 'Obuka: 1h sa mentorom kroz PostHog UI — kako napraviti funnel, retention chart, filter po salon_city.',
 ],
 links: [
 { label: 'PostHog Docs', url: 'https://posthog.com/docs' },
 { label: 'PostHog — Events', url: 'https://posthog.com/docs/data/events' },
 { label: 'PostHog — Funnels', url: 'https://posthog.com/docs/product-analytics/funnels' },
 ],
 callouts: [
 {
 type: 'company-rule',
 content: 'Activation definicija mora biti u PRODUCT_SPEC pre launch-a — ne posle. Isto ime eventa u spec, tracking planu i ACTIVATION.md.',
 },
 ],
 },
 {
 id: 'vanity',
 title: 'Vanity vs actionable metrike',
 paragraphs: [
 'Vanity metrike izgledaju dobro na slajdu ali ne vode akciji: ukupno signup-ova, ukupno page views, social followers, „engagement“ bez definicije.',
 'Actionable metrike vezane za odluke: signup → activation rate, appointment_created per active salon, paid conversion, D7 retention activated users, sms failure rate → fix provider.',
 'Kad founder pita „kako ide“, odgovori actionable prvo: „Activation 45% (cilj 60%), najveći drop između signup i first appointment — gledam onboarding replay.“',
 'Ukupni signup rast bez activation je leaky bucket — acquisition bez retention je trošak.',
 'AI može predložiti 50 metrika — fokus na 5–10 iz PRODUCT_SPEC success metrics i EVENT_TRACKING_PLAN business questions.',
 'Benchmark brojevi iz interneta ( „dobar SaaS churn 2%“ ) bez lokalnog pilot podatka — ASSUMPTION, ne cilj.',
 'U WEEKLY_PRODUCT_REPORT, sekcija Highlights max 3 bullet-a actionable — ne lista vanity brojeva.',
 'Primer vanity → actionable: umesto „500 pageviews“, piši „12% signup_started → signup_completed (pad sa 18% prošle nedelje) — skraćujem formu.“',
 ],
 table: {
 headers: ['Vanity', 'Actionable', 'Odluka koju vodi'],
 rows: [
 ['Ukupno signup-ova', 'Signup → activation rate', 'Onboarding fix'],
 ['Page views', 'appointment_created per active salon', 'Feature adoption'],
 ['Social followers', 'Paid conversion rate', 'Pricing/GTM'],
 ['„Engagement“', 'D7 retention activated users', 'Product value'],
 ],
 },
 callouts: [
 {
 type: 'ai-trap',
 content: 'AI može predložiti 50 eventa — fokus na 5-10 koji odgovaraju na business pitanja iz spec-a. Više metrika ≠ bolje razumevanje.',
 },
 ],
 },
{
id: 'analiticki-razgovor',
title: 'Kako voditi pošten razgovor sa podacima',
paragraphs: [
'Pošten analytics razgovor počinje definicijom, uzorkom i periodom posmatranja. „Activation je 45%“ nije dovoljno bez objašnjenja ko ulazi u denominator, koji event predstavlja vrednost i koliko account-a stoji iza procenta.',
'Odvoji opažanje od objašnjenja. Opažanje je „7 od 12 salona nije kreiralo termin“, a objašnjenje „forma je preduga“ je hipoteza dok je ne podrže replay, error podaci ili razgovori. Tako tim ne tretira prvi utisak kao činjenicu.',
'Pokaži bazu poređenja. Promena sa 18% na 12% može biti važna, ali proveri da li su kanal, ICP mix i tracking definicija ostali isti. Ako se promenio izvor signup-a, poređenje možda govori o publici, ne o proizvodu.',
'Kod malog uzorka koristi account listu uz agregat. Za svaki drop-off salon proveri ICP fit, poslednju akciju i poznati razlog. U ranoj fazi pet konkretnih priča često objašnjava procenat bolje od dodatne decimalne preciznosti.',
'Kontradiktorni signali nisu problem koji treba sakriti. Visoka activation stopa uz slabu retention može značiti da onboarding dobro vodi do prve vrednosti, ali proizvod ne rešava ponavljani posao. Svaka metrika odgovara na drugi deo priče.',
'Dashboard ne završava analizu. Uz graf napiši odluku ili sledeće pitanje: „Ne povećavamo acquisition dok ne razumemo drop posle signup-a.“ Bez takve veze dashboard lako postane ekran koji se otvara iz navike.',
'Primer Slack update-a: „Activation je 5/11 account-a. Tri drop-off-a imaju invalid phone grešku, dva nisu unela nijedan termin. Predlažem prvo phone validation fix; ostalo proveravam kroz poziv.“ Broj, granica i akcija staju u jednu prirodnu poruku.',
],
},

],
quiz: [
 {
 question: 'Šta je activation?',
 options: [
 'Prvi login',
 'Prvi moment stvarne vrednosti za korisnika — definisano po proizvodu',
 'Broj page view-a',
 'Broj zaposlenih',
 ],
 correctIndex: 1,
 },
 {
 question: 'B2B: šta često merimo umesto samo user logina?',
 options: ['Account/salon aktivnost', 'Samo CEO login', 'Ništa', 'Server CPU'],
 correctIndex: 0,
 },
 {
 question: 'Page view vs event — šta mora eksplicitna implementacija?',
 options: ['Page view uvek', 'Event', 'Ništa', 'Oba automatski'],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'Definiši activation i 5 ključnih metrika',
 description:
 'Za svoj proizvod napiši ACTIVATION.md sa definicijom, target-om, i listom 5 actionable metrika sa formulom kako se računaju.',
 },
}
