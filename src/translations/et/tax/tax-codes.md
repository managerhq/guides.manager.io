---
title: "Käibemaksu koodid"
description: "Seadista müügimaks, käibemaks või GST. Määrad, mitmest osast koosnevad maksud, pöördmaksustamine ja konto, kuhu maks koguneb."
sourceHash: "c373a0837853"
---
Kui lisad müügile müügimaksu, käibemaksu või GST või saad ostudelt tasutud maksu tagasi küsida, annad sellest Managerile teada käibemaksu koodidega. Käibemaksu kood on nimega maksumäär, mille paned tehingu reale. Manager arvutab siis maksu ja peab jooksvat arvestust selle üle, kui palju sa maksuhaldurile võlgned.

Kui sa ei ole ühegi sellise maksu kohustuslasena registreeritud, jäta see jaotis vahele. Kui käibemaksu koode ei ole, siis maksuvälju ei kuvata.

::: tip Kontrolli kõigepealt, kas valmis seadistus on olemas
Ava ülaribal `Extensions`. Paljude riikide jaoks on pakett, mis loob sinu eest õiged käibemaksu koodid ja mõnikord ka maksudeklaratsiooni aruanded. Vaata [Laiendused](/customize/extensions/).
:::

## Kuidas maks sinu raamatupidamises toimib

Maks, mille klientidelt võtad, ei ole sinu tulu. Sa kogud seda riigi jaoks. Maks, mille tarnijatele maksad, ei ole sinu kulu, kui saad selle tagasi küsida. Mõlemad lähevad ühele bilansikontole `Tax payable`:

- Müügilt arvestatud maks suurendab sinu võlga.
- Ostudelt tasutud maks vähendab seda.
- Saldo on summa, mille pead maksuhaldurile tasuma või mille maksuhaldur peab sulle tagastama.

## Käibemaksu koodi loomine

Ava `Settings` → `Tax Codes` ja klõpsa nuppu `New Tax Code`.

| Väli | Mida sisestada |
|---|---|
| `Name` | Mida näed koodi valides, näiteks „GST 10%“ või „Käibemaks 20%, standardmäär“ |
| `Label` | Valikuline. See trükitakse dokumentidele nime asemel |
| Maksumäär | `Zero (0%)`, `Pass-through (100%)` või `Custom %` |
| `Rate` | Valiku `Custom %` puhul: protsent |
| `Account` | Kuhu maks läheb. Jäta siia `Tax payable`, kui sa ei vaja eraldi kontosid |
| `Reverse charged` | Vaata allpool |
| `Custom sales invoice title`, `Custom credit note title` | Näiteks juhul, kui seda koodi kasutavate arvete pealkiri peab olema „Käibemaksuarve“ |
| `Inactive` | Peidab koodi, mida sa enam ei kasuta |

### Milliseid koode ma vajan?

Loo üks kood iga maksustamisviisi kohta, mida maksudeklaratsioon palub eraldi näidata. Tüüpiline komplekt:

| Kood | Määr | Milleks |
|---|---|---|
| Standardmäär | Sinu riigi määr | Enamik müüke ja oste |
| Vähendatud määr | Madalam määr | Kaubad ja teenused, mida maksustatakse vähendatud määraga |
| Nullmäär | `Zero (0%)` | Maksustatakse 0% määraga, näiteks eksport. Deklareeritakse siiski |
| Maksuvaba | `Zero (0%)` | Maksuvaba käive, kui deklaratsioon küsib selle kogusummat |

Nullmääraga kood maksu ei arvuta, kuid tehing ilmub maksuaruannetesse. Rida, millel ei ole üldse käibemaksu koodi, jääb maksuaruannetest välja. See ongi vahe „0% määraga maksustatava“ ja „maksuga üldse mitte seotud“ tehingu vahel.

## Mitu määra ühes koodis

Mõnel pool võetakse samalt müügilt kaks maksu, näiteks föderaalne ja osariigi maks. Vali `Custom %`, seejärel `Multiple rates` ja lisa iga osa kohta rida, millel on `Name`, `Rate` ja `Account`. Määrad liidetakse ja aruanded näitavad iga osa eraldi.

Iga osa arvutatakse rea summalt omaette. Kui üks maks arvestatakse teise maksu peale, sisesta selle osa jaoks tegelik määr.

Kui osad tasutakse eri maksuhalduritele või eri kuupäevadel, anna igale osale oma kohustiste konto. Siis näitab `Summary`, kui palju sa igale maksuhaldurile võlgned, ja igaühele tasud tasumisega tema enda kontole.

::: example Osariigi, maakonna ja ühistranspordi maks
Müügilt võtab osariik 4%, maakond 1.5% ja ühistranspordipiirkond 0.75% maksu. Ühel koodil „Müügimaks 6.25%“ on kolm osa, mis kirjendatakse kontodele „Osariigi müügimaksu võlg“, „Maakonna müügimaksu võlg“ ja „Ühistranspordimaksu võlg“.

