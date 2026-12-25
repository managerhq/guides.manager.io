---
title: "Vaše prve transakcije"
description: "Polusatni vodič korak po korak. Dodajte bankovni račun, zabilježite isplatnicu i uplatnicu, izdajte račun kupcu, naplatite ga i pročitajte rezultat na kartici Sažetak."
sourceHash: "a1d2e2c4a81c"
---
Ovaj vodič provodi novu, praznu tvrtku kroz ono što većina tvrtki radi svaki tjedan. Ako želite, koristite probnu tvrtku: na zaslonu `Businesses` izradite poslovanje pod nazivom „Vježba” i poslije ga uklonite. Pogledajte [Vježbajte u probnoj tvrtki](/start/practice-business/).

## 1. Uključite kartice

Kliknite `Customize` i označite `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` i `Sales Invoices`. Kliknite `Update`.

## 2. Dodajte bankovni račun

1. Otvorite `Bank and Cash Accounts` i kliknite `New Bank or Cash Account`.
2. U polje `Name` upišite kako zovete taj račun, na primjer „Poslovni žiroračun”.
3. Kliknite `Create`.

Račun počinje od nule. Ako na vašem stvarnom računu već ima novca, to Manageru kažete pod `Settings` → `Starting Balances`. Pogledajte [Početna stanja](/accountants/starting-balances/). Za ovaj vodič ostavite nulu.

Pogledajte sada karticu `Summary`. Pod `Assets` pojavio se novi redak: `Cash & cash equivalents`. Taj je konto Manager dodao umjesto vas.

## 3. Zabilježite novac koji je uložio vlasnik

S praznog računa ne možete trošiti, pa najprije zabilježite vlasnikov novac.

1. Pomoću `Customize` uključite karticu `Capital Accounts`, otvorite je, kliknite `New Capital Account`, unesite ime vlasnika i kliknite `Create`.
2. Otvorite `Receipts` i kliknite `New Receipt`.
3. Postavite `Date`. U polju `Received in` odaberite svoj bankovni račun.
4. U prvom retku u polju `Account` odaberite `Capital Accounts`, a zatim odaberite vlasnika.
5. Kao iznos unesite 5,000. Kliknite `Create`.

Na kartici `Summary` stavka `Cash & cash equivalents` iznosi 5,000.00, a jednako toliko i `Capital Accounts` pod `Equity`. Dobit je i dalje nula: vlasnikov novac nije prihod.

## 4. Otvorite konto rashoda i platite račun

Manager ne dolazi s gotovim popisom konta prihoda i rashoda. Sami otvarate ona koja trebaju vašoj tvrtki.

1. Otvorite `Settings` → `Chart of Accounts`.
2. Na strani `Profit and Loss Statement` kliknite `New Account`.
3. Nazovite ga „Najam” i kliknite `Create`. Isto učinite za „Prodaja” i „Uredski materijal”.

Sada platite najam:

1. Otvorite `Payments` i kliknite `New Payment`.
2. Postavite `Date` i u polju `Paid from` odaberite bankovni račun.
3. U polju `Payee` odaberite `Other` i upišite ime najmodavca.
4. U retku u polju `Account` odaberite `Rent` i unesite 800.
5. Kliknite `Create`.

`Summary` sada među rashodima prikazuje `Rent` 800.00, neto gubitak od 800.00 i 4,200.00 u banci.

## 5. Izdajte račun kupcu

1. Otvorite `Customers`, kliknite `New Customer`, unesite ime i kliknite `Create`.
2. Otvorite `Sales Invoices` i kliknite `New Sales Invoice`.
3. Postavite `Issue date` i odaberite kupca u polju `Customer`.
4. U retku upišite `Description`, u polju `Account` odaberite `Sales`, u `Qty` unesite 1, a u `Unit price` 1,500.
5. Kliknite `Create`.

Sada gledate račun onako kako će ga vidjeti kupac. Pošaljite ga pomoću `Print`, `PDF` ili `Email`.

Provjerite `Summary`: `Accounts receivable` iznosi 1,500.00 i `Sales` iznosi 1,500.00. Imate dobit od 700.00, a stanje u banci nije se promijenilo. Prodaja se računa od datuma računa, bez obzira na to je li vam plaćeno.

Na popisu `Sales Invoices` račun u stupcu `Balance due` prikazuje 1,500.00.

## 6. Naplatite račun

1. Otvorite račun pomoću `View`.
2. Kliknite `Copy to`, zatim `New Receipt`.
3. Manager sam popunjava kupca, konto `Accounts receivable`, račun i iznos koji se još duguje. U polju `Received in` odaberite bankovni račun i postavite `Date`.
4. Kliknite `Create`.

Status računa sada je `Paid in full`. Na kartici `Summary` stavka `Accounts receivable` ponovno je na nuli, a u banci je 5,700.00. Dobit je i dalje 700.00 jer je uplata samo pretvorila jednu imovinu (potraživanje od kupca) u drugu (novac).

## 7. Pročitajte rezultat

Vaša kartica `Summary` trebala bi prikazivati:

| Bilanca | | Račun dobiti i gubitka | |
|---|--:|---|--:|
| Novac i novčani ekvivalenti | 5,700.00 | Prodaja | 1,500.00 |
| Kapitalni računi | 5,000.00 | Najam | 800.00 |
| Zadržana dobit | 700.00 | Neto dobit (gubitak) | 700.00 |

`Retained earnings` je Managerov naziv za dobit koju je tvrtka zadržala. Uvijek je jednaka ukupnoj dosadašnjoj dobiti, pa je bilanca u ravnoteži: 5,700 imovine, 5,000 od vlasnika i 700 zarađenih.

Kliknite bilo koju brojku. Svaka otvara transakcije koje stoje iza nje.

## Što ste naučili

- Primljeni novac je **uplatnica**. Isplaćeni novac je **isplatnica**. Za svaku trebate bankovni ili gotovinski račun i konto koji govori čemu je služila.
- **Izlazni račun** bilježi prihod na dan kad fakturirate i dug koji kupac ima prema vama. **Uplatnica** knjižena na `Accounts receivable` zatvara taj dug.
- Neka konta otvara Manager. Konta prihoda i rashoda otvarate vi.
- `Summary` uvijek prikazuje trenutačno stanje. Ništa ne treba proknjižiti ni zaključiti.

## Kamo dalje

- [Postavite pravu tvrtku](/start/setup-checklist/)
- [Bankovni i gotovinski računi](/banking/bank-accounts/)
- [Izlazni računi](/sales/sales-invoices/)
- [Računovodstvo u deset minuta](/concepts/the-big-picture/), ako su vam gornji pojmovi bili novi
