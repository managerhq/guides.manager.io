---
title: "Bankovni i gotovinski računi"
description: "Dodajte svoje bankovne račune, blagajne i kreditne kartice i upoznajte salda koja Manager prikazuje za svaki od njih."
sourceHash: "cf1b30d7cb99"
---
Bankovni ili gotovinski račun u Manageru svako je mjesto na kojem tvrtka drži novac: transakcijski račun, štedni račun, blagajna, mala blagajna, platni servis kao što je PayPal ili kreditna kartica. Manager sa svima njima postupa jednako.

Ako to još niste učinili, uključite karticu `Bank and Cash Accounts` pomoću gumba `Customize`.

## Dodavanje računa

1. Otvorite karticu `Bank and Cash Accounts` i kliknite `New Bank or Cash Account`.
2. Ispunite obrazac i kliknite `Create`.

| Polje | Što unijeti |
|---|---|
| `Name` | Kako zovete račun, na primjer „Poslovni račun ANZ” ili „Blagajna u trgovini” |
| `Code` | Kratka šifra, po želji |
| `Currency` | Prikazuje se samo ako imate strane valute. Ostavite prazno za domaću valutu |
| `Division` | Prikazuje se samo ako koristite odjele |
| `Control account` | Prikazuje se samo ako ste za bankovne račune izradili vlastita sintetička konta. Pomoću njega kreditnu karticu možete prikazati kao obvezu: pogledajte [Sintetička konta](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Označite da biste upisali IBAN |
| `Can have pending transactions` | Označite za račune na kojima se plaćanje može evidentirati prije nego što ga banka provede. Objašnjeno u nastavku |
| `Credit limit` | Označite da biste upisali dopušteno prekoračenje ili limit kartice |
| `Inactive` | Skriva zatvoreni račun s popisa |

Novi račun ima saldo nula. Novac koji se na njemu već nalazi unesite pod `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Pogledajte [Početna stanja](/accountants/starting-balances/).

::: note Dodajte samo račune koji pripadaju tvrtki
Ne dodajte osobni bankovni račun ni osobnu karticu koji se samo povremeno koriste za poslovanje. Ono što je njima kupljeno evidentirajte kao [potraživanje za troškove](/purchases/expense-claims/).
:::

Dodavanjem prvog računa u vašem kontnom planu nastaju dva konta: `Cash & cash equivalents`, koji u bilanci zbraja sve vaše bankovne i gotovinske račune, i `Inter Account Transfers`, objašnjen u vodiču [Prijenosi između računa](/banking/transfers/).

## Novac ulazi, novac izlazi

Promjene na bankovnom ili gotovinskom računu evidentiraju se na trima karticama:

| Kartica | Evidentira |
|---|---|
| `Receipts` | Primljeni novac |
| `Payments` | Isplaćeni novac |
| `Inter Account Transfers` | Novac prebačen s jednog vašeg računa na drugi |

Pogledajte [Uplatnice i isplatnice](/banking/receipts-and-payments/).

## Stupci

| Stupac | Značenje |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Uvezene transakcije kojima još treba odrediti konto. Kliknite broj da biste ih obradili |
| `Cleared balance` | Zbroj transakcija koje je banka provela. Trebao bi odgovarati vašem bankovnom izvodu |
| `Pending deposits` | Novac koji ste evidentirali kao primljen, a banka ga još nije provela |
| `Pending withdrawals` | Plaćanja koja ste evidentirali, a banka ih još nije provela |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Iznos koji će biti na računu kada sve bude provedeno. To je saldo u vašim knjigama |
| `Last Bank Reconciliation` | Datum posljednje bankovne usklade za taj račun |

Pomoću gumba `Edit columns` odaberite koji se stupci prikazuju.

## Na čekanju i provedeno

Neke transakcije traju. Ček ispišete 28. u mjesecu, a dobavljač ga unovči 4. sljedećeg mjeseca. Kartična plaćanja primite u petak, a novac stigne na vaš račun u ponedjeljak.

Ako je na računu označena opcija `Can have pending transactions`, svaka uplatnica, isplatnica i svako prebacivanje sredstava za taj račun ima polje `Cleared`:

| Izbor | Značenje |
|---|---|
| `On the same date` | Banka je transakciju provela na datum transakcije |
| `On a later date` | Unesite datum pod kojim se pojavila na bankovnom izvodu. Dok još čekate, datum ostavite prazan: transakcija tada ima status `Pending` |

U vašim knjigama transakcija vrijedi od vlastitog datuma. Za usporedbu s bankovnim izvodom vrijedi od datuma provedbe. Upravo na toj razlici počiva [bankovna usklada](/banking/reconciliation/).

Za blagajnu opciju `Can have pending transactions` ostavite neoznačenu. Gotovina nikada nije na čekanju. Možete je ostaviti neoznačenu i za bankovni račun koji popunjavate isključivo uvozom izvoda: uvezene transakcije uvijek su provedene na vlastiti datum.

### Kada transakcija na čekanju bude provedena

Na kartici `Bank and Cash Accounts` kliknite iznos u stupcu `Pending deposits` ili `Pending withdrawals` za taj račun. Manager prikazuje popis transakcija koje još čekaju. Kliknite `Edit` uz onu koja je stigla u banku i unesite datum s izvoda.

## Gotovinski računi

Izradite gotovinski račun za svako mjesto na kojem držite gotov novac: „Blagajna u trgovini”, „Mala blagajna”. Gotovinsku prodaju evidentirajte uplatnicama u blagajnu, a polaganje utrška u banku kao prebacivanje novčanih sredstava iz blagajne na bankovni račun.

Redovito brojite gotovinu i uspoređujte je sa saldom u Manageru. Ako se razlikuju, evidentirajte isplatnicu (manjak u blagajni) ili uplatnicu (višak u blagajni) na konto kao što je „Viškovi i manjkovi u blagajni”.

## Kreditne kartice

Kreditna kartica koja pripada tvrtki bankovni je račun s negativnim saldom. Kupnje su isplate s kartice, pa se saldo smanjuje. Povrati novca i plaćanje računa za karticu ponovno ga povećavaju.

1. Dodajte karticu kao bankovni račun. Označite `Credit limit` da biste upisali limit kartice.
2. Svaku kupnju evidentirajte kao isplatnicu s kartice.
3. Plaćanje računa za karticu evidentirajte kao prebacivanje novčanih sredstava s bankovnog računa na karticu.

Ako ste po kartici već dugovali kada ste počeli koristiti Manager, njezino početno stanje unesite kao negativan iznos.

Karticu u bilanci možete prikazati na dva načina. Oba su ispravna.

| Gdje se kartica prikazuje | Kako | Dobro za |
|---|---|---|
| Unutar konta `Cash & cash equivalents`, koji umanjuje | Ne činite ništa. To je zadani način | Brz uvid u to koliko vam novca ostaje nakon što podmirite karticu |
| Kao obveza | Izradite vlastiti sintetički konto za bankovne račune u obvezama, nazvan na primjer „Kreditne kartice”, i odaberite ga u polju `Control account` na kartici. Pogledajte [Sintetička konta](/accountants/control-accounts/) | Odvojen prikaz onoga što imate i onoga što dugujete. Bolje ako karticu ne podmirujete u cijelosti svaki mjesec |

Na kartici `Bank and Cash Accounts` saldo kreditne kartice u oba je slučaja negativan. Među obvezama na kartici `Summary` isti se saldo prikazuje kao pozitivan iznos duga.

## Uvoz izvoda umjesto ručnog unosa

Ako vam banka omogućuje preuzimanje izvoda, možete ih uvesti i kategorizirati njihove stavke, umjesto da svaku uplatnicu i isplatnicu unosite ručno. Pogledajte [Uvoz bankovnih izvoda](/banking/import-bank-statements/).
