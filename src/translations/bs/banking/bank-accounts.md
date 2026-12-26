---
title: "Bankovni i gotovinski računi"
description: "Dodajte svoje bankovne račune, kase i kreditne kartice i saznajte šta znače salda koja Manager prikazuje za svaki od njih."
sourceHash: "cf1b30d7cb99"
---
Bankovni ili gotovinski račun u Manageru je svako mjesto na kojem firma drži novac: tekući račun, štedni račun, kasa, priručna blagajna, platni servis kao što je PayPal ili kreditna kartica. Manager sa svima njima postupa na isti način.

Uključite karticu `Bank and Cash Accounts` pomoću opcije `Customize` ako to već niste učinili.

## Dodavanje računa

1. Otvorite `Bank and Cash Accounts` i kliknite na `New Bank or Cash Account`.
2. Popunite obrazac i kliknite na `Create`.

| Polje | Šta unijeti |
|---|---|
| `Name` | Kako vi zovete račun, na primjer „ANZ poslovni račun“ ili „Kasa u prodavnici“ |
| `Code` | Kratka šifra, po želji |
| `Currency` | Prikazuje se samo ako imate strane valute. Ostavite prazno za osnovnu valutu |
| `Division` | Prikazuje se samo ako koristite divizije |
| `Control account` | Prikazuje se samo ako ste izradili prilagođene kontrolne račune za bankovne račune. Pomoću njega kreditnu karticu možete prikazati kao obavezu: pogledajte [Kontrolni računi](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Označite da biste upisali IBAN |
| `Can have pending transactions` | Označite za račune kod kojih se plaćanje može evidentirati prije nego što ga banka obradi. Objašnjeno u nastavku |
| `Credit limit` | Označite da biste upisali dozvoljeno prekoračenje ili limit kreditne kartice |
| `Inactive` | Sakriva zatvoreni račun s lista |

Novi račun ima saldo nula. Da biste unijeli novac koji se već nalazi na njemu, idite na `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Pogledajte [Početna stanja](/accountants/starting-balances/).

::: note Dodajte samo račune koji pripadaju firmi
Ne dodajte lični bankovni račun ni ličnu karticu koji se samo povremeno koriste za potrebe firme. Ono što je njima kupljeno evidentirajte kao [zahtjev za nadoknadu troškova](/purchases/expense-claims/).
:::

Dodavanjem prvog računa u vašem kontnom planu nastaju dva konta: `Cash & cash equivalents`, koji u bilansu stanja zbraja sve vaše bankovne i gotovinske račune, i `Inter Account Transfers`, objašnjen u vodiču [Prijenosi između računa](/banking/transfers/).

## Novac koji ulazi i novac koji izlazi

Kretanja na bankovnom ili gotovinskom računu evidentiraju se na tri kartice:

| Kartica | Šta evidentira |
|---|---|
| `Receipts` (priznanice) | Primljeni novac |
| `Payments` (isplate) | Isplaćeni novac |
| `Inter Account Transfers` | Novac prebačen s jednog vašeg računa na drugi |

Pogledajte [Priznanice i isplate](/banking/receipts-and-payments/).

## Kolone

| Kolona | Značenje |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Uvezene transakcije kojima još treba odrediti konto. Kliknite na broj da biste ih obradili |
| `Cleared balance` | Zbir transakcija koje je banka obradila. Trebao bi se slagati s vašim bankovnim izvodom |
| `Pending deposits` | Novac koji ste evidentirali kao primljen, a banka ga još nije obradila |
| `Pending withdrawals` | Isplate koje ste evidentirali, a banka ih još nije obradila |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Koliko će biti na računu kada sve prođe kroz banku. To je saldo u vašim knjigama |
| `Last Bank Reconciliation` | Datum posljednjeg usaglašavanja s bankom za taj račun |

Pomoću opcije `Edit columns` birate koje će se kolone prikazivati.

## Na čekanju i obrađeno

Neke transakcije traju. Ček napišete 28., a dobavljač ga unovči 4. u mjesecu. Kartična plaćanja primite u petak, a novac vam na račun stigne u ponedjeljak.

Ako je na računu označeno `Can have pending transactions`, svaka priznanica, isplata i prijenos na tom računu imaju polje `Cleared` (obrađeno u banci):

| Izbor | Značenje |
|---|---|
| `On the same date` | Banka je transakciju obradila na datum transakcije |
| `On a later date` | Unesite datum pod kojim se pojavila na bankovnom izvodu. Dok još čekate, datum ostavite prazan: transakcija tada ima status `Pending` |

U vašim knjigama transakcija se računa od vlastitog datuma. Kod poređenja s bankovnim izvodom računa se od datuma obrade u banci. Upravo zahvaljujući toj razlici funkcioniše [usaglašavanje s bankom](/banking/reconciliation/).

Za kasu ostavite `Can have pending transactions` neoznačeno. Gotovina nikada nije na čekanju. Neoznačeno možete ostaviti i za bankovni račun koji punite isključivo uvozom izvoda: uvezene transakcije uvijek su obrađene na vlastiti datum.

### Kada banka obradi transakciju na čekanju

Na kartici `Bank and Cash Accounts` kliknite na iznos ispod `Pending deposits` ili `Pending withdrawals` za taj račun. Manager prikazuje transakcije koje još čekaju. Kliknite na `Edit` kod one koja je stigla u banku i unesite datum s izvoda.

## Gotovinski računi

Izradite gotovinski račun za svako mjesto na kojem držite gotovinu: „Kasa u prodavnici“, „Priručna blagajna“. Gotovinsku prodaju evidentirajte kao priznanice u kasu, a polaganje pazara u banku kao prijenos između računa iz kase na bankovni račun.

Redovno brojite gotovinu i poredite je sa saldom u Manageru. Ako se razlikuju, evidentirajte isplatu (manjak u kasi) ili priznanicu (višak u kasi) na konto kao što je „Viškovi i manjkovi u blagajni“.

## Kreditne kartice

Kreditna kartica koja pripada firmi je bankovni račun s negativnim saldom. Kupovine su isplate s kreditne kartice, pa se saldo smanjuje. Povrati novca i plaćanje računa po kreditnoj kartici ponovo ga povećavaju.

1. Dodajte kreditnu karticu kao bankovni račun. Označite `Credit limit` da biste upisali njen limit.
2. Svaku kupovinu evidentirajte kao isplatu s kreditne kartice.
3. Plaćanje računa po kreditnoj kartici evidentirajte kao prijenos između računa s vašeg bankovnog računa na kreditnu karticu.

Ako ste po kreditnoj kartici već dugovali novac kada ste počeli koristiti Manager, njeno početno stanje unesite kao negativan iznos.

Kreditnu karticu u bilansu stanja možete prikazati na dva načina. Oba su ispravna.

| Gdje se kreditna kartica prikazuje | Kako | Dobro za |
|---|---|---|
| Unutar konta `Cash & cash equivalents`, koji ona umanjuje | Ne radite ništa. To je zadano ponašanje | Da na prvi pogled vidite koliko vam novca ostaje nakon što se kreditna kartica plati |
| Kao obaveza | Izradite prilagođeni kontrolni račun za bankovne račune u okviru obaveza, nazvan na primjer „Kreditne kartice“, i odaberite ga u polju `Control account` na kreditnoj kartici. Pogledajte [Kontrolni računi](/accountants/control-accounts/) | Da odvojeno vidite šta imate, a šta dugujete. Bolje ako kreditnu karticu ne otplaćujete u cijelosti svakog mjeseca |

Na kartici `Bank and Cash Accounts` saldo kreditne kartice je u oba slučaja negativan. U okviru obaveza na kartici `Summary` isti saldo prikazuje se kao pozitivan iznos duga.

## Uvoz izvoda umjesto kucanja

Ako vam banka omogućava preuzimanje izvoda, možete ih uvesti i kategorizirati stavke umjesto da svaku priznanicu i isplatu unosite ručno. Pogledajte [Uvoz bankovnih izvoda](/banking/import-bank-statements/).
