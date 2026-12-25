---
title: "Kursikasumid ja -kahjumid"
description: "Kust tuleb arv real „Kursimuutuse kasum (kahjum)“, mis vahe on realiseeritud ja realiseerimata kasumil ning kuidas seda kontrollida."
sourceHash: "4ab156596423"
---
Kui sul on välisvaluutas saldosid, on sinu kasumiaruandes rida `Foreign exchange gains (losses)`. Sina sellele kunagi kandeid ei tee. See leht selgitab, kuidas Manager selle arvuni jõuab.

## Arvutus

Iga kord, kui mingi kuupäeva kohta koostatakse aruanne, teeb Manager iga välisvaluutas pangakonto, kliendi, tarnija, töötaja ja erikonto puhul järgmist:

1. Liidab kokku saldo **välisvaluutas** kuni aruande kuupäevani.
2. Liidab kokku, millises summas on see saldo kirjendatud **baasvaluutas**, kasutades kurssi, millega iga tehing sisestati.
3. Arvestab välisvaluutasaldo ümber **bilansipäeva kursiga**: see on viimane vahetuskurss, mis kehtib aruande kuupäeval või enne seda.
4. Kolmanda ja teise sammu tulemuse vahe ongi kasum või kahjum.

Bilanss näitab saldot bilansipäeva kursi järgi leitud väärtuses. Kasum või kahjum läheb kontole `Foreign exchange gains (losses)`.

Perioodi kohta näitab kasumiaruanne selle arvu **muutust** perioodi algusele eelneva päeva ja perioodi viimase päeva vahel.

::: example
Euro pangakontol on 5,000 EUR. Eurod laekusid siis, kui kurss oli 1.08, seega on need raamatupidamises summas 5,400 USD.

| Aruande kuupäev | Bilansipäeva kurss | Väärtus bilansis | Kasum (kahjum) selle kuupäevani |
|---|--:|--:|--:|
| 31. märts | 1.10 | 5,500 | 100 |
| 30. aprill | 1.07 | 5,350 | (50) |

Aprilli kasumiaruanne näitab kahjumit 150: muutus +100-lt −50-le.
:::

## Realiseeritud ja realiseerimata

| | Tähendus |
|---|---|
| **Realiseerimata** | Saldo on veel avatud. Kasum on olemas paberil ja muutub järgmise kursiga |
| **Realiseeritud** | Saldo on tasutud või ümber vahetatud. Kasum on lõplik |

Kasumiaruanne neid kahte **ei** eralda. `Foreign exchange gains (losses)` on kogusumma.

Realiseeritud osa nägemiseks ava `Reports` → `Realized Currency Gains and Losses`. See loetleb arveldused koos veergudega `Acquisition cost`, `Settlement amount` ja `Realized Gain`. Realiseerimata osa on kasumiaruande arv miinus selle aruande kogusumma.

::: accountant
Realiseeritud kasumite aruanne koondab kõik saldod **valuutade**, mitte kontode kaupa ning hindab iga koondsaldo vähenemist koondsaldo keskmise kursiga. Seetõttu ei ole ümberkanne kahe samas välisvaluutas konto vahel realiseerimine. Kui sinu maksureeglid nõuavad teistsugust meetodit, näiteks FIFO-meetodit arvete kaupa, arvuta see väljaspool Managerit.
:::

## Kõige olulisem kurss: bilansipäeva kurss

Iga välisvaluutasaldo väärtus bilansis sõltub viimasest vahetuskursist, mis kehtib aruande kuupäeval või enne seda. Kui sinu viimane euro kurss on jaanuarist ja koostad juuni bilansi, hinnatakse eurod jaanuari kursiga.

Enne perioodi lõpu aruannete koostamist sisesta kurss perioodi lõpu kuupäeva kohta. Vaata [Valuutade seadistamine](/currencies/setup/).

Kui ühtki kurssi pole, kasutab Manager esmast vahetuskurssi, ja kui ka seda pole, siis kurssi 1.

## Miks arv muutub, kui mina midagi ei muuda

Sest see arvutatakse iga kord uuesti. Uue vahetuskursi lisamine muudab bilansipäeva kurssi igas aruandes, mille kuupäev on sama või hilisem. Nii ongi mõeldud: just nii püsivad saldod hetkeväärtuses.

Möödunud perioodi aruanded ei muutu, kui sa ei lisa ega muuda kurssi, mille kuupäev on selles perioodis või enne seda, ega muuda selle perioodi tehinguid. Selle vältimiseks kasuta [perioodi lukustamise kuupäeva](/accountants/lock-date/).

## Saldo kontrollimine

1. Klõpsa vahekaardil `Summary` kontrollkontol, näiteks `Accounts receivable`.
2. Klõpsa välismaise kliendi saldol.
3. Tehingute loend näitab iga summat kliendi valuutas ja baasvaluutas ning ümberhindlust eraldi real.

Välisvaluutas nullsaldo koos baasvaluutas saldoga, mis ei ole null, on tavaline: see baasvaluutas summa on tasutud tehingute realiseeritud kasum või kahjum.

## Levinud probleemid

| Tunnus | Tõenäoline põhjus |
|---|---|
| Tohutu kasum või kahjum | Valuutal puudub vahetuskurss (seega kasutati kurssi 1), kurss on sisestatud tagurpidi või dokument on salvestatud vale kursiga |
| Täielikult tasutud arvel on ikka väike saldo | Laekumisel puudus valuutasumma, seega kasutati tabelis olevat kurssi. Ava laekumine muutmiseks ja sisesta summa välisvaluutas |
| Välisvaluutas pangakonto saldo Manageris erineb panga omast | Võrdle **välisvaluutas**. Baasvaluutas väärtus ei ühti kunagi millegagi, mida pank näitab |
| Kasumid tekivad kontol, mis on sinu arvates baasvaluutas | Selle väli `Currency` on täidetud. Kontrolli kirjet |

## Kas ma pean kunagi tegema ümberhindluse kande?

Ei. Ja ära tee seda ka „igaks juhuks“: Manager rakendaks ikkagi omaenda ümberhindlust ja kasum läheks arvesse kaks korda.
