---
title: "Osnove zaliha"
description: "Što je artikl na zalihama, kako ga otvoriti i što se događa kada ga kupujete i prodajete."
sourceHash: "8b1343ea0c40"
---
Artikl na zalihama nešto je fizičko što kupujete ili proizvodite, držite i prodajete. Manager o njemu prati dvije stvari: **koliko ga imate** i **koliko vas je stajao**.

Artikle na zalihama koristite kada trebate znati količine ili zaradu na svakom proizvodu. Ako prodajete samo usluge ili robu kupujete i odmah potrošite, nisu vam potrebni. Za usluge i naknade koje fakturirate uvijek iznova koristite stavke izvan inventara: pogledajte [Izlazni računi](/sales/sales-invoices/).

## Ideja u jednom odlomku

Kupnja zaliha nije rashod. Njome novac mijenjate za robu, a roba stoji u vašoj bilanci na kontu `Inventory on hand`. Kada artikl prodate, događaju se dvije stvari: prodajna cijena je prihod (`Inventory - sales`), a trošak nabave tog artikla prelazi s konta `Inventory on hand` u rashod (`Inventory - cost`). Razlika je vaša bruto dobit od prodaje.

## Otvaranje artikla

Uključite karticu `Inventory Items` pomoću gumba `Customize`. Otvorite je i kliknite `New Inventory Item`.

| Polje | Čemu služi |
|---|---|
| `Item code` | Neobavezno. Skladišna šifra ili SKU. Prikazuje se kao „šifra - naziv”. Ne upisujte serijske brojeve: svaki bi komad postao zaseban artikl |
| `Item name` | Kako se artikl zove na dokumentima |
| `Unit Name` | Neobavezno: kom, kutija, kg, metar. Ispisuje se iza količina. Artikl ima jednu mjernu jedinicu, pa ga u toj jedinici kupujte, prodajte i brojite |
| `Valuation method` | Oznaka koja bilježi metodu kojom se služite. Kako Manager izračunava trošak, pogledajte u vodiču [Obračun troška zaliha](/inventory/costing/) |
| `Division` | Ako koristite odjele |
| `Control account` | Ako ste za zalihe otvorili vlastita sintetička konta |
| `Reorder point` | Označite da biste upisali polje `Qty desired`: razinu zaliha koju želite održavati. Manager vam tada kaže koliko treba naručiti |
| `Custom income account` | Označite da bi prodaja ovog artikla išla na neki drugi konto, a ne na `Inventory - sales` |
| `Custom expense account` | Označite da bi trošak njegove prodaje išao na neki drugi konto, a ne na `Inventory - cost` |
| `Autofill` → `Line description` | Tekst koji se upisuje u redak kada se artikl odabere |
| `Autofill` → `Purchases` → `Unit price` | Vaša uobičajena nabavna cijena |
| `Autofill` → `Sales` → `Unit price` | Vaša uobičajena prodajna cijena |
| `Autofill` → `Tax Code` | Porezna stopa koja se upisuje u redak |
| `Hide item name on printed documents` | Ispisuje se samo šifra |
| `Inactive` | Skriva artikl koji više ne prodajete |

Ako kasnije promijenite cijene ili tekst za automatsko popunjavanje, promjena vrijedi samo za nove dokumente. Dokumenti koje ste već unijeli zadržavaju svoje iznose.

Novi artikl nema količinu. Za zalihe koje već imate unesite početno stanje: pogledajte [Početna stanja](/accountants/starting-balances/).

Kada dodate prvi artikl, u kontnom planu pojavljuju se četiri konta:

| Konto | Vrsta | Što sadrži |
|---|---|---|
| `Inventory on hand` | Imovina | Trošak nabave zaliha koje su u vašem vlasništvu |
| `Inventory - sales` | Prihod | Prodaju artikala na zalihama |
| `Inventory - cost` | Rashod | Trošak nabave artikala koje ste prodali |
| `Negative inventory clearing` | Imovina | Obično je prazan. Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/) |

## Kupnja zaliha

Odaberite artikl u retku ulaznog računa (ili isplatnice, ako plaćate odmah). Upišite količinu i cijenu koju ste platili.

Kupnja 10 komada po 5.00:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Raspoložive zalihe | 50.00 | |
| Obveze prema dobavljačima | | 50.00 |

Rashoda još nema.

## Prodaja zaliha

Odaberite artikl u retku izlaznog računa (ili uplatnice, kod prodaje za gotovinu). Upišite količinu i prodajnu cijenu.

Prodaja 4 komada po 12.00, koji su vas stajali 5.00 po komadu:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja od kupaca | 48.00 | |
| Prihodi od prodaje robe | | 48.00 |
| Troškovi prodane robe | 20.00 | |
| Raspoložive zalihe | | 20.00 |

Bruto dobit: 28.00. Drugi par redaka nikada ne upisujete sami. Dodaje ih Manager, prema jediničnom trošku artikla na datum prodaje.

