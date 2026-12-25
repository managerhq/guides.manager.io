---
title: "Lokacionet, transferimet dhe shlyerjet"
description: "Ndiqni stokun në më shumë se një vend, zhvendoseni ndërmjet tyre dhe regjistroni mallin e humbur, të dëmtuar ose të përdorur."
sourceHash: "83c1ffe0bb75"
---
## Lokacionet e stokut

Nëse e mbani mallin në më shumë se një vend, për shembull në një magazinë dhe në një dyqan, ose në dy magazina, ose në një furgon, Manager mund të ndjekë sasinë në stok në secilin prej tyre.

### Krijoni lokacionet

Shkoni te `Settings` → `Inventory Locations`. Ka gjithmonë një lokacion të integruar, atë të parazgjedhur, të cilin mund ta riemërtoni. Klikoni `New Inventory Location` për të shtuar të tjerë. Secili ka fushën `Name` dhe një fushë opsionale `Code`.

Kur shtoni lokacionet e para, gjithçka që keni tashmë ndodhet në lokacionin e parazgjedhur. Numëroni çfarë ka në secilin vend, pastaj zhvendoseni me [transferime stoku](#inventory-transfers).

Kur nuk e përdorni më një lokacion, hapeni për ndryshim dhe shënoni `Inactive`. Ai zhduket nga listat, kurse historiku i tij mbetet.

### Përdorini

Sapo të keni më shumë se një lokacion, dokumentet që i lëvizin mallrat fizikisht ju pyesin ku:

| Dokumenti | Fusha |
|---|---|
| Fletëhyrje | `To` |
| Fletëdërgesë | `From` |
| Faturë shitjeje me `Also acts as delivery note` | `Inventory Location` |
| Faturë blerjeje me `Also acts as goods receipt` | `Inventory Location` |
| Arkëtim, pagesë ose kërkesë për rimbursim shpenzimesh me një artikull stoku | `Inventory Location` |
| Shlyerje stoku, porosi prodhimi | `Inventory Location` |

Nëse e lini bosh, përdoret lokacioni i parazgjedhur.

### Shihni sasitë sipas lokacionit

- Klikoni vlerën `Qty on hand` të një artikulli në skedën `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Lokacionet vlejnë vetëm për `Qty on hand`. Pronësia dhe kostoja ndiqen për artikullin si një i tërë: kostoja mesatare është e njëjtë kudo që ndodhet artikulli.

## Transferimet e stokut

Një transferim e zhvendos mallin nga një lokacion në një tjetër. Ai nuk ndryshon sa zotëroni dhe as sa vlen, dhe nuk i prek llogaritë tuaja.

Aktivizoni `Inventory Transfers` me `Customize`. Klikoni `New Inventory Transfer`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Kur u zhvendosën mallrat |
| `Reference` | Opsionale |
| `From` | Lokacioni nga i cili dolën |
| `To` | Lokacioni ku shkuan |
| Rreshtat | `Item`, `Qty` |

`Qty on hand` pakësohet në njërin lokacion dhe rritet në tjetrin. Totali nuk ndryshon.

Një transferim zhvendos çfarëdo që ndodhet fizikisht aty, pavarësisht nëse e zotëroni ende apo ia keni faturuar tashmë një klienti.

## Shlyerjet e stokut

Një shlyerje heq mallin që nuk është më për një arsye tjetër përveç shitjes:

- mallra të dëmtuara, të skaduara ose të vjedhura,
- një mungesë e gjetur gjatë një numërimi të stokut,
- mallra të përdorura nga vetë biznesi, ose të dhëna falas si mostra.

Aktivizoni `Inventory Write-offs`. Klikoni `New Write-off`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Kur ndodhi ose u zbulua humbja |
| `Reference` | Opsionale |
| `Inventory Location` | Ku ndodhej malli |
| `Description` | Pse |
| Rreshtat | `Inventory Item`, `Qty` |
| `Account` | Llogaria e shpenzimeve që merr koston. Lëreni te e parazgjedhura për humbjet e zakonshme |
| `Tax Code` | Nëse rregullat tuaja tatimore kërkojnë tatim për mallrat e marra për përdorim vetjak |
| `Project`, `Division` | Nëse i përdorni |

### Çfarë bën

`Qty on hand` dhe `Qty owned` pakësohen. Kostoja e artikujve, me koston e tyre për njësi në atë datë, del nga `Inventory on hand`.

Shlyerja e 3 njësive me kosto për njësi 6.00:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Shlyerjet e Stokut | 18.00 | |
| Stoku në dispozicion | | 18.00 |

### Zgjedhja e një llogarie tjetër

| Situata | Llogaria |
|---|---|
| Mostra të dhëna falas | Një llogari shpenzimesh marketingu |
| Mallra të përdorura në zyrë | Llogaria përkatëse e shpenzimeve |
| Mall i shndërruar në pajisje për biznesin | `Fixed assets, at cost`, pastaj aseti |
| Mallra të marra nga pronari | `Capital Accounts` → pronari, si tërheqje |

## Malli që gjeni: regjistrimi i tepricave

Ndonjëherë keni më shumë sesa thonë regjistrat tuaj: një numërim gjen njësi të tepërta, një furnitor ka dorëzuar më shumë sesa ka faturuar, ose mallrat që i keni shlyer dalin sërish. Nuk ka skedë për regjistrimin e tepricave. Përdorni një regjistrim kontabël.

1. `Journal Entries` → `New Journal Entry`.
2. Shënoni `Column` → `Item` dhe `Column` → `Qty`.
3. Në rreshtin e parë zgjidhni artikullin e stokut. Llogaria bëhet `Inventory on hand`. Shkruani te `Qty` sasinë e gjetur dhe, te `Debit`, vlerën e atyre njësive.
4. Në rreshtin e dytë, kreditoni të njëjtën shumë në llogarinë që përdorni për rregullimet e stokut. Zgjedhja e zakonshme është llogaria ku shkojnë shlyerjet tuaja, në mënyrë që tepricat dhe mungesat nga numërimet të kompensohen në një vend.

Manager nuk e nxjerr vlerën për ju. E zgjidhni ju:

| Situata | Vlera që duhet përdorur |
|---|---|
| Njësi të tepërta të gjetura në një numërim | Sasia × vlera aktuale `Average cost` e artikullit. Mesatarja mbetet e njëjtë |
| Mallra të shlyera më parë që kanë dalë sërish | Shuma e shlyerjes fillestare, që ajo të anulohet saktësisht |
| Një artikull që nuk është blerë prej kohësh | Sasia × një çmim aktual i furnitorit, nëse rregullat tuaja kontabël e lejojnë |

Regjistrimi i një teprice prej 2 llambash me kosto mesatare 196.06:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Stoku në dispozicion (Llambë tavoline, Sasia 2) | 392.12 | |
| Shlyerjet e Stokut | | 392.12 |

Një regjistrim kontabël i vetëm mund të regjistrojë tepricat e disa artikujve: shtoni një rresht debie për secilin dhe një rresht kredie për totalin.

## Numërimet e stokut

Numërojeni mallin rregullisht: të paktën në fund të vitit.

1. Shtoni kolonën `Qty on hand` në listën `Inventory Items` dhe klikoni `Copy to clipboard` për ta ngjitur në një tabelë llogaritëse si fletë numërimi.
2. Numëroni.
3. Për çdo artikull ku numërimi është **më i ulët** se shifra e Manager-it, regjistroni një shlyerje për diferencën.
4. Për çdo artikull ku numërimi është **më i lartë**, gjeni së pari arsyen. Zakonisht nuk është regjistruar një blerje ose një fletëhyrje, ose një shitje është regjistruar dy herë. Rregullojeni këtë. Nëse nuk gjeni asnjë shkak, regjistrojeni tepricën. Shihni [Malli që gjeni: regjistrimi i tepricave](#stock-you-find-writing-on).
5. Ekzekutoni `Inventory Cost Correction`.

Për të regjistruar shumë rreshta shlyerjesh njëherësh, përdorni `Batch Create`. Shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/).
