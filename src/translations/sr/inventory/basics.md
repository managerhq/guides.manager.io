---
title: "Osnove zaliha"
description: "Šta je stavka zaliha, kako se kreira i šta se dešava kada je kupujete i prodajete."
sourceHash: "8b1343ea0c40"
---
Stavka zaliha je nešto fizičko što kupujete ili proizvodite, držite i prodajete. Manager o njoj prati dve stvari: **koliko komada** imate i **koliko su vas koštali**.

Koristite stavke zaliha kada vam je potrebno da znate količine ili dobit po svakom proizvodu. Ako prodajete samo usluge, ili robu kupujete i odmah je potrošite, nisu vam potrebne. Za usluge i naknade koje fakturišete više puta koristite artikle van zaliha: pogledajte [Izlazne fakture](/sales/sales-invoices/).

## Ideja u jednom pasusu

Kupovina robe nije trošak. Njome novac menjate za robu, a roba stoji u vašem bilansu stanja na kontu `Inventory on hand`. Kada prodate artikal, dešavaju se dve stvari: prodajna cena je prihod (`Inventory - sales`), a nabavna vrednost tog artikla prelazi sa konta `Inventory on hand` na trošak (`Inventory - cost`). Razlika je vaša bruto dobit od prodaje.

## Kreirajte stavku

Uključite tab `Inventory Items` pomoću opcije `Customize`. Otvorite ga i kliknite na `New Inventory Item`.

| Polje | Čemu služi |
|---|---|
| `Item code` | Nije obavezno. Šifra artikla ili SKU. Prikazuje se kao „šifra - naziv“. Ne koristite serijske brojeve: svaki komad bi postao zasebna stavka |
| `Item name` | Kako se artikal zove na dokumentima |
| `Unit Name` | Nije obavezno: komad, kutija, kg, metar. Štampa se iza količina. Artikal ima jednu jedinicu mere, pa ga u toj jedinici kupujte, prodajte i brojte |
| `Valuation method` | Oznaka koja beleži metod koji koristite. Kako Manager izračunava nabavnu vrednost, pogledajte u vodiču [Obračun troškova zaliha](/inventory/costing/) |
| `Division` | Ako koristite ogranke |
| `Control account` | Ako ste kreirali prilagođene kontrolne račune za zalihe |
| `Reorder point` | Označite da biste zadali vrednost u polju `Qty desired`: nivo zaliha koji želite da održavate. Manager vam tada kaže koliko treba da naručite |
| `Custom income account` | Označite da bi prodaja ove stavke išla na neki drugi konto, a ne na `Inventory - sales` |
| `Custom expense account` | Označite da bi nabavna vrednost prodate robe išla na neki drugi konto, a ne na `Inventory - cost` |
| `Autofill` → `Line description` | Tekst koji se upisuje u red kada se stavka izabere |
| `Autofill` → `Purchases` → `Unit price` | Vaša uobičajena nabavna cena |
| `Autofill` → `Sales` → `Unit price` | Vaša uobičajena prodajna cena |
| `Autofill` → `Tax Code` | Poreska šifra koja se upisuje u red |
| `Hide item name on printed documents` | Štampa se samo šifra |
| `Inactive` | Sakriva stavku koju više ne prodajete |

Ako kasnije promenite cene ili tekst za automatsko popunjavanje, to utiče samo na nove dokumente. Dokumenti koje ste već uneli zadržavaju svoje iznose.

Nova stavka nema količinu. Za robu koju već imate unesite početno stanje: pogledajte [Početna stanja](/accountants/starting-balances/).

Kada dodate prvu stavku, u vašem kontnom okviru pojavljuju se četiri konta:

| Konto | Vrsta | Šta sadrži |
|---|---|---|
| `Inventory on hand` | Imovina | Nabavnu vrednost zaliha koje su u vašem vlasništvu |
| `Inventory - sales` | Prihod | Prodaju stavki zaliha |
| `Inventory - cost` | Trošak | Nabavnu vrednost stavki koje ste prodali |
| `Negative inventory clearing` | Imovina | Obično je prazan. Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/) |

## Kupovina robe

Izaberite stavku u redu ulazne fakture (ili isplate, ako plaćate odmah). Unesite količinu i cenu koju ste platili.

Kupovina 10 komada po 5.00:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zalihe na stanju | 50.00 | |
| Računi Obaveza | | 50.00 |

Troškova još nema.

## Prodaja robe

Izaberite stavku u redu izlazne fakture (ili uplate, kod prodaje za gotovinu). Unesite količinu i prodajnu cenu.

Prodaja 4 komada po 12.00, koji su koštali po 5.00:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Potraživanja | 48.00 | |
| Prodaja - robe | | 48.00 |
| Roba - troškovi | 20.00 | |
| Zalihe na stanju | | 20.00 |

Bruto dobit: 28.00. Drugi par redova nikada ne unosite sami. Dodaje ih Manager, na osnovu jediničnog troška stavke na datum prodaje.

