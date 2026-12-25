---
title: "Naplata"
description: "Evidentirajte uplatu kupca po fakturi. Delimične uplate, jedna uplata za više faktura, avansi i kako Manager sam povezuje uplate sa fakturama."
sourceHash: "1d26f8855b38"
---
Kada kupac plati fakturu, evidentirate uplatu. Uplata ide na konto `Accounts receivable`, a ne na konto prodaje: prodaja je već uračunata kada ste izdali fakturu. Ako biste je ponovo evidentirali kao prodaju, bila bi uračunata dva puta.

## Brži način

1. Otvorite fakturu preko opcije `View`.
2. Kliknite na `Copy to` → `New Receipt`.
3. Manager popunjava kupca, konto, fakturu i preostali dug. Postavite `Date`, izaberite račun u polju `Received in` i promenite iznos ako je reč o delimičnoj uplati.
4. Kliknite na `Create`.

## Duži način

Na novoj uplati:

1. `Paid by`: `Customer`, pa izaberite kupca.
2. U redu, `Account`: `Accounts receivable`.
3. Pojavljuju se još dva polja. `Customer`: izaberite kupca. `Invoice`: izaberite fakturu ili ostavite da piše `Automatic`.
4. Unesite iznos.

## Kako utiče na vaša konta

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Gotovina i Gotovinski Ekvivalenti (račun u banci) | 1,100.00 | |
| Računi Potraživanja (kupac) | | 1,100.00 |

Na dobitak nema uticaja.

## Delimične uplate

Unesite iznos koji ste zaista primili. Faktura ostaje u statusu `Coming due` ili `Overdue`, sa manjim iznosom u koloni `Balance due`. Sledeću uplatu evidentirajte na isti način.

## Jedna uplata za više faktura

Možete:

- dodati po jedan red za svaku fakturu, svaki sa kontom `Accounts receivable`, kupcem, fakturom i iznosom za tu fakturu; ili
- upotrebiti jedan red, ostaviti polje `Invoice` na `Automatic` i prepustiti Manageru da rasporedi novac.

Iz izveštaja `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` kreira uplatu sa po jednim redom za svaku neplaćenu fakturu.

## Automatsko povezivanje

Kada se kupcu odobri novac bez navođenja fakture, Manager ga raspoređuje umesto vas:

1. Uzima neplaćene fakture kupca po redosledu **roka plaćanja**, od najranijeg. Fakture koje dospevaju istog dana idu po redosledu broja fakture.
2. Zatvara prvu, a ostatak prenosi na sledeću.
3. Sve što preostane kada su sve fakture plaćene ostaje na računu kupca kao preplata i troši se na njegovu sledeću fakturu.

Navođenje fakture u redu ima prednost nad ovim pravilom za taj iznos.

Isprobajte. Kupac u primeru ispod ima tri neplaćene fakture. Unesite primljeni iznos i pogledajte kuda odlazi. Zatim dugmetom „+ Dodaj“ na vrhu navedite fakturu u redu uplate.

<div data-widget="allocation"></div>

Isto povezivanje važi i za knjižna odobrenja na kojima faktura nije izabrana, a na strani nabavke i za isplate koje vršite dobavljačima.

::: tip Kada navesti fakturu
Ostavite automatski izbor kada kupac jednostavno plaća ono što duguje, počev od najstarijeg. Navedite fakturu kada vam kupac kaže koju plaća, naročito ako osporava neku stariju.
:::

## Avansi i uplate unapred

Kupac plaća pre nego što ste fakturisali.

1. Evidentirajte uplatu na `Accounts receivable` → kupac. Nema fakture koju biste izabrali.
2. Polje `Status` kod kupca postaje `Overpaid` (to znači „preplaćeno“, a ne pretplatu), a njegov saldo je negativan: dugujete mu robu ili povraćaj novca.
3. Kada izdate fakturu, avans se automatski raspoređuje na nju.

Do tada taj novac nije prihod. Nalazi se na vašem računu u banci, ali ga dugujete kupcu.

Na šta treba paziti:

- **Ne birajte `Item`** u redu avansa, čak ni kada je avans za robu. Artikal bi evidentirao prodaju. Prodaja se evidentira kasnije, fakturom.
- **Porez.** Avans obično nema vrednost u polju `Tax Code`, jer još ništa nije isporučeno. Neke poreske uprave ipak oporezuju avanse u trenutku prijema. Proverite pravilo koje važi kod vas.
- **Avans plaća neko drugi.** Postavite `Paid by` na `Other` i ukucajte ime platioca. U redu sa kontom `Accounts receivable` tada možete izabrati bilo kog kupca.
- **Avans se troši samo na fakturu.** Ako prodaju kasnije evidentirate kao običnu uplatu na konto prihoda, avans ostaje netaknut na računu kupca. Izdajte fakturu za prodaju, a po njoj evidentirajte uplatu za deo koji avans nije pokrio.
- **Kupac ima starije neplaćene fakture.** Avans evidentiran na ovaj način prvo se raspoređuje na njih, počev od najranijeg roka plaćanja, a to možda nije ono što ste dogovorili. Da biste to sprečili, držite avans van konta `Accounts receivable`, kako je opisano u nastavku.

### Odvojeno vođenje avansa

Ako avans ne sme da se utopi u druge fakture ili želite da se avansi u bilansu stanja vide kao zaseban iznos, držite ga na [posebnom računu](/assets/special-accounts/).

1. Kreirajte poseban račun za avans kupca, u kontrolnom računu u okviru obaveza, na primer „Primljeni avansi od kupaca“.
2. Uplatu evidentirajte na taj poseban račun umesto na konto `Accounts receivable`. Fakture kupca ostaju neplaćene, a poseban račun pokazuje koliko novca držite.
3. Kada fakturišete posao, dodajte na fakturu red za isti poseban račun, sa avansom kao negativnim iznosom. Ukupan iznos fakture je ono što kupac još treba da plati, a poseban račun se vraća na nulu.

