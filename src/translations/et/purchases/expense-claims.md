---
title: "Kuluaruanded"
description: "Kirjenda ettevõtte kulud, mille keegi tasus oma rahaga, ja maksa need talle tagasi."
sourceHash: "c3de8b983313"
---
Töötaja ostab oma kaardiga printeripaberit. Omanik maksab ärilõuna eest sularahas oma rahakotist. Ettevõte ei maksnud, seega pole ühtegi tasumist, mida kirjendada. Kulu on aga olemas ja ettevõte on nüüd sellele inimesele võlgu.

Kuluaruanne (Manageris „Majanduskulude võlg“) kirjendab mõlemad.

Kasuta seda ka ettevõtte kulu puhul, mis tasuti isikliku krediitkaardiga. Ära seadista isiklikku kaarti pangakontona.

Kuluaruanded sobivad ka hüvitiste jaoks: kilomeetritasu isikliku auto kasutamise eest või päevane toiduraha. Ühelegi poele ei makstud, kuid ettevõttel on kulu ja ta on inimesele võlgu. Kirjelda hüvitist väljal `Payee` või `Description`, näiteks „Kilomeetrihüvitis“, ning sisesta real kogus ja määr.

Lülita vahekaart `Expense Claims` sisse valiku `Customize` alt.

## Kes võib olla maksja

| Maksja | Kus seadistatakse | Mille kaudu ettevõte talle seejärel võlgneb |
|---|---|---|
| Töötaja | Vahekaart `Employees` | `Employee clearing account` |
| Omanik | Vahekaart `Capital Accounts` | Tema kapitalikonto |
| Keegi teine | `Settings` → `Expense Claim Payers` | `Expense claims` |

Sama inimese võib seadistada mitmes kohas. Näiteks võib osaniku lisada ka kuluaruannete esitajaks (Manageris „Majanduskulude saajad“), et igapäevased kulud ei satuks tema kapitalikontole. Sel juhul on ta loendis `Paid by` kaks korda, seega anna kahele kirjele nimed, mida suudad eristada.

## Kuluaruande sisestamine

Ava `Expense Claims` ja klõpsa nuppu `New Expense Claim`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Kviitungi kuupäev |
| `Reference` | Valikuline |
| `Paid by` | Inimene, kes maksis |
| `Payee` | Pood või tarnija, kellele raha läks |
| `Description` | Valikuline |
| Read | `Account` (kulu), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Märgi, kui kviitungil olevad summad sisaldavad maksu, nagu need tavaliselt sisaldavad |

Pärast salvestamist lisa manusena foto kviitungist.

Kui kulu esitatakse edasi kliendile, vali kontoks `Billable expenses` ja seejärel klient. Vaata [Tasustatav aeg ja hüvitatavad kulud](/sales/billable-time/).

## Mida see teeb

Töötaja kuluaruanne kontoritarvete eest summas 66.00, mis sisaldab 10% maksu:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Kontoritarbed | 60.00 | |
| Käibemaksu võlg | 6.00 | |
| Töötasude võlg (töötaja) | | 66.00 |

## Raha tagasimaksmine

Kirjenda tasumine samale kontole, mille kreeditisse kuluaruanne kanti:

| Maksja oli | Tasumise rida |
|---|---|
| Töötaja | `Employee clearing account` → töötaja. Või lisa summa tema järgmisele palgamaksele: võlg on juba tema saldos |
| Omanik | Sageli mitte midagi. Võlg suurendas summat, mille ettevõte omanikule võlgneb, nagu sissemakse. Kui maksad selle siiski välja: `Capital Accounts` → omanik |
| Kuluaruannete esitaja | `Expense claims` → maksja |

Juhatuse liige või füüsilisest isikust ettevõtja, kes on seadistatud kuluaruannete esitajana, ei pruugi raha tagasi soovida. Sel juhul sulge võlg [pearaamatu kandega](/accountants/journal-entries/): deebet `Expense claims` → maksja, kreedit juhatuse liikme laenukonto või omaniku omakapitali konto.

## Kuluaruanne või tasumine?

| Kes maksis | Kasuta |
|---|---|
| Ettevõte oma pangakontolt, kaardiga või kassast | Tasumist |
| Inimene oma rahast | Kuluaruannet |
| Tarnija andis maksetähtaja | Ostuarvet |

`Reports` → `Expense Claims Summary` näitab iga kuluaruannete esitaja kohta võlgu, tagasimakseid ja tasumata saldot. See ei sisalda töötajate võlgu, mis on iga töötaja saldos vahekaardil `Employees`, ega omanike võlgu, mis on nende kapitalikontodel. Kui soovid kõigi võlgu ühes aruandes näha, seadista kõik kuluaruannete esitajatena.
