import type { Lesson } from '../../types/lesson'

export const symfonyLesson: Lesson = {
 slug: 'php-symfony',
 track: 'developer',
 title: 'PHP i Symfony',
 outcome:
 'Razumeš Symfony layered arhitekturu, Doctrine ORM, YAML konfiguraciju, migracije i tok od HTTP zahteva do baze.',
 difficulty: 'intermediate',
 whyMatters: [
 'Symfony je enterprise PHP stack za klijentske projekte ovde.',
 'Ista layered logika kao Express — Controller → Service → Repository.',
 'Doctrine ORM + migracije su standard za perzistentnost podataka.',
 ],
 sections: [
 {
 id: 'what-is-symfony',
 title: 'Šta je Symfony i zašto ga koristimo',
 paragraphs: [
 'Symfony je PHP framework za web aplikacije i API-je. Nije samo „još jedan MVC framework“ — to je kolekcija komponenti (HTTP, Routing, Validator, Serializer, Security, Messenger...) koje se mogu koristiti i van full framework-a. ovde Symfony koristimo za klijentske PHP projekte gde je stack već Symfony ili gde klijent traži PHP backend.',
 'Symfony se razlikuje od „plain PHP“ gde sve živi u jednom `index.php` fajlu. Framework daje strukturu, dependency injection (DI), routing, ORM integraciju i konzistentan način organizacije koda. To je kritično kada više developera radi na istom projektu — svi znaju gde ide business logic, gde ide DB query, gde ide HTTP handling.',
 'Paralela sa Node/Express stack-om ovde: Express Controller ≈ Symfony Controller, Express Service layer ≈ Symfony Service, Sequelize/Repository ≈ Doctrine Repository + Entity. Ako razumeš layered arhitekturu na jednom stack-u, drugi je samo druga sintaksa.',
 'Symfony koristi PHP 8.1+ sa modernim features: attributes za routing, constructor property promotion, readonly properties. Ne pišeš legacy PHP 5 stil — koristiš type hints, return types i strict types gde je moguće.',
 'Ključni koncept koji moraš razumeti pre koda: **Symfony je request-driven**. Svaki HTTP zahtev ulazi u `public/index.php`, prolazi kroz kernel, routing pronalazi controller, controller poziva servise, servisi koriste repozitorije, repozitoriji koriste Doctrine, response se vraća nazad. Ceo lanac je predvidljiv.',
'Framework je modularan: projekat može koristiti Security i Validator bez Twig-a, ili Messenger bez server-rendered stranica. `composer.json` i `config/bundles.php` pokazuju koje su komponente stvarno aktivne; ne pretpostavljaj da svaki Symfony projekat ima isti skup bundle-ova.',
'Najbrži način učenja konkretnog projekta je da pratiš jedan postojeći feature vertikalno: Route → Controller → DTO → Service → Repository → Entity → migration → test. Kopiraj obrazac i terminologiju projekta, ali proveri da li je postojeći kod namerna konvencija ili nasleđeni kompromis.',
 ],
 links: [
 { label: 'Symfony docs', url: 'https://symfony.com/doc/current/index.html' },
 { label: 'SymfonyCasts', url: 'https://symfonycasts.com/' },
 ],
 },
 {
 id: 'project-structure',
 title: 'Struktura Symfony projekta — šta je gde',
 paragraphs: [
 'Kad otvoriš Symfony projekat, ne gubi se u folderima — svaki ima jasnu ulogu. `public/` je jedini folder koji web server direktno servira. `public/index.php` je entry point — svaki zahtev počinje tu. Nikad stavi business logic u `public/`.',
 '`src/` je tvoj aplikacioni kod. Ovde žive Controller, Service, Entity, Repository klase. Namespace je obično `App\\` mapiran na `src/`. Symfony autoloading (Composer PSR-4) automatski učitava klase iz ovog foldera.',
 '`config/` drži YAML (ili PHP) konfiguraciju. Ovde definišeš servise, Doctrine konekciju, routing import, security, mailer, cache. **YAML konfiguracija je centralna u Symfony-u** — mnogo stvari ne pišeš u kodu direktno već u `config/packages/` i `config/services.yaml`.',
 '`migrations/` čuva Doctrine migration fajlove — verzionisane promene šeme baze. Svaka migracija je PHP klasa koja opisuje `up()` (primeni promenu) i `down()` (vrati promenu). Migracije se pokreću iz terminala, ne ručno u MySQL.',
 '`templates/` koristi Twig za HTML (ako imaš server-rendered stranice). Za pure API projekte često je prazan ili minimalan — JSON response ne treba Twig.',
 '`var/` je cache i logovi — generiše se automatski. `vendor/` je Composer dependencies — ne edituješ, ne commituješ osim lock file-a. `.env` i `.env.local` drže secrets lokalno; `.env` može imati default vrednosti bez tajnih podataka.',
'`tests/` prati strukturu aplikacije i razdvaja unit od integration testova, dok `src/Message/` i `src/MessageHandler/` postoje kada projekat koristi Messenger. Pre dodavanja novog foldera pogledaj postojeću organizaciju i Composer autoload pravila; konzistentan projekat je lakši za navigaciju od „idealne" strukture koja postoji samo u jednom feature-u.',
 ],
 table: {
 headers: ['Folder / fajl', 'Uloga', 'Da li edituješ?'],
 rows: [
 ['public/index.php', 'HTTP entry point', 'Retko — bootstrap'],
 ['src/Controller/', 'HTTP adapter — thin', 'Da — svaki endpoint'],
 ['src/Service/', 'Business logic', 'Da — core logika'],
 ['src/Entity/', 'Doctrine ORM mapiranje tabele', 'Da — DB model'],
 ['src/Repository/', 'Data access queries', 'Da — custom queries'],
 ['config/packages/', 'Bundle konfiguracija (YAML)', 'Da — doctrine, security...'],
 ['config/services.yaml', 'DI i autowiring', 'Da — custom servisi'],
 ['migrations/', 'DB schema verzije', 'Generišeš + edituješ'],
 ['.env.local', 'Lokalni secrets', 'Da — lokalno, ne u git'],
 ],
 },
 callouts: [
 {
 type: 'company-rule',
 title: 'Nikad u public/',
 content:
 'Business logic, SQL, ili Entity klase ne idu u public/. Samo index.php i statički asset-i (ako ih ima).',
 },
 ],
 },
 {
 id: 'controllers',
 title: 'Controller — šta je i šta NE radi',
 paragraphs: [
 'Controller je **thin HTTP adapter**. Njegova jedina odgovornost: primiti HTTP zahtev, izvući parametre (route params, query, body), pozvati odgovarajući Service, i vratiti HTTP response (JSON, status kod, headers). Controller NE sadrži business rules, NE piše SQL, NE validira kompleksnu logiku — to ide u Service.',
 'U modernom Symfony-u (6+) routing se definiše PHP attributes na controller metodi, ne u odvojenom routes.yaml fajlu (mada yaml routing i dalje postoji za legacy ili centralizovane rute). Primer: `#[Route("/api/products/{id}", methods: ["GET"])]` na metodi `show(int $id)`.',
 'Dependency Injection: Controller ne kreira Service sa `new ProductService()` — Symfony injektuje servis u constructor. `public function __construct(private ProductService $productService) {}` — framework zna da treba instancu ProductService-a i automatski je prosleđuje. To omogućava testiranje (mock service u testu).',
 'Controller metoda tipično: (1) parsira input — `$request->getContent()` za JSON body, route param `$id` direktno u argument, (2) poziva service — `$this->productService->getById($id)`, (3) mapira rezultat na response — `new JsonResponse($data, 200)` ili `new JsonResponse(["error" => "Not found"], 404).',
 'Fat controller anti-pattern: AI često generuje controller sa 80 linija — validacija, bcrypt, Doctrine query, email slanje, sve u jednoj metodi. **To ne prolazi review ovde.** Refaktoriši odmah: izvuci logiku u Service, query u Repository.',
 'Za API projekte controller vraća `JsonResponse`. Ne vraćaj Doctrine Entity direktno ako Entity ima lazy relations — Symfony Serializer može triggerovati N+1 query ili leak-ovati polja koja ne želiš u JSON-u (npr. internal flags). Koristi DTO/array iz Service-a.',
'HTTP detalje obradi na granici: content negotiation, status, `Location` i cache headers pripadaju Controller-u, dok domain rezultat ostaje nezavisan od protokola. Exception subscriber može centralizovati isti error contract, pa controller ne ponavlja `try/catch` za svaku rutu.',
'Routing attribute treba da izrazi ceo HTTP contract koji pripada ruti: path, dozvoljene metode, stabilno ime i requirements za parametre. Class-level prefix poput `#[Route(\'/api/v1/products\')]` uklanja ponavljanje, dok `requirements: [\'id\' => \'\\d+\']` sprečava da generički `{id}` proguta specifičnu rutu kao `/featured`.',
'Ulazni payload mapiraj u Request DTO, a izlazni domain rezultat u Response DTO pre `JsonResponse`. Controller tako ne prosleđuje proizvoljan array kroz slojeve niti serializuje Entity; vidi se tačno koja polja klijent sme poslati i koja sme dobiti, uključujući format datuma i novca.',
'Fat controller prepoznaješ po orchestration detaljima: `EntityManager`, password hasher, mailer i tri repozitorijuma u istoj metodi. Dobar refactor ostavlja controlleru mapiranje Request-a i statusa, Service-u transakciju i pravila, a exception subscriber-u prevod `ValidationException`/`ConflictException`/neočekivane greške u 422/409/500 bez curenja stack trace-a.',
 ],
 code: [
 {
 language: 'php',
 title: 'Thin Controller — dobar primer',
 code: `namespace App\\Controller;

use App\\Service\\ProductService;
use Symfony\\Component\\HttpFoundation\\JsonResponse;
use Symfony\\Component\\HttpFoundation\\Request;
use Symfony\\Component\\Routing\\Attribute\\Route;

#[Route('/api/products')]
class ProductController
{
 public function __construct(private ProductService $productService) {}

 #[Route('/{id}', methods: ['GET'])]
 public function show(int $id): JsonResponse
 {
 $product = $this->productService->getById($id);
 if (!$product) {
 return new JsonResponse(['error' => 'Not found'], 404);
 }
 return new JsonResponse($product);
 }

 #[Route('', methods: ['POST'])]
 public function create(Request $request): JsonResponse
 {
 $data = json_decode($request->getContent(), true) ?? [];
 $product = $this->productService->create($data);
 return new JsonResponse($product, 201);
 }
}`,
 },
 ],
 callouts: [
 {
 type: 'ai-trap',
 title: 'Fat controller od AI-a',
 content:
 'Cursor/AI često stavi `$this->entityManager->persist()` direktno u controller. Premesti u Repository + Service pre PR-a.',
 },
 ],
 },
 {
 id: 'services',
 title: 'Service sloj — business logic',
 paragraphs: [
 'Service klasa drži **business logic** — pravila koja definišu kako aplikacija radi, nezavisno od HTTP-a. Isti ProductService možeš pozvati iz Controller-a (API), iz Console Command-a (cron job), ili iz EventListener-a (reakcija na događaj). Zato logika ne živi u controller-u.',
 'Service tipično: validira business rules (email unique, inventory dostupan, user ima permission), koordinira više repozitorijuma, pokreće transakcije, mapira Entity u DTO za response, baca domain exceptions (NotFoundException, ConflictException) koje controller ili exception listener mapira na HTTP status.',
 'Symfony automatski registruje klase iz `src/` kao servise (autoconfigure + autowire u services.yaml). Ako klasa ima samo jedan constructor sa type-hinted argumentima, framework zna kako je instancirati. Custom servisi van `src/` moraju eksplicitno u services.yaml.',
 'Service NE zna za HTTP — nema `Request`, nema `JsonResponse`, nema status kodove. Service vraća podatke (array, DTO object, Entity) ili baca exception. HTTP mapiranje je posao controller-a ili exception listener-a.',
 'Transakcije: ako operacija zahteva više DB write-a (kreiraj order + smanji inventory + log audit), Service obavija to u jednoj transakciji. Doctrine EntityManager `flush()` u try/catch — rollback na grešku. Ne radi partial commit.',
 'Testabilnost: Service sa injektovanim Repository-om je lako mock-ovati u unit testu. Fat controller sa inline Doctrine query je skoro nemoguće testirati bez full HTTP stack-a.',
'Service metoda treba da predstavlja poslovnu operaciju, ne CRUD tehnički korak: `placeOrder()` govori više od niza `create()` i `update()` poziva. U njoj čuvaj invariant-e i orchestration, a spore ili nepouzdane side effect-e nakon commit-a šalji kroz Messenger ili outbox.',
 ],
 code: [
 {
 language: 'php',
 title: 'ProductService — business logic',
 code: `namespace App\\Service;

use App\\Repository\\ProductRepository;
use App\\Exception\\NotFoundException;
use App\\Exception\\ConflictException;

class ProductService
{
 public function __construct(private ProductRepository $repo) {}

 public function getById(int $id): ?array
 {
 $entity = $this->repo->find($id);
 return $entity ? $this->toDto($entity) : null;
 }

 public function create(array $data): array
 {
 if (empty($data['name'])) {
 throw new \\InvalidArgumentException('Name required');
 }
 if ($this->repo->findByName($data['name'])) {
 throw new ConflictException('Product name already exists');
 }
 $entity = $this->repo->create($data);
 return $this->toDto($entity);
 }

 private function toDto(object $entity): array
 {
 return [
 'id' => $entity->getId(),
 'name' => $entity->getName(),
 'price' => $entity->getPrice(),
 ];
 }
}`,
 },
 ],
 },
 {
 id: 'repository',
 title: 'Repository — data access sloj',
 paragraphs: [
 'Repository je **jedino mesto gde pišeš Doctrine queries** u dobro organizovanom Symfony projektu. Controller i Service ne pozivaju `$entityManager->getRepository()` sa raw DQL svuda — imaju dedicated Repository klasu po Entity-u.',
 'Symfony + Doctrine generišu osnovni Repository automatski: `ProductRepository extends ServiceEntityRepository` sa `find()`, `findOneBy()`, `findAll()`. Za custom queries dodaješ metode: `findByName()`, `findActiveWithPagination()`, `findByCategoryAndPriceRange()`.',
 'Repository metode vraćaju Entity objekte ili kolekcije Entity-a. Mapiranje Entity → DTO/array je posao Service-a, ne Repository-a. Repository ne zna za API format — samo za DB.',
 'QueryBuilder vs DQL: za kompleksne queries koristi `$this->createQueryBuilder("p")` — type-safe, čitljiv. Raw SQL samo kad QueryBuilder ne može (retko) ili za performance-critical report query sa eksplicitnim index hint-om.',
 'N+1 problem: ako učitavaš listu Product-a i u loop-u pristupaš `$product->getCategory()->getName()`, Doctrine lazy-load-uje category za svaki product = N+1 query. Rešenje: JOIN u Repository query-u ili eager fetch u Entity mapping-u.',
 'Repository ne commituje transakcije eksplicitno u svakoj metodi — obično `persist()` + `flush()` na kraju operacije, ili Service upravlja transakcijom na višem nivou.',
'Repository API treba da izražava nameru i granice podataka: `findVisibleForTenant()` je bezbedniji od prosleđivanja proizvoljnog criteria niza iz Controller-a. Za list endpoint vrati paginator ili poseban result objekat kako bi count, limit i stabilan sort bili deo jednog ugovora.',
 ],
 code: [
 {
 language: 'php',
 title: 'ProductRepository — custom queries',
 code: `namespace App\\Repository;

use App\\Entity\\Product;
use Doctrine\\Bundle\\DoctrineBundle\\Repository\\ServiceEntityRepository;
use Doctrine\\Persistence\\ManagerRegistry;

class ProductRepository extends ServiceEntityRepository
{
 public function __construct(ManagerRegistry $registry)
 {
 parent::__construct($registry, Product::class);
 }

 public function findByName(string $name): ?Product
 {
 return $this->findOneBy(['name' => $name]);
 }

 public function findActivePaginated(int $page, int $limit): array
 {
 return $this->createQueryBuilder('p')
 ->where('p.active = :active')
 ->setParameter('active', true)
 ->setFirstResult(($page - 1) * $limit)
 ->setMaxResults($limit)
 ->orderBy('p.createdAt', 'DESC')
 ->getQuery()
 ->getResult();
 }

 public function create(array $data): Product
 {
 $product = new Product();
 $product->setName($data['name']);
 $product->setPrice($data['price']);
 $this->getEntityManager()->persist($product);
 $this->getEntityManager()->flush();
 return $product;
 }
}`,
 },
 ],
 },
 {
 id: 'entity-doctrine',
 title: 'Entity i Doctrine ORM — mapiranje tabele',
 paragraphs: [
 'Entity je PHP klasa koja **mapira tabelu u bazi**. Jedna Entity klasa ≈ jedna tabela. Svako polje u klasi (property) mapira se na kolonu. Doctrine ORM čita metadata iz PHP attributes (ili yaml/xml mapping u starijim projektima) i automatski generiše SQL.',
 'Entity ima privatna polja sa getter/setter metodama (ili public readonly u modernom PHP). Doctrine koristi reflection da pristupa poljima. ID kolona: `#[ORM\\Id]`, `#[ORM\\GeneratedValue]`, `#[ORM\\Column(type: \'integer\')]`.',
 'Tipovi kolon: `string`, `integer`, `float`, `boolean`, `datetime`, `text`, `json`. Doctrine zna kako mapirati PHP tip na MySQL tip. `nullable: true` za opciona polja. `length: 255` za varchar.',
 'Relacije: `@ManyToOne` (Product ima jedan Category), `@OneToMany` (Category ima više Product-a), `@ManyToMany` (User ima više Role). Relacije definišu foreign key i lazy/eager loading. **Ne ignoriši relacije** — pogrešno mapirana relacija = broken data ili N+1.',
 'Lifecycle callbacks: `#[ORM\\PrePersist]`, `#[ORM\\PreUpdate]` za automatsko setovanje `createdAt`/`updatedAt`. Alternativa: Doctrine Extensions (Gedmo) ili ručno u Service pre persist.',
 'Entity NE ide direktno u JSON response za API. Entity može imati password hash, internal flags, lazy collections. Serializer može leak-ovati. Service mapira u DTO ili array sa eksplicitnim poljima.',
'Entity štiti sopstvene invariante gde god je to prirodno: konstruktor može zahtevati obavezne vrednosti, a metoda `changePrice()` odbiti negativan iznos. Setter za svako polje ostavlja objekat u nevalidnom stanju; bogatiji domain API smanjuje broj mesta na kojima moraš ponavljati proveru.',
 ],
 code: [
 {
 language: 'php',
 title: 'Product Entity',
 code: `namespace App\\Entity;

use App\\Repository\\ProductRepository;
use Doctrine\\ORM\\Mapping as ORM;

#[ORM\\Entity(repositoryClass: ProductRepository::class)]
#[ORM\\Table(name: 'products')]
class Product
{
 #[ORM\\Id]
 #[ORM\\GeneratedValue]
 #[ORM\\Column(type: 'integer')]
 private ?int $id = null;

 #[ORM\\Column(type: 'string', length: 255)]
 private string $name;

 #[ORM\\Column(type: 'decimal', precision: 10, scale: 2)]
 private string $price;

 #[ORM\\Column(type: 'boolean')]
 private bool $active = true;

 #[ORM\\Column(type: 'datetime_immutable')]
 private \\DateTimeImmutable $createdAt;

 public function getId(): ?int { return $this->id; }
 public function getName(): string { return $this->name; }
 public function setName(string $name): self { $this->name = $name; return $this; }
 public function getPrice(): string { return $this->price; }
 public function setPrice(string $price): self { $this->price = $price; return $this; }
}`,
 },
 ],
 },
 {
 id: 'yaml-config',
 title: 'YAML konfiguracija — services.yaml i packages',
 paragraphs: [
 'Symfony koristi YAML fajlove u `config/` za konfiguraciju koja ne mora biti u PHP kodu. Razumevanje YAML strukture je obavezno — ne možeš samo „pisati klase“ bez znati kako se registruju servisi i kako Doctrine zna za DB konekciju.',
 '`config/services.yaml` je centralni DI fajl. Default Symfony skeleton ima: `App\\:` resource sa `../src/` i `exclude` za Entity, Kernel. To znači: sve klase u src/ (osim exclude) su automatski servisi sa autowiring.',
 'Custom servis van autowire pattern-a: eksplicitno u services.yaml `App\\Service\\EmailService: arguments: $mailer: \'@mailer\'`. Ali u 90% slučajeva autowiring radi — samo type-hint u constructor.',
 '`config/packages/doctrine.yaml` definiše DB konekciju: `url: \'%env(resolve:DATABASE_URL)%\'` — čita iz .env. `mapping` definiše gde su Entity klase. `auto_mapping: true` za App namespace.',
 '`config/packages/framework.yaml` — cache, secret, session. `config/packages/security.yaml` — auth, firewalls, access control. `config/routes.yaml` importuje attribute routing iz Controller foldera.',
 '`.env` fajl: `DATABASE_URL="mysql://user:pass@127.0.0.1:3306/app_db?serverVersion=8.0"`. `.env.local` override-uje lokalno (ne u git). Symfony CLI `php bin/console debug:container` lista sve servise — koristi za debug DI problema.',
'Konfiguraciju proveri kroz `debug:container --env=prod` i `lint:yaml`, jer dev autowiring može sakriti servis koji se drugačije optimizuje pri prod cache warmup-u. Secret vrednosti dolaze iz deployment secret store-a ili Symfony secrets mehanizma, ne iz commit-ovanog YAML-a.',
 ],
 code: [
 {
 language: 'yaml',
 title: 'config/services.yaml (skraćeno)',
 code: `services:
 _defaults:
 autowire: true
 autoconfigure: true

 App\\:
 resource: '../src/'
 exclude:
 - '../src/DependencyInjection/'
 - '../src/Entity/'
 - '../src/Kernel.php'`,
 },
 {
 language: 'yaml',
 title: 'config/packages/doctrine.yaml (skraćeno)',
 code: `doctrine:
 dbal:
 url: '%env(resolve:DATABASE_URL)%'
 orm:
 auto_generate_proxy_classes: true
 mappings:
 App:
 type: attribute
 dir: '%kernel.project_dir%/src/Entity'
 prefix: 'App\\Entity'`,
 },
 ],
 },
 {
 id: 'migrations',
 title: 'Doctrine migracije — verzionisanje šeme baze',
 paragraphs: [
 'Migracije su **verzionisane promene DB šeme** — kao git za strukturu tabele. Nikad ručno menjaš produkcijsku bazu u phpMyAdmin bez migracije. Svaka promena (nova tabela, nova kolona, index, foreign key) ide u migration fajl koji se commit-uje u git i pokreće na svim okruženjima istim redosledom.',
 'Generisanje migracije: nakon promene Entity klase, `php bin/console make:migration` — Doctrine upoređuje trenutnu Entity metadata sa stvarnom DB šemom i generiše PHP klasu u `migrations/` sa `up()` i `down()` metodama.',
 '`up()` primenjuje promenu (CREATE TABLE, ADD COLUMN). `down()` vraća promenu (DROP COLUMN, DROP TABLE) — koristi se za rollback u development-u, retko na produkciji.',
 'Pokretanje: `php bin/console doctrine:migrations:migrate` — primeni sve pending migracije. Na produkciji: backup DB pre migrate. Na CI: migrate kao deo deploy pipeline-a.',
 'Migracija + Entity moraju biti sinhronizovani. Ako dodaš kolonu u Entity ali zaboraviš migraciju, aplikacija puca sa „column not found“. Ako migracija dodaje kolonu ali Entity nema property, Doctrine ne zna za kolonu.',
 'Seed data: migracije su za šemu, ne za test podatke. Seed/fixture ide u Doctrine Fixtures bundle ili ručni SQL script za development. Produkcija nema seed osim ako je eksplicitno potrebno.',
'Velike promene šeme planiraj kao kompatibilan niz: prvo dodaj nullable kolonu, deploy kod koji je puni, izvrši kontrolisan backfill, zatim uvedi NOT NULL i ukloni stari put. Jedna migracija koja zaključava veliku tabelu ili odmah preimenuje korišćenu kolonu može zaustaviti produkciju iako je SQL sintaksno ispravan.',
 ],
 code: [
 {
 language: 'bash',
 title: 'Migration workflow',
 code: `# 1. Promeni Entity (dodaj property + ORM attributes)
# 2. Generiši migraciju
php bin/console make:migration

# 3. Pregledaj generisani fajl u migrations/ — proveri up()/down()
# 4. Primeni lokalno
php bin/console doctrine:migrations:migrate

# 5. Commit Entity + migration fajl zajedno u PR`,
 },
 {
 language: 'php',
 title: 'Primer migration up()',
 code: `public function up(Schema $schema): void
{
 $this->addSql('CREATE TABLE products (
 id INT AUTO_INCREMENT NOT NULL,
 name VARCHAR(255) NOT NULL,
 price NUMERIC(10, 2) NOT NULL,
 active TINYINT(1) NOT NULL,
 created_at DATETIME NOT NULL,
 PRIMARY KEY(id)
 ) DEFAULT CHARACTER SET utf8mb4');
}`,
 },
 ],
 callouts: [
 {
 type: 'warning',
 title: 'Nikad ručno na produkciji',
 content:
 'ALTER TABLE direktno u MySQL na produkciji bez migracije = šema u kodu i šema u bazi se rastavljaju. Uvek migracija + deploy.',
 },
 ],
 },
 {
 id: 'full-flow',
 title: 'Puni tok — od HTTP zahteva do baze',
 paragraphs: [
 'Kad FE pošalje `POST /api/products` sa JSON body `{ "name": "Widget", "price": 19.99 }`, evo šta se dešava korak po korak u Symfony aplikaciji:',
 '1. **public/index.php** prima zahtev, bootuje Symfony kernel. 2. **Router** match-uje URL i metodu na `ProductController::create`. 3. **Controller** parsira JSON iz Request-a, poziva `$this->productService->create($data)`.',
 '4. **ProductService** validira business rules (name required, unique name), poziva `$this->repo->findByName()` — Repository izvršava SELECT. 5. Ako OK, Service poziva `$this->repo->create($data)` — Repository kreira Product Entity, persist, flush — INSERT u MySQL.',
 '6. Service mapira Entity u array DTO, vraća controller-u. 7. Controller wrap-uje u `JsonResponse` sa status 201. 8. Response ide nazad kroz kernel do klijenta.',
 'Greška u toku: Service baca `ConflictException` → Symfony Exception Listener (ili controller catch) mapira na 404/409/422 JSON. Unexpected exception → 500, log sa stack trace server-side, generička poruka klijentu.',
'Na ulazu se istovremeno formira auth kontekst i correlation ID. Controller ne veruje `userId` vrednosti iz body-ja, već prosleđuje identitet iz Security tokena; logovi, Doctrine operacija i eventualna Messenger poruka nose isti correlation ID.',
'Granica transakcije obuhvata samo promene koje baza može atomarno potvrditi. Nakon commit-a šalje se domain event ili outbox zapis; mailer i eksterni payment API ne drže Doctrine transakciju otvorenom. Tako je tok otporan na timeout i može bezbedno da se nastavi.',
 ],
 mermaid: `flowchart TB
 Client[FE / curl] -->|POST JSON| Index[public/index.php]
 Index --> Router[Router]
 Router --> Controller[ProductController::create]
 Controller --> Service[ProductService::create]
 Service --> Repo[ProductRepository]
 Repo --> EM[EntityManager / Doctrine]
 EM --> DB[(MySQL)]
 DB --> EM
 EM --> Repo
 Repo --> Service
 Service --> Controller
 Controller -->|JsonResponse 201| Client`,
 callouts: [
 {
 type: 'task',
 title: 'Zadatak za razumevanje',
 content:
 'Nacrtaj ovaj tok na papiru za Order + OrderItem: gde se proverava inventory, gde se kreira payment record, gde je transakcija, koji sloj šta radi.',
 },
 ],
 },
 {
 id: 'commands-cli',
 title: 'Console Commands — cron i batch posao',
 paragraphs: [
 'Symfony Console (`php bin/console`) je CLI interfejs aplikacije. Command klase u `src/Command/` pokreću posao van HTTP-a: cron job (čisti stale data), batch import, queue worker trigger, maintenance task.',
 'Command koristi iste Service klase kao Controller — business logic je deljen. `SendReminderCommand` poziva `ReminderService::sendDue()` — ista logika kao da je API endpoint, ali bez HTTP response-a.',
 'Registracija: `#[AsCommand(name: \'app:send-reminders\')]` attribute na Command klasi. Pokretanje: `php bin/console app:send-reminders`. Cron na serveru: `0 9 * * * php /path/to/project/bin/console app:send-reminders`.',
 'Command output: `SymfonyStyle` za formatted output u terminalu. Exit code 0 = success, non-zero = error — cron monitoring može alertovati na non-zero.',
'Komanda mora biti idempotentna ako cron, operator ili deploy mogu da je pokrenu više puta. Umesto „obradi sve", koristi status, datum preseka ili unique execution key; za paralelne instance uvedi Lock komponentu kako dva procesa ne bi obradila iste redove.',
'Za velike skupove podataka radi u batch-evima, koristi stabilan cursor i periodično `EntityManager::clear()` da identity map ne raste bez granice. Loguj broj uspešnih, preskočenih i neuspešnih zapisa, a exit code neka odražava da li je rezultat bezbedan za nastavak pipeline-a.',
'Komanda nije zamena za queue kada posao traje dugo ili zahteva retry po stavci. Command može da pronađe due zapise i dispatch-uje male Messenger poruke; worker-i zatim kontrolišu concurrency, retry i failure transport bez jednog višesatnog procesa.',
 ],
 },
 {
 id: 'routing-deep',
 title: 'Routing — YAML, attributes i kako URL pronalazi controller',
 paragraphs: [
 'Routing u Symfony-u je **mapa**: HTTP metoda + URL path → controller metoda. Kada stigne `GET /api/products/42`, router pronalazi koja PHP metoda to obrađuje i koja joj prosleđuje `42` kao `$id`. Bez routing-a, svaki URL bi išao u isti `index.php` handler — chaos.',
 '**PHP attributes (Symfony 6+)** — moderni način: na controller metodi pišeš `#[Route(\'/api/products/{id}\', methods: [\'GET\'])]`. Symfony skenira `src/Controller/` pri cache warmup-u i gradi routing tabelu. Prednost: ruta je pored metode — vidiš URL i handler u istom fajlu.',
 '**YAML routing** — stariji ili centralizovani stil: `config/routes.yaml` ili `config/routes/api.yaml` definiše path, controller class, metodu. Primer: `path: /api/products/{id}`, `controller: App\\Controller\\ProductController::show`, `methods: [GET]`. Koristi se kada želiš sve rute u jednom fajlu ili importuješ bundle rute.',
 'Route **parametri** `{id}` se mapiraju na argument metode. Symfony automatski konvertuje tip: `show(int $id)` — ako `id` nije broj, 404. **Requirements** regex: `#[Route(\'/users/{id}\', requirements: [\'id\' => \'\\d+\'])]` — samo cifre.',
 'Route **name** za generisanje URL-a u Twig ili `UrlGenerator`: `#[Route(\'/api/products/{id}\', name: \'product_show\')]`. U email template-u link ka proizvodu bez hardcoded URL-a.',
 '**Prefix** na controller klasi: `#[Route(\'/api/products\')]` na class + `#[Route(\'/{id}\', methods: [\'GET\'])]` na metodi = pun path `/api/products/{id}`. Organizuje REST resurse bez ponavljanja prefix-a.',
 'Redosled match-ovanja: specifične rute pre generičkih. `/products/me` mora biti registrovana pre `/products/{id}` — inače Symfony misli da je "me" ID parametar.',
 'Import routing fajlovi: `config/routes.yaml` često samo importuje: `controllers: resource: ../src/Controller/ type: attribute`. Jedna linija — sve attribute rute u Controller folderu su aktivne.',
 ],
 code: [
 {
 language: 'yaml',
 title: 'config/routes.yaml — import attribute ruta',
 code: `controllers:
 resource:
 path: ../src/Controller/
 namespace: App\\Controller
 type: attribute

# Opciono: ručna yaml ruta
legacy_health:
 path: /health
 controller: App\\Controller\\HealthController::index
 methods: [GET]`,
 },
 {
 language: 'php',
 title: 'Attribute routing na controller-u',
 code: `#[Route('/api/products')]
class ProductController extends AbstractController
{
 #[Route('', methods: ['GET'])]
 public function list(): JsonResponse { /* ... */ }

 #[Route('/{id}', methods: ['GET'], requirements: ['id' => '\\d+'])]
 public function show(int $id): JsonResponse { /* ... */ }

 #[Route('', methods: ['POST'])]
 public function create(Request $request): JsonResponse { /* ... */ }
}`,
 },
 ],
 table: {
 headers: ['Način', 'Gde definišeš', 'Kada koristiti'],
 rows: [
 ['PHP attributes', 'Na controller metodi', 'Default za API projekte'],
 ['YAML routes', 'config/routes/*.yaml', 'Centralizovane rute, legacy'],
 ['Route name', 'name: product_show', 'Generisanje URL-a'],
 ['Prefix na class', '#[Route(\'/api/v1\')]', 'Verzionisanje API-ja'],
 ],
 },
 },
 {
 id: 'yaml-config-deep',
 title: 'YAML konfiguracija — packages, services, env',
 paragraphs: [
 'Symfony konfiguracija je **uglavnom YAML** (ili PHP config u novijim projektima). Razlog: konfiguracija odvojena od koda — menjaš DB host bez editovanja PHP klase. Cache warmup čita YAML i gradi service container.',
 '`config/packages/` — jedan fajl po bundle-u: `doctrine.yaml`, `framework.yaml`, `security.yaml`, `monolog.yaml`. Bundle = modul (DoctrineBundle, SecurityBundle). Svaki bundle ima default config koji override-uješ u ovom folderu.',
 '`config/services.yaml` — **Dependency Injection** registracija: autowiring, autoconfigure, eksplicitni servisi. Default Symfony 6+: sve klase u `src/` (osim Entity) su automatski servisi — `App\\Service\\ProductService` se injektuje u controller bez ručne registracije.',
 '`config/packages/doctrine.yaml` — DB connection: `url: \'%env(resolve:DATABASE_URL)%\'`. `%env(...)%` čita environment var. `when@dev` / `when@prod` blokovi — različit config po okruženju (logging verbose u dev, strict u prod).',
 '**Parameters** vs **services**: parameters su vrednosti (`app.max_upload_size: 10`), services su klase. U YAML: `parameters:` sekcija i `$maxSize` u constructor injection sa `bind:` ili `@parameter`.',
 '`.env` / `.env.local` — Symfony učitava env var. `DATABASE_URL`, `APP_SECRET`, `MAILER_DSN`. `.env.local` override-uje lokalno, ne u git. `symfony console debug:container` lista sve servise — korisno kada DI ne nađe klasu.',
 'Config cache: na produkciji `bin/console cache:clear --env=prod` posle promene YAML-a. Dev mode često auto-reload. Ne edituj `var/cache/` ručno.',
 'Paralela sa Node: `config/packages/doctrine.yaml` ≈ `src/config/database.ts`. `services.yaml` ≈ ručni DI ili module wiring. `.env` ≈ `.env` + `env.ts` validacija.',
 ],
 code: [
 {
 language: 'yaml',
 title: 'config/packages/doctrine.yaml — tipičan sadržaj',
 code: `doctrine:
 dbal:
 url: '%env(resolve:DATABASE_URL)%'
 charset: utf8mb4
 orm:
 auto_mapping: true
 mappings:
 App:
 type: attribute
 is_bundle: false
 dir: '%kernel.project_dir%/src/Entity'
 prefix: 'App\\Entity'`,
 },
 {
 language: 'yaml',
 title: 'config/services.yaml — autowire default',
 code: `services:
 _defaults:
 autowire: true
 autoconfigure: true

 App\\:
 resource: '../src/'
 exclude:
 - '../src/DependencyInjection/'
 - '../src/Entity/'
 - '../src/Kernel.php'`,
 },
 ],
 callouts: [
 {
 type: 'tip',
 title: 'debug:config',
 content:
 'php bin/console debug:config doctrine — vidi finalni merged config. debug:router — lista sve rute.',
 },
 ],
 },
 {
 id: 'doctrine-commands-deep',
 title: 'Doctrine CLI — make, migrate, schema i ostale komande',
 paragraphs: [
 'Doctrine komande pokrećeš iz root-a projekta: `php bin/console <command>`. `bin/console` je Symfony CLI entry — isti kernel kao HTTP, ali bez web request-a. Zato migracija vidi isti `DATABASE_URL` kao API.',
 '`php bin/console make:entity Product` — Maker bundle generira Entity klasu + opciono Repository. Interaktivno pita za polja i tipove. Generisani fajl edituješ — dodaješ relacije, constraints. Ne skip-uj čitanje generisanog koda.',
 '`php bin/console make:migration` — **diff** trenutne Entity mapiranja vs stvarna DB šema → generiše PHP migration klasu u `migrations/`. Uvek pregledaj generisani `up()` pre commit-a — Maker ponekad predloži drop kolone koje nisi namerio.',
 '`php bin/console doctrine:migrations:migrate` — primeni sve pending migracije na trenutnu DB. Na produkciji deo deploy pipeline-a. **Nikad** ručno ALTER TABLE na prod bez migration fajla u git-u.',
 '`php bin/console doctrine:migrations:status` — koja migracija je primenjena, koja čeka. Kada kolega kaže „migracija ne radi" — prvo status.',
 '`php bin/console doctrine:schema:validate` — proverava da Entity mapping i DB šema se poklapaju. Korisno u CI posle PR-a sa Entity promenom.',
 '`php bin/console doctrine:query:dql "SELECT u FROM App\\Entity\\User u"` — test DQL iz terminala. Za debugging, ne za produkciju logiku.',
 '`php bin/console doctrine:fixtures:load` — učitava test data (ako imaš Fixtures bundle). **Samo dev** — briše i ponovo puni bazu. Nikad na produkciji.',
 'Redosled u PR-u sa novom tabelom: (1) Entity + Repository, (2) `make:migration`, (3) pregled migration fajla, (4) `migrate` lokalno, (5) commit Entity + migration zajedno. BE deploy na staging → `migrate` tamo.',
 ],
 code: [
 {
 language: 'bash',
 title: 'Tipičan workflow — nova tabela',
 code: `# 1. Kreiraj entity (interaktivno ili ručno)
php bin/console make:entity Product

# 2. Generiši migraciju iz diff-a
php bin/console make:migration

# 3. Pregledaj migrations/VersionXXXX.php — up() i down()

# 4. Primeni lokalno
php bin/console doctrine:migrations:migrate

# 5. Proveri šemu
php bin/console doctrine:schema:validate`,
 },
 {
 language: 'bash',
 title: 'Korisne debug komande',
 code: `php bin/console debug:router          # sve rute
php bin/console debug:container ProductService
php bin/console doctrine:migrations:status
php bin/console cache:clear`,
 },
 ],
 table: {
 headers: ['Komanda', 'Šta radi', 'Okruženje'],
 rows: [
 ['make:entity', 'Generiše Entity + Repo', 'dev'],
 ['make:migration', 'Diff → migration fajl', 'dev'],
 ['migrations:migrate', 'Primeni migracije', 'dev/staging/prod'],
 ['schema:validate', 'Entity vs DB check', 'CI/dev'],
 ['fixtures:load', 'Test podaci', 'samo dev'],
 ],
 },
 callouts: [
 {
 type: 'warning',
 title: 'migrate na pogrešnoj bazi',
 content:
 'Proveri DATABASE_URL pre migrate. `.env.local` pokazuje na prod = katastrofa. Koristi različite DB ime za lokalno.',
 },
 ],
 },
 {
 id: 'serializer-validator',
 title: 'Serializer, Validator i Request DTO',
 paragraphs: [
 'Symfony **Validator** proverava input: `#[Assert\\NotBlank]`, `#[Assert\\Email]` na Entity polju ili na posebnom DTO klasi. Controller poziva `$this->validator->validate($dto)` ili koristi `#[MapRequestPayload]` (Symfony 6.3+) za automatsko mapiranje JSON → DTO + validacija.',
 '**Serializer** pretvara objekte u JSON i nazad. `SerializerInterface::serialize($user, \'json\')` — za API response. `deserialize()` za JSON body → DTO. Pažnja: serialize Entity sa lazy relations može triggerovati N+1 — zato Service vraća array/DTO.',
 'Request DTO pattern: klasa `CreateProductDto` sa public typed properties + Assert attributes. Nije Entity — nema DB mapiranja. Controller prima DTO, ne raw array iz `$request->toArray()`. Čistiji od ručnog `$data[\'name\'] ?? null`.',
 'Validation grupe: `#[Assert\\NotBlank(groups: [\'create\'])]` — različita validacija za create vs update. Update koristi `groups: [\'update\']` sa optional poljima.',
 'Mapiranje validation greške na JSON 422: custom listener ili `#[MapRequestPayload]` automatski vraća strukturisane field errors — paralela sa Zod na Express-u.',
 'Ne mešaj Validator sa business rules: „email unique" je Service (provera u DB), ne `#[Assert\\UniqueEntity]` može ali Service orchestration je čitljiviji za kompleksne slučajeve.',
'Nested DTO objekti zahtevaju `#[Assert\\Valid]`, a kolekcije eksplicitna ograničenja veličine i tipa. Validan spoljašnji request nije dovoljan ako jedna order stavka ima negativnu količinu; field path u 422 response-u treba da pokaže tačno `items[2].quantity`.',
 ],
 code: [
 {
 language: 'php',
 title: 'CreateProductDto sa Assert',
 code: `namespace App\\Dto;

use Symfony\\Component\\Validator\\Constraints as Assert;

class CreateProductDto
{
 #[Assert\\NotBlank]
 #[Assert\\Length(max: 255)]
 public string $name;

 #[Assert\\NotBlank]
 #[Assert\\Positive]
 public float $price;
}`,
 },
 ],
 },
 {
 id: 'anti-patterns',
 title: 'Anti-pattern-i koje AI često generiše',
 paragraphs: [
 '**Fat controller** — sve u controller metodi. Fix: izvuci u Service + Repository pre PR-a.',
 '**Entity u JSON response** — lazy load leak, password hash u output. Fix: DTO/array iz Service-a.',
 '**Business logic u Repository** — Repository proverava „da li user može delete“. Fix: authorization u Service ili Security layer.',
 '**Raw SQL u Controller-u** — `$conn->executeQuery()` u HTTP handler-u. Fix: Repository metoda.',
 '**Zaboravljena migracija** — Entity promenjen, DB nije. Fix: make:migration + migrate u istom PR-u.',
 '**Hardcoded credentials** — DB password u kodu. Fix: DATABASE_URL u .env.local, nikad u git.',
'**Flush u petlji** — stotine pojedinačnih transakcija, spor rad i rast memorije. Fix: batch obrada, jedan kontrolisan flush po grupi i `clear()` kada Entity instance više nisu potrebne.',
 ],
 callouts: [
 {
 type: 'company-rule',
 title: 'Symfony — dobar pattern',
 content:
 'Controller thin, Service za logiku, Repository za queries, Entity za mapiranje, migracija za svaku šema promenu, DTO za API response. Review ne prolazi bez ovoga.',
 },
],
},
{
id: 'security-deep',
title: 'Security — firewall, authenticator i voters',
paragraphs: [
'Symfony Security razdvaja authentication od authorization. Firewall određuje kako se zahtev autentifikuje i koji authenticator čita session, JWT ili API token; access control i voters zatim odlučuju da li poznati identitet sme da izvrši konkretnu akciju.',
'`security.yaml` definiše password hasher, user provider, firewalls i redosled `access_control` pravila. Prvo pravilo koje match-uje pobeđuje, zato javni login ide pre opšteg `^/api` pravila koje zahteva autentifikaciju. Posle izmene proveri finalni config i testiraj i anonymous i authenticated put.',
'Password hashing delegiraj `UserPasswordHasherInterface` servisu. Framework čuva algoritam i cost u konfiguraciji i može prepoznati kada hash treba rehash-ovati. Nikad ne poredi plain lozinku niti pravi sopstveni SHA hash.',
'Authenticator validira credential i kreira Passport, ali business pravila poput deaktiviranog tenant-a ili zabranjene operacije ostaju u odgovarajućem policy/service sloju. Login greška treba da bude generična kako ne bi otkrivala da li email postoji.',
'Voter centralizuje odluku tipa `EDIT` nad konkretnim resursom. `supports()` bira atribut i tip objekta, a `voteOnAttribute()` proverava vlasništvo, tenant i role. Controller poziva `denyAccessUnlessGranted`, dok isti voter može koristiti i drugi entry point.',
'Za API sa cookie session-om uključi CSRF zaštitu na mutating forme i pažljivo podesi SameSite, Secure i HttpOnly. Za bearer token proveri expiry, signature i audience, uvedi kratak access token i kontrolisan refresh/revocation tok.',
'Security testovi moraju dokazati granice: bez credential-a 401, autentifikovan korisnik nad tuđim resursom 403, dozvoljen vlasnik 200 i nepostojeći resurs bez curenja podataka. Posebno testiraj redosled access-control pravila i tenant izolaciju.',
],
code: [
{
language: 'php',
title: 'Voter za izmenu proizvoda',
code: `final class ProductVoter extends Voter
{
 protected function supports(string $attribute, mixed $subject): bool
 {
 return $attribute === 'EDIT' && $subject instanceof Product;
 }

 protected function voteOnAttribute(
 string $attribute,
 mixed $subject,
 TokenInterface $token
 ): bool {
 $user = $token->getUser();
 return $user instanceof User
 && $subject->getTenantId() === $user->getTenantId()
 && ($subject->getOwner() === $user || in_array('ROLE_ADMIN', $user->getRoles(), true));
 }
}`,
},
],
callouts: [
{
type: 'warning',
title: 'Default deny',
content: 'Nova API ruta nije javna zato što je izostavljena zaštita. Javni endpoint-i su eksplicitni izuzeci; ostali zahtevaju autentifikaciju i autorizaciju.',
},
],
},
{
id: 'forms-deep',
title: 'Forms — mapiranje, validacija i API granica',
paragraphs: [
'Symfony Form komponenta nije samo HTML generator; ona mapira input na DTO ili Entity, pokreće transformere i Validator, i daje strukturisane greške. Najkorisnija je u server-rendered aplikacijama i admin panelima, dok JSON API često koristi Request DTO i `MapRequestPayload`.',
'Form type opisuje polja, njihove tipove, opcije i `data_class`. Drži presentation izbore u Form klasi, a business pravila u Service-u. Forma može reći da je polje required; ne treba da odlučuje da li korisnik sme menjati cenu drugog tenant-a.',
'`handleRequest()` vezuje HTTP request, ali obradu radi tek kada je forma submitted i valid. Za edit koristi ispravnu metodu i CSRF token, a za partial update jasno definiši da li nedostajuće polje zadržava postojeću vrednost.',
'DTO-backed forma je bezbednija kada Entity ima polja koja klijent ne sme menjati. Eksplicitni `EditProductDto` sprečava mass assignment internal statusa, owner ID-a ili audit vrednosti čak i ako napadač ručno pošalje dodatno polje.',
'Data transformer prevodi presentation vrednost u domain tip, na primer SKU string u Value Object. Transformer treba da bude čist i da daje jasnu form grešku; kompleksan DB lookup i authorization pripadaju Service-u posle validacije.',
'Kolekcije i nested forme zahtevaju `CollectionType`, `entry_type` i pažljivo rukovanje dodavanjem/uklanjanjem child objekata. Doctrine cascade ne znači automatski da je svaka promena dozvoljena; Service proverava ownership i invariant pre flush-a.',
'Test forme proverava submit sa validnim i nevalidnim inputom, transformed data i field-level greške. Functional test zatim dokazuje CSRF, response status i da nedozvoljena polja nisu promenila Entity.',
],
table: {
headers: ['Scenario', 'Preporučeni ulaz', 'Razlog'],
rows: [
['Twig create/edit', 'Symfony Form + DTO', 'Rendering, CSRF, field errors'],
['JSON API', 'Request DTO + Validator', 'Jasan API contract'],
['Kompleksan domain tip', 'Data transformer', 'Kontrolisana konverzija'],
['Authorization', 'Voter/Service', 'Ne pripada formi'],
],
},
},
{
id: 'testing-messenger-deep',
title: 'Testing i Messenger — pouzdani async tokovi',
paragraphs: [
'Symfony test strategija ima više nivoa: plain PHPUnit unit test za Service, `KernelTestCase` za container i Doctrine integraciju, i `WebTestCase` za HTTP contract. Biraj najniži nivo koji pouzdano dokazuje behavior; full kernel nije potreban za čistu domain odluku.',
'Unit test ručno konstruiše Service sa mock Repository-jem i proverava rezultat, exception i izostanak write-a kada invariant padne. Ne bootuj kernel samo da bi testirao `Price::add`; brz test daje precizniji signal.',
'Integration test bootuje test kernel, koristi izolovanu bazu i stvarne mapping-e. Njime hvataš DQL greške, constraint-e, transakcije i serializer konfiguraciju koje mock ne može videti. Fixtures moraju biti male i determinističke.',
'WebTestCase šalje zahtev kroz router, firewall, controller i exception listener. Za novi endpoint pokrij validan zahtev, 422, 401/403 i response koji ne sadrži osetljiva Entity polja. Resetuj bazu između testova da redosled ne utiče na rezultat.',
'Messenger razdvaja dispatch od izvršenja. Service šalje malu immutable poruku sa ID-em i correlation ID-em, transport je čuva, a `#[AsMessageHandler]` worker učitava aktuelno stanje i izvršava jednu odgovornost.',
'Retry je bezbedan samo ako je handler idempotentan. Koristi provider idempotency key, UNIQUE event ID ili eksplicitno stanje obrade; razlikuj privremene exception-e od trajno nevalidne poruke koja treba odmah u failure transport.',
'U test okruženju koristi `in-memory://` transport ili `zenstruck/messenger-test` stil assertion-a da dokažeš da je prava poruka dispatch-ovana bez pokretanja spoljnog servisa. Poseban handler test poziva handler direktno sa fake zavisnostima i proverava retry-safe behavior.',
'Operativno prati queue depth, starost najstarije poruke, retry stopu i failure transport. Deploy workera mora biti usklađen sa verzijom poruke; promena payload-a zahteva kompatibilnost dok stare poruke još postoje u redu.',
],
mermaid: `flowchart LR
HTTP[Controller] --> S[Service]
S -->|dispatch Message| T[(Transport)]
T --> W[Worker]
W --> H[MessageHandler]
H --> R[Repository / external API]
H -->|retryable failure| T
H -->|permanent failure| F[(Failure transport)]`,
callouts: [
{
type: 'tip',
title: 'Test oba dela',
content: 'Jedan test dokazuje da Service dispatch-uje poruku; drugi da Handler bezbedno obrađuje istu poruku više puta. Async granica ima dve odgovornosti.',
},
],
},
 ],
 quiz: [
 {
 question: 'Gde ide Doctrine query?',
 options: ['Controller', 'Repository', 'Twig template', 'public/index.php direktno'],
 correctIndex: 1,
 explanation: 'Repository je data access sloj — sve DB queries idu tamo.',
 },
 {
 question: 'Šta Controller NE radi?',
 options: [
 'Parsira route params',
 'Poziva Service',
 'Direktno persist Entity u DB',
 'Vraća JsonResponse',
 ],
 correctIndex: 2,
 explanation: 'Persist/flush ide u Repository ili Service — ne u Controller.',
 },
 {
 question: 'Kako se primenjuje promena DB šeme na produkciji?',
 options: [
 'Ručno ALTER TABLE u MySQL',
 'php bin/console doctrine:migrations:migrate',
 'Edit Entity bez migracije',
 'php bin/console cache:clear',
 ],
 correctIndex: 1,
 explanation: 'Migracije su verzionisani način promene šeme — migrate na svim okruženjima.',
 },
 ],
 practicalTask: {
 title: 'Symfony mental model',
 description:
 'U Markdown fajlu nacrtaj: (1) listu foldera u Symfony projektu i šta ide u svaki, (2) tok POST /api/products od index.php do MySQL, (3) gde bi stavio validaciju unique email-a, (4) jedan anti-pattern koji AI često generiše i kako bi ga fix-ovao.',
 },
}
