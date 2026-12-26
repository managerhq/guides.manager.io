---
title: "Grāmatvedība desmit minūtēs"
navTitle: "Grāmatvedība desmit minūtēs"
description: "Visa grāmatvedības būtība vienā lapā tiem, kas to nekad nav mācījušies. Ar nelielu maiznīcu, ko varat vadīt pats."
sourceHash: "d15c51860822"
---
Lai lietotu Manager, jums nav jābūt grāmatvedim. Taču jums ir vajadzīgs aptuvens priekšstats par to, ko nozīmē skaitļi ekrānā, jo Manager tos rāda jau no pirmās dienas. Šī lapa jums tādu priekšstatu sniedz.

## Uz ko atbild grāmatvedība

Grāmatvedības uzskaite atbild uz diviem jautājumiem:

1. **Kāds ir uzņēmuma stāvoklis šobrīd?** Kas tam pieder, un kam ir tiesības uz to?
2. **Kā tam veicās noteiktā periodā?** Vai tas nopelnīja vairāk, nekā iztērēja?

Katram jautājumam ir savs pārskats. Pirmais ir **bilance**. Otrais ir **peļņas vai zaudējumu aprēķins**. Programmā Manager abi atrodas blakus pirmajā ekrānā, ko redzat, cilnē `Summary`.

## Pieci kontu veidi

Viss, ko reģistrējat, tiek sakārtots pa **kontiem**. Konts ir vienkārši kaudzīte ar nosaukumu, piemēram, „nauda bankā” vai „īre”. Katrs konts pieder pie viena no pieciem veidiem:

| Veids | Kas tajā ir | Piemēri | Pārskats |
|---|---|---|---|
| **Aktīvi** | Kas uzņēmumam pieder | Nauda bankā, nauda, ko jums ir parādā klienti, krājumi, iekārtas | Bilance |
| **Saistības** | Ko uzņēmums ir parādā citiem | Neapmaksāti piegādātāju rēķini, aizdevumi, valstij iekasētais nodoklis | Bilance |
| **Pašu kapitāls** | Kas paliek īpašniekiem | Īpašnieku ieguldītā nauda un uzņēmumā paturētā peļņa | Bilance |
| **Ieņēmumi** | Ko uzņēmums nopelnījis | Pārdošana, saņemtie procenti | Peļņas vai zaudējumu aprēķins |
| **Izdevumi** | Ko uzņēmums iztērējis, lai to nopelnītu | Īre, algas, pārdošanas pašizmaksa | Peļņas vai zaudējumu aprēķins |

## Vienīgais likums

Viss, kas uzņēmumam pieder, ir no kaut kurienes nācis. Vai nu kāds to ir aizdevis, vai to ir ieguldījuši īpašnieki, vai arī uzņēmums to ir nopelnījis. Tāpēc vienmēr ir spēkā:

**Aktīvi = Saistības + Pašu kapitāls**

Šo teikumu sauc par grāmatvedības pamatvienādojumu. Tā dēļ bilance „sakrīt”. Tas nav kaut kas, kas jums jāpanāk: ja katrs notikums ir reģistrēts pareizi, vienādojums nevar būt nepatiess.

Peļņa pieder īpašniekiem, tāpēc **peļņa ir pašu kapitāla daļa**. Kad uzņēmums nopelna 100, tā aktīvi pieaug par 100, un tāpat pieaug pašu kapitāls. Tā ir saikne starp abiem pārskatiem.

## Katrs notikums skar divus kontus

Tā kā vienādojumam jāpaliek patiesam, nekas nevar mainīties tikai vienā vietā. Ja bankā ienāk nauda, tam vienmēr ir iemesls: samaksāja klients, tika saņemts aizdevums, īpašnieks ieguldīja līdzekļus. Katra notikuma abu pušu reģistrēšanu sauc par **divkāršo ierakstu**.

Abām pusēm ir neparasti nosaukumi: **debets** un **kredīts**. Pagaidām uztveriet tos kā „kreiso pusi” un „labo pusi”. Nākamais ceļvedis, [Debets un kredīts](/concepts/debits-and-credits/), tos izskaidro pamatīgi.

## Izmēģiniet: vadiet maiznīcu

Noklikšķiniet uz tālāk redzamajiem notikumiem jebkurā secībā. Vērojiet divas lietas: grāmatojumu, kas tiek reģistrēts, un abas joslas, kuru garums vienmēr paliek vienāds.

