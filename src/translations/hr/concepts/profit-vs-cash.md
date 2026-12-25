---
title: "Dobit nije novac"
description: "Zašto profitabilna tvrtka može ostati bez novca, što znače obračunska i novčana osnova te kako vam Manager omogućuje da vidite obje."
sourceHash: "eaab2c916b02"
---
Novi vlasnici tvrtki često gledaju stanje u banci da bi procijenili kako tvrtka posluje. To je pogrešan broj za tu svrhu. Tvrtka može biti profitabilna, a bez novca, ili poslovati s gubitkom uz zdravo stanje u banci.

## Zašto se to dvoje razlikuje

Četiri stvari pokreću novac, a ne diraju dobit, ili pokreću dobit, a ne diraju novac:

| Događaj | Novac | Dobit |
|---|---|---|
| Izdate račun kupcu koji plaća sljedeći mjesec | Zasad bez promjene | Raste odmah |
| Dobavljač vam izda račun koji plaćate sljedeći mjesec | Zasad bez promjene | Pada odmah |
| Kupite opremu ili zalihe | Pada odmah | Zasad bez promjene (rashodom postaje poslije, kroz amortizaciju ili kad se zalihe prodaju) |
| Uzmete zajam, otplatite zajam ili vlasnik uloži ili podigne novac | Mijenja se | Nikad se ne mijenja |

## Dva načina računanja

**Obračunska osnova** računa prihode kad ih zaradite (datum računa), a rashode kad nastanu (datum računa dobavljača). Tako računovođe mjere uspješnost i tako Manager vodi vaše knjige.

**Novčana osnova** računa prihode kad novac stigne, a rashode kad novac ode. Neke porezne uprave dopuštaju malim tvrtkama da izvještavaju na taj način.

Primjer u nastavku ista je tvrtka izračunana na oba načina. Počinje s jednim računom: promijenite mjesec u kojem je izdan i mjesec u kojem je plaćen. Zatim gumbom „+ Dodaj” na vrhu dodajte djelomična plaćanja, a nakon toga račun dobavljača i najam.

<div data-widget="cash-accrual"></div>

## Isti primjer u tablici

Kupcu je u siječnju izdan račun na 4,000; polovicu plaća u veljači, a ostatak u ožujku. Račun dobavljača na 1,500 ima datum u siječnju, a plaćen je u veljači. Najam iznosi 500 mjesečno.

| Mjesec | Obračunska: prihodi | Obračunska: rashodi | Obračunska: dobit | Novčana: prihodi | Novčana: rashodi | Novčana: dobit |
|---|--:|--:|--:|--:|--:|--:|
| Siječanj | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Veljača | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Ožujak | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Travanj | 0 | 500 | (500) | 0 | 500 | (500) |
| **Ukupno** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Ukupni se iznosi slažu. Razlikuje se samo vrijeme.

## U Manageru birate za svaki izvještaj

Manageru nikad ne kažete „ova tvrtka radi po novčanoj osnovi”. Račune uvijek unosite s datumom izdavanja, a uplatnice s datumom kad je novac stigao. Zatim na svakom izvještaju u polju `Accounting method` birate `Accrual basis` ili `Cash basis`.

- Tu mogućnost imaju `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` i svi porezni izvještaji.
- Kartica `Summary` u svojem obrascu `Edit` ima potvrdni okvir `Show balances on cash basis`.

Po novčanoj osnovi Manager svaki račun računa razmjerno tomu koliko ga je plaćeno. Račun koji je napola plaćen prikazuje polovicu svojeg prihoda i polovicu svojeg poreza. Neplaćeni računi ispadaju iz stavki `Accounts receivable` i `Accounts payable`.

::: tip Koju osnovu koristiti?
Za vođenje tvrtke koristite obračunsku osnovu: ona vam govori zarađujete li doista. Novčanu osnovu koristite samo ondje gdje to traže vaši porezni propisi. Ako niste sigurni što vrijedi za vas, pitajte svojeg računovođu ili poreznu upravu.
:::

## Praćenje novca

Da biste vidjeli kamo je novac otišao, koristite ovo:

- Kartica `Bank and Cash Accounts` prikazuje stanje svakog računa.
- Izvještaj `Cash Flow Statement` objašnjava promjenu novca u razdoblju, podijeljenu na poslovne, investicijske i financijske aktivnosti.
- Izvještaj `Aged Receivables` pokazuje tko vam duguje novac i koliko dugo. Neplaćeni računi dobit su koju još ne možete potrošiti.

Više u vodiču [Financijski izvještaji](/reports/financial-statements/).
