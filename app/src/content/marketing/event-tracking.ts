import type { Lesson } from '../../types/lesson'

export const eventTracking: Lesson = {
 slug: 'event-tracking',
 track: 'marketing',
 title: 'Event tracking plan — šta, kada, zašto',
 outcome:
 'Pišeš EVENT_TRACKING_PLAN sa stabilnim imenima, trigger-ima, properties i business pitanjima — minimalan PII, validacija pre launch-a.',
 difficulty: 'intermediate',
 whyMatters: [
 'Tracking dodat posle launch-a gubi istorijske podatke i pravi inconsistent naming haos.',
 'Developer treba jasnu tabelu — ne „trackuj sve što možeš“.',
 'Svaki event mora odgovoriti na business pitanje — inače je šum.',
 ],
 sections: [
 {
 id: 'pravila',
 title: 'Pravila imenovanja i implementacije',
 paragraphs: [
 'Event imena u projektima: snake_case, past tense za completed actions — appointment_created, sms_sent, ne AppointmentCreated ili send_sms. Konzistentnost omogućava funnel-e bez SQL čarolije.',
 'Stabilna imena posle launch-a — promena imena = prekinut trend. Ako mora migration, dokumentuj u planu verziju 2.0 i backfill strategiju (retko vredi u MVP-u).',
 'Properties: samo što treba za segmentaciju i analizu — source, has_phone: bool, plan. Ne dump celog user objekta ili form payload-a u PostHog.',
 'Minimalan PII: izbegavaj email, puno ime, telefon u event properties. Koristi user_id / distinct_id. Ako mora segment po gradu, salon_city na account nivou, ne adresa.',
 'User properties vs event properties: plan, icp_segment — set once ili update na promenu. Event nosi kontekst akcije (npr. reminder_hours na sms_sent).',
 'B2B group analytics: salon_id kao group type od starta ako više user-a po account-u — PostHog groups. Definiši u planu pre implementacije.',
 'Developer i PM zajednički review plana pre koda — 30 min sastanak. Izmene posle review-a idu kroz verziju plana, ne oralno u Slack-u.',
 'Primer lošeg eventa: user_clicked_button_7. Dobrog: appointment_created sa properties source: manual | import.',
 ],
 callouts: [
 {
 type: 'warning',
 content: 'GDPR: dokumentuj šta šalješ u analytics. Consent banner ako je potrebno za EU/RS korisnike. PII review pre launch-a je stefdev checklist stavka.',
 },
 {
 type: 'company-rule',
 content:
 'PRODUCT_SPEC sekcija Analytics Events i EVENT_TRACKING_PLAN moraju biti usklađeni — ista imena, isti triggeri. Spec bez plana ili obrnuto se vraća na doradu.',
 },
 ],
 table: {
 headers: ['Pravilo', 'Dobro', 'Loše'],
 rows: [
 ['Ime', 'sms_sent', 'SMS_Sent, sendSms'],
 ['Vreme', 'Past tense (created)', 'Present (create)'],
 ['Properties', 'has_phone: bool', 'Ceo JSON user'],
 ['PII', 'salon_id hash', 'client_phone u eventu'],
 ],
 },
 },
 {
 id: 'template',
 title: 'EVENT_TRACKING_PLAN template',
 paragraphs: [
 'EVENT_TRACKING_PLAN.md je ugovor između PM i developera. Kolone: Event name, Trigger (tačno kada), Properties (tipovi), Business question, Owner, Status (planned / implemented / validated).',
 'Alat: PostHog u našem stack-u. Verzija plana na vrhu. Link iz PRODUCT_SPEC i Linear issue-a.',
 'Events grupiši po funnel-u: acquisition (signup_*), activation (appointment_created, sms_sent), engagement (dashboard_viewed), monetization (payment_completed), reliability (sms_failed).',
 'Pre-defined funnels u planu: npr. Activation = signup_completed → appointment_created → sms_sent. PM kreira dashboard pre launch-a sa istim koracima.',
 'User properties tabela: salon_city, plan, icp_segment — kada se set-uje, primer vrednosti.',
 'Out of scope (noise): scroll_depth, mouse_move, svaki hover — ne za MVP. Fokus 8–15 eventa, ne 50.',
 'Validation checklist na dnu plana — oba potpisa PM + dev pre production launch-a.',
 'Code template ispod kopiraj u repo; popuni za svoj proizvod. Svaki Must feature iz spec-a mora imati bar jedan event koji dokazuje korišćenje.',
 ],
 code: [
 {
 language: 'markdown',
 title: 'EVENT_TRACKING_PLAN.md',
 code: `# Event Tracking Plan — [Proizvod]
Alat: PostHog | Owner: [PM] | Dev: [ime] | Verzija: 1.0

## Konvencije
- Format: snake_case, past tense
- User ID: posthog distinct_id po login
- Group: salon_id za B2B

## Events

| Event name | Trigger | Properties | Business question | Owner | Status |
|------------|---------|------------|-------------------|-------|--------|
| signup_started | Klik "Registracija" | source, utm_campaign | Odakle dolaze? | PM | planned |
| signup_completed | Account kreiran | plan, referral | Konverzija signup? | PM | planned |
| appointment_created | Save uspešan | has_phone: bool, source: manual/import | Adoption core feature? | PM | planned |
| sms_scheduled | Reminder zakazan | hours_before: 24 | Core value path? | PM | planned |
| sms_sent | SMS API success | provider, retry_count | Delivery reliability? | Dev | planned |
| sms_failed | SMS API error | error_code | Gde pucamo? | Dev | planned |
| dashboard_viewed | Load /dashboard | appointment_count_today | Daily engagement? | PM | planned |

## User properties (set once / update)
| Property | Kada set | Primer |
|----------|----------|--------|
| salon_city | Onboarding | Beograd |
| plan | Subscription change | starter |
| icp_segment | Manual tag | 2-5_stylists |

## Funnels (pre-defined)
1. Activation: signup_completed → appointment_created → sms_sent
2. Monetization: trial_start → payment_completed

## Validation checklist (pre-launch)
- [ ] Svaki Must event fire-uje u staging
- [ ] Properties match plan (tipovi)
- [ ] No PII u properties (review)
- [ ] PostHog dashboard kreiran za activation funnel
- [ ] Dev + PM sign-off

## Out of scope (noise)
- scroll_depth, mouse_move — ne za MVP`,
 },
 ],
 },
 {
 id: 'business-question',
 title: 'Svaki event → business pitanje',
 paragraphs: [
 'Pre dodavanja eventa pitaj: „Koju odluku omogućava ovaj podatak?“ Ako odgovor je „možda zatreba“ ili „investitori vole grafike“ — ne dodaj još.',
 'Mapiraj evente na PRODUCT_SPEC success metrics: 80% appointments with phone → treba appointment_created.has_phone i možda onboarding funnel breakdown.',
 'Jedan event može odgovoriti na jedno primarno pitanje. sms_sent → „Da li isporučujemo core value?“ dashboard_viewed → „Da li se vraćaju dnevno?“',
 'Business question kolona u planu force-uje razmišljanje — dev vidi zašto implementira, PM zna šta gleda u PostHog.',
 'Anti-pattern: 30 eventa bez funnel-a. Pattern: 10 eventa koja čine 2 funnel-a i 3 key metrics.',
 'AI predlog 50 eventa — seći na 8–12 za MVP. Ostatak u „Future events“ sekciji ako mora zapisano.',
 'Posle launch-a, ako event niko ne gleda 60 dana — kandidat za deprecation u v2 planu.',
 'Primer: signup_started bez signup_completed ti kaže gde pada registracija — actionable. Samo pageview na /signup ne kaže da li su kliknuli CTA.',
 ],
 callouts: [
 {
 type: 'task',
 content: 'Review tracking plana sa developer-om pre implementacije — 30 min sastanak, izmeni plan pre koda. Snimi odluke u plan changelog.',
 },
 {
 type: 'tip',
 content:
 'Ako ne možeš napisati business question za event — event verovatno nije potreban. Brutalno seći.',
 },
 ],
 },
 {
 id: 'validacija',
 title: 'Validacija pre i posle launch-a',
 paragraphs: [
 'Pre launch-a (staging): ručno prođi happy path iz LAUNCH_CHECKLIST; otvori PostHog Live events; za svaki event proveri ime, properties tipove i redosled, pa sačuvaj screenshot ili označi checklist.',
 'QA prompt (ispod) koristi PM i dev zajedno — duplikat imena, pogrešan bool kao string, missing activation korak.',
 'Neposredno posle launch-a redovno proveravaj activation funnel volume — da li brojevi imaju smisla (ne 0, ne 100% signup→sms bez middle step).',
 'Session replay (PostHog) za qualitative zašto iza drop-off-a — 5 sesija korisnika koji nisu activated. PM gleda, ne šalje dev-u „ne radi“ bez timestamp-a.',
 'Ako event ne fire-uje: bug issue sa očekivanim vs stvarnim — ne menjaj business definition da „složi brojke“.',
 'Kada pilot prikupi dovoljno ponašanja za smislen pregled, uradi review plana — dodaj event samo ako postoji odluka (npr. dodaj sms_retry_clicked ako retry UX launch).',
 'Validacija je zajednička odgovornost — dev implementira tačno, PM prihvata protiv plana. Samo dev sign-off nije dovoljno.',
 'U stefdev LAUNCH_CHECKLIST, analytics sekcija linkuje na EVENT_TRACKING_PLAN validation checkbox — launch blokiran dok nije čekirano.',
 ],
 links: [
 { label: 'PostHog — Implementing events', url: 'https://posthog.com/docs/libraries/js' },
 { label: 'PostHog — Data management', url: 'https://posthog.com/docs/data' },
 ],
 code: [
 {
 language: 'text',
 title: 'QA prompt za tracking',
 code: `Prođi kroz EVENT_TRACKING_PLAN i za svaki event:
1. Da li trigger jasno definisan u kodu/spec?
2. Da li property tipovi odgovaraju (bool vs string)?
3. Da li postoji duplikat eventa sa drugim imenom?
4. Da li funnel activation može biti izračunat samo od ovih eventa?`,
 },
 ],
 table: {
 headers: ['Faza', 'Ko', 'Aktivnost', 'Output'],
 rows: [
 ['Pre-launch', 'PM + Dev', 'Staging happy path', 'Signed checklist'],
 ['Odmah posle launch-a', 'PM', 'Redovna funnel provera', 'Product report'],
 ['Kada ima dovoljno sesija', 'PM', 'Replay drop-offs', 'Spec v1.1 hypotheses'],
 ],
 },
 },
{
id: 'tracking-odluke',
title: 'Od odluke unazad do eventa',
paragraphs: [
'Počni od odluke, zatim definiši metriku, pa tek onda event. Ako odluka glasi „da li da pojednostavimo onboarding“, potrebni su jasni koraci i drop-off, a ne svaki klik na stranici. Obrnut smer proizvodi gomilu podataka bez vlasnika.',
'Za svaku metriku napiši formulu običnim jezikom. „Activation rate = novi saloni koji su poslali prvi uspešan SMS / novi saloni koji su završili signup.“ Formula otkriva koji eventi, identitet i vremenski prozor zaista nedostaju.',
'Trigger mora opisati završen sistemski događaj, ne samo klik. sms_sent treba da fire-uje kada provider potvrdi slanje, dok klik na dugme može biti sms_send_requested. Razlika je ključna za reliability i obećanu vrednost.',
'Properties dodaj samo ako unapred znaš breakdown koji ćeš koristiti. source na appointment_created pomaže poređenju ručnog unosa i importa; boja dugmeta verovatno ne menja product odluku. Svaka property nosi implementacioni i privacy trošak.',
'Proveri identitet kroz ceo put. Ako anonymous landing poseta i kasniji account nisu pravilno povezani, acquisition funnel će izgledati kao da svi nestaju. U B2B proveri i group association da više user-a ne naduva broj aktivnih salona.',
'Pre implementacije pošalji developeru konkretno pitanje: „Za sms_sent, da li event dolazi posle provider success-a i da li retry može napraviti duplikat?“ Takav review hvata semantičku grešku koju tabela sa lepim imenima ne pokazuje.',
'Posle launch-a uporedi event sa stvarnošću. Kreiraj termin ručno, pogledaj Live events, proveri jedan zapis u aplikaciji i provider status. Tracking je validan tek kada isti slučaj možeš da pratiš od korisničke akcije do analytics podatka.',
],
},

],
quiz: [
 {
 question: 'Koji format imena eventa koristimo?',
 options: ['camelCase', 'snake_case past tense', 'SCREAMING_CASE', 'Proizvoljno'],
 correctIndex: 1,
 },
 {
 question: 'Šta ide u event properties?',
 options: [
 'Ceo user objekat sa emailom',
 'Samo što treba za analizu, minimalan PII',
 'Ništa',
 'Svi SQL upiti',
 ],
 correctIndex: 1,
 },
 {
 question: 'Kada validirati tracking?',
 options: [
 'Nikad',
 'Pre launch-a u staging + redovno neposredno posle launch-a',
 'Samo za investitore',
 'Za godinu dana',
 ],
 correctIndex: 1,
 },
 ],
 practicalTask: {
 title: 'EVENT_TRACKING_PLAN v1.0',
 description:
 'Kompletan plan za svoj proizvod. Minimum 8 eventa sa trigger, properties, business question. Validation checklist. Review sa dev-om (ili self-review protiv PRODUCT_SPEC).',
 },
}
