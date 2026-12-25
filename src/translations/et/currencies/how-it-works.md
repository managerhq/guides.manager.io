---
title: "Kuidas mitme valuuta arvestus toimib"
description: "Välisvaluutade põhimõtted Manageris koos eurodes arvega, millega saad katsetada."
sourceHash: "e65e509fb28f"
---
Kui tegeled alati ainult ühe valuutaga, jäta see jaotis vahele. Kui sul on pangakonto mõnes teises valuutas või kliente või tarnijaid, kes esitavad arveid ja maksavad teises valuutas, loe edasi.

## Kolm põhimõtet

### 1. Üks baasvaluuta

Sinu raamatupidamist peetakse ühes valuutas, sinu **baasvaluutas**. Kõik aruanded on selles valuutas. Iga muus valuutas summa arvestatakse raamatupidamise jaoks ümber baasvaluutasse.

### 2. Saldod, mis on välisvaluutas

Mõne asja saldo on tegelikult teises valuutas: euro pangakontol on eurod ja klient, kellele esitad arveid eurodes, võlgneb sulle eurosid. Manager hoiab kõrvuti **välisvaluutas summat** ja selle **väärtust baasvaluutas**.

Välisvaluutas võivad olla:

- panga- ja kassakontod
- kliendid
- tarnijad
- töötajad
- erikontod

Kõik muu on alati baasvaluutas: sinu tulu- ja kulukontod, varud, põhivarad, kapitalikontod ja muud bilansikontod.

### 3. Vahetuskursid muutuvad, seega muutuvad ka väärtused

Euro, mis sulle võlgnetakse, on iga päev väärt eri arvu dollareid. Seega:

- Kui tehing toimub, arvestatakse see ümber **selle päeva kursiga** ja selle väärtus baasvaluutas on fikseeritud.
- Kui vaatad aruannet, näidatakse iga veel avatud välisvaluutasaldot **viimase kursiga, mis kehtib aruande kuupäeval või enne seda**.
- Vahe on **kursikasum või -kahjum**.

Manager teeb selle ümberhindluse ise iga kord, kui aruanne avatakse. Sina seda kunagi ei kirjenda.

## Proovi järele

Sinu raamatupidamine on USA dollarites. Esitad kliendile arve 1,000 eurole. Näide algab kahe vahetuskursiga: arve esitamise päeva ja raha laekumise päeva kurss. Liiguta neid.

Seejärel lisa näite ülaosas oleva nupuga „+ Lisa“ vahele kuulõpu aruanne ja pärast seda arve, mis jääb tasumata.

<div data-widget="currency"></div>

Mida proovida:

- Sea kursid võrdseks. Kasumit ega kahjumit ei teki.
- Tõsta makse kurssi. Eurodest saab rohkem dollareid, kui kirjendasid müügituluna: kasum.
- Kui kuulõpu aruanne on lisatud, tõsta jaanuari lõpu kurssi. Võlg on väärt rohkem dollareid: jaanuaris tekib kasum, kuigi midagi pole makstud. See on **realiseerimata** kasum.
- Muuda uuesti makse kurssi. Kui klient maksab, määrab kasumi lõplikult see, mis tegelikult laekus. See on **realiseeritud** kasum.
- Kui tasumata arve on lisatud, eemalda märge valikult `The customer pays in February`. Võlg jääb avatuks ja seda hinnatakse jätkuvalt ümber.

## Sama näide arvudes

| Kuupäev | Sündmus | Kurss (1 EUR =) | Raamatupidamises |
|---|---|--:|---|
| 10. jaan | Arve 1,000 EUR | 1.10 USD | Nõue ja müügitulu 1,100 USD |
| 31. jaan | Kuulõpp | 1.12 USD | Nõuet näidatakse summas 1,120 USD. Jaanuari kasum: 20 |
| 15. veebr | Klient maksab; sinu pank vahetab selle 1,150 USD-ks | 1.15 USD | Pangakonto suureneb 1,150 USD. Nõue on tasutud. Veebruari kasum: 30 |

Kasum kokku: 50, mis on laekunud 1,150 miinus müügituluna kirjendatud 1,100.

## Kes määrab dokumendi valuuta

Enamikul dokumentidel sa valuutat ei vali. See tuleneb sellest, kellele või millele dokument on mõeldud.

| Dokument | Selle valuuta on sama mis |
|---|---|
| Hinnapakkumus, müügitellimus, müügiarve; müügi-kreeditarve | Kliendil |
| Ostukalkulatsioon, ostutellimus, ostuarve; ostu-kreeditarve | Tarnijal |
| Laekumine, tasumine | Panga- või kassakontol |
| Palgalipik | Töötajal |
| Pearaamatu kanne, kuluaruanne (Manageris „Majanduskulude võlg“) | Valid selle vormil ise |

Seega selleks, et esitada kellelegi arve eurodes, tee temast euro klient.

## Kuhu kasumid ja kahjumid lähevad

Ühele kasumiaruande kontole: `Foreign exchange gains (losses)`. Manager lisab selle, kui lood oma esimese välisvaluuta.

## Mida sul tuleb teha

1. Määra oma baasvaluuta ja lisa välisvaluutad. Vaata [Valuutade seadistamine](/currencies/setup/).
2. Sisesta vahetuskursse regulaarselt: vähemalt iga kuu ja aasta lõpus.
3. Märgi pangakontodele, klientidele ja tarnijatele nende valuuta.
4. Sisesta tehingud nagu tavaliselt. Vaata [Välisvaluutatehingud](/currencies/transactions/).

Kasumi ja kahjumi arvude mõistmist käsitleb juhend [Kursikasumid ja -kahjumid](/currencies/gains-and-losses/).
