---
title: "Kupci"
description: "Dodajte osobe i firme kojima prodajete na odgodu, pročitajte koliko vam svaka od njih duguje i šaljite izvode."
sourceHash: "810b109ce1fd"
---
Kupac je u Manageru neko kome šaljete fakture i ko plaća kasnije. Za nekoga ko plaća odmah ne treba vam evidencija kupca: unesite [priznanicu](/banking/receipts-and-payments/) i upišite njegovo ime.

Karticu `Customers` uključite pomoću opcije `Customize`.

## Dodavanje kupca

Otvorite `Customers`, kliknite na `New Customer`, popunite obrazac i kliknite na `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Naziv kupca, koji se ispisuje na dokumentima |
| `Code` | Nije obavezno. Pri odabiru kupca možete umjesto naziva upisati šifru |
| `Credit limit` | Najveći iznos koji ste spremni da vam kupac duguje. Manager prikazuje koliko je limita još preostalo. Ne sprečava vas da fakturišete i preko njega |
| `Currency` | Prikazuje se ako imate strane valute. Svaka ponuda, narudžba, faktura i knjižno odobrenje za tog kupca tada su u toj valuti |
| `Billing address` | Automatski se upisuje na ponude, narudžbe, fakture i knjižna odobrenja |
| `Delivery address` | Upisuje se na dostavnice. Prikazuje se ako koristite karticu `Delivery Notes` |
| `Email` | Koristi se kada kupcu šaljete dokument emailom |
| `Division` | Prikazuje se ako koristite divizije |
| `Control account` | Prikazuje se ako ste za kupce kreirali vlastite kontrolne račune |
| `Autofill` → `Sales Invoice` → `Due date` | Vaši uslovi plaćanja za tog kupca, na primjer `Net` 30 `Days`. Nove fakture za tog kupca počinju s tim uslovima |
| `Autofill` → `Billable Time` → `Hourly rate` | Prikazuje se ako koristite naplativo vrijeme |
| `Inactive` | Sakriva kupca s lista. Historija ostaje sačuvana |

::: tip Čemu služe šifre
Polje `Code` omogućava da razlikujete dva kupca s istim nazivom. Pomoću njega možete i svaki odjel ili poslovnicu jednog velikog kupca voditi kao zasebnog kupca, svakog sa svojim fakturama i svojim saldom.
:::

Za sve ostalo što želite čuvati o kupcu, kao što je ruta dostave ili prodajna regija, dodajte [dodatno polje](/customize/custom-fields/).

Novi kupac ne duguje ništa. Ako vam je kupac već dugovao novac kada ste počeli koristiti Manager, unesite njegove neplaćene fakture: pogledajte [Početna stanja](/accountants/starting-balances/).

## Uklanjanje kupca

Kupca možete izbrisati samo dok se ništa ne poziva na njega: `Edit`, zatim `Delete`. Čim kupac ima fakture ili druge transakcije, Manager to odbija i navodi šta se na njega poziva. Umjesto toga označite `Inactive`. Uklonite oznaku ako se kupac vrati.

## Čitanje liste

Kolone birate pomoću opcije `Edit columns`. Najkorisnije su:

| Kolona | Značenje |
|---|---|
| `Accounts receivable` | Koliko vam kupac trenutno duguje, u njegovoj valuti. Kliknite da vidite transakcije od kojih se iznos sastoji |
| `Status` | `Paid` kada je saldo nula, `Unpaid` kada kupac duguje vama, `Overpaid` kada vi dugujete kupcu |
| `Available credit` | `Credit limit` umanjen za `Accounts receivable`. Prazno ako limit nije postavljen |
| `Uninvoiced` | Naplativo vrijeme i naplativi troškovi za kupca koje još niste fakturisali. Kliknite da ih fakturišete |
| `Qty to deliver` | Roba koju ste kupcu fakturisali, ali je još niste isporučili |
| `Qty to invoice` | Roba koju ste kupcu isporučili, ali je još niste fakturisali |
| `Withholding tax receivable` | Porez koji je kupac odbio od plaćanja, a za koji čekate potvrdu |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` (priznanice) | Koliko kupac ima dokumenata svake vrste. Kliknite na broj da ih vidite |

Zbir kolone `Accounts receivable` jednak je poziciji `Accounts receivable` u vašem bilansu stanja.

## Kupac s potražnim saldom

`Overpaid` i negativan iznos u koloni `Accounts receivable` znače da vi dugujete kupcu. To se dešava kada je kupac:

