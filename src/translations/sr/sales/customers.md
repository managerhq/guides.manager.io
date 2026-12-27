---
title: "Kupci"
description: "Dodajte lica i preduzeća kojima prodajete na odloženo plaćanje, pročitajte koliko vam ko duguje i šaljite kartice kupaca."
sourceHash: "810b109ce1fd"
---
Kupac je u Manageru neko kome šaljete fakture i ko plaća kasnije. Za nekoga ko plaća odmah ne treba vam zapis o kupcu: evidentirajte [uplatu](/banking/receipts-and-payments/) i ukucajte njegovo ime.

Uključite tab `Customers` pomoću opcije `Customize`.

## Dodavanje kupca

Otvorite tab `Customers`, kliknite na `New Customer`, popunite obrazac i kliknite na `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Naziv kupca, štampa se na dokumentima |
| `Code` | Nije obavezno. Pri izboru kupca možete umesto naziva da ukucate šifru |
| `Credit limit` | Najveći iznos koji ste spremni da vam kupac duguje. Manager prikazuje koliko je kredita preostalo. Ne sprečava vas da fakturišete preko limita |
| `Currency` | Prikazuje se ako imate strane valute. Svaka ponuda, porudžbina, faktura i knjižno odobrenje za ovog kupca tada glasi na tu valutu |
| `Billing address` | Automatski se popunjava na ponudama, porudžbinama, fakturama i knjižnim odobrenjima |
| `Delivery address` | Popunjava se na otpremnicama. Prikazuje se ako koristite tab `Delivery Notes` |
| `Email` | Koristi se kada kupcu šaljete dokument e-poštom |
| `Division` | Prikazuje se ako koristite ogranke |
| `Control account` | Prikazuje se ako ste za kupce napravili sopstvene kontrolne račune |
| `Autofill` → `Sales Invoice` → `Due date` | Vaši uslovi plaćanja za ovog kupca, na primer `Net` 30 `Days`. Nove fakture za tog kupca počinju sa tim uslovima |
| `Autofill` → `Billable Time` → `Hourly rate` | Prikazuje se ako koristite naplativo vreme |
| `Inactive` | Sakriva kupca sa spiskova. Istorija se čuva |

::: tip Čemu služe šifre
Polje `Code` omogućava da razlikujete dva kupca sa istim nazivom. Pomoću njega možete i svako odeljenje ili poslovnicu jednog velikog kupca da unesete kao zasebnog kupca, svakog sa sopstvenim fakturama i saldom.
:::

Za sve ostalo što želite da čuvate o kupcu, kao što su ruta isporuke ili prodajni region, dodajte [prilagođeno polje](/customize/custom-fields/).

Novi kupac ne duguje ništa. Ako vam je kupac već dugovao novac kada ste počeli da koristite Manager, unesite njegove neplaćene fakture: pogledajte [Početna stanja](/accountants/starting-balances/).

## Uklanjanje kupca

Kupca možete izbrisati samo dok se ništa na njega ne poziva: `Edit`, zatim `Delete`. Čim kupac ima fakture ili druge transakcije, Manager to odbija i navodi šta se na kupca poziva. Umesto toga označite `Inactive`. Uklonite oznaku ako se kupac vrati.

## Čitanje spiska

Kolone birate preko opcije `Edit columns`. Najkorisnije su:

| Kolona | Značenje |
|---|---|
| `Accounts receivable` | Koliko vam kupac trenutno duguje, u njegovoj valuti. Kliknite da vidite transakcije koje stoje iza tog iznosa |
| `Status` | `Paid` kada je saldo nula, `Unpaid` kada kupac duguje vama, `Overpaid` (to jest preplaćeno) kada vi dugujete njemu |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Prazno ako limit nije postavljen |
| `Uninvoiced` | Naplativo vreme i naplativi troškovi za kupca koje još niste fakturisali. Kliknite da ih fakturišete |
| `Qty to deliver` | Roba koju ste kupcu fakturisali, ali je još niste isporučili |
| `Qty to invoice` | Roba koju ste kupcu isporučili, ali je još niste fakturisali |
| `Withholding tax receivable` | Porez koji je kupac odbio od uplata, a za koji čekate potvrdu |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Koliko kupac ima dokumenata svake vrste. Kliknite na broj da ih vidite |

Zbir kolone `Accounts receivable` jednak je redu `Accounts receivable` u vašem bilansu stanja.

## Kupac sa potražnim saldom

Status `Overpaid` i negativan iznos u koloni `Accounts receivable` znače da vi dugujete kupcu. To se dešava kada:

- je uplatio avans pre nego što ste fakturisali,
- je platio dva puta ili je platio previše, ili
- ste izdali knjižno odobrenje nakon što je već platio.

Preplata se automatski troši na njegovu sledeću fakturu. Ako umesto toga želite da vratite novac, pogledajte [Knjižna odobrenja i povraćaj novca](/sales/credit-notes/).

## Kartice kupaca

Kartica kupca je pregled koji šaljete kupcu da biste ga podsetili koliko duguje. Postoje dve vrste, obe u delu `Reports`:

| Izveštaj | Prikazuje | Kada ga koristiti |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Svaku neplaćenu fakturu sa rokom plaćanja i preostalim dugom | Kada tražite naplatu |
| `Customer Statements (Transactions)` | Svaku fakturu, knjižno odobrenje i uplatu u periodu, sa tekućim saldom | Kada kupac želi da uporedi svoju evidenciju sa vašom |

Kliknite na izveštaj, zatim na `New Report`, izaberite kupca i datume, pa `Create`. Iz kartice možete da izaberete `Print`, da napravite `PDF` ili da je pošaljete preko opcije `Email`.

Kartica nema nikakav uticaj na vaša konta. Na kartici sa transakcijama fakture su na dugovnoj strani (kupac duguje više), a uplate na potražnoj (kupac duguje manje).

::: note Gotovinske prodaje se ne vide na karticama
Kartica prikazuje ono što je prošlo kroz saldo kupca na kontu `Accounts receivable`. Prodaja evidentirana samo kao uplata na konto prihoda nikada nije dotakla taj saldo, pa se ne pojavljuje, čak ni ako ste kupca izabrali u polju `Paid by`.
:::

## Ko vam duguje i koliko kasni

Izveštaj `Reports` → `Aged Receivables` navodi neplaćene fakture prema tome koliko je prošlo od roka plaćanja. Pogledajte ga svake nedelje. Pogledajte [Svi izveštaji](/reports/all-reports/).

## Portal za kupce

U serverskom i cloud izdanju možete omogućiti kupcu da svoje dokumente pregleda preko interneta.

### Podešavanje portala

Idite na `Settings` → `Customer Portals`, kliknite na `New Customer Portal`, izaberite kupca i označite šta sme da vidi: ponude kupcu, porudžbine kupca (na ekranu „Predračuni“), izlazne fakture, knjižna odobrenja, otpremnice.

### Davanje pristupa kupcu

Nema korisničkog imena ni lozinke. Portal je veb-adresa koja sadrži dugačak nasumičan identifikator i svako ko ima tu adresu može da ga otvori.

1. U delu `Settings` → `Customer Portals` kliknite na `View` kod portala.
2. Polje `Customer Portal` prikazuje link `Go to Customer Portal`. Kopirajte adresu tog linka.
3. Pošaljite adresu kupcu.

### Šta kupac vidi

- Stranicu `Summary` sa svojim nazivom, adresom za dostavu računa, adresom isporuke i adresom e-pošte, onako kako ih vi imate u evidenciji.
- Spisak za svaku vrstu dokumenta koju ste označili. Spisak faktura za svaku fakturu prikazuje ukupan iznos, preostali dug i da li je plaćena.
- Svaki dokument može da se otvori i odštampa.

Portal služi samo za čitanje. Kupac ne može ništa da menja i ne vidi uplate, kartice ni izveštaje. Portal čita vaše aktuelne podatke, pa se nova ili izmenjena faktura pojavi čim kupac sledeći put pogleda.

### Šta treba znati

- Pregledač kupca mora da ima pristup vašem Manageru. U cloud izdanju to je uvek slučaj. U serverskom izdanju vaš server mora biti dostupan sa interneta. U desktop izdanju link se otvara samo na vašem računaru.
- Da biste promenili šta kupac vidi, izmenite portal i označite vrste dokumenata ili im uklonite oznaku.
- Da biste zatvorili portal, izmenite ga i kliknite na `Delete`. Adresa odmah prestaje da radi.

::: warning Postupajte sa linkom kao sa ključem
Svako ko dođe do adrese vidi iste dokumente, sa vašim cenama. Adresa ne može da se pogodi, ali može da se prosledi. Označite samo one vrste dokumenata koje su kupcu potrebne i izbrišite portal ako adresa dospe u pogrešne ruke.
:::

## Dobavljač koji je ujedno i kupac

Napravite ga po jednom na svakom tabu. Na ekranu `View` kod kupca, `Copy to` → `New Supplier` prenosi podatke. Njegova dva salda vode se odvojeno. Da biste jedan prebili drugim, pogledajte [Plaćanje dobavljačima](/purchases/paying-suppliers/).
