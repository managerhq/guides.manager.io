---
title: "Raha laekumine"
description: "Kirjenda kliendi makse arve katteks. Osamaksed, üks makse mitme arve eest, ettemaksed ja see, kuidas Manager makseid ise arvetega seob."
sourceHash: "1d26f8855b38"
---
Kui klient arve tasub, kirjendad laekumise. Laekumine kantakse kontole `Accounts receivable`, mitte müügikontole: müük läks arvesse juba siis, kui arve väljastasid. Selle uuesti müügina kirjendamine arvestaks seda kaks korda.

## Kiire viis

1. Ava arve nupuga `View`.
2. Klõpsa `Copy to` → `New Receipt`.
3. Manager täidab kliendi, konto, arve ja tasumata summa. Määra `Date`, vali konto väljal `Received in` ja muuda summat, kui tegu on osamaksega.
4. Klõpsa `Create`.

## Pikk viis

Uuel laekumisel:

1. `Paid by`: `Customer`, ja vali klient.
2. Real `Account`: `Accounts receivable`.
3. Ilmub veel kaks välja. `Customer`: vali klient. `Invoice`: vali arve või jäta väärtuseks `Automatic`.
4. Sisesta summa.

## Mida see sinu raamatupidamises teeb

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Raha ja raha lähendid (pangakonto) | 1,100.00 | |
| Laekumata müügiarved (klient) | | 1,100.00 |

Kasumit see ei mõjuta.

## Osamaksed

Sisesta tegelikult laekunud summa. Arve staatuseks jääb `Coming due` või `Overdue` ja `Balance due` on väiksem. Kirjenda järgmine makse samamoodi.

## Üks makse mitme arve eest

Üks kahest:

- lisa iga arve kohta rida, igaühel `Accounts receivable`, klient, arve ja selle arve summa; või
- kasuta ühte rida, jäta välja `Invoice` väärtuseks `Automatic` ja lase Manageril raha jaotada.

Aruandes `Customer Statements (Unpaid Invoices)` loob `Copy to` → `New Receipt` laekumise, millel on iga tasumata arve kohta üks rida.

## Automaatne sidumine

Kui raha krediteeritakse kliendile ilma arvet nimetamata, jaotab Manager selle sinu eest:

1. Ta võtab kliendi tasumata arved **maksetähtaja** järjekorras, varaseim esimesena. Sama päeva maksetähtajaga arved lähevad numbri järjekorras.
2. Ta tasub esimese arve ja kannab ülejäägi järgmisele.
3. Kõik, mis jääb üle pärast kõigi arvete tasumist, jääb kliendi kontole ettemaksuna ja kasutatakse ära tema järgmise arve katteks.

Arve nimetamine real tühistab selle reegli selle summa osas.

Proovi järele. Allpool oleval kliendil on kolm tasumata arvet. Sisesta laekunud summa ja vaata, kuhu see läheb. Seejärel kasuta ülal olevat nuppu „+ Lisa“, et nimetada laekumise real arve.

<div data-widget="allocation"></div>

Sama sidumine kehtib kreeditarvete kohta, millel arvet pole valitud, ja ostude poolel tasumiste kohta, mida teed tarnijatele.

::: tip Millal arvet nimetada
Jäta sidumine automaatseks, kui klient lihtsalt tasub oma võlga, vanimast alates. Nimeta arve, kui klient ütleb sulle, millist arvet ta tasub, eriti kui ta vaidlustab mõne vanema arve.
:::

## Ettemaksed

Klient maksab enne, kui oled arve esitanud.

1. Kirjenda laekumine kontole `Accounts receivable` → klient. Arvet, mida valida, ei ole.
2. Kliendi välja `Status` väärtuseks saab `Overpaid` ja tema saldo on negatiivne: võlgned talle kauba või tema raha tagasi.
3. Kui arve väljastad, arvestatakse ettemaks automaatselt selle katteks.

