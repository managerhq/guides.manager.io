---
title: "Naplata računa"
description: "Evidentirajte uplatu kupca po računu. Djelomične uplate, jedna uplata za više računa, predujmovi i kako Manager sam povezuje uplate s računima."
sourceHash: "1d26f8855b38"
---
Kada kupac plati račun, evidentirate uplatnicu. Uplatnica ide na konto `Accounts receivable`, a ne na konto prodaje: prodaja je već uračunata kada ste izdali račun. Kada biste je ponovno evidentirali kao prodaju, bila bi uračunata dvaput.

## Brži način

1. Otvorite račun klikom na `View`.
2. Kliknite `Copy to` → `New Receipt`.
3. Manager popunjava kupca, konto, račun i preostali dug. Postavite `Date`, odaberite bankovni ili gotovinski račun u polju `Received in` i promijenite iznos ako je riječ o djelomičnoj uplati.
4. Kliknite `Create`.

## Duži način

Na novoj uplatnici:

1. `Paid by`: `Customer`, pa odaberite kupca.
2. U stavci, `Account`: `Accounts receivable`.
3. Pojavljuju se još dva polja. `Customer`: odaberite kupca. `Invoice`: odaberite račun ili ostavite `Automatic`.
4. Unesite iznos.

## Što uplatnica čini u vašem knjigovodstvu

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Novac i novčani ekvivalenti (bankovni račun) | 1,100.00 | |
| Potraživanja od kupaca (kupac) | | 1,100.00 |

Na dobit ne utječe.

## Djelomične uplate

Unesite stvarno primljeni iznos. Račun ostaje `Coming due` ili `Overdue`, s manjim iznosom u stupcu `Balance due`. Sljedeću uplatu evidentirajte na isti način.

## Jedna uplata za više računa

Možete:

- dodati redak za svaki račun, svaki s kontom `Accounts receivable`, kupcem, računom i iznosom za taj račun; ili
- upotrijebiti jedan redak, ostaviti `Invoice` na `Automatic` i prepustiti Manageru da rasporedi novac.

Iz izvještaja `Customer Statements (Unpaid Invoices)` naredba `Copy to` → `New Receipt` izrađuje uplatnicu s po jednim retkom za svaki neplaćeni račun.

## Automatsko povezivanje

Kada se novac knjiži u korist kupca bez navođenja računa, Manager ga raspoređuje umjesto vas:

1. Uzima neplaćene račune kupca redom prema **datumu dospijeća**, počevši od najranijeg. Računi koji dospijevaju istog dana idu redom prema broju računa.
2. Podmiruje prvi, a ostatak prenosi na sljedeći.
3. Sve što preostane kada su svi računi plaćeni ostaje kupcu kao pretplata i iskoristi se za njegov sljedeći račun.

Navođenje računa u stavci ima prednost pred tim pravilom za taj iznos.

Isprobajte. Kupac u nastavku ima tri neplaćena računa. Unesite primljeni iznos i pogledajte kamo odlazi. Zatim gumbom „+ Dodaj” na vrhu navedite račun u retku uplatnice.

<div data-widget="allocation"></div>

Isto povezivanje vrijedi za odobrenja bez odabranog računa, a na strani nabave za isplate dobavljačima.

::: tip Kada navesti račun
Ostavite automatski način kada kupac jednostavno plaća ono što duguje, od najstarijeg računa. Navedite račun kada vam kupac kaže koji račun plaća, osobito ako osporava neki stariji.
:::

## Predujmovi i plaćanja unaprijed

Kupac plaća prije nego što ste izdali račun.

1. Evidentirajte uplatnicu na `Accounts receivable` → kupac. Nema računa koji biste odabrali.
2. `Status` kupca postaje `Overpaid`, a njegov je saldo negativan: dugujete mu robu ili povrat novca.
3. Kada izdate račun, predujam se automatski primjenjuje na njega.

Do tada taj novac nije prihod. Nalazi se na vašem bankovnom računu, ali ga dugujete kupcu.

Na što treba paziti:

- **Ne birajte `Item`** u stavci predujma, čak ni ako je predujam za robu. Artikl bi evidentirao prodaju. Prodaju kasnije evidentira račun.
- **Porez.** Predujam obično nema `Tax Code` jer još ništa nije isporučeno. Neke porezne uprave ipak oporezuju predujmove pri primitku. Provjerite pravilo koje vrijedi kod vas.
- **Predujam plaća netko drugi.** Postavite `Paid by` na `Other` i upišite ime platitelja. U retku `Accounts receivable` tada možete odabrati bilo kojeg kupca.
- **Predujam se može iskoristiti samo računom.** Ako prodaju kasnije evidentirate kao običnu uplatnicu na konto prihoda, predujam ostaje netaknut na saldu kupca. Izdajte račun za prodaju, a po njemu evidentirajte uplatnicu za dio koji predujam nije pokrio.
- **Kupac ima starije neplaćene račune.** Predujam evidentiran na ovaj način najprije se primjenjuje na njih, počevši od najranijeg dospijeća, što možda nije ono što ste dogovorili. Da biste to spriječili, predujam držite izvan konta `Accounts receivable`, kako je opisano u nastavku.

### Odvojeno vođenje predujma

Ako predujam ne smiju progutati drugi računi ili želite da se predujmovi u bilanci prikazuju kao zaseban iznos, vodite ga na [analitičkom kontu](/assets/special-accounts/).

