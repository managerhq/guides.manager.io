---
title: "Dobit nije novac"
description: "Zašto profitabilna firma može ostati bez novca, šta znače obračunska i gotovinska osnova i kako vam Manager omogućava da vidite obje."
sourceHash: "eaab2c916b02"
---
Novi vlasnici firmi često gledaju stanje u banci da procijene kako firma posluje. Za to je to pogrešan broj. Firma može biti profitabilna, a bez dovoljno novca, ili poslovati s gubitkom uz dobro stanje u banci.

## Zašto se to dvoje razlikuje

Četiri stvari pokreću novac a da ne dotiču dobit, ili dobit a da ne dotiču novac:

| Događaj | Novac | Dobit |
|---|---|---|
| Izdate fakturu kupcu koji plaća sljedećeg mjeseca | Zasad bez promjene | Raste odmah |
| Dobavljač vam izda račun, a vi platite sljedećeg mjeseca | Zasad bez promjene | Pada odmah |
| Kupite opremu ili zalihe | Pada odmah | Zasad bez promjene (rashod postaje kasnije, kao amortizacija ili kad se zalihe prodaju) |
| Uzmete kredit, otplatite kredit ili vlasnik unese ili uzme novac | Mijenja se | Nikad se ne mijenja |

## Dva načina računanja

**Obračunska osnova** računa prihod onda kad ga zaradite (datum fakture), a rashode onda kad nastanu (datum računa dobavljača). Tako računovođe mjere uspješnost i tako Manager vodi vaše knjige.

**Gotovinska osnova** računa prihod onda kad novac stigne, a rashode onda kad novac ode. Neke porezne uprave dozvoljavaju malim firmama da izvještavaju na taj način.

Primjer ispod prikazuje istu firmu računatu na oba načina. Počinje s jednom fakturom: promijenite mjesec u kojem je izdata i mjesec u kojem je plaćena. Zatim pomoću dugmeta „+ Dodaj“ na vrhu dodajte djelimične uplate, a nakon toga račun dobavljača i zakup.

<div data-widget="cash-accrual"></div>

## Isti primjer u tabeli

Kupcu je u januaru izdata faktura na 4,000, polovinu plaća u februaru, a ostatak u martu. Račun dobavljača na 1,500 ima datum u januaru, a plaćen je u februaru. Zakup iznosi 500 mjesečno.

| Mjesec | Obračunska: prihodi | Obračunska: rashodi | Obračunska: dobit | Gotovinska: prihodi | Gotovinska: rashodi | Gotovinska: dobit |
|---|--:|--:|--:|--:|--:|--:|
| Januar | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februar | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Mart | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Ukupno** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Zbirovi se slažu. Razlikuje se samo vrijeme.

## U Manageru birate za svaki izvještaj posebno

Manageru nikad ne govorite „ova firma je na gotovinskoj osnovi“. Fakture uvijek unosite s datumom kad su izdate, a priznanice s datumom kad je novac stigao. Zatim na svakom izvještaju u polju `Accounting method` odaberete `Accrual basis`, to jest obračunsku osnovu, ili `Cash basis`, to jest gotovinsku osnovu.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` i porezni izvještaji imaju ovu opciju.
- Kartica `Summary` ima polje za potvrdu `Show balances on cash basis` na svom obrascu `Edit`.

Na gotovinskoj osnovi Manager računa svaku fakturu srazmjerno tome koliko je od nje plaćeno. Faktura koja je plaćena dopola prikazuje polovinu svog prihoda i polovinu svog poreza. Neplaćene fakture ispadaju iz stavki `Accounts receivable` i `Accounts payable`.

::: tip Koju da koristim?
Za vođenje firme koristite obračunsku osnovu: ona vam govori da li zaista zarađujete. Gotovinsku osnovu koristite samo tamo gdje to traže vaši porezni propisi. Ako niste sigurni šta se odnosi na vas, pitajte svog računovođu ili poreznu upravu.
:::

## Praćenje novca

Da vidite kuda je novac otišao, koristite sljedeće:

- Kartica `Bank and Cash Accounts` prikazuje stanje svakog računa.
- Izvještaj `Cash Flow Statement` objašnjava promjenu novca u nekom periodu, podijeljenu na poslovne, investicijske i finansijske aktivnosti.
- Izvještaj `Aged Receivables` prikazuje ko vam duguje novac i koliko dugo. Neplaćene fakture su dobit koju još ne možete potrošiti.

Više u vodiču [Finansijski izvještaji](/reports/financial-statements/).
