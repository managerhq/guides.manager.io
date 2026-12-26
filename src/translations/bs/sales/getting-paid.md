---
title: "Naplata"
description: "Evidentirajte uplatu kupca po fakturi. Djelimične uplate, jedna uplata za više faktura, avansi i kako Manager sam povezuje uplate s fakturama."
sourceHash: "1d26f8855b38"
---
Kada kupac plati fakturu, evidentirate priznanicu. Priznanica ide na konto `Accounts receivable`, a ne na konto prodaje: prodaja je već uračunata kada ste izdali fakturu. Ako biste je ponovo evidentirali kao prodaju, bila bi uračunata dva puta.

## Brzi način

1. Otvorite fakturu preko `View`.
2. Kliknite na `Copy to` → `New Receipt`.
3. Manager popunjava kupca, konto, fakturu i preostali dug. Postavite `Date`, odaberite račun u polju `Received in` i promijenite iznos ako je riječ o djelimičnoj uplati.
4. Kliknite na `Create`.

## Duži način

Na novoj priznanici:

1. `Paid by`: `Customer`, pa odaberite kupca.
2. U redu, `Account`: `Accounts receivable`.
3. Pojavljuju se još dva polja. `Customer`: odaberite kupca. `Invoice`: odaberite fakturu ili ostavite `Automatic`.
4. Unesite iznos.

## Kako utiče na vaše knjige

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Novac i novčani ekvivalenti (bankovni račun) | 1,100.00 | |
| Potraživanja (kupac) | | 1,100.00 |

Na dobit ne utiče.

## Djelimične uplate

Unesite stvarno primljeni iznos. Faktura ostaje u statusu `Coming due` ili `Overdue`, s manjim iznosom u koloni `Balance due`. Sljedeću uplatu evidentirajte na isti način.

## Jedna uplata za više faktura

Možete:

- dodati po jedan red za svaku fakturu, svaki s kontom `Accounts receivable`, kupcem, fakturom i iznosom za tu fakturu; ili
- upotrijebiti jedan red, ostaviti polje `Invoice` na `Automatic` i prepustiti Manageru da rasporedi novac.

Iz izvještaja `Customer Statements (Unpaid Invoices)` opcija `Copy to` → `New Receipt` kreira priznanicu s po jednim redom za svaku neplaćenu fakturu.

## Automatsko povezivanje

Kada se novac knjiži u korist kupca bez navođenja fakture, Manager ga raspoređuje umjesto vas:

1. Uzima neplaćene fakture kupca po **datumu dospijeća**, počevši od najranijeg. Fakture koje dospijevaju istog dana idu po redoslijedu reference.
2. Zatvara prvu, a ono što preostane prenosi na sljedeću.
3. Sve što preostane kada su sve fakture plaćene ostaje kod kupca kao preplata i iskoristi se za njegovu sljedeću fakturu.

Ako u redu navedete fakturu, to pravilo se za taj iznos ne primjenjuje.

Isprobajte. Kupac u nastavku ima tri neplaćene fakture. Unesite primljeni iznos i pogledajte kuda ide. Zatim pomoću dugmeta „+ Dodaj“ na vrhu navedite fakturu u redu priznanice.

<div data-widget="allocation"></div>

Isto povezivanje vrijedi i za knjižna odobrenja kod kojih nije odabrana faktura, a na strani nabavki za isplate koje vršite dobavljačima.

::: tip Kada navesti fakturu
Ostavite automatsko povezivanje kada kupac jednostavno plaća ono što duguje, od najstarijeg prema novijem. Navedite fakturu kada vam kupac kaže koju plaća, naročito ako osporava neku stariju.
:::

## Avansi i plaćanja unaprijed

Kupac plaća prije nego što ste mu fakturisali.

