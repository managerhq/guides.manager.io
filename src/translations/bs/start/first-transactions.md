---
title: "Vaše prve transakcije"
description: "Vodič korak po korak za pola sata. Dodajte bankovni račun, evidentirajte isplatu i priznanicu, izdajte fakturu kupcu, naplatite je i pročitajte rezultat na kartici Sažetak."
sourceHash: "a1d2e2c4a81c"
---
Ovaj vodič provodi novo, prazno poslovanje kroz ono što većina firmi radi svake sedmice. Ako želite, koristite testno poslovanje: kreirajte ga pod nazivom „Vježba“ na ekranu `Businesses` i poslije ga uklonite. Pogledajte [Vježbajte u testnom poslovanju](/start/practice-business/).

## 1. Uključite kartice

Kliknite `Customize` i označite `Bank and Cash Accounts`, `Receipts` (priznanice), `Payments` (isplate), `Customers` i `Sales Invoices`. Kliknite `Update`.

## 2. Dodajte bankovni račun

1. Otvorite karticu `Bank and Cash Accounts` i kliknite `New Bank or Cash Account`.
2. U polje `Name` upišite kako zovete taj račun, na primjer „Poslovni tekući račun“.
3. Kliknite `Create`.

Račun počinje od nule. Ako na vašem stvarnom računu već ima novca, to Manageru saopštavate pod `Settings` → `Starting Balances`. Pogledajte [Početna stanja](/accountants/starting-balances/). Za ovaj vodič ostavite stanje na nuli.

Sada pogledajte karticu `Summary`. Pod naslovom `Assets` pojavio se novi red: `Cash & cash equivalents`. Taj konto Manager je dodao umjesto vas.

## 3. Evidentirajte novac koji je uložio vlasnik

S praznog računa ne možete trošiti, pa najprije evidentirajte vlasnikov novac.

1. Uključite karticu `Capital Accounts` (konta kapitala) pomoću dugmeta `Customize`, otvorite je, kliknite `New Capital Account`, unesite ime vlasnika i kliknite `Create`.
2. Otvorite karticu `Receipts` i kliknite `New Receipt`.
3. Postavite `Date`. U polju `Received in` odaberite svoj bankovni račun.
4. U prvom redu u polju `Account` odaberite `Capital Accounts`, a zatim odaberite vlasnika.
5. Kao iznos unesite 5,000. Kliknite `Create`.

Na kartici `Summary` stavka `Cash & cash equivalents` iznosi 5,000.00, a isto toliko i stavka `Capital Accounts` pod naslovom `Equity`. Dobit je i dalje nula: vlasnikov novac nije prihod.

## 4. Kreirajte konto rashoda i platite račun

Manager ne dolazi s gotovom listom konta prihoda i rashoda. Sami kreirate ona koja su vašoj firmi potrebna.

1. Idite na `Settings` → `Chart of Accounts`.
2. Na strani `Profit and Loss Statement` kliknite `New Account`.
3. Nazovite ga „Zakup“ i kliknite `Create`. Isto uradite za „Prodaja“ i „Kancelarijski materijal“.

Sada platite zakup:

1. Otvorite karticu `Payments` i kliknite `New Payment`.
2. Postavite `Date` i u polju `Paid from` odaberite bankovni račun.
3. U polju `Payee` odaberite `Other` i upišite ime zakupodavca.
4. U redu u polju `Account` odaberite `Rent` i unesite 800.
5. Kliknite `Create`.

Kartica `Summary` sada prikazuje `Rent` 800.00 među rashodima, neto gubitak od 800.00 i 4,200.00 u banci.

## 5. Izdajte fakturu kupcu

1. Otvorite karticu `Customers`, kliknite `New Customer`, unesite naziv i kliknite `Create`.
2. Otvorite karticu `Sales Invoices` i kliknite `New Sales Invoice`.
3. Postavite `Issue date` i odaberite kupca u polju `Customer`.
4. U redu upišite `Description`, u polju `Account` odaberite `Sales`, u polje `Qty` unesite 1, a u polje `Unit price` 1,500.
5. Kliknite `Create`.

Sada vidite fakturu onako kako će je vidjeti kupac. Pošaljite je pomoću dugmadi `Print`, `PDF` ili `Email`.

Provjerite karticu `Summary`: `Accounts receivable` iznosi 1,500.00, a `Sales` 1,500.00. Imate dobit od 700.00, a stanje u banci nije se promijenilo. Prodaja se računa od datuma fakture, bez obzira na to da li vam je plaćeno.

Na listi `Sales Invoices` faktura u koloni `Balance due` prikazuje 1,500.00.

## 6. Naplatite fakturu

1. Otvorite fakturu pomoću dugmeta `View`.
2. Kliknite `Copy to`, zatim `New Receipt`.
3. Manager popunjava kupca, konto `Accounts receivable`, fakturu i iznos koji se još duguje. U polju `Received in` odaberite bankovni račun i postavite `Date`.
4. Kliknite `Create`.

Status fakture sada je `Paid in full`. Na kartici `Summary` stavka `Accounts receivable` vratila se na nulu, a u banci je 5,700.00. Dobit je i dalje 700.00, jer je naplata samo pretvorila jednu imovinu (dug prema vama) u drugu (novac).

## 7. Pročitajte rezultat

Vaša kartica `Summary` trebala bi prikazivati:

| Bilans stanja | | Bilans uspjeha | |
|---|--:|---|--:|
| Novac i novčani ekvivalenti | 5,700.00 | Prodaja | 1,500.00 |
| Kapitalni troškovi | 5,000.00 | Zakup | 800.00 |
| Zadržana dobit | 700.00 | Neto dobit (gubitak) | 700.00 |

`Retained earnings` je Managerov naziv za dobit koju je firma zadržala. Uvijek je jednaka ukupnoj dosadašnjoj dobiti, pa je bilans stanja u ravnoteži: 5,700 imovine, 5,000 od vlasnika plus 700 zarađenih.

Kliknite bilo koji od iznosa. Svaki otvara transakcije koje stoje iza njega.

## Šta ste naučili

- Novac koji ulazi je **priznanica**. Novac koji izlazi je **isplata**. Za svaku su potrebni bankovni ili gotovinski račun i konto koji govori čemu je novac služio.
- **Prodajna faktura** evidentira prihod na dan kad fakturišete i dug koji kupac ima prema vama. **Priznanica** proknjižena na konto `Accounts receivable` zatvara taj dug.
- Neka konta kreira Manager. Konta prihoda i rashoda kreirate vi.
- Kartica `Summary` uvijek prikazuje trenutno stanje. Ništa ne treba posebno knjižiti niti zaključivati.

## Kuda dalje

- [Postavite stvarno poslovanje](/start/setup-checklist/)
- [Bankovni i gotovinski računi](/banking/bank-accounts/)
- [Prodajne fakture](/sales/sales-invoices/)
- [Računovodstvo za deset minuta](/concepts/the-big-picture/), ako su vam gornji pojmovi bili novi