- uplatio avans prije nego što ste mu fakturisali,
- platio dva puta ili platio previše, ili
- već bio platio, a vi ste nakon toga izdali knjižno odobrenje.

Preplata se automatski iskoristi za njegovu sljedeću fakturu. Ako umjesto toga želite vratiti novac, pogledajte [Knjižna odobrenja i povrat novca](/sales/credit-notes/).

## Izvodi

Izvod je pregled koji šaljete kupcu da ga podsjetite koliko duguje. Postoje dvije vrste, obje u kartici `Reports`:

| Izvještaj | Prikazuje | Kada ga koristiti |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Svaku neplaćenu fakturu s datumom dospijeća i preostalim dugom | Za opominjanje na plaćanje |
| `Customer Statements (Transactions)` | Svaku fakturu, knjižno odobrenje i uplatu u periodu, s tekućim saldom | Kada kupac želi uskladiti svoju evidenciju s vašom |

Kliknite na izvještaj, zatim na `New Report`, odaberite kupca i datume, pa kliknite na `Create`. Izvod zatim možete odštampati (`Print`), napraviti `PDF` ili ga poslati emailom (`Email`).

Izvod nema nikakav uticaj na vaše knjige. Na izvodu transakcija fakture su na dugovnoj strani (kupac duguje više), a uplate na potražnoj (kupac duguje manje).

::: note Gotovinske prodaje nisu na izvodima
Izvod prikazuje ono što je prošlo kroz saldo kupca na kontu `Accounts receivable`. Prodaja evidentirana samo kao priznanica na konto prihoda nikada nije dotakla taj saldo, pa se na izvodu ne pojavljuje, čak ni ako ste kupca odabrali u polju `Paid by`.
:::

## Ko vam duguje i koliko kasni

`Reports` → `Aged Receivables` prikazuje neplaćene fakture prema tome koliko kasne. Pogledajte ga svake sedmice. Pogledajte [Svi izvještaji](/reports/all-reports/).

## Portal za kupce

U serverskom i cloud izdanju možete kupcu omogućiti da svoje dokumente pregleda na internetu.

### Postavljanje portala

Idite na `Settings` → `Customer Portals`, kliknite na `New Customer Portal`, odaberite kupca i označite šta smije vidjeti: prodajne ponude, prodajne narudžbe, prodajne fakture, knjižna odobrenja, dostavnice.

### Davanje pristupa kupcu

Nema korisničkog imena ni lozinke. Portal je web-adresa koja sadrži dugačak nasumičan identifikator i može ga otvoriti svako ko ima tu adresu.

1. U `Settings` → `Customer Portals` kliknite na `View` pored portala.
2. Polje `Customer Portal` prikazuje link `Go to Customer Portal`. Kopirajte adresu tog linka.
3. Pošaljite adresu kupcu.

### Šta kupac vidi

- Stranicu `Summary` s njegovim nazivom, adresom za fakturisanje, adresom isporuke i email adresom, onako kako ih imate u evidenciji.
- Listu za svaku vrstu dokumenta koju ste označili. Lista faktura prikazuje ukupan iznos svake fakture, preostali dug i da li je plaćena.
- Svaki dokument može se otvoriti i odštampati.

Portal služi samo za pregled. Kupac ne može ništa mijenjati i ne može vidjeti priznanice, izvode ni izvještaje. Portal čita vaše stvarne podatke, pa se nova ili izmijenjena faktura pojavi čim kupac sljedeći put pogleda.

### Šta treba znati

- Preglednik kupca mora moći pristupiti vašem Manageru. U cloud izdanju to je uvijek slučaj. U serverskom izdanju vaš server mora biti dostupan s interneta. U desktop izdanju link se otvara samo na vašem računaru.
- Da promijenite šta kupac vidi, uredite portal i označite vrste dokumenata ili uklonite oznaku s njih.
- Da zatvorite portal, uredite ga i kliknite na `Delete`. Adresa odmah prestaje raditi.

::: warning Čuvajte link kao ključ
Svako ko dođe do adrese vidi iste dokumente, zajedno s vašim cijenama. Adresa se ne može pogoditi, ali se može proslijediti. Označite samo one vrste dokumenata koje kupcu trebaju i izbrišite portal ako adresa dospije u pogrešne ruke.
:::

## Dobavljač koji je ujedno i kupac

Kreirajte ga po jednom u svakoj kartici. Na ekranu `View` kod kupca opcija `Copy to` → `New Supplier` prenosi podatke. Njegova dva salda vode se odvojeno. Da prebijete jedan s drugim, pogledajte [Plaćanje dobavljačima](/purchases/paying-suppliers/).