Seni ei ole see raha tulu. See on sinu pangakontol, kuid sa võlgned selle eest kliendile.

Mida tähele panna:

- **Ära vali ettemaksu real välja `Item`**, isegi kui ettemaks on kauba eest. Artikkel kirjendaks müügi. Müük kirjendatakse hiljem arvega.
- **Maks.** Ettemaksul tavaliselt välja `Tax Code` ei täideta, sest midagi pole veel tarnitud. Mõni maksuhaldur maksustab ettemaksed siiski laekumisel. Kontrolli, milline reegel kehtib sinu asukohas.
- **Ettemaksu tasub keegi teine.** Määra välja `Paid by` väärtuseks `Other` ja trüki maksja nimi. Real `Accounts receivable` saad siis valida mis tahes kliendi.
- **Ettemaksu kasutab ära ainult arve.** Kui kirjendad müügi hiljem tavalise laekumisena tulukontole, jääb ettemaks kliendi kontole puutumata. Väljasta müügi kohta arve ja kirjenda selle katteks laekumine selle osa eest, mida ettemaks ei katnud.
- **Kliendil on vanemaid tasumata arveid.** Nii kirjendatud ettemaks arvestatakse kõigepealt nende katteks, varaseima maksetähtajaga arvest alates, mis ei pruugi olla see, milles kokku leppisite. Selle vältimiseks hoia ettemaks kontolt `Accounts receivable` eemal, nagu järgmisena kirjeldatud.

### Ettemaksu hoidmine eraldi

Kui teised arved ei tohi ettemaksu ära neelata või tahad, et ettemaksed oleksid bilansis omaette arvuna, hoia seda [erikontol](/assets/special-accounts/).

1. Loo kliendi ettemaksu jaoks erikonto kohustiste all olevas kontrollkontos, näiteks „Klientidelt saadud ettemaksed“.
2. Kirjenda laekumine konto `Accounts receivable` asemel sellele erikontole. Kliendi arved jäävad tasumata ja erikonto näitab, kui palju sinu käes on.
3. Kui töö kohta arve esitad, lisa arvele rida sama erikontoga ja ettemaks negatiivse summana. Arve kogusumma on see, mis kliendil on veel maksta, ja erikonto saldo on jälle null.

::: example
Kahe tasumata arvega klient maksab uue tellimuse ettemaksuna 5,000. Kui see kirjendada kontole `Accounts receivable`, tasuks 5,000 kaks vana arvet. Erikontole kirjendatuna jäävad vanad arved tasuda. Tellimuse kohta esitatakse hiljem arve summas 12,000, mille teisel real on −5,000 erikontole, nii et arvega küsitakse 7,000.
:::

See on valikuline. Enamikule ettevõtetest piisab ülal kirjeldatud lihtsast viisist.

## Enammaksed

Kui klient maksab rohkem, kui võlgneb, kirjenda see, mis laekus. Ülejääk jääb tema kontole ettemaksuna. Jäta see järgmise arve katteks või [maksa tagasi](/sales/credit-notes/).

## Kui sidumine sind üllatab

### Uus arve on juba osaliselt tasutud

Koostad arve ja selle `Balance due` on kohe väiksem kui kogusumma. Kliendi kontol oli ettemaks ja Manager kasutas selle ära. Tavaliselt on see õige: sa ei peaks küsima kliendilt raha, mis on juba sinu käes.

Kui sa ettemaksu ei oodanud, uuri välja, kust see tuli:

1. Klõpsa arve väljal `Balance due`. Loend näitab, milline laekumine või kreeditarve arve katteks arvestati.
2. Tervikpildi saamiseks klõpsa vahekaardil `Customers` kliendi veeru `Accounts receivable` arvul või koosta tema kohta aruanne `Customer Statements (Transactions)`.

Tavalised põhjused:

