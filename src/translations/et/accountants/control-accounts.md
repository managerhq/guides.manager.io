---
title: "Kontrollkontod"
description: "Bilansiread, mis võtavad kokku sinu kliendid, tarnijad, pangakontod ja muud allregistrid, ning kuidas neid osadeks jagada."
sourceHash: "9ddcd3f29660"
---
Kontrollkonto on üks bilansirida, mis esindab paljusid üksikuid saldosid.

::: owner
Rida `Accounts receivable` sinu bilansis ütleb, et kliendid on sulle kokku võlgu 12,400. See ei ütle, kes. Seda ütleb vahekaart `Customers`: igal kliendil on oma saldo ja saldod annavad kokku 12,400. Bilansirida on kontrollkonto. Selle taga olevat klientide loendit nimetatakse allregistriks.
:::

## Kontrollkontod, mille Manager loob

| Allregister (vahekaart) | Vaikimisi kontrollkonto | Kus see asub |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Varad |
| `Customers` | `Accounts receivable` | Varad |
| `Suppliers` | `Accounts payable` | Kohustised |
| `Inventory Items` | `Inventory on hand` | Varad |
| `Fixed Assets` | `Fixed assets, at cost` ja `Fixed assets, accumulated depreciation` | Varad |
| `Intangible Assets` | `Intangible assets, at cost` ja `Intangible assets, accumulated amortization` | Varad |
| `Investments` | `Investments` | Varad |
| `Employees` | `Employee clearing account` | Kohustised |
| `Capital Accounts` | `Capital Accounts` | Omakapital |
| `Special Accounts` | `Special Accounts` | Varad |

Igaüks neist ilmub siis, kui lisad oma vahekaardile esimese kirje.

## Kontrollkonto kasutamine tehingus

Kui valid real kontrollkonto, küsib Manager, millist alamkontot sa silmas pead:

- `Accounts receivable` küsib välja `Customer` ja soovi korral välja `Invoice`.
- `Accounts payable` küsib välja `Supplier` ja soovi korral välja `Invoice`.
- `Fixed assets, at cost` küsib välja `Fixed asset`.
- `Capital Accounts` küsib kapitalikontot.
- `Employee clearing account` küsib välja `Employee`.

Kui jätad alamkonto tühjaks, ei tea Manager, kelle saldot muuta, ja konteerib summa kontole `Suspense`.

## Miks võib neid vaja minna rohkem kui üks

Vaikimisi saad iga allregistri kohta ühe rea. Mõnikord sellest ei piisa:

| Olukord | Kohandatud kontrollkontod, mis tuleb luua |
|---|---|
| Krediitkaart on võlg, mitte vara | Kohustiste all asuv kontrollkonto „Krediitkaardid“ pangakontode jaoks |
| Tahad näha iga panka eraldi real | Üks kontrollkonto iga panga kohta |
| Seotud osapooltele antud ja neilt saadud laenud, mida peetakse erikontodena | „Antud laenud“ varade all ja „Saadud laenud“ kohustiste all |
| Sõidukid ja masinad kuvatakse eraldi | „Sõidukite soetusmaksumus“, „Masinate soetusmaksumus“ ja neile vastavad akumuleeritud kulumi kontod |
| Tooraine ja valmistoodang kuvatakse eraldi | Kaks varude kontrollkontot |
| Nõuded ostjate vastu ja muud nõuded | Kaks klientide kontrollkontot |
| Palgavõlad ja töötajatele antud laenud | Kaks töötajate kontrollkontot |

## Kohandatud kontrollkonto loomine

1. Ava `Settings` → `Control Accounts`.
2. Vali allregistri liik, mille jaoks konto on.
3. Klõpsa `New Control Account`.
4. Täida väli `Name`, soovi korral väli `Code`, ja vali väljal `Group` bilansi grupp, kuhu konto kuulub. Klõpsa `Create`.

## Kirjete määramine kontrollkontole

Kui allregistri jaoks on olemas vähemalt üks kohandatud kontrollkonto, on selle allregistri iga kirje vormil väli `Control account`.

1. Ava kirje nupuga `Edit`: pangakonto, klient, põhivara ja nii edasi.
2. Vali kontrollkonto väljal `Control account`.
3. Klõpsa `Update`.

Kui jätad välja tühjaks, jääb kirje vaikimisi kontrollkontole. Põhivaradel on kaks välja, üks soetusmaksumuse ja teine akumuleeritud kulumi jaoks.

Kõik kirje tehingud, nii varasemad kui ka tulevased, liiguvad kohe uuele kontrollkontole. Kui ükski kirje enam vaikimisi kontrollkontot ei kasuta, kaob see kontoplaanist. See on siiski endiselt vaikimisi konto: uus kirje, mille väli `Control account` on tühi, toob selle tagasi.

::: example Põhivarad liikide kaupa
Ettevõte tahab näha maad ja hooneid, sõidukeid ja mööblit eraldi ridadel, igaüht oma akumuleeritud kulumiga.

1. Loo kohas `Settings` → `Control Accounts` kolm kontrollkontot põhivarade soetusmaksumuse jaoks: „Maa ja hooned“, „Sõidukid“ ja „Mööbel“.
2. Loo veel kolm akumuleeritud kulumi jaoks: „Maa ja hoonete akumuleeritud kulum“ ja samasugused kahe ülejäänu jaoks.
3. Pane kõik kuus samasse bilansi gruppi, nii et iga soetusmaksumuse rida on koos oma kulumi reaga.
4. Muuda vahekaardil `Fixed Assets` iga vara ja vali selle kaks kontrollkontot.
:::

::: example Krediitkaart
1. `Settings` → `Control Accounts`, liik pangakontod, `New Control Account`, nimi „Krediitkaardid“, grupp `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nimi „Ettevõtte Visa“, `Control account` „Krediitkaardid“.
3. Kirjenda kaardiostud tasumistena kontolt „Ettevõtte Visa“. Kaardivõla tasumine kirjenda kontodevahelise ümberkandena oma pangakontolt kontole „Ettevõtte Visa“.

Kaardi saldo kuvatakse nüüd kohustiste all.
:::

## Kui sa kontrollkontot enam ei vaja

Ava kontrollkonto nupuga `Edit` ja märgi ruut `Inactive`. See peidetakse valikuloenditest ja selle ajalugu säilib. Mittekasutatavaks saab muuta ainult enda loodud kontrollkontosid, mitte sisseehitatuid.
