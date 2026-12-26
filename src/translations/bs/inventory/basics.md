---
title: "Osnove zaliha"
description: "Šta je artikal na zalihi, kako ga napraviti i šta se dešava kada ga kupite i prodate."
sourceHash: "8b1343ea0c40"
---
Artikal na zalihi je nešto fizičko što kupujete ili proizvodite, držite i prodajete. Manager o njemu prati dvije stvari: **koliko** ga imate i **koliko vas je koštao**.

Koristite artikle na zalihi kada trebate znati količine ili dobit po svakom proizvodu. Ako prodajete samo usluge, ili robu kupujete i odmah je potrošite, nisu vam potrebni. Za usluge i naknade koje fakturišete iznova koristite stavke izvan inventara: pogledajte [Prodajne fakture](/sales/sales-invoices/).

## Suština u jednom pasusu

Kupovina zaliha nije rashod. Njome novac mijenjate za robu, a roba stoji u vašem bilansu stanja na kontu `Inventory on hand`. Kada prodate artikal, dešavaju se dvije stvari: prodajna cijena je prihod (`Inventory - sales`), a trošak tog artikla prelazi s konta `Inventory on hand` na rashod (`Inventory - cost`). Razlika je vaša bruto dobit od prodaje.

## Pravljenje artikla

Uključite karticu `Inventory Items` pomoću dugmeta `Customize`. Otvorite je i kliknite `New Inventory Item`.

| Polje | Čemu služi |
|---|---|
| `Item code` | Neobavezno. Skladišna šifra ili SKU. Prikazuje se kao „kod - naziv“. Ne koristite serijske brojeve: svaki komad bi postao zaseban artikal |
| `Item name` | Kako se artikal zove na dokumentima |
| `Unit Name` | Neobavezno: komad, kutija, kg, metar. Štampa se iza količina. Artikal ima jednu jedinicu mjere, pa ga u toj jedinici kupujte, prodajte i brojite |
| `Valuation method` | Oznaka koja bilježi metodu koju koristite. Kako Manager računa trošak pogledajte u vodiču [Obračun troška zaliha](/inventory/costing/) |
| `Division` | Ako koristite divizije |
| `Control account` | Ako ste napravili prilagođene kontrolne račune za zalihe |
| `Reorder point` | Označite da biste zadali polje `Qty desired`: nivo zaliha koji želite održavati. Manager vam tada kaže koliko trebate naručiti |
| `Custom income account` | Označite da bi prodaja ovog artikla išla na neki drugi konto, a ne na `Inventory - sales` |
| `Custom expense account` | Označite da bi njegov trošak prodaje išao na neki drugi konto, a ne na `Inventory - cost` |
| `Autofill` → `Line description` | Tekst koji se upisuje u red kada se artikal odabere |
| `Autofill` → `Purchases` → `Unit price` | Vaša uobičajena nabavna cijena |
| `Autofill` → `Sales` → `Unit price` | Vaša uobičajena prodajna cijena |
| `Autofill` → `Tax Code` | Šifra poreza koja se upisuje u red |
| `Hide item name on printed documents` | Štampa se samo kod |
| `Inactive` | Sakriva artikal koji više ne prodajete |

Ako kasnije promijenite cijene ili tekst za automatsko popunjavanje, to utiče samo na nove dokumente. Dokumenti koje ste već unijeli zadržavaju svoje iznose.

Novi artikal nema količinu. Za zalihe koje već imate unesite početno stanje: pogledajte [Početna stanja](/accountants/starting-balances/).

Kada dodate prvi artikal, u vašem kontnom planu pojavljuju se četiri konta:

| Konto | Vrsta | Šta sadrži |
|---|---|---|
| `Inventory on hand` | Imovina | Trošak zaliha koje su u vašem vlasništvu |
| `Inventory - sales` | Prihod | Prodaju artikala na zalihi |
| `Inventory - cost` | Rashod | Trošak artikala koje ste prodali |
| `Negative inventory clearing` | Imovina | Obično je prazan. Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/) |

## Kupovina zaliha

Odaberite artikal u redu računa nabavke (ili isplate, ako plaćate odmah). Unesite količinu i cijenu koju ste platili.

Kupovina 10 komada po 5.00:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Lager | 50.00 | |
| Obaveze | | 50.00 |

Rashoda još nema.

## Prodaja zaliha

Odaberite artikal u redu prodajne fakture (ili priznanice, kod gotovinske prodaje). Unesite količinu i prodajnu cijenu.

Prodaja 4 komada po 12.00, koji su koštali po 5.00:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja | 48.00 | |
| Prodaja zalihe | | 48.00 |
| Trošak zalihe | 20.00 | |
| Lager | | 20.00 |

Bruto dobit: 28.00. Drugi par redova nikada ne unosite sami. Dodaje ih Manager, na osnovu jediničnog troška artikla na datum prodaje.

