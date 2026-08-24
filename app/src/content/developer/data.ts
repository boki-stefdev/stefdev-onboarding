import type { Lesson } from '../../types/lesson'

export const dataLessons: Lesson[] = [
 {
 slug: 'mysql-sql',
 track: 'developer',
 title: 'MySQL i SQL',
 outcome:
 'Pišeš CREATE/JOIN/INSERT/UPDATE, razumeš indekse i možeš debugovati ORM uz raw SQL.',
 difficulty: 'intermediate',
 whyMatters: [
 'ORM bez SQL = ne možeš debugovati production; AI generiše loše queries.',
 'JOIN je osnova relacijskih podataka.',
 'EXPLAIN pomaže kod sporih query-a.',
 ],
 sections: [
 {
 id: 'schema',
 title: 'CREATE i relacije',
 paragraphs: [
 'MySQL je primarna relacijska baza u našem stack-u — svaki greenfield backend projekat počinje sa MySQL šemom, Sequelize ili Doctrine migracijama i jasno definisanim relacijama. SQL nije „legacy skill" — to je jezik kojim ORM u pozadini komunicira sa bazom, i bez njega ne možeš razumeti zašto query traje 3 sekunde u produkciji.',
 'Svaka tabela treba primary key — u praksi `id INT PRIMARY KEY AUTO_INCREMENT` ili `BIGINT` za tabele sa milionima redova. Primary key je jedinstveni identifikator reda; bez njega ORM i JOIN-ovi postaju nepredvidivi. U običnoj konvenciji, PK je uvek `id`, nikad composite key osim u junction tabelama (many-to-many).',
 'Foreign key (FK) definiše relaciju između tabela: `posts.user_id` referencira `users.id`. FK garantuje referencijalni integritet — ne možeš kreirati post sa `user_id` koji ne postoji. U produkciji, FK constraint sprečava „orphan" zapise koje AI-generisani kod često pravi kada briše parent bez child-a.',
 'Kolone imaju tipove i constraint-e: `VARCHAR(255)` za email, `TEXT` za dugačak body, `TIMESTAMP` za datume, `NOT NULL` za obavezna polja, `UNIQUE` za email/username, `DEFAULT` za podrazumevane vrednosti. Izbor tipa utiče na performanse — `VARCHAR(200)` za naslov je bolje od `TEXT` ako ćeš indeksirati naslov.',
 'Indeksi ubrzavaju SELECT, JOIN i WHERE na indeksiranim kolonama — ali usporavaju INSERT/UPDATE jer se indeks mora ažurirati. Pravilo: indeks na kolone koje filtriraš (`WHERE user_id = ?`), join-uješ (`ON u.id = p.user_id`) ili sortiraš (`ORDER BY published_at`). Ne indeksiraj sve — svaki indeks troši prostor i write performanse.',
 'Migracije verzioniraju šemu — nikad ručno menjaš produkcijsku bazu bez migracije u git-u. U workflow-u, svaka šema promena ide kroz Sequelize migration ili Doctrine migration fajl, review u PR-u, i `up`/`down` test lokalno. Ručni `ALTER TABLE` na prod bez migracije = drift između okruženja i katastrofa pri sledećem deploy-u.',
 'Normalizacija (1NF, 2NF, 3NF) znači da podatke ne dupliraš bez razloga — autor ide u `users`, ne u svaki `posts` red kao string. Denormalizacija (dupliranje) je svesna optimizacija za read-heavy report-e, ne default. AI često generiše denormalizovanu šemu „za brzinu" — ovde prvo normalizuj, pa optimizuj sa merenjem.',
'Dizajn šeme uključuje i životni ciklus podatka: odluči da li se red hard-delete-uje, soft-delete-uje ili arhivira, ko ima pravo pristupa i koliko dugo se čuva. `deleted_at` zahteva da svaki relevantan query filtrira obrisane redove i da UNIQUE pravila budu usklađena sa mogućnošću ponovnog kreiranja.',
 ],
 code: [
 {
 language: 'sql',
 title: 'Blog schema — PRimer',
 code: `CREATE TABLE users (
 id INT PRIMARY KEY AUTO_INCREMENT,
 email VARCHAR(255) NOT NULL UNIQUE,
 name VARCHAR(100) NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
 id INT PRIMARY KEY AUTO_INCREMENT,
 user_id INT NOT NULL,
 title VARCHAR(200) NOT NULL,
 body TEXT,
 published_at TIMESTAMP NULL,
 FOREIGN KEY (user_id) REFERENCES users(id)
 ON DELETE RESTRICT -- ne briši usera dok ima postova
);

-- Indeks za JOIN i filter po autoru
CREATE INDEX idx_posts_user_id ON posts(user_id);
-- Indeks za sort published lista
CREATE INDEX idx_posts_published_at ON posts(published_at);`,
 },
 ],
 table: {
 headers: ['Constraint', 'Svrha', 'Primer'],
 rows: [
 ['PRIMARY KEY', 'Jedinstveni ID reda', 'id INT PRIMARY KEY'],
 ['FOREIGN KEY', 'Relacija + integritet', 'user_id → users(id)'],
 ['NOT NULL', 'Obavezno polje', 'email NOT NULL'],
 ['UNIQUE', 'Jedinstvena vrednost', 'email UNIQUE'],
 ['DEFAULT', 'Podrazumevana vrednost', 'created_at DEFAULT NOW()'],
 ['INDEX', 'Brži SELECT/JOIN', 'idx_posts_user_id'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 title: 'Migracije su obavezne',
 content:
 'Svaka promena šeme u projektu ide kroz migration fajl u git-u. Ručni ALTER na prod bez PR-a je loš pattern.',
 },
 {
 type: 'ai-trap',
 title: 'Česta AI greška',
 content:
 'AI generiše tabele bez FK constraint-a ili bez indeksa na foreign key kolonama — uvek proveri šemu pre merge-a.',
 },
 ],
 links: [
 { label: 'SQLBolt', url: 'https://sqlbolt.com/' },
 { label: 'MySQL docs', url: 'https://dev.mysql.com/doc/' },
 ],
 },
 {
 id: 'joins',
 title: 'SELECT i JOIN',
 paragraphs: [
 'SELECT je osnova čitanja podataka — ali retko čitaš iz jedne tabele u realnom API-ju. Kada endpoint vraća „post sa autorom", potreban ti je JOIN između `posts` i `users`. U stefdev layered arhitekturi, Repository sloj piše ove query-je; ali ti kao developer moraš razumeti šta ORM generiše.',
 'INNER JOIN vraća samo redove gde match postoji u obe tabele. Post bez autora (broken FK) neće se pojaviti — što je često željeno ponašanje. LEFT JOIN (LEFT OUTER JOIN) vraća sve redove iz leve tabele plus match iz desne; ako nema match-a, desne kolone su NULL. Koristi LEFT JOIN kada želiš „sve postove, čak i bez autora" (npr. audit).',
 'WHERE filtrira redove posle JOIN-a — ne mešaj ga sa ON uslovom bez razloga. `ON` definiše kako se tabele spajaju; `WHERE` filtrira rezultat. Greška početnika: staviti filter u ON umesto WHERE može promeniti semantiku LEFT JOIN-a (pretvara ga efektivno u INNER).',
 'ORDER BY sortira rezultat — `ORDER BY published_at DESC` za najnovije prvo. LIMIT i OFFSET implementiraju pagination: `LIMIT 20 OFFSET 40` = stranica 3 po 20. Na velikim tabelama, OFFSET pagination postaje spor — cursor-based pagination (`WHERE id > ?`) je preporuka za feed-ove sa milionima redova.',
 'GROUP BY sa agregatnim funkcijama (COUNT, SUM, AVG, MAX, MIN) grupiše redove. `SELECT user_id, COUNT(*) FROM posts GROUP BY user_id` — broj postova po autoru. Svaka kolona u SELECT mora biti u GROUP BY ili agregat — inače MySQL u strict mode-u baca grešku.',
 "INSERT dodaje redove; UPDATE menja postojeće; DELETE briše. Uvek koristi WHERE na UPDATE/DELETE — `UPDATE posts SET title = 'x'` bez WHERE menja SVE redove. U stefdev code review-u, query bez WHERE na mutating statement je automatski red flag.",
 'Parametrizovani query-ji (`WHERE id = ?`) sprečavaju SQL injection. Nikad ne konkateniraj user input u SQL string — ni u „brzom" debug script-u. ORM to radi automatski, ali raw SQL u Repository-ju mora koristiti placeholders.',
'Pagination query treba stabilan redosled i odgovarajući composite index. `ORDER BY created_at DESC, id DESC` sprečava nasumično preskakanje redova sa istim vremenom, a indeks u istom redosledu omogućava MySQL-u da filtrira i sortira bez skupe privremene tabele.',
 ],
 code: [
 {
 language: 'sql',
 title: 'Postovi sa autorom — INNER JOIN',
 code: `SELECT
 p.id,
 p.title,
 p.published_at,
 u.name AS author_name,
 u.email AS author_email
FROM posts p
INNER JOIN users u ON u.id = p.user_id
WHERE p.published_at IS NOT NULL
ORDER BY p.published_at DESC
LIMIT 20 OFFSET 0;`,
 },
 {
 language: 'sql',
 title: 'INSERT, UPDATE, DELETE',
 code: `-- INSERT jednog reda
INSERT INTO users (email, name)
VALUES ('ana@stefdev.com', 'Ana');

-- UPDATE sa WHERE — obavezno!
UPDATE posts
SET title = 'Novi naslov', published_at = NOW()
WHERE id = 42 AND user_id = 1;

-- Soft delete pattern (PReferencija)
UPDATE posts SET deleted_at = NOW() WHERE id = 42;

-- Agregacija
SELECT u.name, COUNT(p.id) AS post_count
FROM users u
LEFT JOIN posts p ON p.user_id = u.id
GROUP BY u.id, u.name
HAVING post_count > 5;`,
 },
 ],
 table: {
 headers: ['JOIN tip', 'Vraća', 'Kada koristiti'],
 rows: [
 ['INNER JOIN', 'Samo match u obe tabele', 'Post + autor (standard)'],
 ['LEFT JOIN', 'Sve iz leve + match desne', 'Svi useri, i bez postova'],
 ['RIGHT JOIN', 'Sve iz desne + match leve', 'Retko — LEFT je jasniji'],
 ['CROSS JOIN', 'Cartesian product', 'Skoro nikad u API-ju'],
 ],
 },
 callouts: [
 {
 type: 'warning',
 title: 'UPDATE bez WHERE',
 content:
 'Jedan UPDATE bez WHERE na produkciji može obrisati ili pokvariti celu tabelu. Uvek testiraj sa SELECT pre UPDATE-a.',
 },
 ],
 },
 {
 id: 'explain',
 title: 'EXPLAIN osnove',
 paragraphs: [
 'Kada endpoint u PRodukciji počne da odgovara sporije, prvi korak nije „dodaj Redis" — prvo proveri da li DB query koristi indeks. EXPLAIN je tvoj rentgen: pokazuje kako MySQL planira izvršiti query pre nego što ga stvarno pokrene.',
 '`EXPLAIN SELECT ...` vraća red sa kolonama: `type`, `key`, `rows`, `Extra`. Najvažnije: `type` — kako MySQL pristupa tabeli. `const`/`eq_ref`/`ref` su dobri (koristi indeks). `ALL` znači full table scan — čita celu tabelu red po red. Na tabeli od 100 redova je OK; na 10 miliona je katastrofa.',
 'Kolona `key` pokazuje koji indeks se koristi. `NULL` = nema indeksa, full scan. Ako vidiš `key: idx_posts_user_id` na query-ju `WHERE user_id = 5`, indeks radi. Ako vidiš `NULL` na istom filteru — dodaj indeks ili proveri da li WHERE koristi funkciju na koloni (`WHERE YEAR(created_at) = 2024` ne može koristiti indeks na `created_at`).',
 'Kolona `rows` je procena koliko redova MySQL mora pregledati. Visok broj + `type: ALL` = problem. Posle dodavanja indeksa, ponovo pokreni EXPLAIN i uporedi `rows` — trebalo bi dramatično da padne.',
 '`Extra` kolona daje hintove: `Using filesort` = sort van indeksa (možda treba composite index). `Using temporary` = privremena tabela (često kod GROUP BY). `Using index` = covering index, query čita samo iz indeksa bez pristupa tabeli — odlično.',
 'EXPLAIN ANALYZE (MySQL 8.0.18+) stvarno izvršava query i pokazuje stvarno vreme — koristi u staging-u, ne na prod bez LIMIT-a na velikim tabelama. Za brzu proveru u dev-u, obični EXPLAIN je dovoljan.',
 'U stefdev debug workflow-u: reproduce spor endpoint → kopiraj SQL iz Sequelize log-a ili slow query log-a → EXPLAIN → dodaj/popravi indeks → migration u PR → ponovi EXPLAIN. AI često generiše query bez indeksa na FK kolonama — ti proveravaš EXPLAIN pre merge-a na data-heavy feature.',
'Plan izvršavanja zavisi od statistika i distribucije podataka, zato query koji je brz na praznoj lokalnoj bazi može biti spor na realnom volumenu. Testiraj sa reprezentativnim brojem redova, prati actual naspram estimated rows u `EXPLAIN ANALYZE` i ne uvodi indeks samo na osnovu intuicije.',
 ],
 code: [
 {
 language: 'sql',
 title: 'EXPLAIN — pre i posle indeksa',
 code: `-- PRE indeksa — type: ALL, key: NULL
EXPLAIN SELECT * FROM posts WHERE user_id = 5;

-- Posle CREATE INDEX idx_posts_user_id:
-- type: ref, key: idx_posts_user_id, rows: ~10

-- Composite index za filter + sort
CREATE INDEX idx_posts_user_published
 ON posts(user_id, published_at DESC);

EXPLAIN SELECT id, title FROM posts
WHERE user_id = 5
ORDER BY published_at DESC
LIMIT 20;`,
 },
 ],
 table: {
 headers: ['type vrednost', 'Značenje', 'Akcija'],
 rows: [
 ['const', 'Jedan red (PK lookup)', 'Odlično'],
 ['ref', 'Indeks lookup', 'Dobro'],
 ['range', 'Opseg indeksa (BETWEEN)', 'OK'],
 ['index', 'Čita ceo indeks', 'Proveri'],
 ['ALL', 'Full table scan', 'Dodaj indeks ili refaktor'],
 ],
 },
 callouts: [
 {
 type: 'tip',
 title: 'Slow query log',
 content:
 'U staging-u uključi slow_query_log sa threshold 1s — hvata probleme pre produkcije. U stefdev CI, integration testovi sa realnom šemom pomažu u ranom otkrivanju.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Zašto index na user_id u posts?',
 options: [
 'Samo za UNIQUE',
 'Brži JOIN i filter po user_id',
 'Zamena za FOREIGN KEY',
 'Samo za INSERT',
 ],
 correctIndex: 1,
 },
 {
 question: 'INNER JOIN vs LEFT JOIN?',
 options: [
 'Isto',
 'INNER samo match; LEFT sve iz leve tabele',
 'LEFT brži',
 'INNER samo za DELETE',
 ],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'orm',
 track: 'developer',
 title: 'ORM koncepti',
 outcome:
 'Razumeš Entity/Repository, lazy vs eager, N+1 i kada raw SQL.',
 difficulty: 'intermediate',
 whyMatters: [
 'ORM daje abstraction i type safety — ali skriva N+1 i loše indexe.',
 'Lazy load u loop = N+1 query disaster.',
 'Raw SQL za report i kompleksne agregacije je OK.',
 ],
 sections: [
 {
 id: 'basics',
 title: 'Entity i Repository',
 paragraphs: [
 'ORM (Object-Relational Mapping) mapira tabele u bazi na objekte u kodu — `User` klasa = `users` tabela, `Post` klasa = `posts` tabela. U našem stack-u, Sequelize (Node) i Doctrine (Symfony) su primarni ORM-ovi; mentalni model je isti: Entity/Model, asocijacije, migracije, Repository wrapper.',
 'Entity ili Model predstavlja jedan red u tabeli sa svojim atributima (kolonama) i relacijama (hasMany, belongsTo). ORM automatski generiše CREATE/SELECT/UPDATE/DELETE na osnovu definicije modela — ti ne pišeš raw SQL za svaki CRUD, ali moraš znati šta se dešava ispod haube.',
 'Repository pattern izoluje ORM od Service sloja. `UserRepository.findByEmail()` umesto `User.findOne({ where: { email } })` direktno u Service-u. Zašto? Service ne zavisi od Sequelize API-ja — sutra zameniš ORM ili dodaš caching u Repository bez diranja business logike. U stefdev arhitekturi, samo Repository sloj zna za ORM.',
 'Migracije sync-uju šemu iz koda u bazu — `sequelize-cli migration:generate` ili `doctrine:migrations:diff`. Model definicija i migracija moraju biti u sync-u. AI često menja model bez migracije — u PR review-u uvek proveri da li postoji migration fajl uz model promenu.',
 'Lazy loading znači da se relacija učitava tek kada joj pristupiš (`post.author` trigger-uje novi SELECT). Eager loading učitava relaciju unapred (`include: [User]`). Lazy je pogodan za jedan objekat; u listi sa 100 redova postaje N+1 katastrofa.',
 'Query builder (Sequelize `where`, Doctrine QueryBuilder) daje fleksibilnost za dinamičke filtere — search sa opcionim parametrima. Raw SQL je validan izbor za kompleksne report-e, window funkcije ili optimizacije koje ORM ne može lepo da izrazi. raw SQL živi isključivo u Repository-ju, nikad u Controller-u.',
 'ORM ne zamenjuje razumevanje SQL-a — daje produktivnost i konzistentnost. Kada production incident uključuje spor query, moraš čitati generisani SQL u log-u i pokrenuti EXPLAIN. Developer koji kaže „ne znam SQL, koristim samo ORM" je rizik za tim.',
'Granica transakcije i unit-of-work ponašanje moraju biti eksplicitni. Više `save()` poziva može izgledati kao jedna operacija u kodu, a zapravo napraviti više commit-a; Service zato određuje atomic scope i prosleđuje transaction context svim Repository metodama.',
 ],
 table: {
 headers: ['Pristup', 'Kada', 'Rizik', 'stefdev sloj'],
 rows: [
 ['ORM find/include', 'CRUD, jednostavni join', 'N+1 ako lazy', 'Repository'],
 ['Query builder', 'Složen filter, dinamički WHERE', 'Kompleksnost', 'Repository'],
 ['Raw SQL', 'Report, optimizacija', 'Bez type safety', 'Repository only'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 title: 'ORM samo u Repository-ju',
 content:
 'Controller i Service ne importuju Sequelize/Doctrine direktno. Svi DB pozivi idu kroz Repository interface — isti pattern kao u Symfony projektima.',
 },
 ],
 },
 {
 id: 'n-plus-1',
 title: 'N+1 problem',
 paragraphs: [
 'N+1 je najčešći ORM performance bug u stefdev code review-u. Scenario: učitaj 10 postova jednim query-jem (1 query), zatim u petlji za svaki post učitaj autora (`User.findByPk`) — to je 10 dodatnih query-ja. Ukupno: 1 + N = 11 query-ja umesto 1 ili 2. Na listi od 100 postova = 101 query. API latency eksplodira.',
 'Simptomi u dev-u: Sequelize logging pokazuje desetine identičnih `SELECT * FROM users WHERE id = ?`. U produkciji: spor endpoint, DB connection pool iscrpljen, timeout-i. Monitoring (Datadog, slow query log) pokazuje spike malih SELECT-ova.',
 'Uzrok je lazy loading u petlji. ORM po default-u ne zna da ti trebaju svi autori unapred — učitava na demand. Rešenje 1: eager load — `Post.findAll({ include: [User] })` generiše JOIN ili dva query-ja sa IN listom. Rešenje 2: eksplicitni JOIN u Repository metodi.',
 "Eager load ima i cenu: učitavaš više podataka nego što možda treba. Ako list endpoint vraća samo `authorName`, ne treba ti ceo User objekat sa svim kolonama — koristi `attributes: ['id', 'name']` ili JOIN sa selektom kolona.",
 'N+1 se ne dešava samo na relacijama — i na „hidden" pozivima u serializeru/template-u. API vraća listu, frontend ili response mapper pristupa nested polju → N query-ja. Test: uključi query logging i pozovi endpoint jednom — broj query-ja treba biti konstantan bez obzira na broj redova (ili O(1) sa pagination).',
 'Detection u testovima: mock Repository i proveri broj poziva, ili integration test sa query counter-om. U PR checklist-i, reviewer pita: „Da li ovaj list endpoint ima N+1?" za svaki novi GET koji vraća niz sa relacijama.',
 'AI generiše N+1 kod u ~80% slučajeva kada tražiš „list posts with author" — loop sa `findById` je njegov default pattern. Uvek refaktorisi u eager load ili JOIN pre merge-a. Ovo nije nit — ovo je must-fix.',
'Drugi ekstrem je jedan ogroman JOIN koji umnožava redove: post sa 20 komentara i 10 tagova može vratiti 200 kombinacija. Tada koristi dva kontrolisana batch query-ja sa `IN (...)`, odvojeni count query ili ORM opciju poput `separate`, pa rezultate sastavi u Repository adapteru.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'Loše vs dobro (Sequelize)',
 code: `// LOŠE — N+1: 1 + N queries
const posts = await Post.findAll({ limit: 20 })
for (const p of posts) {
 const author = await User.findByPk(p.userId) // N queries!
 p.dataValues.authorName = author.name
}

// DOBRO — eager load: 1-2 queries
const posts = await Post.findAll({
 include: [{
 model: User,
 attributes: ['id', 'name'], // samo što treba
 }],
 limit: 20,
})

// DOBRO — eksplicitni JOIN u Repository
const posts = await sequelize.query(\`
 SELECT p.id, p.title, u.name AS author_name
 FROM posts p
 INNER JOIN users u ON u.id = p.user_id
 LIMIT 20
\`, { type: QueryTypes.SELECT })`,
 },
 ],
 callouts: [
 {
 type: 'ai-trap',
 title: 'Česta AI greška',
 content:
 'AI često generuje loop sa findById — uvek proveri broj query-a u dev logu pre PR-a. Jedan poziv endpointa, pogledaj Sequelize log.',
 },
 {
 type: 'warning',
 title: 'GraphQL posebno ranjiv',
 content:
 'Ako projekat koristi GraphQL, N+1 je još češći bez DataLoader pattern-a. U REST stefdev API-ju, rešenje je eager load u Repository-ju.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Šta je N+1?',
 options: [
 'Jedan query za sve',
 '1 + N query-a zbog lazy load u petlji',
 'Greška u migraciji',
 'Redis problem',
 ],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'sequelize-doctrine',
 track: 'developer',
 title: 'Sequelize i Doctrine',
 outcome:
 'Definišeš modele/entity, asocijacije, migracije i repository wrapper.',
 difficulty: 'intermediate',
 whyMatters: [
 'Sequelize za Node stack; Doctrine za Symfony — isti mentalni model.',
 'Migracije moraju biti reverzibilne i testirane.',
 'Transactions u ORM za multi-step writes.',
 ],
 sections: [
 {
 id: 'sequelize',
 title: 'Sequelize',
 paragraphs: [
 'Sequelize je ORM za Node.js/TypeScript — primarni ORM u Node projektima. Podržava MySQL, PostgreSQL, SQLite. Verzija 6.x je trenutna stabilna; u novim projektima koristimo TypeScript sa `sequelize-typescript` ili class-based modelima.',
 'Model se definiše sa `Model.init()` ili class extends Model sa dekoratorima. Svako polje ima tip (`DataTypes.STRING`, `INTEGER`, `DATE`) i opcije (`allowNull`, `unique`, `defaultValue`). Model ime je singular (`Post`), tableName je plural (`posts`) — stefdev konvencija.',
 "Asocijacije definišu relacije: `User.hasMany(Post, { foreignKey: 'userId' })` i `Post.belongsTo(User)`. Za many-to-many: `belongsToMany` sa junction tabelom (`post_tags`). Asocijacije omogućavaju eager load (`include`) i automatski JOIN-ove.",
 'Migracije se generišu sa `npx sequelize-cli migration:generate --name create-posts`. Svaka migracija ima `up` (primeni) i `down` (rollback). U PR-u, reviewer testira `db:migrate` i `db:migrate:undo` lokalno. Migracija bez `down` je acceptable samo za additive promene sa jasnim rollback planom.',
 'Repository wrapper u Node projektima izgleda ovako: `PostRepository` klasa sa metodama `findById`, `findPublished`, `create`. Service poziva repository, ne Sequelize direktno. Ovo omogućava unit test sa mock repository-jem bez DB-a.',
 'Transakcije su obavezne za multi-step writes: kreiraj user + default settings + welcome notification — sve u jednoj transakciji. Ako jedan korak padne, rollback svega. `sequelize.transaction(async (t) => { ... })` — pattern koji AI često zaboravi.',
 'Sequelize hooks (`beforeCreate`, `afterUpdate`) za cross-cutting logiku — hash password pre save. Pazljivo: business logic u hooks je teška za testiranje; preferiraj Service sloj osim za čisto tehničke transformacije.',
'Kod optimistic locking-a model nosi version kolonu, a UPDATE uspeva samo ako je verzija ista kao pročitana. Ako je drugi zahtev već promenio red, affected rows je nula i Service vraća conflict umesto da tiho pregazi novije podatke. To je korisno za edit forme i duže poslovne tokove.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'Model, asocijacija i transakcija',
 code: `import { Model, DataTypes, Transaction } from 'sequelize'
import { sequelize } from '../config/database'

export class Post extends Model {
 declare id: number
 declare userId: number
 declare title: string
 declare publishedAt: Date | null
}

Post.init({
 title: { type: DataTypes.STRING(200), allowNull: false },
 userId: { type: DataTypes.INTEGER, allowNull: false },
 publishedAt: { type: DataTypes.DATE, allowNull: true },
}, { sequelize, tableName: 'posts', underscored: true })

User.hasMany(Post, { foreignKey: 'userId' })
Post.belongsTo(User, { foreignKey: 'userId' })

// Repository metoda sa transakcijom
async function createPostWithAudit(
 data: { userId: number; title: string },
 t?: Transaction
) {
 const post = await Post.create(data, { transaction: t })
 await AuditLog.create(
 { action: 'post.created', entityId: post.id },
 { transaction: t }
 )
 return post
}`,
 },
 ],
 links: [
 { label: 'Sequelize docs', url: 'https://sequelize.org/docs/v6/' },
 ],
 callouts: [
 {
 type: 'company-rule',
 title: 'underscored: true',
 content:
 'U stefdev Sequelize config-u, underscored: true mapira userId → user_id u bazi. Konzistentno sa MySQL snake_case konvencijom.',
 },
 ],
 },
 {
 id: 'doctrine',
 title: 'Doctrine',
 paragraphs: [
 'Doctrine ORM je standard za Symfony/PHP projekte u projektima. Entity klase sa PHP 8 attributes (ranije annotations) mapiraju tabele. Repository extends `ServiceEntityRepository` i registruje se u Symfony DI container-u.',
 'Entity definiše polja sa `#[ORM\Column]`, relacije sa `#[ORM\ManyToOne]`, `#[ORM\OneToMany]`. ID sa `#[ORM\Id]` i `#[ORM\GeneratedValue]`. Doctrine koristi naming strategy — `Product` entity → `product` tabela, `$createdAt` → `created_at` kolona.',
 "Repository klasa nasleđuje `ServiceEntityRepository<Product>` i dodaje custom query metode: `findBySku(string $sku)`, `findActiveProducts()`. Za dinamičke filtere koristi QueryBuilder: `$this->createQueryBuilder('p')->andWhere(...)`.",
 'Migracije: `php bin/console doctrine:migrations:diff` generiše migration iz diff-a između Entity i baze. `doctrine:migrations:migrate` primenjuje. Isti princip kao Sequelize — verzionirana šema u git-u, review u PR-u, test lokalno.',
 "Doctrine lazy loading radi isto kao Sequelize — pristup `$post->getAuthor()` van inicializovanog konteksta može trigger-ovati N+1. Rešenje: `JOIN` u DQL ili `fetch: 'EAGER'` na relaciji (oprezno — eager svuda je over-fetch). Query sa `leftJoin` + `addSelect` je eksplicitniji.",
 'Unit of Work pattern: Doctrine prati promene na entity-jima i flush-uje u jednoj transakciji. `$em->persist($product); $em->flush();` — sve u jednom DB round-trip-u. Za multi-entity operacije, jedan flush na kraju Service metode.',
 'Isti mentalni model kao Sequelize: Entity = Model, Repository = data access, Service = business logic, Controller = HTTP. Developer koji radi na oba stack-a ovde prenosi pattern, ne uči novu arhitekturu.',
'Doctrine identity map vraća istu Entity instancu za isti ID unutar jednog EntityManager-a. U dugotrajnim worker procesima zato periodično `clear()` oslobađa memoriju i sprečava da sledeći job vidi neželjeno zadržano stanje; HTTP zahtev obično dobija svež lifecycle automatski.',
 ],
 code: [
 {
 language: 'php',
 title: 'Entity, Repository i QueryBuilder',
 code: `#[ORM\\Entity(repositoryClass: ProductRepository::class)]
#[ORM\\Table(name: 'products')]
class Product
{
 #[ORM\\Id, ORM\\GeneratedValue, ORM\\Column]
 private ?int $id = null;

 #[ORM\\Column(length: 200)]
 private string $name;

 #[ORM\\Column(type: 'decimal', precision: 10, scale: 2)]
 private string $price;

 #[ORM\\ManyToOne(targetEntity: Category::class)]
 #[ORM\\JoinColumn(nullable: false)]
 private Category $category;
}

// ProductRepository.php
class ProductRepository extends ServiceEntityRepository
{
 public function findActiveByCategory(int $categoryId): array
 {
 return $this->createQueryBuilder('p')
 ->andWhere('p.category = :catId')
 ->andWhere('p.deletedAt IS NULL')
 ->setParameter('catId', $categoryId)
 ->orderBy('p.name', 'ASC')
 ->getQuery()
 ->getResult();
 }
}`,
 },
 ],
 links: [
 {
 label: 'Doctrine ORM',
 url: 'https://www.doctrine-project.org/projects/doctrine-orm/en/latest/index.html',
 },
 ],
 table: {
 headers: ['Koncept', 'Sequelize', 'Doctrine'],
 rows: [
 ['Model/Entity', 'Post extends Model', 'Product class + attributes'],
 ['Migracije', 'sequelize-cli', 'doctrine:migrations'],
 ['Eager load', 'include: [User]', 'JOIN u DQL / fetch EAGER'],
 ['Transakcija', 'sequelize.transaction()', '$em->transactional()'],
 ['Repository', 'Custom class', 'ServiceEntityRepository'],
 ],
 },
 },
 ],
 quiz: [
 {
 question: 'Zašto Repository wrapper oko Sequelize?',
 options: [
 'Brži SQL',
 'Service ne zavisi direktno od ORM API-ja',
 'Zamena za Controller',
 'Samo za PHP',
 ],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'redis',
 track: 'developer',
 title: 'Redis i keš',
 outcome:
 'Implementiraš cache-aside za GET, TTL, invalidation i znaš kada NE koristiti Redis.',
 difficulty: 'intermediate',
 whyMatters: [
 'Smanjuje DB load i latency — samo kad ima measured need.',
 'Keš bez invalidation = stale data bug.',
 'Redis i za session, rate limit, queue.',
 ],
 sections: [
 {
 id: 'cache-aside',
 title: 'Cache-aside pattern',
 paragraphs: [
 'Cache-aside (lazy loading) je najčešći caching pattern u API-jima. Aplikacija je odgovorna za čitanje i pisanje keša — Redis ne zna ništa o tvojoj business logici. Pattern: pročitaj keš → ako hit, vrati → ako miss, čitaj DB → upiši u keš sa TTL → vrati.',
 'TTL (Time To Live) definiše koliko dugo keširana vrednost važi. `EX 300` = 5 minuta. Posle isteka, key se automatski briše — sledeći request ide u DB. Izbor TTL-a zavisi od podatka: user profil 5-15 min, config 1h, static content 24h. Prekratak TTL = često DB hit; predugačak = stale data.',
 'Cache key naming je konvencija: `user:123`, `posts:list:page:2`, `product:sku:ABC`. Prefiks po tipu entiteta, ID na kraju. U projektima, dokumentuj key schema u README ili CACHE_KEYS.md — debug bez toga je noćna mora.',
 'Invalidation na write je kritična: kada UPDATE usera uspe, obriši `user:123` iz Redis-a (`DEL user:123`). Ako zaboraviš, klijent vidi staru verziju profila 5 minuta — bug koji je težak za reproduce jer „ponekad radi". Write-through (ažuriraj keš i DB istovremeno) je alternativa, ali cache-aside + invalidation je jednostavniji default.',
 'Šta keširati: GET endpoint-i sa čestim read-om i retkim write-om. User profil, product catalog, config. Šta NE keširati na početku: auth token validacija (koristi JWT verify), real-time inventory, finansijski saldo. Keširaj tek kad profiling pokaže bottleneck.',
 'Serializacija: JSON je default (`JSON.stringify` / `JSON.parse`). Pazljivo sa Date objektima — serializuju se u string, deserializacija vraća string ne Date. U stefdev TypeScript kodu, eksplicitno parsiraj datume posle cache hit-a ili koristi ISO string konvenciju.',
 'Redis u našem stack-u služi i za: session storage, rate limiting (sliding window counter), job queue (Bull/BullMQ), pub/sub za real-time. Cache-aside je samo jedan use case — ali najčešći za API latency.',
'Cache stampede nastaje kada popularan key istekne i stotine zahteva istovremeno odu u bazu. Ublaži ga kratkim distributed lock-om, random jitter-om na TTL ili stale-while-revalidate pristupom. Lock mora imati expiry da kvar workera ne zaključa key zauvek.',
 ],
 code: [
 {
 language: 'typescript',
 title: 'GET /users/:id cache-aside — pattern',
 code: `import Redis from 'ioredis'
const redis = new Redis(process.env.REDIS_URL)
const TTL_SECONDS = 300

async function getUserById(id: number) {
 const cacheKey = \`user:\${id}\`
 const cached = await redis.get(cacheKey)
 if (cached) {
 return JSON.parse(cached) as UserDto
 }
 const user = await userRepo.findById(id)
 if (!user) return null
 await redis.set(cacheKey, JSON.stringify(user), 'EX', TTL_SECONDS)
 return user
}

async function updateUser(id: number, data: Partial<User>) {
 const user = await userRepo.update(id, data)
 await redis.del(\`user:\${id}\`) // invalidacija — obavezno!
 return user
}

// Batch invalidation za related keys
async function deleteUser(id: number) {
 await userRepo.delete(id)
 await redis.del(\`user:\${id}\`, \`user:\${id}:posts\`)
}`,
 },
 ],
 mermaid: `flowchart TD
 A[GET user:id] --> B{Redis GET?}
 B -->|hit| C[Return cached]
 B -->|miss| D[DB query]
 D --> E[SET Redis TTL]
 E --> F[Return user]
 G[UPDATE user] --> H[DB write]
 H --> I[DEL cache key]`,
 table: {
 headers: ['Korak', 'Akcija', 'Napomena'],
 rows: [
 ['1', 'GET cache key', 'Miss → nastavi'],
 ['2', 'DB query', 'Samo na miss'],
 ['3', 'SET sa TTL', 'JSON serialize'],
 ['4', 'Return', 'Isti DTO format'],
 ['Write', 'DEL key', 'Posle svakog UPDATE/DELETE'],
 ],
 },
 callouts: [
 {
 type: 'warning',
 title: 'Stale data bez invalidation',
 content:
 'Najčešći Redis bug u početničkom kodu: keš na read, zaboravljen DEL na write. Uvek paruj GET cache sa write invalidation.',
 },
 ],
 },
 {
 id: 'when-not',
 title: 'Kada NE Redis',
 paragraphs: [
 'Redis nije free performance boost — dodaje infrastrukturnu kompleksnost, novi failure point i debug težinu. U praksi: meri prvo, keširaj drugo. Ne dodaj Redis na dan 1 greenfield projekta „jer je best practice".',
 'Mali projekat sa <1000 DAU i jednostavnim CRUD-om: MySQL sa dobrim indeksima je dovoljan. Latency od 50ms na DB query je prihvatljivo za MVP. Redis setup, monitoring, connection pooling i invalidation logika koštaju developer vreme koje je bolje uloženo u feature-e.',
 'Keš komplikuje debug: korisnik prijavljuje „vidim staru verziju" — da li je browser cache, CDN, Redis, ili DB? Svaki sloj keša dodaje „možda je stale" u incident triage. Dok ne razumeš osnovni flow bez keša, ne dodavaj keš.',
 'Kada Redis IMA smisla: measured DB bottleneck (slow query log, APM pokazuje 80% vremena u DB), read:write ratio >10:1, isti podatak se čita hiljade puta u minuti (hot product, user session), ili ti treba distributed lock / rate limit / queue.',
 'Alternativa pre Redis-a: query optimizacija (indeks, EXPLAIN), connection pooling, read replica za report-e, pagination umesto „load all". Često jedan composite index reši problem za koji si planirao Redis cluster.',
 'U stefdev staging-u, Redis je dostupan za projekte koji ga zahtevaju — ali PR mora dokumentovati: koji key-evi, TTL, invalidation strategija, i šta se dešava kad Redis padne (fallback na DB — cache-aside to podržava prirodno).',
 'Anti-pattern: keširati sve endpoint-e „preventivno". To povećava memory usage, komplikuje invalidation i maskira loše query-je. Keširaj ciljano jedan spor endpoint posle merenja — ne ceo API odjednom.',
'Definiši ponašanje pri partial failure-u: timeout prema Redis-u mora biti kratak, greška se loguje kao warning, a read pada nazad na DB. Ipak zaštiti DB circuit breaker-om ili limitom konkurencije, jer Redis outage može odjednom pretvoriti svaki cache hit u database query.',
 ],
 links: [
 { label: 'Redis docs', url: 'https://redis.io/docs/' },
 { label: 'Redis University', url: 'https://university.redis.com/' },
 ],
 callouts: [
 {
 type: 'company-rule',
 title: 'Measure before cache',
 content:
 'U PR template-u, Redis dodatak zahteva: koji endpoint, baseline latency, očekivano poboljšanje, invalidation plan. Bez merenja — request changes.',
 },
 {
 type: 'tip',
 title: 'Graceful degradation',
 content:
 'Ako Redis nije dostupan, cache-aside fallback na DB — wrap redis.get u try/catch, log warning, nastavi bez keša. Aplikacija radi, samo sporije.',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Šta posle UPDATE usera?',
 options: [
 'Ništa',
 'Invalidiraj ili ažuriraj keš key',
 'Obriši celu DB',
 'Samo povećaj TTL',
 ],
 correctIndex: 1,
 },
 {
 question: 'Cache-aside prvi korak?',
 options: ['INSERT DB', 'Pročitaj keš', 'DELETE Redis', 'RESTART server'],
 correctIndex: 1,
 },
 ],
 },
 {
 slug: 'mongodb',
 track: 'developer',
 title: 'MongoDB',
 outcome:
 'Razumeš document model i kada Mongo vs MySQL — ne default za sve.',
 difficulty: 'intermediate',
 whyMatters: [
 'Document DB za fleksibilne/nested strukture — ne zamena za sve relacije.',
 'Kompanija: MySQL default; Mongo po use case-u.',
 'Schema design u Mongo i dalje važi.',
 ],
 sections: [
 {
 id: 'document-model',
 title: 'Document model',
 paragraphs: [
 'MongoDB je document-oriented NoSQL baza — podaci se čuvaju kao BSON dokumenti (JSON-like) u kolekcijama. Nema rigidne šeme kao MySQL — ali to NE znači „bez šeme". U projektima, Mongo se koristi selektivno, ne kao default zamena za MySQL.',
 'Kolekcija ≈ tabela. Dokument ≈ red, ali sa nested objektima i nizovima unutra. `events` kolekcija može imati dokument sa `metadata: { source, ip, payload }` bez ALTER TABLE — nested struktura je prirodna.',
 'Embedded vs reference je ključna odluka u Mongo schema design-u. Embed: podaci se uvek čitaju zajedno, ne deljeni između dokumenata, mala do srednja veličina. Primer: `address` unutar `user` dokumenta. Reference: veliki ili shared entiteti, podaci se često menjaju nezavisno. Primer: `userId: ObjectId` koji pokazuje na `users` kolekciju.',
 'Pravilo palca: embed ako je 1:1 ili 1:few i uvek čitaš zajedno; reference ako je 1:many sa velikim nizom ili many-to-many. AI voli da embed-uje sve — dokument od 5MB sa 10.000 nested komentara je anti-pattern.',
 'Indeksi u MongoDB rade slično kao MySQL — na polja koja query-uješ. `db.events.createIndex({ occurredAt: -1 })` za sort po datumu. Compound index za `{ userId: 1, occurredAt: -1 }`. Bez indeksa, `find()` radi collection scan.',
 'Mongoose je ODM (Object Document Mapper) za Node — ekvivalent Sequelize za Mongo. Schema definiše strukturu, validaciju, middleware. Čak i sa Mongoose, definiši schema — „schemaless" Mongo u produkciji je haos.',
 'Transakcije postoje od MongoDB 4.0 (multi-document ACID), ali nisu primary use case. Za stroge transakcije i kompleksne relacije, MySQL ostaje uobičajeni izbor. Mongo shine za append-only logove, event stream, content sa varijabilnom strukturom.',
'Mongo dokument ima limit od 16 MB, a neograničeni nizovi rastu bez jasne granice. Komentare, audit događaje i istoriju statusa zato često izdvoji u kolekciju sa referencom i indeksom, umesto da zauvek `$push`-uješ u parent dokument.',
 ],
 code: [
 {
 language: 'javascript',
 title: 'Mongoose — event log primer',
 code: `import mongoose from 'mongoose'

const eventSchema = new mongoose.Schema({
 name: { type: String, required: true, index: true },
 userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
 occurredAt: { type: Date, default: Date.now, index: true },
 metadata: {
 source: String,
 ip: String,
 userAgent: String,
 payload: mongoose.Schema.Types.Mixed,
 },
}, { timestamps: true })

// Compound index za query: events po useru, sort po datumu
eventSchema.index({ userId: 1, occurredAt: -1 })

const Event = mongoose.model('Event', eventSchema)

await Event.create({
 name: 'user.signup_completed',
 userId: new mongoose.Types.ObjectId('...'),
 metadata: { source: 'web', ip: '10.0.0.1' },
})`,
 },
 ],
 callouts: [
 {
 type: 'ai-trap',
 title: 'Česta AI greška',
 content:
 'AI predlaže Mongo za svaki projekat „jer je fleksibilniji". default je MySQL — Mongo samo sa jasnim use case-om u spec-u.',
 },
 ],
 },
 {
 id: 'vs-mysql',
 title: 'Mongo vs MySQL',
 paragraphs: [
 'Izbor baze u projektu nije religija — to je engineering odluka bazirana na data modelu, consistency zahtevima i timskom iskustvu. MySQL je default za greenfield API sa relacijama, transakcijama i poznatim Sequelize/Doctrine workflow-om.',
 'MySQL dominira kada: imaš jasne relacije (users → posts → comments), trebaš ACID transakcije (payment + inventory + order), JOIN-ovi su česti, šema je stabilna. 90% stefdev backend projekata pada u ovu kategoriju.',
 'MongoDB ima smisla kada: struktura varira po dokumentu (različiti event tipovi sa različitim poljima), nested data se uvek čita zajedno, write pattern je append-heavy (log, analytics), horizontal scaling po shard-u je planiran od starta.',
 'Hybrid pristup je validan: MySQL za core domain (users, orders, billing), Mongo za event log ili analytics buffer. Dva data store-a = više operativne kompleksnosti — opravdaj u architecture doc-u pre implementacije.',
 'MySQL JSON kolone (od 5.7) pokrivaju deo Mongo use case-a: fleksibilno `metadata JSON` polje u relacijskoj tabeli. Za mali nested payload, MySQL JSON + indeks je često jednostavniji od uvodenja Mongo instance.',
 'Migracija sa MySQL na Mongo (ili obrnuto) je skupa — izbor na startu je važan. U stefdev discovery fazi, dev učestvuje u odluci: „Da li data model zahteva document DB?" Ako niko ne može artikulisati zašto Mongo — koristi MySQL.',
 'Bez obzira na bazu, isti principi važe: indeksi, merenje performansi, migracije verzionirane u git-u, Repository pattern. Mongo bez schema design-a i indeksa je isto spor kao MySQL bez indeksa.',
'Odluku zapiši kao architecture decision record: očekivani query pattern-i, consistency zahtev, volumen, backup/restore i ko operativno održava bazu. „Mongo je fleksibilan" nije kriterijum; merljiva potreba za varijabilnim dokumentima i način njihovog indeksiranja jeste.',
 ],
 table: {
 headers: ['Kriterij', 'MySQL (uobičajeni izbor)', 'MongoDB'],
 rows: [
 ['Relacije, JOIN', 'Odlično', 'Manual reference / $lookup'],
 ['ACID transakcije', 'Native, često', 'Multi-doc od 4.0, nije primary'],
 ['Nested/fleksibilni docs', 'JSON kolone OK', 'Prirodno'],
 ['Schema evolucija', 'Migracije', 'Fleksibilnije, ali planiraj'],
 ['Analytics event log', 'OK sa JSON', 'Često dobar fit'],
 ['Timsko iskustvo', 'Visoko', 'Po projektu'],
 ['ORM/ODM', 'Sequelize, Doctrine', 'Mongoose'],
 ],
 },
 links: [
 { label: 'MongoDB University', url: 'https://learn.mongodb.com/' },
 ],
 callouts: [
 {
 type: 'company-rule',
 title: 'Default je MySQL',
 content:
 'Novi stefdev backend projekat koristi MySQL osim ako PRODUCT_SPEC eksplicitno dokumentuje zašto Mongo (data model, scale, query pattern).',
 },
 ],
 },
 ],
 quiz: [
 {
 question: 'Default baza u kompaniji?',
 options: ['MongoDB', 'MySQL', 'Redis', 'SQLite'],
 correctIndex: 1,
 },
 ],
 },
]