Väljapoole maakonda tarnitud müükidelt maakonna maksu ei võeta. Nende jaoks loo teine kood „Müügimaks 4.75%“, millel on ainult osariigi ja ühistranspordi osa ning mis kirjendatakse samale kahele kontole.
:::

Loo üks kood iga osade kombinatsiooni kohta, mis võib ette tulla. Kui ühe osa määr muutub, loo uue määraga uued koodid ja jäta kontod samaks.

## Läbijooks (100%)

Valiku `Pass-through (100%)` puhul on kogu rea summa maks. Kasuta seda siis, kui tasud ainult maksu ilma netosummata, näiteks impordikäibemaksu, mille maksad tollile või ekspedeerijale.

## Pöördmaksustamine

Pöördmaksustamise korral ostad midagi nii, et müüja sulle maksu ei lisa, ja pead maksu ise arvestama, nagu oleksid korraga nii müüja kui ka ostja. See on tavaline välismaalt ostetud teenuste puhul.

Märgi koodil, mille maksumäär on `Custom %`, valik `Reverse charged`. Manager arvutab siis maksu ja kirjendab selle kaks korda: üks kord tasumisele kuuluva ja teine kord tagasi küsitava maksuna. Need kaks tasaarvestuvad kontol `Tax payable`, tarnijale makstav summa ei muutu ja mõlemad arvud ilmuvad sinu maksuaruannetesse.

::: example Välismaalt 1,000 eest ostetud tarkvara, pöördmaksustamine 5%
| Konto | Deebet | Kreedit |
|---|--:|--:|
| Arvutikulud | 1,000.00 | |
| Käibemaksu võlg | 50.00 | |
| Käibemaksu võlg | | 50.00 |
| Maksmata ostuarved | | 1,000.00 |

Tarnijale maksad 1,000. Summa 50 näidatakse selle koodi all nii müügilt arvestatud kui ka ostudelt tasutud maksuna.
:::

Nullmääraga kood jätaks saldo samaks, kuid maksudeklaratsioonid küsivad tavaliselt mõlemat arvu. Selleks pöördmaksustamise kood ongi.

## Ühtse määra korrad

Ühtse määra korra puhul võtad klientidelt maksu standardmääraga, kuid maksad maksuhaldurile väiksema protsendi ega küsi ostudelt tasutud maksu tagasi. Vahe jääb sulle tuluks.

Seadista see koodina, millel on valik `Multiple rates` ja kaks osa:

| Osa | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Maks, mida klient näeb | Näiteks „GST“ | 10 | Sinu maksukonto |
| Osa, mis jääb sulle | Jäta tühjaks | -3 | Sama maksukonto |

Kliendilt võetakse 10%. Maksukontole jääb ainult 7%. Ülejäänud 3% lisatakse real olevale tulukontole.

::: example Müük summas 100 selle koodiga
| Konto | Deebet | Kreedit |
|---|--:|--:|
| Laekumata müügiarved | 110.00 | |
| Müük | | 103.00 |
| Käibemaksu võlg | | 7.00 |
:::

Mõlemad osad arvutatakse maksueelselt summalt. Kui sinu kord väljendab protsenti osana kogusummast koos maksuga, teisenda see kõigepealt. Sellise korra puhul ära kasuta ostudel käibemaksu koodi: sisesta need nii, et maks on soetusmaksumuse sees.

## Eraldi maksukontod

Vaikimisi kirjendab iga kood maksu kontole `Tax payable`. Kui vajad eraldi saldosid, näiteks kahe eri maksu jaoks, mida tasutakse kahele maksuhaldurile, loo [kontoplaanis](/accountants/chart-of-accounts/) kohustiste kontod ja vali need käibemaksu koodi väljal `Account`.

## Käibemaksu koodide automaatne täitmine

Vaevalt tahad käibemaksu koodi igal real käsitsi valida.

| Kellele vaikeväärtus määrata | Kus | Mõju |
|---|---|---|
| Kontole | `Settings` → `Chart of Accounts` → konto → `Autofill` → `Tax Code` | Konto valimine real täidab koodi |
| Laoartiklile või teenuste artiklile | Artikkel → `Autofill` → `Tax Code` | Artikli valimine täidab koodi |

## Määra muutmine

Kui riik muudab maksumäära, **loo uue määra jaoks uus käibemaksu kood** ja märgi vana juures `Inactive`. Ära muuda määra olemasoleval koodil: see arvutaks maksu ümber kõigil varasematel tehingutel, kus seda koodi kasutati.

Kasutusest kõrvaldatud koodi enam ei pakuta, kui valid real käibemaksu koodi. Varasematele tehingutele jääb see alles ja kui kood võetakse uuesti kasutusele, saad märke `Inactive` eemaldada. Kasutatud koodi ei saa kustutada. Kui nimetad vana koodi ümber, näiteks „GST 10% (kuni 2025)“, on vanu aruandeid lihtsam lugeda.

## Edasi

- [Maks tehingutel](/tax/tax-on-transactions/): summad koos maksuga ja ilma.
- [Maksuaruanded](/tax/tax-reports/): arvud deklaratsiooni jaoks ja maksu tasumine.