Piemērs sākas vienkārši, ar pieciem notikumiem. Kad tas ir saprotams, ar pogu „+ Pievienot” piemēra augšā pievienojiet abus pārskatus, pēc tam pārdošanu ar pēcapmaksu un aizņemšanos, pēc tam krājumus.

<div data-widget="ledger"></div>

Ko vērts izmēģināt:

Vienkāršajā versijā:

- Noklikšķiniet uz `Owner puts in 10,000`. Naudas ir 10,000, un nekas nav nopelnīts. **Ienākoša nauda nav tas pats, kas ieņēmumi.**
- Noklikšķiniet uz `Buy an oven for 3,000`. Joslu garums nemainās. **Ilgstoši lietojamas lietas pirkums nav izdevumi.** Tas apmaina vienu aktīvu pret citu.
- Noklikšķiniet uz `Sell 400 of bread for cash` un pēc tam uz `Pay 600 rent`. Ieņēmumi īpašnieku pusi palielina, izdevumi to samazina.

Kad esat pievienojis abus pārskatus, atkārtojiet šos klikšķus un vērojiet, kurā pārskatā nonāk katrs notikums.

Kad esat pievienojis pēcapmaksu un aizdevumus:

- Noklikšķiniet uz `Borrow 5,000 from the bank`. Nauda pieaug, bet peļņa ne. Arī aizņemšanās nav ieņēmumi.
- Noklikšķiniet uz `Invoice a café 1,200 for cakes`. Peļņa pieaug, lai gan nauda vēl nav saņemta. **Ieņēmumus jūs gūstat tad, kad pārdodat, nevis tad, kad jums samaksā.**
- Noklikšķiniet uz `The café pays 1,200`. Nauda pieaug. Peļņa nemainās.
- Noklikšķiniet uz `Owner takes out 500`. Nauda samazinās. Peļņa nemainās. **Nauda, ko izņem īpašnieks, nav izdevumi.**

Kad esat pievienojis krājumus:

- Noklikšķiniet uz `Buy 800 of flour on credit`. Izdevumu vēl nav: milti ir aktīvs jūsu plauktā.
- Noklikšķiniet uz `Invoice a café 1,200 for cakes`. Šoreiz pārdošana arī pārceļ izejvielas 500 vērtībā no plaukta uz izdevumiem, tāpēc peļņa pieaug par 700, nevis par 1,200.

::: manager Kā tas izskatās programmā Manager
Tādus grāmatojumus kā iepriekš jūs nekad nerakstāt pats. Jūs aizpildāt kvīti (cilne „Ieņēmumi”), maksājumu, pārdošanas rēķinu vai pirkuma rēķinu, un Manager izveido grāmatojumu. Maiznīcas konti `Cash & cash equivalents`, `Accounts receivable` un `Accounts payable` ir konti, ko Manager izveido jūsu vietā. Skatiet [Kā Manager kārto grāmatvedību jūsu vietā](/concepts/documents-not-journals/).
:::

## Tas pats piemērs tabulā

Ja jums labāk patīk lasīt nekā klikšķināt, šeit ir viens ceļš cauri maiznīcas mēnesim.

| Notikums | Aktīvi | Saistības | Pašu kapitāls | Peļņa līdz šim |
|---|--:|--:|--:|--:|
| Īpašnieks iegulda 10,000 | 10,000 | 0 | 10,000 | 0 |
| Aizņemas 5,000 no bankas | 15,000 | 5,000 | 10,000 | 0 |
| Nopērk krāsni par 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Nopērk miltus par 800 ar pēcapmaksu | 15,800 | 5,800 | 10,000 | 0 |
| Izraksta kafejnīcai rēķinu par 1,200 (kūku pašizmaksa 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kafejnīca samaksā 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Samaksā īri 600 | 15,900 | 5,800 | 10,100 | 100 |

Katrā rindā aktīvi ir vienādi ar saistībām un pašu kapitālu kopā.

## Kas jāatceras

- **Bilance** ir fotogrāfija vienā datumā. **Peļņas vai zaudējumu aprēķins** ir filma par periodu.
- Aktīvi = Saistības + Pašu kapitāls, vienmēr.
- Peļņa ir pašu kapitāla pieaugums, ko uzņēmums nopelnījis pats.
- Nauda un peļņa ir dažādas lietas. Kāpēc, skaidrots ceļvedī [Peļņa nav nauda](/concepts/profit-vs-cash/).
