---
title: "Stranke"
description: "Dodajte osebe in podjetja, ki jim prodajate na odloženo plačilo, preberite, koliko vam vsak dolguje, in pošiljajte izpiske."
sourceHash: "810b109ce1fd"
---
Stranka je v Managerju nekdo, ki mu pošiljate račune in ki plača pozneje. Za nekoga, ki plača takoj, zapisa o stranki ne potrebujete: vnesite [prejem](/banking/receipts-and-payments/) in vtipkajte njegovo ime.

Zavihek `Customers` vklopite z gumbom `Customize`.

## Dodajanje stranke

Odprite zavihek `Customers`, kliknite `New Customer`, izpolnite obrazec in kliknite `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Naziv stranke, ki se izpiše na dokumentih |
| `Code` | Neobvezno. Pri izbiri stranke lahko namesto naziva vtipkate kodo |
| `Credit limit` | Najvišji znesek, ki ste ga stranki pripravljeni kreditirati. Manager pokaže, koliko limita je še na voljo. Izdaje računov nad to mejo vam ne prepreči |
| `Currency` | Prikaže se, če uporabljate tuje valute. Vse ponudbe, naročila, računi in dobropisi za to stranko so potem v tej valuti |
| `Billing address` | Samodejno se vpiše na ponudbe, naročila, račune in dobropise |
| `Delivery address` | Vpiše se na dostavnice. Prikaže se, če uporabljate zavihek `Delivery Notes` |
| `Email` | Uporabi se, ko stranki dokument pošljete po elektronski pošti |
| `Division` | Prikaže se, če uporabljate oddelke |
| `Control account` | Prikaže se, če ste za stranke ustvarili lastne nadzorne konte |
| `Autofill` → `Sales Invoice` → `Due date` | Vaši plačilni pogoji za to stranko, na primer `Net` 30 `Days`. Novi računi za stranko se začnejo s temi pogoji |
| `Autofill` → `Billable Time` → `Hourly rate` | Prikaže se, če uporabljate zaračunljiv delovni čas |
| `Inactive` | Stranko skrije s seznamov. Zgodovina se ohrani |

::: tip Čemu so kode koristne
Polje `Code` loči dve stranki z enakim nazivom. Omogoča tudi, da vsak oddelek ali podružnico ene velike stranke vodite kot samostojno stranko, vsako s svojimi računi in svojim saldom.
:::

Za vse drugo, kar želite hraniti o stranki, na primer dostavno pot ali prodajno območje, dodajte [nastavljivo polje](/customize/custom-fields/).

Nova stranka ne dolguje ničesar. Če vam je stranka dolgovala denar že takrat, ko ste začeli uporabljati Manager, vnesite njene neplačane račune: glejte [Otvoritveni saldi](/accountants/starting-balances/).

## Odstranitev stranke

Stranko lahko zbrišete le, dokler se nanjo nič ne sklicuje: `Edit`, nato `Delete`. Ko ima stranka račune ali druge transakcije, Manager brisanje zavrne in izpiše, kaj se nanjo sklicuje. Namesto tega označite polje `Inactive`. Če se stranka vrne, kljukico odstranite.

## Branje seznama

Stolpce izberete z gumbom `Edit columns`. Najkoristnejši so:

| Stolpec | Pomen |
|---|---|
| `Accounts receivable` | Koliko vam stranka trenutno dolguje, v njeni valuti. Kliknite znesek in videli boste transakcije, iz katerih je sestavljen |
| `Status` | `Paid`, ko je saldo enak nič, `Unpaid`, ko stranka dolguje vam, `Overpaid`, ko vi dolgujete njej |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Prazno, če limit ni določen |
| `Uninvoiced` | Zaračunljiv delovni čas in plačljivi stroški za stranko, ki jih še niste zaračunali. Kliknite, da zanje izdate račun |
| `Qty to deliver` | Blago, ki ste ga stranki že zaračunali, niste pa ga še dostavili |
| `Qty to invoice` | Blago, ki ste ga stranki že dostavili, niste pa ga še zaračunali |
| `Withholding tax receivable` | Davek, ki ga je stranka odtegnila od plačil in za katerega še čakate potrdilo |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Koliko posameznih dokumentov ima stranka. Kliknite število, da jih vidite |

Seštevek stolpca `Accounts receivable` je enak postavki `Accounts receivable` v vaši bilanci stanja.

## Stranka s saldom v dobro

Status `Overpaid` in negativen znesek v stolpcu `Accounts receivable` pomenita, da vi dolgujete stranki. To se zgodi, kadar:

- je stranka plačala avans, preden ste izdali račun,
- je plačala dvakrat ali preveč, ali
- ste izdali dobropis, potem ko je že plačala.

Saldo v dobro se samodejno porabi z naslednjim računom stranke. Če ji želite denar raje vrniti, glejte [Dobropisi in vračila](/sales/credit-notes/).

## Izpiski

Izpisek je povzetek, ki ga pošljete stranki, da jo opomnite, koliko vam dolguje. Obstajata dve vrsti, obe najdete na zavihku `Reports`:

| Poročilo | Kaj prikaže | Kdaj ga uporabite |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Vsak neplačan račun z datumom zapadlosti in odprtim zneskom | Za opominjanje na plačilo |
| `Customer Statements (Transactions)` | Vse račune, dobropise in plačila v obdobju s tekočim saldom | Ko želi stranka svoje evidence uskladiti z vašimi |

Kliknite poročilo, nato `New Report`, izberite stranko in datuma ter kliknite `Create`. Izpisek lahko nato natisnete z gumbom `Print`, ga shranite z gumbom `PDF` ali pošljete z gumbom `Email`.

Izpisek ne vpliva na vaše knjige. Na izpisku transakcij so računi knjiženi v breme (stranka dolguje več), plačila pa v dobro (stranka dolguje manj).

::: note Gotovinske prodaje ni na izpiskih
Izpisek prikaže, kar je šlo skozi saldo stranke na kontu `Accounts receivable`. Prodaja, ki ste jo vnesli samo kot prejem na konto prihodkov, se tega salda ni nikoli dotaknila, zato je na izpisku ni, tudi če ste stranko izbrali v polju `Paid by`.
:::

## Kdo vam dolguje in koliko zamuja

Poročilo `Reports` → `Aged Receivables` razvrsti neplačane račune po tem, koliko časa so že zapadli. Preglejte ga vsak teden. Glejte [Vsa poročila](/reports/all-reports/).

## Portal za stranke

V strežniški izdaji in izdaji v oblaku lahko stranki omogočite, da si svoje dokumente ogleda prek spleta. Manager portal za stranke na zaslonu imenuje »vizitka«.

### Nastavitev portala

Pojdite na `Settings` → `Customer Portals`, kliknite `New Customer Portal`, izberite stranko in označite, kaj sme videti: prodajne ponudbe, naročila, izdane račune, dobropise, dostavnice.

### Omogočite stranki dostop

Uporabniškega imena in gesla ni. Portal je spletni naslov, ki vsebuje dolg naključen identifikator, in odpre ga lahko vsak, ki ima ta naslov.

1. V `Settings` → `Customer Portals` pri portalu kliknite `View`.
2. Polje `Customer Portal` prikaže povezavo `Go to Customer Portal`. Kopirajte naslov te povezave.
3. Naslov pošljite stranki.

### Kaj vidi stranka

- Stran `Summary` z njenim nazivom, naslovom za račun, naslovom za dostavo in elektronskim naslovom, kot jih imate v evidenci.
- Seznam za vsako vrsto dokumenta, ki ste jo označili. Seznam računov pri vsakem računu prikaže skupni znesek, odprti znesek in ali je plačan.
- Vsak dokument je mogoče odpreti in natisniti.

Portal je namenjen samo branju. Stranka ne more ničesar spremeniti in ne vidi prejemov, izpiskov ali poročil. Portal bere vaše trenutne podatke, zato se nov ali popravljen račun prikaže, ko stranka naslednjič pogleda.

### Dobro je vedeti

- Brskalnik stranke mora imeti dostop do vašega Managerja. V izdaji v oblaku je to vedno izpolnjeno. V strežniški izdaji mora biti vaš strežnik dosegljiv z interneta. V namizni izdaji se povezava odpre samo na vašem računalniku.
- Če želite spremeniti, kaj stranka vidi, uredite portal in označite vrste dokumentov ali kljukice odstranite.
- Če želite portal zapreti, ga uredite in kliknite `Delete`. Naslov takoj preneha delovati.

::: warning S povezavo ravnajte kot s ključem
Vsak, ki pride do naslova, vidi iste dokumente, skupaj z vašimi cenami. Naslova ni mogoče uganiti, mogoče pa ga je posredovati naprej. Označite samo tiste vrste dokumentov, ki jih stranka potrebuje, in portal zbrišite, če naslov pride v napačne roke.
:::

## Dobavitelj, ki je tudi stranka

Ustvarite ga enkrat na vsakem zavihku. Na zaslonu `View` stranke ukaz `Copy to` → `New Supplier` prenese podatke. Oba salda se vodita ločeno. Kako enega pobotate z drugim, preberite v vodniku [Plačevanje dobaviteljem](/purchases/paying-suppliers/).
