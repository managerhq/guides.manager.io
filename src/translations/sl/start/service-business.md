---
title: "Nastavitev storitvenega podjetja ene osebe"
navTitle: "Storitveno podjetje ene osebe"
description: "Nastavitev za samostojne podjetnike, svetovalce, obrtnike in druge samozaposlene, ki prodajajo svoj čas. Katere zavihke vklopiti, katere konte ustvariti in kaj izpustiti."
sourceHash: "dbb04d141310"
---
Ta nastavitev je primerna za vas, če delate sami zase in prodajate storitve: računovodja, odvetnik, svetovalec, vodovodar, mizar, serviser, oblikovalec, razvijalec. Nimate zalog, nimate zaposlenih, stvari običajno plačate ob nakupu in nimate družbenikov.

Želite pripravljati ponudbe, izdajati račune, beležiti čas in stroške za vsak posel, obračunati davek, če ga morate, in videti, koliko ste zaslužili. Vse spodaj opisano vzame približno pol ure.

## 1. Ustvarite podjetje

Ustvarite ga ter vnesite svoje podatke in logotip: glejte [Namestitev in novo podjetje](/start/install/).

## 2. Vklopite zavihke

Kliknite `Customize` in označite te.

| Zavihek | Zakaj |
|---|---|
| `Bank and Cash Accounts` | Vsako podjetje potrebuje vsaj eno mesto, kjer je denar, pa čeprav je to vaš žep |
| `Receipts`, `Payments` | Denar, ki pride, in denar, ki gre |
| `Customers`, `Sales Invoices` | Da strankam izdajate račune in vidite, kdo vam je še dolžan |
| `Capital Accounts` | Da beležite denar, ki ga vložite v podjetje in ga iz njega dvignete |

Te dodajte samo, če za vas veljajo.

| Zavihek ali nastavitev | Dodajte, če |
|---|---|
| `Sales Quotes` | Stranke pred začetkom dela pričakujejo ponudbo ali predračun |
| `Billable Time` | Zaračunavate po urah. Glejte [Zaračunljiv čas in stroški](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Za stranko plačate material ali druge stroške in ji jih nato zaračunate |
| `Expense Claims` | Stroške podjetja pogosto plačate z zasebnim denarjem. Glejte [Zahtevki za povračilo stroškov](/purchases/expense-claims/) |
| `Inter Account Transfers` | Imate več bančnih ali gotovinskih računov in med njimi prenašate denar |
| `Fixed Assets` | Imate opremo, orodje ali vozilo, ki ga amortizirate. Glejte [Opredmetena sredstva](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Kupujete z odlogom plačila in račune dobaviteljev plačate pozneje |

Če o kakem zavihku niste prepričani, ga pustite izklopljenega. Dodate ga lahko tisti dan, ko ga boste potrebovali.

## 3. Dodajte svoj bančni račun

Dodajte vsak račun, ki ga podjetje uporablja: glejte [Bančni in gotovinski računi](/banking/bank-accounts/). Poslovno kreditno kartico in ročno blagajno dodate na enak način.

## 4. Ustvarite svoje konte

Pojdite na `Settings` → `Chart of Accounts` in ustvarite konte prihodkov in stroškov, ki jih potrebujete. Seznam naj bo kratek.

| Vrsta | Primeri |
|---|---|
| Prihodki | »Honorarji« ali pa »Delo po urah« in »Delo po fiksni ceni«, če ju želite videti ločeno. »Drugi prihodki« za kakšno izjemno postavko |
| Stroški | »Najemnina«, »Telefon in internet«, »Potni stroški«, »Orodje in oprema«, »Zavarovanje«, »Strokovne storitve«, »Bančni stroški« |

::: tip Uskladite z davčnim obračunom
Poglejte, katere vrste stroškov so na davčnem obračunu, ki ga oddajate kot samozaposlena oseba, in konte stroškov poimenujte po njih. Ob koncu leta številke samo prepišete.
:::

Konte, ki jih potrebujejo zavihki, doda Manager, ko zavihek prvič uporabite: `Accounts receivable` s prvim računom, `Billable time` s prvim vnosom časa. Lahko jih preimenujete, ne morete pa jih izbrisati, dokler so v uporabi. Za edinega lastnika `Retained earnings` pomeni preprosto dobiček, ki ste ga pustili v podjetju. Lahko ga preimenujete, na primer v »Lastniški kapital«. Glejte [Kontni načrt](/accountants/chart-of-accounts/).

## 5. Dodajte sebe kot lastnika

Odprite `Capital Accounts` in dodajte en kapitalski račun na svoje ime. Denar, ki ga vložite, je prejem na ta račun. Denar, ki ga dvignete zase, je plačilo na ta račun. Ne eno ne drugo ni prihodek ali strošek. Glejte [Kapitalski računi](/assets/capital-accounts/).

## 6. Davek, če ga obračunavate

Če morate na svoje storitve obračunati prometni davek, DDV ali GST, pred prvim računom ustvarite davčne kode v `Settings` → `Tax Codes`: glejte [Davčne kode](/tax/tax-codes/). Prej v zgornji vrstici preverite `Extensions` (tako Manager na zaslonu imenuje razširitve), saj morda nastavitev za vašo državo že obstaja. Če vaše storitve niso obdavčene, to preskočite in davčna polja vam ne bodo v napoto.

## 7. Uredite videz računov

- Samodejno številčenje računov in običajne plačilne pogoje nastavite z gumbom `Form Defaults` na zavihku `Sales Invoices`.
- Bančne podatke in navodila za plačilo vpišite v nogo: glejte [Teme in noge](/customize/themes-and-footers/).
- Nastavite [elektronsko pošto](/customize/email/), da boste lahko račune pošiljali iz Managerja.

## Iz dneva v dan

| Kaj se zgodi | Kaj vnesete |
|---|---|
| Stranka vpraša za ceno | Prodajno ponudbo. Ko jo sprejme, z gumbom `Copy to` iz nje naredite račun |
| Delate po urah | Zaračunljiv delovni čas, sproti. Zaračunate ga, ko stranki izdate račun |
| Končate posel | Izdani račun |
| Stranka plača | Prejem, povezan z računom. Glejte [Prejemanje plačil](/sales/getting-paid/) |
| Nekaj za podjetje kupite s poslovnega računa | Plačilo, na konto stroškov |
| Nekaj za podjetje kupite s svojim denarjem | Zahtevek za povračilo stroškov, kjer v polju `Paid by` izberete sebe |
| Kupite material za posel ene stranke | Plačilo na konto `Billable expenses` z izbrano stranko |
| Dvignete denar zase | Plačilo na svoj kapitalski račun |

## Naj ostane preprosto

- Če vse stranke plačajo takoj in nihče ne potrebuje računa, lahko `Customers` in `Sales Invoices` izpustite ter vsako prodajo vnesete kot prejem.
- Če začenjate sredi leta ali prehajate z drugega programa, vnesite otvoritvene salde: glejte [Nastavitev za resno delo](/start/setup-checklist/).
- Niste prepričani, kako se bo kaj obnašalo? Najprej to preizkusite v [poskusnem podjetju](/start/practice-business/).
