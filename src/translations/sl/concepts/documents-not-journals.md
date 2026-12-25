---
title: "Kako Manager vodi knjige namesto vas"
navTitle: "Kako Manager vodi knjige"
description: "Kar se je zgodilo, vnesete kot prejem, plačilo ali račun. Manager to pretvori v dvostavne knjižbe. Tukaj je, kako je eno povezano z drugim."
sourceHash: "1e9c951303ec"
---
Starejši računovodski sistemi in večina učbenikov izhajajo iz dnevnika: zapišete knjižbo in jo nato prenesete v glavno knjigo. Manager dela obratno. Vnesete, **kaj se je zgodilo**, in sicer z vrsto dokumenta, ki ga podjetje že ima, Manager pa iz tega izpelje knjižbo.

## Vi vnašate dokumente

| Kaj se je zgodilo | Kaj vnesete v Manager | Zavihek |
|---|---|---|
| Na bančni ali gotovinski račun je prišel denar | Prejem | `Receipts` |
| Z bančnega ali gotovinskega računa je šel denar | Plačilo | `Payments` |
| Denar ste prenesli med svojimi računi | Prenos sredstev med računi | `Inter Account Transfers` |
| Stranki, ki bo plačala pozneje, ste izdali račun | Izdani račun | `Sales Invoices` |
| Dobavitelj vam je izdal račun, ki ga boste plačali pozneje | Prejeti račun | `Purchase Invoices` |
| Stranki ste vrnili denar ali zmanjšali njen dolg | Dobropis | `Credit Notes` |
| Dobavitelj je zmanjšal vaš dolg | Bremepis | `Debit Notes` |
| Nekdo je strošek podjetja plačal iz svojega žepa | Zahtevek za povračilo stroškov | `Expense Claims` |
| Zaposlenemu ste obračunali plačo | Plačilno listo | `Payslips` |
| Vse, kar ne sodi nikamor drugam | Temeljnico | `Journal Entries` |

Vsak zavihek vklopite šele, ko ga potrebujete. Podjetje, ki prodaja za gotovino in nima zalog, morda uporablja samo `Bank and Cash Accounts`, `Receipts` in `Payments`. Glejte [Izberite svoje zavihke](/start/tabs/).

## Manager naredi knjižbe

Vsak dokument ima stalen vzorec. Nekaj primerov, vsak za znesek 100 brez davka:

**Plačilo najemnine z bančnega računa**

| Konto | V breme | V dobro |
|---|--:|--:|
| Najemnina | 100.00 | |
| Denarna sredstva | | 100.00 |

**Izdani račun za svetovanje**

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti prejemov | 100.00 | |
| Prihodki od svetovanja | | 100.00 |

**Prejem od te stranke, s katerim plača račun**

| Konto | V breme | V dobro |
|---|--:|--:|
| Denarna sredstva | 100.00 | |
| Konti prejemov | | 100.00 |

Na dokumentih ste izbrali samo, »kateri bančni račun«, »katera stranka« in »kateri konto prihodkov ali stroškov«. Drugo stran je določila že vrsta dokumenta.

Celoten seznam je v vodniku [Kaj knjiži posamezna transakcija](/reference/postings/).

## Glavna knjiga je vedno ažurna

Manager knjižb v glavni knjigi ne shranjuje. Iz vaših dokumentov jih izračuna vsakič, ko prikaže številko. Iz tega sledijo tri koristne stvari:

- **Koraka »knjiženje« ni.** Dokument vpliva na poročila v trenutku, ko ga shranite.
- **Urejanje popravi vse.** Če na starem računu spremenite znesek, datum ali konto, se sprememba pokaže v vseh poročilih. Ničesar ni treba stornirati in vnašati znova.
- **Brisanje zares odstrani.** Izbrisan dokument na kontih ne pusti sledi.

Zaradi te svobode ima Manager tudi [datum zaklepanja](/accountants/lock-date/): ko je obdobje dokončno, ga zaklenete, da ga nihče ne spremeni po pomoti.

## Oglejte si knjižbe za katero koli številko

Na zavihku `Summary` je vsak saldo povezava. Kliknite številko ob vrstici `Accounts receivable` in Manager pokaže, kdo dolguje denar. Kliknite saldo stranke in Manager našteje račune in prejeme, ki ga sestavljajo. Kliknite številko ob kontu stroškov in videli boste vse transakcije na njem s stolpcema `Debit` in `Credit`.

Kadar je kakšna številka videti napačna, takole ugotovite, zakaj: kliknite jo in klikajte naprej, dokler ne pridete do dokumenta.

## Konti, ki jih nikoli ni treba ustvariti

Nekateri konti se pojavijo sami, ko začnete uporabljati kakšno funkcijo:

| Ko dodate | Manager doda konto |
|---|---|
| Bančni ali gotovinski račun | `Cash & cash equivalents` |
| Stranko | `Accounts receivable` |
| Dobavitelja | `Accounts payable` |
| Artikel na zalogi | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Zaposlenega | `Employee clearing account` |
| Opredmeteno sredstvo | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Davčno kodo | `Tax payable` |

Vsak od njih je ena sama vrstica v bilanci stanja, ki sešteva veliko manjših stanj. `Accounts receivable` je skupni dolg vseh strank; znesek za vsako stranko je na zavihku `Customers`. Računovodje jim pravijo **nadzorni konti**. Lahko jih preimenujete in lahko jih razdelite, ne morete pa jih izbrisati, dokler je funkcija v uporabi. Več v vodniku [Nadzorni konti](/accountants/control-accounts/).

Konte prihodkov in stroškov oblikujete sami. Glejte [Kontni načrt](/accountants/chart-of-accounts/).

## Kadar Manager ne ve, kam kaj spada

Če vrstico shranite, ne da bi izbrali konto, gre znesek na konto z imenom `Suspense`. Na zavihku `Summary` se pojavi samo, kadar je na njem kaj. Imejte ga za seznam opravil: kliknite saldo, odprite vsako transakcijo in izberite pravi konto. Urejene poslovne knjige na kontu `Suspense` nimajo salda. Glejte [Konto nerazvrščenih knjižb](/accountants/suspense/).