1. Evidentirajte priznanicu na `Accounts receivable` → kupac. Nema fakture koju biste odabrali.
2. `Status` kupca postaje `Overpaid`, a njegov saldo je negativan: dugujete mu robu ili povrat novca.
3. Kada izdate fakturu, avans se automatski rasporedi na nju.

Do tada taj novac nije prihod. Nalazi se na vašem bankovnom računu, ali ga dugujete kupcu.

Na šta treba paziti:

- **Ne birajte ništa u polju `Item`** u redu avansa, čak ni ako je avans za robu. Artikal bi evidentirao prodaju. Prodaja se evidentira kasnije, fakturom.
- **Porez.** Avans obično nema `Tax Code`, jer još ništa nije isporučeno. Neke porezne uprave ipak oporezuju avanse pri prijemu. Provjerite pravilo koje važi kod vas.
- **Avans plaća neko drugi.** Postavite `Paid by` na `Other` i upišite ime platioca. U redu s kontom `Accounts receivable` tada možete odabrati bilo kojeg kupca.
- **Avans se koristi samo preko fakture.** Ako prodaju kasnije evidentirate kao običnu priznanicu na konto prihoda, avans ostaje netaknut kod kupca. Za prodaju izdajte fakturu, a za dio koji avans nije pokrio evidentirajte priznanicu po toj fakturi.
- **Kupac ima starije neplaćene fakture.** Ovako evidentiran avans prvo se rasporedi na njih, počevši od najranijeg datuma dospijeća, što možda nije ono što ste dogovorili. Da to spriječite, držite avans izvan konta `Accounts receivable`, kako je opisano u nastavku.

### Odvojeno vođenje avansa

Ako avans ne smiju progutati druge fakture ili želite da se avansi u bilansu stanja prikazuju kao zaseban iznos, držite ga na [posebnom računu](/assets/special-accounts/).

1. Kreirajte posebni račun za avans kupca, u kontrolnom računu u okviru obaveza, kao što je „Primljeni avansi od kupaca“.
2. Priznanicu evidentirajte na taj posebni račun umjesto na `Accounts receivable`. Fakture kupca ostaju neplaćene, a posebni račun prikazuje koliko držite.
3. Kada fakturišete posao, dodajte na fakturu red za isti posebni račun s avansom kao negativnim iznosom. Ukupan iznos fakture je ono što kupac još treba platiti, a posebni račun se vraća na nulu.

::: example
Kupac s dvije neplaćene fakture uplaćuje 5,000 kao avans za novu narudžbu. Da je evidentirano na `Accounts receivable`, tih 5,000 zatvorilo bi dvije stare fakture. Evidentirano na posebni račun, stare fakture ostaju dospjele za plaćanje. Narudžba se kasnije fakturiše na 12,000 s drugim redom od −5,000 na posebni račun, pa faktura traži 7,000.
:::

Ovo nije obavezno. Većini firmi dovoljan je jednostavni način opisan iznad.

## Preplate

Ako kupac plati više nego što duguje, evidentirajte ono što ste primili. Višak ostaje kao preplata kod kupca. Ostavite ga za sljedeću fakturu ili ga [vratite](/sales/credit-notes/).

## Kada vas povezivanje iznenadi

### Nova faktura je već djelimično plaćena

Kreirate fakturu, a njen `Balance due` je odmah manji od ukupnog iznosa. Kupac je imao preplatu i Manager ju je iskoristio. To je obično ispravno: od kupca ne treba tražiti novac koji već držite.

Ako preplatu niste očekivali, pronađite odakle potiče:

1. Kliknite na `Balance due` fakture. Lista prikazuje koja je priznanica ili koje je knjižno odobrenje raspoređeno na nju.
2. Za potpunu sliku kliknite na iznos u koloni `Accounts receivable` kod kupca u kartici `Customers` ili za njega kreirajte izvještaj `Customer Statements (Transactions)`.

Uobičajeni uzroci:

| Uzrok | Rješenje |
|---|---|
| Kupac je zaista platio previše ili unaprijed | Ništa. Ovo je ispravno |
| Priznanica je evidentirana na pogrešnog kupca | Uredite priznanicu i odaberite pravog kupca |
| Priznanica ili knjižno odobrenje namijenjeno jednoj fakturi ostavljeno je na `Automatic`, a ta faktura nije bila najstarija | Uredite ga i odaberite fakturu |

### Faktura prikazuje `Overpaid`

Na fakturu je raspoređeno više od njenog ukupnog iznosa, pa je njen `Balance due` negativan. Kliknite na `Balance due` da vidite sve što je na nju raspoređeno, a zatim uredite transakciju koja je pogrešna.

| Uzrok | Rješenje |
|---|---|
| Kupac je platio više od iznosa fakture | Uredite priznanicu i podijelite je na dva reda: iznos fakture s odabranom fakturom i ostatak s poljem `Invoice` ostavljenim na `Automatic`. Ostatak ide na druge neplaćene fakture kupca ili ostaje kao preplata |
| Na priznanici je navedena pogrešna faktura | Uredite priznanicu i odaberite pravu |
| Na knjižnom odobrenju je navedena faktura koja je već bila plaćena | Sa saldom kupca je sve u redu. Da se odobrenje može prenijeti na druge fakture, uredite knjižno odobrenje i ispraznite polje `Sales Invoice` |
| Na jednoj priznanici naveli ste jednu fakturu, a kupac je mislio na drugu | Pogledajte primjer |

::: example Navođenje pogrešne fakture
Kupac ima dvije neplaćene fakture: stariju na 5,000 i noviju na 150.

1. Plati 150, a ne kaže za šta. Evidentirate uplatu po starijoj fakturi, koja sada prikazuje dug od 4,850.
2. Plati 5,000 i kaže da je to za stariju fakturu. Tako i evidentirate.

Starija faktura sada ima status `Overpaid` za 150, a novija i dalje prikazuje dug od 150, iako kupac ne duguje ništa. Greška je bila prva priznanica. Uredite je i ispraznite polje `Invoice`. Manager prebacuje 150 na fakturu kojoj još treba i obje prikazuju `Paid in full`.
:::

Faktura sa statusom `Overpaid` ne znači da je ukupan saldo kupca pogrešan. Iznos u koloni `Accounts receivable` kod kupca isti je u oba slučaja. To znači da novac stoji uz pogrešan dokument. Raščistite takve slučajeve prije nego što pošaljete izvode.

## Plaćanje nečim drugim osim novcem

| Situacija | Kako evidentirati |
|---|---|
| Kupac je vratio robu ili ste dogovorili umanjenje | [Knjižno odobrenje](/sales/credit-notes/) |
| Kupac je od uplate odbio porez | [Porez po odbitku](/tax/withholding-tax/) |
| Istoj strani dugujete novac kao dobavljaču i dogovorite prebijanje | Unos u dnevnik: duguje `Accounts payable` → dobavljač, potražuje `Accounts receivable` → kupac |
| Dug nikada neće biti plaćen | Otpišite ga: pogledajte [Unosi u dnevnik](/accountants/journal-entries/) |
| Banka je od uplate odbila naknadu | Dva reda na priznanici: `Accounts receivable` na puni iznos fakture i negativan red na konto rashoda za bankarske provizije na iznos naknade |

## Uplate koje stignu uvozom bankovnog izvoda

Kada uvezete bankovni izvod, uplata kupca stiže kao nekategorisana priznanica. Kategorišite je na `Accounts receivable` → kupac. [Pravilo banke](/banking/bank-rules/) može to raditi za kupce koji plaćaju redovno.

## Provjera ko je platio

- Kartica `Sales Invoices`: sortirajte po koloni `Status` ili `Days overdue`.
- Kartica `Customers`: kolona `Accounts receivable`.
- `Reports` → `Aged Receivables`.