::: warning Dvije stvari koje morate raditi da bi ovo funkcionisalo
**1. Recite Manageru kada roba fizički stigne i ode.** Faktura mijenja vlasnika robe. Ona robu ne stavlja na vašu policu niti je s nje skida, osim ako označite `Also acts as goods receipt` (računi nabavke) ili `Also acts as delivery note` (prodajne fakture), ili unesete zasebne primke robe i dostavnice. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

**2. Održavajte jedinične troškove ažurnim.** Trošak prodaje dolazi iz jediničnog troška artikla, a jedinični troškovi se ažuriraju kada pokrenete `Inventory Cost Correction`. Ako artikal nema jedinični trošak, njegove prodaje se knjiže s troškom nula. Pogledajte [Obračun troška zaliha](/inventory/costing/).
:::

## Povrati i zamjene

Roba koju vam vrati kupac kojem ste izdali fakturu evidentira se [knjižnim odobrenjem](/sales/credit-notes/). Roba koju vratite dobavljaču koji vam je izdao račun evidentira se [knjižnim terećenjem](/purchases/debit-notes/).

Kada nema fakture, jer je roba plaćena odmah, zamjenu možete evidentirati jednim dokumentom. Svakom artiklu dajte poseban red, a za artikal koji se vraća unesite **negativnu** količinu.

| Ko | Dokument | Pozitivna količina | Negativna količina |
|---|---|---|---|
| Kupac mijenja artikal | Priznanica | Artikal koji kupac uzima | Artikal koji kupac vraća |
| Vi mijenjate artikal kod dobavljača | Isplata | Artikal koji dobijate | Artikal koji vraćate |

Za vraćeni artikal koristite istu cijenu i šifru poreza kao kod prvobitne prodaje ili kupovine. Ukupan iznos je razlika u cijeni. Negativan ukupan iznos znači da novac ide u suprotnom smjeru: na priznanici, vi vraćate novac kupcu.

::: example
Kupac koji je lampu platio 195 u gotovini vraća je i umjesto nje uzima komplet za lampu po cijeni od 87. Unesite priznanicu s dva reda: komplet za lampu, količina 1, cijena 87, i lampa, količina −1, cijena 195. Ukupan iznos je −108, toliko vraćate kupcu. Lampi je jedna više, a kompleta za lampu jedan manje.
:::

Za kupca koristite priznanicu, a za dobavljača isplatu, ne obrnuto. Priznanica svoje redove tretira kao prodaju, pa vraćeni artikal stornira prihod i trošak prodaje. Isplata svoje redove tretira kao nabavku, pa vraćeni artikal izlazi s konta `Inventory on hand` po cijeni koju unesete.

## Kako čitati karticu „Artikli na zalihi“

Lista počinje ovim kolonama:

| Kolona | Značenje |
|---|---|
| `Item name` | |
| `Qty owned` | Koliko komada je u vašem vlasništvu |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Koliko su vas koštale zalihe u vašem vlasništvu. Zbir ove kolone je vaš saldo konta `Inventory on hand` |

Postoji još mnogo kolona s količinama. Dodajte ih pomoću dugmeta `Edit columns`. Sve su objašnjene u vodiču [Količine koje Manager prati](/inventory/quantities/).

Kliknite bilo koji iznos da vidite transakcije iz kojih se sastoji.

## Jednostavna postavka koja funkcioniše

Za malu prodavnicu ili trgovca kojem ne trebaju dostavnice ni primke robe:

1. Uključite kartice `Inventory Items`, `Suppliers`, `Purchase Invoices`, te `Customers` i `Sales Invoices` ako prodajete na odgodu.
2. U `Form Defaults` za račune nabavke označite `Also acts as goods receipt`. U `Form Defaults` za prodajne fakture označite `Also acts as delivery note`.
3. Napravite svoje artikle s prodajnim cijenama.
4. Unosite kupovine i prodaje kako se dešavaju.
5. Jednom mjesečno, ili prije nego što pogledate dobit, pokrenite `Inventory Cost Correction`.
6. Povremeno prebrojte zalihe i otpišite razliku. Pogledajte [Lokacije, prijenosi i otpisi](/inventory/locations-and-write-offs/).

## Izvještaji

| Izvještaj | Šta prikazuje |
|---|---|
| `Inventory Value Summary` (vrijednost) | Za svaki artikal u periodu: početnu vrijednost, nabavke, proizvodnju, korekcije, trošak prodaje, završnu vrijednost |
| `Inventory Quantity Summary` (količine) | Isto to u komadima. Manager oba izvještaja prikazuje pod istim nazivom |
| `Inventory Profit Margin` | Prodaju, trošak prodaje, dobit i maržu za svaki artikal |
| `Inventory Price List` | Vaše prodajne cijene |
| `Inventory Quantity by Location` | Količinu na stanju na svakoj lokaciji |
