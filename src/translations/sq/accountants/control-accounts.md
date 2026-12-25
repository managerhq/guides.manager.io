---
title: "Llogaritë e kontrollit"
description: "Rreshtat e bilancit të gjendjes që mbledhin klientët, furnitorët, llogaritë bankare dhe librat e tjerë ndihmës, dhe si t'i ndani ato."
sourceHash: "9ddcd3f29660"
---
Një llogari kontrolli është një rresht i vetëm në bilancin e gjendjes që përfaqëson shumë gjendje të veçanta.

::: owner
Llogaria `Accounts receivable` në bilancin tuaj të gjendjes thotë se klientët ju detyrohen 12,400 gjithsej. Ajo nuk thotë se kush. Këtë e thotë skeda `Customers`: çdo klient ka gjendjen e vet, dhe gjendjet së bashku bëjnë 12,400. Rreshti në bilancin e gjendjes është llogaria e kontrollit. Lista e klientëve që qëndron pas saj quhet libër ndihmës.
:::

## Llogaritë e kontrollit që krijon Manager

| Libri ndihmës (skeda) | Llogaria e kontrollit e parazgjedhur | Ku ndodhet |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Asetet |
| `Customers` | `Accounts receivable` | Asetet |
| `Suppliers` | `Accounts payable` | Detyrimet |
| `Inventory Items` | `Inventory on hand` | Asetet |
| `Fixed Assets` | `Fixed assets, at cost` dhe `Fixed assets, accumulated depreciation` | Asetet |
| `Intangible Assets` | `Intangible assets, at cost` dhe `Intangible assets, accumulated amortization` | Asetet |
| `Investments` | `Investments` | Asetet |
| `Employees` | `Employee clearing account` | Detyrimet |
| `Capital Accounts` | `Capital Accounts` | Kapitali |
| `Special Accounts` | `Special Accounts` | Asetet |

Secila shfaqet kur shtoni regjistrin e parë në skedën e saj.

## Përdorimi i një llogarie kontrolli në një transaksion

Kur zgjidhni një llogari kontrolli në një rresht, Manager ju pyet se cilën nënllogari keni parasysh:

- Llogaria `Accounts receivable` kërkon fushën `Customer` dhe, sipas dëshirës, fushën `Invoice`.
- Llogaria `Accounts payable` kërkon fushën `Supplier` dhe, sipas dëshirës, fushën `Invoice`.
- Llogaria `Fixed assets, at cost` kërkon fushën `Fixed asset`.
- Llogaria `Capital Accounts` kërkon llogarinë e kapitalit.
- Llogaria `Employee clearing account` kërkon fushën `Employee`.

Nëse e lini bosh nënllogarinë, Manager nuk e di se gjendjen e kujt duhet të ndryshojë dhe e kontabilizon shumën te llogaria `Suspense`.

## Pse mund t'ju duhet më shumë se një

Parazgjedhja ju jep një rresht për çdo libër ndihmës. Ndonjëherë kjo nuk mjafton:

| Situata | Llogaritë e kontrollit të përshtatura që duhen krijuar |
|---|---|
| Një kartë krediti është borxh, jo aset | Një llogari kontrolli detyrimesh „Kartat e kreditit“ për llogaritë bankare |
| Dëshironi që çdo bankë të paraqitet në rreshtin e vet | Një llogari kontrolli për çdo bankë |
| Hua të dhëna palëve të lidhura dhe të marra prej tyre, të mbajtura si llogari të veçanta | „Hua të arkëtueshme“ nën asetet dhe „Hua të pagueshme“ nën detyrimet |
| Automjetet dhe makineritë të paraqitura veçmas | „Automjetet, në kosto“, „Makineritë, në kosto“ dhe llogaritë përkatëse të zhvlerësimit të akumuluar |
| Lëndët e para dhe produktet e gatshme të paraqitura veçmas | Dy llogari kontrolli për stokun |
| Llogari të arkëtueshme tregtare dhe jotregtare | Dy llogari kontrolli për klientët |
| Paga për t'u paguar dhe hua për punonjësit | Dy llogari kontrolli për punonjësit |

## Krijoni një llogari kontrolli të përshtatur

1. Shkoni te `Settings` → `Control Accounts`.
2. Zgjidhni llojin e librit ndihmës për të cilin është.
3. Klikoni `New Control Account`.
4. Vendosni një emër te `Name`, sipas dëshirës një kod te `Code`, dhe te `Group` zgjidhni grupin e bilancit të gjendjes ku bën pjesë. Klikoni `Create`.

## Caktojini regjistrat

Sapo të ekzistojë të paktën një llogari kontrolli e përshtatur për një libër ndihmës, çdo regjistër i atij libri ndihmës ka në formularin e vet një fushë `Control account`.

1. Hapeni regjistrin me `Edit`: llogarinë bankare, klientin, asetin fiks e kështu me radhë.
2. Zgjidhni llogarinë e kontrollit te `Control account`.
3. Klikoni `Update`.

Nëse fusha lihet bosh, regjistri mbetet në llogarinë e kontrollit të parazgjedhur. Asetet fikse kanë dy fusha, një për koston dhe një për zhvlerësimin e akumuluar.

Të gjitha transaksionet e regjistrit, të shkuara dhe të ardhshme, kalojnë menjëherë te llogaria e re e kontrollit. Nëse asnjë regjistër nuk e përdor më llogarinë e kontrollit të parazgjedhur, ajo zhduket nga plani i llogarive. Ajo mbetet megjithatë e parazgjedhura: një regjistër i ri me fushën `Control account` bosh e rikthen.

::: example Asetet fikse sipas kategorisë
Një biznes dëshiron që toka dhe ndërtesat, automjetet dhe mobiliet të jenë në rreshta të veçantë, secili me zhvlerësimin e vet të akumuluar.

1. Te `Settings` → `Control Accounts`, krijoni tri llogari kontrolli për asetet fikse në kosto: „Toka dhe ndërtesa“, „Automjete“ dhe „Mobilie“.
2. Krijoni tri të tjera për zhvlerësimin e akumuluar: „Toka dhe ndërtesa, zhvlerësimi i akumuluar“ dhe po kështu për dy të tjerat.
3. Vendosini të gjashta në të njëjtin grup të bilancit të gjendjes, në mënyrë që çdo rresht kostoje të qëndrojë bashkë me rreshtin e vet të zhvlerësimit.
4. Ndryshoni çdo aset në skedën `Fixed Assets` dhe zgjidhni dy llogaritë e tij të kontrollit.
:::

::: example Një kartë krediti
1. `Settings` → `Control Accounts`, lloji llogari bankare, `New Control Account`, emri „Kartat e kreditit“, grupi `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, emri „Visa e kompanisë“, `Control account` „Kartat e kreditit“.
3. Regjistrojini blerjet me kartë si pagesa nga „Visa e kompanisë“. Shlyerjen e kartës regjistrojeni si transfertë ndërmjet llogarive nga llogaria juaj bankare te „Visa e kompanisë“.

Gjendja e kartës tani shfaqet nën detyrimet.
:::

## Kur nuk ju nevojitet më

Hapeni llogarinë e kontrollit me `Edit` dhe shënoni kutinë `Inactive`. Ajo fshihet nga listat e përzgjedhjes dhe e ruan historikun e vet. Vetëm llogaritë e kontrollit që i keni krijuar ju mund të bëhen joaktive, jo ato të integruarat.