::: example
Kupac sa dve neplaćene fakture uplaćuje 5,000 kao avans za novu porudžbinu. Da je evidentirano na kontu `Accounts receivable`, tih 5,000 bi zatvorilo dve stare fakture. Evidentirano na posebnom računu, stare fakture ostaju otvorene. Porudžbina se kasnije fakturiše na 12,000, sa drugim redom od −5,000 na posebnom računu, pa faktura glasi na 7,000.
:::

Ovo nije obavezno. Većini preduzeća dovoljan je jednostavan način opisan gore.

## Preplate

Ako kupac plati više nego što duguje, evidentirajte ono što ste primili. Višak ostaje kao preplata na njegovom računu. Ostavite ga za sledeću fakturu ili [vratite novac](/sales/credit-notes/).

## Kada vas povezivanje iznenadi

### Nova faktura je već delimično plaćena

Kreirate fakturu, a njen `Balance due` je odmah manji od ukupnog iznosa. Kupac je na svom računu imao preplatu i Manager ju je iskoristio. To je obično ispravno: od kupca ne treba da tražite novac koji već držite.

Ako preplatu niste očekivali, pronađite odakle potiče:

1. Kliknite na `Balance due` te fakture. Spisak pokazuje koja je uplata ili koje je knjižno odobrenje raspoređeno na nju.
2. Za celu sliku kliknite na iznos u koloni `Accounts receivable` kod kupca na tabu `Customers` ili za njega kreirajte izveštaj `Customer Statements (Transactions)`.

Uobičajeni uzroci:

| Uzrok | Rešenje |
|---|---|
| Kupac je zaista platio previše ili unapred | Ništa. To je ispravno |
| Uplata je evidentirana na pogrešnog kupca | Izmenite uplatu i izaberite pravog kupca |
| Uplata ili knjižno odobrenje namenjeno jednoj fakturi ostavljeno je na `Automatic`, a ta faktura nije bila najstarija | Izmenite ga i izaberite fakturu |

### Faktura pokazuje `Overpaid`

Na fakturu je raspoređeno više od njenog ukupnog iznosa, pa je njen `Balance due` negativan. Kliknite na `Balance due` da vidite sve što je na nju raspoređeno, a zatim izmenite pogrešnu transakciju.

| Uzrok | Rešenje |
|---|---|
| Kupac je platio više od iznosa fakture | Izmenite uplatu i podelite je na dva reda: iznos fakture sa izabranom fakturom i ostatak sa poljem `Invoice` ostavljenim na `Automatic`. Ostatak ide na druge neplaćene fakture kupca ili ostaje kao preplata |
| Na uplati je navedena pogrešna faktura | Izmenite uplatu i izaberite pravu |
| Na knjižnom odobrenju je navedena faktura koja je već plaćena | Sa saldom kupca je sve u redu. Da bi odobrenje moglo da pređe na druge fakture, izmenite knjižno odobrenje i ispraznite polje `Sales Invoice` |
| Na jednoj uplati ste naveli jednu fakturu, a kupac je mislio na drugu | Pogledajte primer |

::: example Navođenje pogrešne fakture
Kupac ima dve neplaćene fakture: stariju na 5,000 i noviju na 150.

1. Uplaćuje 150 i ne kaže za šta. Vi uplatu evidentirate po starijoj fakturi, koja sada pokazuje dug od 4,850.
2. Uplaćuje 5,000 i kaže da je to za stariju fakturu. Tako je i evidentirate.

Starija faktura sada ima status `Overpaid` za 150, a novija i dalje pokazuje dug od 150, iako kupac ne duguje ništa. Greška je bila prva uplata. Izmenite je i ispraznite polje `Invoice`. Manager prebacuje 150 na fakturu kojoj taj iznos još nedostaje i obe dobijaju status `Paid in full`.
:::

Faktura sa statusom `Overpaid` ne znači da je ukupan saldo kupca pogrešan. Iznos na kontu `Accounts receivable` za tog kupca isti je u oba slučaja. To znači da novac stoji uz pogrešan dokument. Raščistite takve slučajeve pre nego što pošaljete kartice kupaca.

## Plaćanje nečim drugim osim novcem

| Situacija | Kako se evidentira |
|---|---|
| Kupac je vratio robu ili ste dogovorili sniženje | [Knjižno odobrenje](/sales/credit-notes/) |
| Kupac je od uplate odbio porez | [Porez po odbitku](/tax/withholding-tax/) |
| Istom licu dugujete novac kao dobavljaču i dogovorite prebijanje | Nalog za knjiženje: duguje `Accounts payable` → dobavljač, potražuje `Accounts receivable` → kupac |
| Dug nikada neće biti plaćen | Otpišite ga: pogledajte [Nalozi za knjiženje](/accountants/journal-entries/) |
| Banka je od uplate odbila proviziju | Dva reda na uplati: `Accounts receivable` na pun iznos fakture i negativan red na kontu troškova za bankarske provizije, u iznosu provizije |

## Uplate koje stižu uvozom bankarskog izvoda

Kada uvezete bankarski izvod, uplata kupca stiže kao neraspoređena uplata. Rasporedite je na `Accounts receivable` → kupac. Za kupce koji plaćaju redovno to može da uradi [bankarsko pravilo](/banking/bank-rules/).

## Provera ko je platio

- Tab `Sales Invoices`: sortirajte po koloni `Status` ili `Days overdue`.
- Tab `Customers`: kolona `Accounts receivable`.
- `Reports` → `Aged Receivables`.