1. Izradite analitički konto za predujam kupca, u sintetičkom kontu unutar obveza kao što je „Primljeni predujmovi kupaca”.
2. Uplatnicu evidentirajte na taj analitički konto umjesto na `Accounts receivable`. Računi kupca ostaju neplaćeni, a analitički konto prikazuje koliko držite.
3. Kada fakturirate posao, dodajte na račun redak za isti analitički konto s predujmom kao negativnim iznosom. Ukupni iznos računa ono je što kupac još mora platiti, a analitički se konto vraća na nulu.

::: example
Kupac s dva neplaćena računa plaća 5,000 kao predujam za novu narudžbu. Da je evidentirano na `Accounts receivable`, tih 5,000 podmirilo bi dva stara računa. Evidentirano na analitički konto, stari računi ostaju otvoreni. Narudžba se kasnije fakturira na 12,000 s drugim retkom od −5,000 na analitički konto, pa račun traži 7,000.
:::

To nije obavezno. Većini tvrtki dovoljan je gore opisani jednostavni način.

## Preplaćeni iznosi

Ako kupac plati više nego što duguje, evidentirajte ono što ste primili. Višak ostaje kao pretplata na njegovu saldu. Ostavite ga za sljedeći račun ili [vratite novac](/sales/credit-notes/).

## Kada vas povezivanje iznenadi

### Novi je račun već djelomično plaćen

Izradite račun, a njegov je `Balance due` odmah manji od ukupnog iznosa. Kupac je imao pretplatu i Manager ju je iskoristio. To je obično ispravno: od kupca ne biste trebali tražiti novac koji već držite.

Ako pretplatu niste očekivali, pronađite odakle potječe:

1. Kliknite `Balance due` računa. Popis prikazuje koja je uplatnica ili odobrenje primijenjeno.
2. Za cjelovitu sliku kliknite iznos u stupcu `Accounts receivable` kupca na kartici `Customers` ili za njega izradite izvještaj `Customer Statements (Transactions)`.

Uobičajeni uzroci:

| Uzrok | Rješenje |
|---|---|
| Kupac je doista platio previše ili unaprijed | Ništa. To je ispravno |
| Uplatnica je evidentirana na pogrešnog kupca | Uredite uplatnicu i odaberite pravog kupca |
| Uplatnica ili odobrenje namijenjeno jednom računu ostalo je na `Automatic`, a taj račun nije bio najstariji | Uredite dokument i odaberite račun |

### Račun prikazuje `Overpaid`

Na račun je primijenjeno više od njegova ukupnog iznosa, pa je `Balance due` negativan. Kliknite `Balance due` da biste vidjeli sve što je na njega primijenjeno, a zatim uredite pogrešnu transakciju.

| Uzrok | Rješenje |
|---|---|
| Kupac je platio više od iznosa računa | Uredite uplatnicu i podijelite je na dva retka: iznos računa s odabranim računom i ostatak s poljem `Invoice` ostavljenim na `Automatic`. Ostatak ide na druge neplaćene račune kupca ili ostaje kao pretplata |
| Uplatnica navodi pogrešan račun | Uredite uplatnicu i odaberite pravi |
| Odobrenje navodi račun koji je već bio plaćen | Sa saldom kupca sve je u redu. Da bi se odobrenje moglo prenijeti na druge račune, uredite ga i ispraznite polje `Sales Invoice` |
| Na jednoj ste uplatnici naveli jedan račun, a kupac je mislio na drugi | Pogledajte primjer |

::: example Navođenje pogrešnog računa
Kupac ima dva neplaćena računa: stariji na 5,000 i noviji na 150.

1. Plati 150, a ne kaže za što. Evidentirate uplatu po starijem računu, koji sada prikazuje dug od 4,850.
2. Plati 5,000 i kaže da je to za stariji račun. Tako i evidentirate.

Stariji račun sada ima status `Overpaid` za 150, a noviji i dalje prikazuje dug od 150, iako kupac ne duguje ništa. Pogreška je bila prva uplatnica. Uredite je i ispraznite polje `Invoice`. Manager prebacuje 150 na račun kojem još treba i oba prikazuju `Paid in full`.
:::

Račun sa statusom `Overpaid` ne znači da je ukupni saldo kupca pogrešan. Iznos `Accounts receivable` kupca u oba je slučaja isti. Znači da novac stoji uz pogrešan dokument. Raščistite takve slučajeve prije nego što pošaljete izvode.

## Plaćanje nečim drugim osim novcem

| Situacija | Kako evidentirati |
|---|---|
| Kupac je vratio robu ili ste dogovorili sniženje | [Odobrenje](/sales/credit-notes/) |
| Kupac je od uplate odbio porez | [Porez po odbitku](/tax/withholding-tax/) |
| Istoj strani dugujete novac kao dobavljaču i dogovorite prijeboj | Temeljnica: duguje `Accounts payable` → dobavljač, potražuje `Accounts receivable` → kupac |
| Dug nikada neće biti plaćen | Otpišite ga: pogledajte [Temeljnice](/accountants/journal-entries/) |
| Banka je od uplate odbila naknadu | Dva retka na uplatnici: `Accounts receivable` na puni iznos računa i negativan redak za naknadu na konto troškova bankovnih naknada |

## Uplate koje stižu uvozom bankovnog izvoda

Kada uvezete bankovni izvod, uplata kupca stiže kao nekategorizirana uplatnica. Kategorizirajte je na `Accounts receivable` → kupac. Za kupce koji plaćaju redovito to može učiniti [pravilo banke](/banking/bank-rules/).

## Provjera tko je platio

- Kartica `Sales Invoices`: sortirajte po stupcu `Status` ili `Days overdue`.
- Kartica `Customers`: stupac `Accounts receivable`.
- `Reports` → `Aged Receivables`.