| Põhjus | Lahendus |
|---|---|
| Klient tõesti maksis liiga palju või ette | Mitte midagi. See on õige |
| Laekumine kirjendati valele kliendile | Muuda laekumist ja vali õige klient |
| Ühe arve jaoks mõeldud laekumine või kreeditarve jäeti väärtusele `Automatic` ja see arve polnud vanim | Muuda seda ja vali arve |

### Arve staatus on `Overpaid`

Arve katteks on arvestatud rohkem kui selle kogusumma, nii et selle `Balance due` on negatiivne. Klõpsa väljal `Balance due`, et näha kõike, mis arve katteks on arvestatud, ja muuda siis tehingut, mis on vale.

| Põhjus | Lahendus |
|---|---|
| Klient maksis rohkem kui arve summa | Muuda laekumist ja jaga see kaheks reaks: arve summa valitud arvega ja ülejäänu nii, et välja `Invoice` väärtuseks jääb `Automatic`. Ülejäänu läheb kliendi teiste tasumata arvete katteks või jääb ettemaksuks |
| Laekumisel on nimetatud vale arve | Muuda laekumist ja vali õige arve |
| Kreeditarvel on nimetatud arve, mis oli juba makstud | Kliendi saldoga on kõik korras. Selleks et kreeditarve saaks liikuda teiste arvete katteks, muuda kreeditarvet ja tühjenda väli `Sales Invoice` |
| Nimetasid ühel laekumisel arve, aga klient pidas silmas teist | Vaata näidet |

::: example Vale arve nimetamine
Kliendil on kaks tasumata arvet: vanem summas 5,000 ja uuem summas 150.

1. Ta maksab 150, ütlemata, mille eest. Kirjendad selle vanema arve katteks, millel on nüüd tasuda 4,850.
2. Ta maksab 5,000 ja ütleb, et see on vanema arve eest. Kirjendad selle nii.

Vanem arve on nüüd 150 võrra `Overpaid` ja uuemal on endiselt tasuda 150, kuigi klient ei võlgne midagi. Viga oli esimeses laekumises. Muuda seda ja tühjenda väli `Invoice`. Manager viib 150 arvele, mis seda veel vajab, ja mõlema staatus on `Paid in full`.
:::

Arve staatusega `Overpaid` ei tähenda, et kliendi kogusaldo on vale. Kliendi `Accounts receivable` on mõlemal juhul sama. See tähendab, et raha on seotud vale dokumendiga. Tee need korda enne, kui väljavõtteid saadad.

## Tasumine millegi muu kui rahaga

| Olukord | Kuidas kirjendada |
|---|---|
| Klient tagastas kauba või leppisite kokku hinnaalanduses | [Kreeditarve](/sales/credit-notes/) |
| Klient pidas makselt maksu kinni | [Kinnipeetav maks](/tax/withholding-tax/) |
| Võlgned samale osapoolele raha kui tarnijale ja lepite kokku tasaarvestuses | Pearaamatu kanne: deebet `Accounts payable` → tarnija, kreedit `Accounts receivable` → klient |
| Võlga ei tasuta kunagi | Kanna see maha: vaata [Pearaamatu kanded](/accountants/journal-entries/) |
| Pank võttis maksest teenustasu | Kaks rida laekumisel: `Accounts receivable` arve täissummas ja negatiivne rida pangateenustasude kulukontole teenustasu summas |

## Maksed, mis saabuvad pangaimpordiga

Kui impordid pangakonto väljavõtte, saabub kliendi makse kategoriseerimata laekumisena. Kategoriseeri see kontole `Accounts receivable` → klient. Regulaarselt maksvate klientide puhul saab seda teha [panga reegel](/banking/bank-rules/).

## Kontrolli, kes on maksnud

- Vahekaart `Sales Invoices`: sordi veeru `Status` või `Days overdue` järgi.
- Vahekaart `Customers`: veerg `Accounts receivable`.
- `Reports` → `Aged Receivables`.
