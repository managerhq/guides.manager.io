---
title: "Kreeditarved ja tagasimaksed"
description: "Vähenda kliendi võlga tagastuste, vigade või allahindluste korral ja maksa raha tagasi."
sourceHash: "d6652e82c708"
---
Kreeditarve on arve vastand. See vähendab kliendi võlga sinu ees ja vähendab sama summa võrra sinu tulu. Kasuta seda, kui:

- klient tagastab kauba,
- küsisid liiga kõrget hinda,
- lepid pärast arve esitamist kokku allahindluses või
- arvet poleks tohtinud väljastada ja klient on selle juba kätte saanud.

Lülita vahekaart `Credit Notes` sisse nupuga `Customize`.

## Kreeditarve koostamine

Kõige kiirem on alustada arvest: ava arve ja vali `Copy to` → `New Credit Note`. Manager kopeerib kliendi ja read ning seob kreeditarve arvega. Eemalda read, mida ei krediteerita, ja kohanda koguseid või hindu.

Teine võimalus on klõpsata vahekaardil `Credit Notes` nuppu `New Credit Note`.

| Väli | Mida sisestada |
|---|---|
| `Issue date` | Krediteerimise kuupäev |
| `Reference` | Kreeditarve number |
| `Customer` | Kellele kreeditarve tehakse |
| `Sales Invoice` | Arve, mille kohta kreeditarve käib. Jäta väärtuseks `Automatic`, kui tahad, et Manager arvestaks kreeditarve kliendi vanimate arvete katteks |
| Read | Mida krediteeritakse: sama artikkel või konto, kogus ja hind nagu arvel |
| `Amounts are tax inclusive` | Nagu arvel |
| `Also acts as delivery note` | Tagastatud laoartiklite jaoks: kaup läheb selle kreeditarvega lattu tagasi |

Sisesta kogused ja summad positiivsete arvudena. Kreeditarve juba tähendab „miinust“.

::: tip Hinnaalandus ilma kauba tagastamiseta
Kui teed laoartiklile hinnaalandust ja kaup jääb kliendile, jäta sellel real väli `Qty` tühjaks ja sisesta alandatav summa väljale `Unit price`. Ilma koguseta vähendab kreeditarve tulu ja jätab laoseisu puutumata.
:::

Kui kasutad saatelehti ega märgi ruutu `Also acts as delivery note`, kirjenda kauba tagasitulek [saatelehega](/sales/delivery-notes/), millel `Qty` on negatiivne.

## Mida see teeb

Kreeditarve summas 200 pluss 10% maksu:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Müük | 200.00 | |
| Käibemaksu võlg | 20.00 | |
| Laekumata müügiarved (klient) | | 220.00 |

- Kui arve on tasumata, väheneb selle tasumata summa 220 võrra.
- Kui arve oli juba makstud, on kliendil nüüd tema kontol ettemaks 220. Tema staatuseks saab `Overpaid`.

Laoartiklite puhul tuleb tagastatud kaup tagasi kontole `Inventory on hand` ja müüdud kaupade kulu kanne pööratakse tagasi.

## Raha tagasimaksmine

Kui kliendil on ettemaks ja ta soovib raha tagasi, mitte seda järgmiseks korraks alles jätta, kirjenda tasumine:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, ja vali klient.
3. Rida: `Account` `Accounts receivable`, seejärel klient. Summa: tagasimakstav summa.
4. `Create`.

Kliendi saldo on jälle null. Sisesta summa positiivse arvuna. Kui tagasimakse käib ühe arve kohta, vali see väljal `Invoice`; muul juhul jäta väärtuseks `Automatic`.

::: warning Tasumine liigutab ainult raha
Tagasimakse, mis on kantud kontole `Accounts receivable`, ei vähenda sinu tulu ega maksu ega too kaupa lattu tagasi. Seda teeb kreeditarve. Kui kliendile tuleb raha tagastada kauba tagastamise või liiga kõrge hinna tõttu, väljasta kõigepealt kreeditarve ja maksa siis välja sellest tekkinud ettemaks.
:::

## Sularahamüügi tagasimakse

Müük, mis on kirjendatud laekumisega ja ilma arveta, pole kontot `Accounts receivable` kunagi läbinud, nii et kreeditarvel pole midagi vähendada. Pööra müük tagasi samal viisil, nagu see kirjendati: laekumisega, kasutades negatiivseid arve.

1. Ava algne laekumine ja klõpsa `Clone` või alusta nupust `New Receipt`.
2. Jäta alles üks rida iga tagastatava asja kohta, sama väärtusega väljal `Item` või `Account` ja sama väärtusega väljal `Tax Code` nagu müügil.
3. Tagasi tuleva kauba puhul muuda `Qty` negatiivseks. Kui veergu `Qty` pole, märgi `Column` → `Qty`. Kui teed hinnaalandust ja midagi ei tagastata, jäta `Qty` tühjaks ja sisesta summa negatiivse arvuna.
4. `Create`. Laekumise kogusumma on negatiivne: raha lahkub pangakontolt ning tulu ja maks vähenevad.

::: warning Ära maksa artiklite müüki tagasi tasumisega
Tasumisel tähendab laoartikkel, et sa ostad seda. Nii sisestatud tagasimakset käsitletakse ostuna: see ei pööra tagasi müüki ega selle kulu ning muudab artikli keskmist soetushinda. Negatiivse kogusega laekumist käsitletakse tagurpidi müügina. Kaup tuleb tagasi kontole `Inventory on hand` ja müüdud kaupade kulu võetakse tagasi.
:::

Kui sularahaostja on seadistatud ka kliendina ja eelistab raha tagasisaamisele ettemaksu oma kontol, võid selle asemel väljastada kreeditarve.

## Kumba kasutada

| Olukord | Tee nii |
|---|---|
| Arvel on viga ja arvet pole veel saadetud | Muuda arvet |
| Arve on saadetud ja osa sellest tuleb tühistada | Kreeditarve selle osa kohta |
| Arve on saadetud ja on täiesti vale | Kreeditarve kogu summale, seejärel uus õige arve |
| Tagasi makstakse ilma arveta sularahamüük | Negatiivne laekumine. Vaata [Sularahamüügi tagasimakse](#refunding-a-cash-sale) |
| Klient maksis kogemata liiga palju | Kreeditarvet pole vaja. Enammakse on juba ettemaks. Maksa see tagasi tasumisega või jäta järgmise arve katteks |
| Klient ei maksa kunagi | Kreeditarve, kui sinu maksureeglid lubavad maksu tagasi küsida; muul juhul lootusetu nõude mahakandmise [pearaamatu kanne](/accountants/journal-entries/) |
