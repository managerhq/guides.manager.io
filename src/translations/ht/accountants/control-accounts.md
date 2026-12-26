---
title: "Kont kontwòl"
description: "Liy bilan ki totalize kliyan ou yo, founisè ou yo, kont labank ou yo ak lòt gran liv oksilyè, ak kijan pou ou separe yo."
sourceHash: "9ddcd3f29660"
---
Yon kont kontwòl se yon sèl liy sou bilan an ki reprezante anpil balans endividyèl.

::: owner
`Accounts receivable` sou bilan ou di kliyan yo dwe ou 12,400 antou. Li pa di kiyès. Tab `Customers` la di sa: chak kliyan gen pwòp balans li, epi balans yo ansanm fè 12,400. Liy ki sou bilan an se kont kontwòl la. Lis kliyan ki dèyè l la rele yon gran liv oksilyè.
:::

## Kont kontwòl Manager kreye yo

| Gran liv oksilyè (tab) | Kont kontwòl pa defo | Kote li ye |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Aktifs |
| `Customers` | `Accounts receivable` | Aktifs |
| `Suppliers` | `Accounts payable` | Pasif |
| `Inventory Items` | `Inventory on hand` | Aktifs |
| `Fixed Assets` | `Fixed assets, at cost` ak `Fixed assets, accumulated depreciation` | Aktifs |
| `Intangible Assets` | `Intangible assets, at cost` ak `Intangible assets, accumulated amortization` | Aktifs |
| `Investments` | `Investments` | Aktifs |
| `Employees` | `Employee clearing account` | Pasif |
| `Capital Accounts` | `Capital Accounts` | Kapito Pwòp |
| `Special Accounts` | `Special Accounts` | Aktifs |

Chak ladan yo parèt lè ou ajoute premye anrejistreman an sou tab li.

## Sèvi ak yon kont kontwòl sou yon tranzaksyon

Lè ou chwazi yon kont kontwòl sou yon liy, Manager mande ki sou-kont ou vle di:

- `Accounts receivable` mande `Customer`, epi `Invoice` si ou vle.
- `Accounts payable` mande `Supplier`, epi `Invoice` si ou vle.
- `Fixed assets, at cost` mande `Fixed asset`.
- `Capital Accounts` mande kont kapital la.
- `Employee clearing account` mande `Employee`.

Si ou kite sou-kont lan vid, Manager pa ka konnen balans kiyès pou li chanje, epi li voye montan an nan `Suspense`.

## Poukisa ou ta ka vle plis pase youn

Pa defo, ou gen yon sèl liy pou chak gran liv oksilyè. Pafwa sa pa ase:

| Sitiyasyon | Kont kontwòl pèsonalize pou kreye |
|---|---|
| Yon kat kredi se yon dèt, se pa yon aktif | Yon kont kontwòl pasif «Kat kredi» pou kont labank |
| Ou vle chak bank parèt sou pwòp liy li | Yon kont kontwòl pou chak bank |
| Prè ou bay pati ki lye ak prè ou resevwa nan men yo, ki kenbe kòm kont espesyal | «Prè a resevwa» anba aktif ak «Prè a peye» anba pasif |
| Machin ak ekipman endistriyèl parèt apa | «Machin, nan pri achat», «Ekipman endistriyèl, nan pri achat», ak kont depresyasyon akimile ki koresponn ak yo |
| Matyè premyè ak pwodui fini parèt apa | De kont kontwòl envantè |
| Kreyans komèsyal ak kreyans ki pa komèsyal | De kont kontwòl kliyan |
| Salè pou peye ak prè bay anplwaye | De kont kontwòl anplwaye |

## Kreye yon kont kontwòl pèsonalize

1. Ale nan `Settings` → `Control Accounts`.
2. Chwazi kalite gran liv oksilyè li fèt pou li a.
3. Klike sou `New Control Account`.
4. Antre yon `Name`, yon `Code` si ou vle, epi chwazi `Group` sou bilan an kote li dwe ye. Klike sou `Create`.

## Mete anrejistreman sou li

Depi gen omwen yon kont kontwòl pèsonalize pou yon gran liv oksilyè, chak anrejistreman nan gran liv oksilyè sa a gen yon chan `Control account` sou fòm li.

1. Louvri anrejistreman an ak `Edit`: kont labank lan, kliyan an, imobilizasyon an elatriye.
2. Chwazi kont kontwòl la nan `Control account`.
3. Klike sou `Update`.

Si ou kite chan an vid, anrejistreman an rete sou kont kontwòl pa defo a. Imobilizasyon yo gen de chan, youn pou pri achat la ak youn pou depresyasyon akimile a.

Tout tranzaksyon anrejistreman an, sa ki pase yo ak sa ki gen pou vini yo, deplase nan nouvo kont kontwòl la menm kote a. Si pa gen okenn anrejistreman ki sèvi ak kont kontwòl pa defo a ankò, li disparèt nan plan kontab la. Li toujou rete kont pa defo a: yon nouvo anrejistreman ki gen chan `Control account` li vid fè l tounen.

::: example Imobilizasyon pa kategori
Yon biznis vle tè ak bilding, machin ak mèb sou liy apa, chak ak pwòp depresyasyon akimile pa l.

1. Anba `Settings` → `Control Accounts`, kreye twa kont kontwòl pou imobilizasyon nan pri achat: «Tè ak bilding», «Machin» ak «Mèb».
2. Kreye twa lòt pou depresyasyon akimile: «Tè ak bilding, depresyasyon akimile» ak menm bagay la pou de lòt yo.
3. Mete toule sis nan menm gwoup bilan an, pou chak liy pri achat chita ak liy depresyasyon li.
4. Modifye chak aktif sou tab `Fixed Assets` la epi chwazi de kont kontwòl li yo.
:::

::: example Yon kat kredi
1. `Settings` → `Control Accounts`, kalite kont labank, `New Control Account`, non «Kat kredi», gwoup `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, non «Visa konpayi an», `Control account` «Kat kredi».
3. Anrejistre acha ki fèt ak kat la kòm peman ki soti nan «Visa konpayi an». Anrejistre peman dèt kat la kòm yon transfè ant kont, soti nan kont labank ou ale nan «Visa konpayi an».

Kounye a balans kat la parèt anba pasif yo.
:::

## Lè ou pa bezwen youn ankò

Louvri kont kontwòl la ak `Edit` epi koche `Inactive`. Li kache nan lis chwa yo epi li kenbe istwa li. Se sèlman kont kontwòl ou kreye yo ou ka rann inaktif, pa kont entegre yo.
