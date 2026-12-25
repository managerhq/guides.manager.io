---
title: "Bankarski i gotovinski računi"
description: "Dodajte svoje bankarske račune, kase i kreditne kartice i razumite salda koja Manager prikazuje za svaki od njih."
sourceHash: "cf1b30d7cb99"
---
Bankarski ili gotovinski račun u Manageru je svako mesto na kome preduzeće drži novac: tekući račun, štedni račun, kasa, blagajna za sitne izdatke, platni servis kao što je PayPal ili kreditna kartica. Manager sa svima njima postupa na isti način.

Uključite tab `Bank and Cash Accounts` pomoću opcije `Customize` ako to već niste uradili.

## Dodavanje računa

1. Otvorite tab `Bank and Cash Accounts` i kliknite na dugme `New Bank or Cash Account`.
2. Popunite obrazac i kliknite na `Create`.

| Polje | Šta se unosi |
|---|---|
| `Name` | Kako zovete račun, na primer „ANZ poslovni račun“ ili „Kasa u prodavnici“ |
| `Code` | Kratka šifra, po želji |
| `Currency` | Prikazuje se samo ako imate strane valute. Ostavite prazno za osnovnu valutu |
| `Division` | Prikazuje se samo ako koristite ogranke |
| `Control account` | Prikazuje se samo ako ste napravili prilagođene kontrolne račune za bankarske račune. Koristite ga da kreditnu karticu prikažete kao obavezu: pogledajte [Kontrolni računi](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Označite da biste upisali IBAN |
| `Can have pending transactions` | Označite za račune kod kojih se isplata može evidentirati pre nego što je banka obradi. Objašnjeno je u nastavku |
| `Credit limit` | Označite da biste upisali dozvoljeno prekoračenje ili limit kartice |
| `Inactive` | Sakriva zatvoreni račun sa spiskova |

Novi račun ima saldo nula. Da biste uneli novac koji se na njemu već nalazi, idite na `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Pogledajte [Početna stanja](/accountants/starting-balances/).

::: note Dodajte samo račune koji pripadaju preduzeću
Nemojte dodavati lični bankarski račun ili ličnu karticu koji se samo povremeno koriste za potrebe preduzeća. Ono što je njima kupljeno evidentirajte kao [potraživanje troškova](/purchases/expense-claims/).
:::

Dodavanjem prvog računa u kontnom okviru nastaju dva konta: `Cash & cash equivalents`, koji u bilansu stanja sabira sve vaše bankarske i gotovinske račune, i `Inter Account Transfers`, koji je objašnjen u vodiču [Prenosi između računa](/banking/transfers/).

## Novac ulazi, novac izlazi

Kretanja na bankarskom ili gotovinskom računu evidentiraju se u tri taba:

| Tab | Šta evidentira |
|---|---|
| `Receipts` | Primljeni novac |
| `Payments` | Isplaćeni novac |
| `Inter Account Transfers` | Novac prenet sa jednog vašeg računa na drugi |

Pogledajte [Uplate i isplate](/banking/receipts-and-payments/).

## Kolone

| Kolona | Značenje |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Uvezene transakcije kojima još treba dodeliti konto. Kliknite na broj da biste ih obradili |
| `Cleared balance` | Zbir transakcija koje je banka obradila. Trebalo bi da se slaže sa izvodom banke |
| `Pending deposits` | Novac koji ste evidentirali kao primljen, a banka ga još nije obradila |
| `Pending withdrawals` | Isplate koje ste evidentirali, a banka ih još nije obradila |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Koliko će na računu biti kada sve bude obrađeno. To je saldo u vašim knjigama |
| `Last Bank Reconciliation` | Datum poslednjeg usaglašavanja za taj račun |

Pomoću opcije `Edit columns` birate koje se kolone prikazuju.

## Na čekanju i realizovano

Neke transakcije traju. Ček ispišete 28. u mesecu, a dobavljač ga unovči 4. sledećeg meseca. Plaćanja karticama primite u petak, a novac stigne na vaš račun u ponedeljak.

Ako je na računu označeno polje `Can have pending transactions`, svaka uplata, isplata i prenos za taj račun ima polje `Cleared`, koje pokazuje kada je banka obradila, odnosno realizovala transakciju:

| Izbor | Značenje |
|---|---|
| `On the same date` | Banka ju je obradila na datum transakcije |
| `On a later date` | Unesite datum kada se pojavila na izvodu banke. Dok još čekate, ostavite datum prazan: transakcija tada ima status `Pending` |

U vašim knjigama transakcija važi od svog datuma. Za poređenje sa izvodom banke važi od datuma realizacije. Upravo zahvaljujući toj razlici funkcioniše [bankarsko usaglašavanje](/banking/reconciliation/).

Za kasu ostavite polje `Can have pending transactions` neoznačeno. Gotovina nikada nije na čekanju. Možete ga ostaviti neoznačenim i za bankarski račun koji popunjavate isključivo uvozom izvoda: uvezene transakcije su uvek realizovane na sopstveni datum.

### Kada se transakcija na čekanju realizuje

Na tabu `Bank and Cash Accounts` kliknite na iznos u koloni `Pending deposits` ili `Pending withdrawals` za taj račun. Manager prikazuje transakcije koje još čekaju. Kliknite na `Edit` pored one koja je stigla u banku i unesite datum sa izvoda.

## Gotovinski računi

Napravite gotovinski račun za svako mesto na kome držite gotov novac: „Kasa u prodavnici“, „Blagajna“. Gotovinske prodaje evidentirajte kao uplate u kasu, a polaganje pazara u banku kao interni transfer iz kase na bankarski račun.

Redovno brojte gotovinu i poredite je sa saldom u Manageru. Ako se razlikuju, evidentirajte isplatu (manjak u kasi) ili uplatu (višak u kasi) na konto kao što je „Viškovi i manjkovi u kasi“.

## Kreditne kartice

Kreditna kartica koja pripada preduzeću je bankarski račun sa negativnim saldom. Kupovine su isplate sa kartice, pa se saldo smanjuje. Povraćaji novca i plaćanje računa za karticu ponovo ga povećavaju.

1. Dodajte karticu kao bankarski račun. Označite `Credit limit` da biste upisali limit kartice.
2. Svaku kupovinu evidentirajte kao isplatu sa kartice.
3. Plaćanje računa za karticu evidentirajte kao interni transfer sa bankarskog računa na karticu.

Ako ste po kartici već dugovali novac kada ste počeli da koristite Manager, unesite njeno početno stanje kao negativan iznos.

Karticu možete prikazati u bilansu stanja na dva načina. Oba su ispravna.

| Gde se kartica prikazuje | Kako | Za šta je dobro |
|---|---|---|
| U okviru konta `Cash & cash equivalents`, koji umanjuje | Ne radite ništa. Ovo je podrazumevano | Da na prvi pogled vidite koliko vam novca ostaje kada se kartica plati |
| Kao obaveza | Napravite prilagođeni kontrolni račun za bankarske račune u okviru obaveza, nazvan na primer „Kreditne kartice“, i izaberite ga u polju `Control account` na kartici. Pogledajte [Kontrolni računi](/accountants/control-accounts/) | Da odvojeno vidite šta imate, a šta dugujete. Bolje ako karticu ne izmirujete svakog meseca |

Na tabu `Bank and Cash Accounts` saldo kartice je negativan u oba slučaja. U okviru obaveza na tabu `Summary` isti saldo se prikazuje kao pozitivan iznos duga.

## Uvoz izvoda umesto kucanja

Ako vam banka omogućava preuzimanje izvoda, možete ih uvesti i kategorisati stavke, umesto da svaku uplatu i isplatu unosite ručno. Pogledajte [Uvoz bankarskih izvoda](/banking/import-bank-statements/).