::: warning Dvije stvari koje morate učiniti da bi ovo radilo
**1. Recite Manageru kada roba fizički stigne i kada ode.** Račun mijenja vlasnika robe. Robu ne stavlja na vašu policu niti je s nje skida, osim ako označite `Also acts as goods receipt` (ulazni računi) ili `Also acts as delivery note` (izlazni računi), ili unesete zasebne primke i otpremnice. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

**2. Održavajte jedinične troškove ažurnima.** Trošak prodaje proizlazi iz jediničnog troška artikla, a jedinični troškovi ažuriraju se kada pokrenete `Inventory Cost Correction`. Ako artikl nema jedinični trošak, njegove se prodaje knjiže s troškom nula. Pogledajte [Obračun troška zaliha](/inventory/costing/).
:::

## Povrati i zamjene

Roba koju vrati kupac kojem ste izdali račun evidentira se [odobrenjem](/sales/credit-notes/). Roba koju vraćate dobavljaču koji vam je izdao račun evidentira se [knjižnom notom dobavljaču](/purchases/debit-notes/), koju Manager naziva „Knjižna nota - Financijsko zaduženje dobavljača”.

Kada računa nema, jer je roba plaćena odmah, zamjenu možete evidentirati jednim dokumentom. Svakom artiklu dajte vlastiti redak, a za artikl koji se vraća upišite **negativnu** količinu.

| Tko | Dokument | Pozitivna količina | Negativna količina |
|---|---|---|---|
| Kupac mijenja artikl | Uplatnica | Artikl koji kupac uzima | Artikl koji kupac vraća |
| Vi mijenjate artikl kod dobavljača | Isplatnica | Artikl koji dobivate | Artikl koji vraćate |

Za vraćeni artikl upotrijebite istu cijenu i poreznu stopu kao pri izvornoj prodaji ili kupnji. Ukupni iznos jednak je razlici u cijeni. Negativan ukupni iznos znači da novac ide u suprotnom smjeru: na uplatnici to znači da kupcu vraćate novac.

::: example
Kupac koji je svjetiljku platio 195 u gotovini vraća je i umjesto nje uzima komplet za svjetiljku po cijeni od 87. Unesite uplatnicu s dva retka: komplet za svjetiljku, količina 1, cijena 87, i svjetiljka, količina −1, cijena 195. Ukupni iznos je −108, i toliko vraćate kupcu. Svjetiljki je jedna više, a kompleta za svjetiljke jedan manje.
:::

Za kupca koristite uplatnicu, a za dobavljača isplatnicu, ne obrnuto. Uplatnica svoje retke tretira kao prodaju, pa vraćeni artikl stornira prihod i trošak prodaje. Isplatnica svoje retke tretira kao kupnju, pa vraćeni artikl izlazi s konta `Inventory on hand` po cijeni koju upišete.

## Čitanje kartice Artikli

Popis počinje ovim stupcima:

| Stupac | Značenje |
|---|---|
| `Item name` | |
| `Qty owned` | Koliko je komada u vašem vlasništvu |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Koliko su vas stajale zalihe koje su u vašem vlasništvu. Zbroj ovog stupca jednak je saldu konta `Inventory on hand` |

Stupaca s količinama ima još mnogo. Dodajte ih pomoću gumba `Edit columns`. Svi su objašnjeni u vodiču [Količine koje Manager prati](/inventory/quantities/).

Kliknite bilo koji iznos da biste vidjeli transakcije od kojih se sastoji.

## Jednostavna postavka koja radi

Za malu trgovinu ili trgovca kojem ne trebaju otpremnice ni primke:

1. Uključite kartice `Inventory Items`, `Suppliers` i `Purchase Invoices`, a ako prodajete na odgodu, i `Customers` i `Sales Invoices`.
2. U postavci `Form Defaults` za ulazne račune označite `Also acts as goods receipt`. U postavci `Form Defaults` za izlazne račune označite `Also acts as delivery note`.
3. Otvorite svoje artikle s prodajnim cijenama.
4. Unosite kupnje i prodaje kako nastaju.
5. Jednom mjesečno, ili prije nego što pogledate dobit, pokrenite `Inventory Cost Correction`.
6. Povremeno prebrojite zalihe i otpišite razliku. Pogledajte [Skladišta, međuskladišnice i otpisi](/inventory/locations-and-write-offs/).

## Izvještaji

| Izvještaj | Što prikazuje |
|---|---|
| `Inventory Value Summary` | Za svaki artikl u razdoblju: početnu vrijednost, nabavu, proizvodnju, usklađenja, trošak prodaje, završnu vrijednost |
| `Inventory Quantity Summary` | Isto to, u količinama |
| `Inventory Profit Margin` | Prodaju, trošak prodaje, dobit i maržu za svaki artikl |
| `Inventory Price List` | Vaše prodajne cijene |
| `Inventory Quantity by Location` | Količinu na raspolaganju u svakom skladištu |