::: warning Dve stvari koje morate da uradite da bi ovo funkcionisalo
**1. Recite Manageru kada roba fizički stigne i kada ode.** Faktura menja vlasnika robe. Ona robu ne stavlja na vašu policu niti je skida sa nje, osim ako označite `Also acts as goods receipt` (ulazne fakture) ili `Also acts as delivery note` (izlazne fakture), ili unesete zasebne prijemnice i otpremnice. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

**2. Održavajte jedinične troškove ažurnim.** Nabavna vrednost prodate robe dobija se iz jediničnog troška stavke, a jedinični troškovi se ažuriraju kada pokrenete `Inventory Cost Correction`. Ako stavka nema jedinični trošak, njena prodaja se evidentira sa nabavnom vrednošću nula. Pogledajte [Obračun troškova zaliha](/inventory/costing/).
:::

## Povraćaji i zamene

Roba koju vrati kupac kome ste izdali fakturu evidentira se [knjižnim odobrenjem](/sales/credit-notes/). Roba koju vraćate dobavljaču koji vam je izdao fakturu evidentira se [knjižnim zaduženjem](/purchases/debit-notes/).

Kada nema fakture, jer je roba plaćena odmah, zamenu možete da evidentirate jednim dokumentom. Svakoj stavci dajte poseban red, a za stavku koja se vraća unesite **negativnu** količinu.

| Ko | Dokument | Pozitivna količina | Negativna količina |
|---|---|---|---|
| Kupac menja artikal | Uplata | Artikal koji kupac uzima | Artikal koji kupac vraća |
| Vi menjate artikal kod dobavljača | Isplata | Artikal koji dobijate | Artikal koji vraćate |

Za vraćeni artikal upotrebite istu cenu i poresku šifru kao pri prvobitnoj prodaji ili kupovini. Ukupan iznos je razlika u ceni. Negativan ukupan iznos znači da novac ide u suprotnom smeru: na uplati, vi vraćate novac kupcu.

::: example
Kupac koji je za lampu platio 195 u gotovini vraća je i umesto nje uzima komplet lampi po ceni od 87. Unesite uplatu sa dva reda: komplet lampi, količina 1, cena 87, i lampa, količina −1, cena 195. Ukupan iznos je −108, toliko vraćate kupcu. Lampi je jedna više, a kompleta lampi jedan manje.
:::

Za kupca koristite uplatu, a za dobavljača isplatu, ne obrnuto. Uplata svoje redove tretira kao prodaju, pa vraćeni artikal stornira prihod i nabavnu vrednost prodate robe. Isplata svoje redove tretira kao kupovinu, pa vraćeni artikal izlazi sa konta `Inventory on hand` po ceni koju unesete.

## Kako se čita tab Stavke Zaliha

Lista počinje ovim kolonama:

| Kolona | Značenje |
|---|---|
| `Item name` | |
| `Qty owned` | Koliko komada je u vašem vlasništvu |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Koliko su vas koštale zalihe koje su u vašem vlasništvu. Zbir ove kolone je vaš saldo na kontu `Inventory on hand` |

Postoji još mnogo kolona sa količinama. Dodajte ih pomoću opcije `Edit columns`. Sve su objašnjene u vodiču [Količine koje Manager prati](/inventory/quantities/).

Kliknite na bilo koji iznos da biste videli transakcije od kojih se sastoji.

## Jednostavna postavka koja radi

Za malu radnju ili trgovca kome nisu potrebne otpremnice ni prijemnice:

1. Uključite `Inventory Items`, `Suppliers`, `Purchase Invoices`, a ako prodajete na odloženo plaćanje i `Customers` i `Sales Invoices`.
2. U `Form Defaults` za ulazne fakture označite `Also acts as goods receipt`. U `Form Defaults` za izlazne fakture označite `Also acts as delivery note`.
3. Kreirajte stavke sa prodajnim cenama.
4. Unosite kupovine i prodaje kako se dešavaju.
5. Jednom mesečno, ili pre nego što pogledate dobit, pokrenite `Inventory Cost Correction`.
6. S vremena na vreme popišite zalihe i otpišite razliku. Pogledajte [Lokacije, prenosi i otpisi](/inventory/locations-and-write-offs/).

## Izveštaji

| Izveštaj | Šta prikazuje |
|---|---|
| `Inventory Value Summary` | Za svaku stavku u periodu: početnu vrednost, kupovine, proizvodnju, korekcije, nabavnu vrednost prodate robe, krajnju vrednost |
| `Inventory Quantity Summary` | Isto to u jedinicama mere |
| `Inventory Profit Margin` | Prodaju, nabavnu vrednost prodate robe, dobit i maržu za svaku stavku |
| `Inventory Price List` | Vaše prodajne cene |
| `Inventory Quantity by Location` | Količinu koja se fizički nalazi na svakoj lokaciji |
