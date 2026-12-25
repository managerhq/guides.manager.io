---
title: "Fushat e përshtatura"
description: "Shtoni fushat tuaja në formularë: numrin e porosisë së blerjes në fatura, numrin tatimor te klientët, numrin serial në rreshtat e dokumentit."
sourceHash: "5227818c96b7"
---
Formularët e Manager përmbajnë fushat që i duhen çdo biznesi. Me fushat e përshtatura shtoni ato që i duhen vetëm biznesit tuaj.

Shembuj:

- Një „Numër porosie“ në faturat e shitjeve
- Një „Numër tatimor“ te klientët dhe furnitorët
- Një listë rënëse „Shitësi“ në faturat e shitjeve, për të raportuar shitjet sipas personit
- Një „Numër serial“ në çdo rresht të faturës
- Një datë „Skadimi i garancisë“ tek asetet fikse
- Një fotografi e produktit tek artikujt e stokut

## Krijimi i një fushe të përshtatur

Shkoni te `Settings` → `Custom Fields`. Fushat janë të organizuara sipas llojit:

| Lloji | Përmban | Shembull |
|---|---|---|
| `Text Custom Fields` | Një rresht të vetëm, një paragraf ose një zgjedhje nga një listë rënëse | Numri i porosisë, shënime, shitësi |
| `Number Custom Fields` | Një numër | Pesha, orët |
| `Date Custom Fields` | Një datë | Skadimi i garancisë |
| `Checkbox Custom Fields` | Po ose jo | „Kontrata e nënshkruar u mor“ |
| `Multiple Value Custom Fields` | Disa zgjedhje nga një listë | Etiketa |
| `Image Custom Fields` | Një figurë | Fotografia e produktit, nënshkrimi |

Hapni llojin që dëshironi dhe klikoni `New Custom Field`.

| Konfigurimi | Çfarë bën |
|---|---|
| `Name` | Emërtimi i fushës në formular |
| `Placement` | Në cilët formularë shfaqet fusha. Një fushë mund të vendoset në disa prej tyre: një fushë „Numër tatimor“ si te klientët, ashtu edhe te furnitorët |
| `Position` | Një numër. Fushat me numër më të vogël dalin të parat |
| `Description` | Tekst ndihmës që shfaqet nën fushë |
| `Show custom field on printed documents` | E printon fushën në dokument |
| `Show at the top of printed documents` | E printon afër kreut të dokumentit, në vend të fundit |
| `Exclude from copying or cloning` | Vlera nuk bartet kur dokumenti klonohet ose kopjohet në një lloj tjetër |
| `Inactive` | E fsheh fushën pa i humbur vlerat e futura deri atëherë |

Te fushat e tekstit mund të zgjidhni edhe tipin (një rresht, paragraf, listë rënëse) dhe, për listën rënëse, opsionet, nga një në çdo rresht.

## Ku mund të vendosen fushat

Te të dhënat e biznesit; te llogaritë bankare, klientët, furnitorët, punonjësit, artikujt e stokut, artikujt jo-stok, asetet fikse dhe jo-materiale, llogaritë e kapitalit dhe llogaritë e veçanta, kodet tatimore dhe folderat; si dhe pothuajse në çdo lloj dokumenti.

Për ofertat e shitjes, porositë, faturat, notat e kreditimit, fletëdërgesat, notat e debitimit, fletëhyrjet e artikujve dhe transferimet e stokut, fushën mund ta vendosni ose në dokument si tërësi, ose në **çdo rresht**.

## Çfarë mund të bëni me një fushë të përshtatur

| Përdorimi | Si |
|---|---|
| Ta shfaqni si kolonë në një listë | `Edit columns` në skedë |
| Të kërkoni sipas saj | Kutia `Search` kërkon edhe në të |
| Të filtroni dhe të nxirrni totale sipas saj | Një [pyetje e avancuar](/reports/custom-reports/) |
| Ta printoni në dokumente | `Show custom field on printed documents`, ose vendoseni në një [fund faqeje ose pamje](/customize/themes-and-footers/) |
| T'i jepni një vlerë të parazgjedhur | `Form Defaults` në skedë |
| Të raportoni shitjet sipas saj | `Reports` → `Sales Invoice Totals by Custom Field` |
| Ta plotësoni për shumë regjistrime njëherësh | `Batch Update`: shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/) |

## Fushat e përshtatura të klientëve kalojnë në dokumentet e tyre

Një fushë e klientit, si numri i tij tatimor, mund të printohet në faturat e tij përmes një fundi faqeje ose një pamjeje, kështu që e futni vetëm një herë.

## Fushat numerike në rreshta

Një fushë e përshtatur numerike e vendosur në rreshta shfaq një total në fund të kolonës në dokumentin e printuar. Shënoni `Hide total amount` te fusha nëse totali nuk ka kuptim, si për një fushë „Gjerësia“.

## Fushë e përshtatur, projekt, sektor apo llogari?

| Dëshironi të | Përdorni |
|---|---|
| Regjistroni informacion shtesë dhe ndoshta të filtroni sipas tij | Një fushë të përshtatur |
| Shihni fitimin e një pune | Një [projekt](/accountants/divisions-and-projects/) |
| Shihni pasqyrën e të ardhurave dhe bilancin e një dege | Një [sektor](/accountants/divisions-and-projects/) |
| Shihni një total në pasqyrat financiare | Një llogari |

## Bizneset më të vjetra

Bizneset e krijuara shumë kohë më parë mund t'i kenë fushat e tyre te `Settings` → `Obsolete Features` → `Classic Custom Fields`. Fushat e reja duhet të krijohen te `Custom Fields`.
