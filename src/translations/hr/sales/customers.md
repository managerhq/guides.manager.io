---
title: "Kupci"
description: "Dodajte osobe i tvrtke kojima prodajete uz odgodu plaćanja, pročitajte koliko vam tko duguje i šaljite izvode."
sourceHash: "810b109ce1fd"
---
Kupac je u Manageru netko kome šaljete račune i tko plaća naknadno. Za nekoga tko plaća odmah ne treba vam zapis o kupcu: evidentirajte [uplatnicu](/banking/receipts-and-payments/) i upišite njegovo ime.

Karticu `Customers` uključite klikom na `Customize`.

## Dodavanje kupca

Otvorite `Customers`, kliknite `New Customer`, ispunite obrazac i kliknite `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Naziv kupca, ispisuje se na dokumentima |
| `Code` | Nije obavezno. Pri odabiru kupca možete umjesto naziva upisati šifru |
| `Credit limit` | Najveći iznos koji ste spremni da vam kupac duguje. Manager prikazuje koliko je limita još preostalo. Ne sprječava vas da fakturirate i iznad njega |
| `Currency` | Prikazuje se ako imate strane valute. Svaka ponuda, narudžba, račun i odobrenje za ovog kupca tada su u toj valuti |
| `Billing address` | Automatski se upisuje na ponude, narudžbe, račune i odobrenja |
| `Delivery address` | Upisuje se na otpremnice. Prikazuje se ako koristite karticu `Delivery Notes` |
| `Email` | Koristi se kada kupcu šaljete dokument e-poštom |
| `Division` | Prikazuje se ako koristite odjele |
| `Control account` | Prikazuje se ako ste za kupce izradili prilagođena sintetička konta |
| `Autofill` → `Sales Invoice` → `Due date` | Vaši uvjeti plaćanja za ovog kupca, na primjer `Net` 30 `Days`. Novi računi za tog kupca počinju s tim uvjetima |
| `Autofill` → `Billable Time` → `Hourly rate` | Prikazuje se ako koristite naplativo vrijeme |
| `Inactive` | Skriva kupca s popisa. Povijest ostaje sačuvana |

::: tip Čemu služe šifre
Polje `Code` omogućuje razlikovanje dvaju kupaca istog naziva. Pomoću njega možete i svaki odjel ili podružnicu jednog velikog kupca voditi kao zasebnog kupca, svakog s vlastitim računima i saldom.
:::

Za sve ostalo što želite bilježiti o kupcu, primjerice dostavnu rutu ili prodajnu regiju, dodajte [prilagođeno polje](/customize/custom-fields/).

Novi kupac ne duguje ništa. Ako vam je kupac već dugovao novac kada ste počeli koristiti Manager, unesite njegove neplaćene račune: pogledajte [Početna stanja](/accountants/starting-balances/).

## Uklanjanje kupca

Kupca možete izbrisati samo dok se ništa ne poziva na njega: `Edit`, zatim `Delete`. Čim kupac ima račune ili druge transakcije, Manager to odbija i navodi što se na njega poziva. Umjesto toga označite `Inactive`. Ako se kupac vrati, poništite tu oznaku.

## Čitanje popisa

Stupce birate pomoću `Edit columns`. Najkorisniji su:

| Stupac | Značenje |
|---|---|
| `Accounts receivable` | Koliko vam kupac sada duguje, u njegovoj valuti. Kliknite za transakcije od kojih se iznos sastoji |
| `Status` | `Paid` kada je saldo nula, `Unpaid` kada kupac duguje vama, `Overpaid` kada vi dugujete kupcu |
| `Available credit` | `Credit limit` umanjen za `Accounts receivable`. Prazno ako limit nije postavljen |
| `Uninvoiced` | Naplativo vrijeme i naplativi troškovi za kupca koje još niste fakturirali. Kliknite da biste ih fakturirali |
| `Qty to deliver` | Roba koju ste kupcu fakturirali, ali je još niste isporučili |
| `Qty to invoice` | Roba koju ste kupcu isporučili, ali je još niste fakturirali |
| `Withholding tax receivable` | Porez koji je kupac odbio od uplata, a za koji čekate potvrdu |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Koliko kupac ima dokumenata svake vrste. Kliknite broj da biste ih vidjeli |

Zbroj stupca `Accounts receivable` jednak je stavci `Accounts receivable` u vašoj bilanci.

## Kupac s pretplatom

`Overpaid` i negativan iznos u stupcu `Accounts receivable` znače da vi dugujete kupcu. To se događa kada:

- kupac plati predujam prije nego što ste izdali račun,
- kupac plati dvaput ili plati previše, ili
- izdate odobrenje nakon što je kupac već platio.

Pretplata se automatski iskoristi za sljedeći račun tog kupca. Ako umjesto toga želite vratiti novac, pogledajte [Odobrenja i povrati novca](/sales/credit-notes/).

## Izvodi

Izvod je pregled koji šaljete kupcu da ga podsjetite koliko duguje. Manager ga naziva „izjava kupca”. Postoje dvije vrste, obje pod `Reports`:

| Izvještaj | Prikazuje | Koristite ga |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Svaki neplaćeni račun s datumom dospijeća i preostalim dugom | Za opominjanje na plaćanje |
| `Customer Statements (Transactions)` | Svaki račun, odobrenje i uplatu u razdoblju, s tekućim saldom | Kada kupac želi usporediti svoju evidenciju s vašom |

Kliknite izvještaj, zatim `New Report`, odaberite kupca i datume te kliknite `Create`. Izvod zatim možete ispisati (`Print`), spremiti kao `PDF` ili poslati e-poštom (`Email`).

Izvod nema nikakav učinak na vaše knjigovodstvo. Na izvodu transakcija računi su dugovne stavke (kupac duguje više), a uplate potražne stavke (kupac duguje manje).

::: note Gotovinske prodaje nema na izvodima
Izvod prikazuje ono što je prošlo kroz kupčev saldo na kontu `Accounts receivable`. Prodaja evidentirana samo kao uplatnica na konto prihoda nikada nije dotaknula taj saldo, pa se ne pojavljuje, čak i ako ste kupca odabrali u polju `Paid by`.
:::

## Tko vam duguje i koliko kasni

`Reports` → `Aged Receivables` navodi neplaćene račune prema tome koliko su dugo dospjeli. Pregledavajte ga svaki tjedan. Pogledajte [Svi izvještaji](/reports/all-reports/).

## Portal za kupce

U poslužiteljskom izdanju i izdanju u oblaku možete kupcu omogućiti da svoje dokumente pregledava na internetu.

### Postavljanje portala

Idite na `Settings` → `Customer Portals`, kliknite `New Customer Portal`, odaberite kupca i označite što smije vidjeti: ponude, narudžbe kupaca, izlazne račune, odobrenja, otpremnice.

### Davanje pristupa kupcu

Nema korisničkog imena ni lozinke. Portal je web-adresa koja sadrži dugačak nasumični identifikator i može ga otvoriti svatko tko ima tu adresu.

1. U `Settings` → `Customer Portals` kliknite `View` uz portal.
2. Polje `Customer Portal` prikazuje poveznicu `Go to Customer Portal`. Kopirajte adresu te poveznice.
3. Pošaljite adresu kupcu.

### Što kupac vidi

- Stranicu `Summary` sa svojim nazivom, adresom računa, adresom isporuke i e-poštom, onako kako ih imate u evidenciji.
- Popis za svaku vrstu dokumenata koju ste označili. Popis računa za svaki račun prikazuje ukupan iznos, preostali dug i je li plaćen.
- Svaki se dokument može otvoriti i ispisati.

Portal je samo za čitanje. Kupac ne može ništa mijenjati i ne vidi uplatnice, izvode ni izvještaje. Portal čita vaše stvarne podatke, pa se novi ili izmijenjeni račun pojavi čim kupac sljedeći put pogleda.

### Što treba znati

- Kupčev preglednik mora moći pristupiti vašem Manageru. U izdanju u oblaku to je uvijek tako. U poslužiteljskom izdanju vaš poslužitelj mora biti dostupan s interneta. U izdanju za stolna računala poveznica se otvara samo na vašem računalu.
- Da biste promijenili što kupac vidi, uredite portal i označite vrste dokumenata ili im poništite oznaku.
- Da biste zatvorili portal, uredite ga i kliknite `Delete`. Adresa odmah prestaje raditi.

::: warning S poveznicom postupajte kao s ključem
Svatko tko dođe do adrese vidi iste dokumente, s vašim cijenama na njima. Adresu nije moguće pogoditi, ali je moguće proslijediti je. Označite samo one vrste dokumenata koje kupcu trebaju i izbrišite portal ako adresa dospije u pogrešne ruke.
:::

## Dobavljač koji je ujedno i kupac

Izradite ga po jednom na svakoj kartici. Na zaslonu `View` kupca naredba `Copy to` → `New Supplier` prenosi podatke. Njegova se dva salda vode odvojeno. Kako prebiti jedan s drugim, pogledajte u [Plaćanje dobavljačima](/purchases/paying-suppliers/).
