---
title: "Vaše prve transakcije"
description: "Vodič od pola sata. Dodajte bankarski račun, evidentirajte isplatu i uplatu, fakturišite kupcu, naplatite fakturu i pročitajte rezultat na tabu Kratak Pregled."
sourceHash: "a1d2e2c4a81c"
---
Ovaj vodič provodi novo, prazno preduzeće kroz ono što većina preduzeća radi svake nedelje. Ako želite, koristite probno preduzeće: napravite ga pod imenom „Vežba“ na ekranu `Businesses` i posle ga uklonite. Pogledajte [Vežbajte u probnom preduzeću](/start/practice-business/).

## 1. Uključite tabove

Kliknite na `Customize` i označite `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` i `Sales Invoices`. Kliknite na `Update`.

## 2. Dodajte bankarski račun

1. Otvorite `Bank and Cash Accounts` i kliknite na `New Bank or Cash Account`.
2. U polje `Name` upišite kako zovete taj račun, na primer „Poslovni tekući račun“.
3. Kliknite na `Create`.

Račun počinje od nule. Ako na vašem stvarnom računu već ima novca, to ćete uneti u `Settings` → `Starting Balances`. Pogledajte [Početna stanja](/accountants/starting-balances/). Za ovaj vodič ostavite nulu.

Pogledajte sada tab `Summary`. U delu `Assets` pojavio se novi red: `Cash & cash equivalents`. Taj konto je Manager dodao umesto vas.

## 3. Evidentirajte novac koji je uložio vlasnik

S praznog računa ne možete da trošite, pa najpre evidentirajte vlasnikov novac.

1. Uključite tab `Capital Accounts` pomoću opcije `Customize`, otvorite ga, kliknite na `New Capital Account`, unesite ime vlasnika i kliknite na `Create`.
2. Otvorite `Receipts` i kliknite na `New Receipt`.
3. Unesite datum u polje `Date`. U polju `Received in` izaberite svoj bankarski račun.
4. U prvom redu, u polju `Account` izaberite `Capital Accounts`, a zatim izaberite vlasnika.
5. Kao iznos unesite 5,000. Kliknite na `Create`.

Na tabu `Summary` stavka `Cash & cash equivalents` iznosi 5,000.00, a isto toliko i `Capital Accounts` u delu `Equity`. Dobit je i dalje nula: vlasnikov novac nije prihod.

## 4. Napravite konto troškova i platite račun

Manager ne dolazi s gotovom listom konta prihoda i troškova. Sami pravite ona koja su vašem preduzeću potrebna.

1. Idite na `Settings` → `Chart of Accounts`.
2. Na strani `Profit and Loss Statement` kliknite na `New Account`.
3. Nazovite ga „Zakup“ i kliknite na `Create`. Isto uradite za „Prodaja - učinaka“ i „Kancelarijski materijal“.

Sada platite zakup:

1. Otvorite `Payments` i kliknite na `New Payment`.
2. Unesite datum u polje `Date` i u polju `Paid from` izaberite bankarski račun.
3. U polju `Payee` izaberite `Other` i upišite ime zakupodavca.
4. U redu, u polju `Account` izaberite `Rent` i unesite 800.
5. Kliknite na `Create`.

Tab `Summary` sada prikazuje `Rent` 800.00 među troškovima, neto gubitak od 800.00 i 4,200.00 u banci.

## 5. Fakturišite kupcu

1. Otvorite `Customers`, kliknite na `New Customer`, unesite ime i kliknite na `Create`.
2. Otvorite `Sales Invoices` i kliknite na `New Sales Invoice`.
3. Unesite `Issue date` i izaberite kupca u polju `Customer`.
4. U redu upišite tekst u polje `Description`, u polju `Account` izaberite `Sales`, u polje `Qty` unesite 1, a u polje `Unit price` 1,500.
5. Kliknite na `Create`.

Sada gledate fakturu onako kako će je videti kupac. Pošaljite je pomoću dugmeta `Print`, `PDF` ili `Email`.

Proverite tab `Summary`: `Accounts receivable` iznosi 1,500.00 i `Sales` iznosi 1,500.00. Imate dobit od 700.00, a stanje u banci se nije promenilo. Prodaja se računa od datuma fakture, bez obzira na to da li vam je plaćena.

Na listi `Sales Invoices` faktura u koloni `Balance due` pokazuje 1,500.00.

## 6. Naplatite fakturu

1. Otvorite fakturu pomoću `View`.
2. Kliknite na `Copy to`, a zatim na `New Receipt`.
3. Manager popunjava kupca, konto `Accounts receivable`, fakturu i iznos koji se još duguje. U polju `Received in` izaberite bankarski račun i unesite datum u polje `Date`.
4. Kliknite na `Create`.

Status fakture je sada `Paid in full`. Na tabu `Summary` stavka `Accounts receivable` vratila se na nulu, a u banci je 5,700.00. Dobit je i dalje 700.00, jer je uplata samo pretvorila jednu imovinu (dug koji neko ima prema vama) u drugu (novac).

## 7. Pročitajte rezultat

Vaš tab `Summary` treba da prikazuje:

| Bilans stanja | | Bilans uspeha | |
|---|--:|---|--:|
| Gotovina i Gotovinski Ekvivalenti | 5,700.00 | Prodaja - učinaka | 1,500.00 |
| Računi Kapitala | 5,000.00 | Zakup | 800.00 |
| Zadržana Dobit | 700.00 | Neto Dobit (Gubitak) | 700.00 |

`Retained earnings` je Managerov naziv za dobit koju je preduzeće zadržalo. Uvek je jednaka ukupnoj dosadašnjoj dobiti, pa je bilans stanja u ravnoteži: 5,700 imovine, 5,000 od vlasnika i 700 zarađenih.

Kliknite na bilo koji iznos. Svaki otvara transakcije od kojih se sastoji.

## Šta ste naučili

- Novac koji stiže je **uplata**. Novac koji odlazi je **isplata**. Za svaku je potreban bankarski ili gotovinski račun i konto koji govori čemu je novac služio.
- **Izlazna faktura** evidentira prihod na dan fakturisanja i dug koji kupac ima prema vama. **Uplata** na konto `Accounts receivable` zatvara taj dug.
- Neka konta pravi Manager. Konta prihoda i troškova pravite vi.
- Tab `Summary` uvek prikazuje trenutno stanje. Ništa ne treba posebno knjižiti ni zaključivati.

## Kuda dalje

- [Postavite pravo preduzeće](/start/setup-checklist/)
- [Bankarski i gotovinski računi](/banking/bank-accounts/)
- [Izlazne fakture](/sales/sales-invoices/)
- [Računovodstvo za deset minuta](/concepts/the-big-picture/), ako su vam reči iznad bile nove
