---
title: "Dobit nije novac"
description: "Zašto profitabilno preduzeće može da ostane bez novca, šta znače obračunska i gotovinska osnova i kako vam Manager omogućava da vidite obe."
sourceHash: "eaab2c916b02"
---
Novi vlasnici preduzeća često gledaju stanje u banci da procene kako preduzeće posluje. To je pogrešan broj za tu svrhu. Preduzeće može da bude profitabilno, a da mu nedostaje novca, ili da posluje s gubitkom uz lepo stanje u banci.

## Zašto se to dvoje razlikuje

Četiri stvari menjaju novac a da ne dotiču dobit, ili dobit a da ne dotiču novac:

| Događaj | Novac | Dobit |
|---|---|---|
| Fakturišete kupcu koji plaća sledećeg meseca | Još se ne menja | Raste odmah |
| Dobavljač vam fakturiše, a vi plaćate sledećeg meseca | Još se ne menja | Opada odmah |
| Kupite opremu ili zalihe | Opada odmah | Još se ne menja (trošak postaje kasnije, kao amortizacija ili kada se zalihe prodaju) |
| Uzmete zajam, vratite zajam, ili vlasnik uloži ili uzme novac | Menja se | Nikada se ne menja |

## Dva načina računanja

**Obračunska osnova** računa prihod kada ga zaradite (datum fakture), a troškove kada nastanu (datum fakture dobavljača). Tako računovođe mere uspešnost poslovanja i tako Manager vodi vaše knjige.

**Gotovinska osnova** računa prihod kada novac stigne, a troškove kada novac ode. Neke poreske uprave dozvoljavaju malim preduzećima da izveštavaju na ovaj način.

Primer ispod prikazuje isto preduzeće računato na oba načina. Počinje s jednom fakturom: promenite mesec u kom je izdata i mesec u kom je plaćena. Zatim pomoću dugmeta „+ Dodaj“ na vrhu dodajte delimične uplate, a posle toga fakturu dobavljača i zakup.

<div data-widget="cash-accrual"></div>

## Isti primer u tabeli

Kupcu je u januaru fakturisano 4,000; polovinu plaća u februaru, a ostatak u martu. Faktura dobavljača od 1,500 nosi datum iz januara i plaćena je u februaru. Zakup iznosi 500 mesečno.

| Mesec | Obračunska: prihodi | Obračunska: troškovi | Obračunska: dobit | Gotovinska: prihodi | Gotovinska: troškovi | Gotovinska: dobit |
|---|--:|--:|--:|--:|--:|--:|
| Januar | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februar | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Mart | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Ukupno** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Zbirovi se slažu. Razlikuje se samo vreme.

## U Manageru birate za svaki izveštaj

Manageru nikada ne kažete „ovo preduzeće radi po gotovinskoj osnovi“. Fakture uvek unosite s datumom kada su izdate, a uplate s datumom kada je novac stigao. Zatim na svakom izveštaju birate `Accounting method`: `Accrual basis` (obračunska osnova) ili `Cash basis` (gotovinska osnova).

- Tu opciju imaju `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` i poreski izveštaji.
- Tab `Summary` ima polje za potvrdu `Show balances on cash basis` na svom obrascu `Edit`.

Po gotovinskoj osnovi Manager računa svaku fakturu srazmerno tome koliko je od nje plaćeno. Faktura plaćena dopola prikazuje polovinu svog prihoda i polovinu svog poreza. Neplaćene fakture ispadaju iz stavki `Accounts receivable` i `Accounts payable`.

::: tip Koju da koristim?
Za vođenje preduzeća koristite obračunsku osnovu: ona vam govori da li zaista zarađujete. Gotovinsku osnovu koristite samo tamo gde to traže vaši poreski propisi. Ako niste sigurni šta važi za vas, pitajte svog računovođu ili poresku upravu.
:::

## Praćenje novca

Da vidite kuda je novac otišao, koristite sledeće:

- Tab `Bank and Cash Accounts` prikazuje stanje svakog računa.
- Izveštaj `Cash Flow Statement` objašnjava promenu novca tokom perioda, podeljenu na poslovne, investicione i finansijske aktivnosti.
- Izveštaj `Aged Receivables` pokazuje ko vam duguje novac i koliko dugo. Neplaćene fakture su dobit koju još ne možete da potrošite.

Više u vodiču [Finansijski izveštaji](/reports/financial-statements/).
