---
title: "Viivised ja varase tasumise allahindlused"
description: "Küsi hilinenud maksjatelt viivist ja premeeri neid, kes maksavad varakult."
sourceHash: "6f0ed76f5a3a"
---
## Viivised

Viivis on lisatasu maksetähtaja ületanud arve eest. Manageris on see väike omaette dokument, mis suurendab kliendi võlga selle arve eest. Manageri ekraanil on viivise nimi „Maksmisega hilinemise tasu“.

### Seadistamine

1. Lülita vahekaart `Late Payment Fees` sisse nupuga `Customize`.
2. Märgi igal arvel, millelt tuleb viivist arvestada, ruut `Late payment fees` ja sisesta kuu protsendimäär. Selleks et see oleks igal uuel arvel, määra see müügiarvete vormis `Form Defaults`.

### Viiviste arvestamine

Manager ei lisa viiviseid vaikselt. Ta arvutab välja, millised on kätte jõudnud, ja küsib sinult.

1. Ava vahekaart `Late Payment Fees`. Kui viiviseid on kätte jõudnud, näitab Manager teadet ootel olevate viiviste arvuga.
2. Ava ootel olevate viiviste loend. Iga rida on tähtaja ületanud arve koos viivisega, mille Manager on arvutanud.
3. Märgi need, mida tahad arvestada, ja klõpsa `New Late Payment Fee`.

Kuidas viivist arvutatakse:

- Esimene viivis tekib arve maksetähtajale järgneval päeval.
- Iga järgmine viivis tekib üks kuu pärast eelmist.
- Summa on arve tasumata summa sel hetkel, korrutatuna kuu protsendimääraga.

::: example Viiviselt arvestatakse viivist
Arvelt summas 100.00 arvestatakse viivist 1.5% kuus. Maksetähtajale järgneval päeval pakub Manager viivist 1.50 ja tasumata summaks saab 101.50. Kuu aega hiljem on arve ikka veel tasumata, nii et järgmine viivis on 1.5% summast 101.50 ehk 1.52. Iga viivis arvutatakse võlalt koos varasemate viivistega.
:::

Üksikasjad, mida tasub teada:

- **Korraga üks viivis arve kohta.** Kui arve on mitu kuud hilinenud, näitab ootel olevate loend ainult selle järgmist viivist. Koosta see ja loend näitab järgmist. Korda, kuni midagi pole enam ootel. See on vajalik, sest iga viivis sõltub eelmisest.
- **Lühikesed kuud.** „Üks kuu hiljem“ järgib kalendrit. Viivisele kuupäevaga 31. oktoober järgneb 30. november, seejärel 30. detsember.
- **Aega loetakse arve viimasest viivisest**, kaasa arvatud käsitsi sisestatud viivisest. Tänase kuupäevaga käsitsi sisestatud viivis lükkab järgmise automaatse viivise tänasest ühe kuu kaugusele.
- **Makstud arvelt rohkem midagi ei arvestata.** Viivised lõpevad, kui tasumata summa jõuab nulli.
- Arve, millel on märgitud `Closed invoice`, viiviseid enam ei tekita.

::: tip Väiksemas summas kokkuleppimine
Kui lepid vana arve tasumise nimel kokku väiksemas viivises, kustuta vahekaardil `Late Payment Fees` juba arvestatud viivised, sisesta kokkulepitud summa käsitsi ühe viivisena ja eemalda arvelt märge `Late payment fees`, et uusi viiviseid enam ei pakutaks.
:::

Viivise saad sisestada ka käsitsi: `New Late Payment Fee`, seejärel `Date`, `Customer`, `Sales Invoice` ja `Amount`.

### Mida see teeb

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Laekumata müügiarved (klient, selle arve all) | 15.00 | |
| Hilinenud makse tasu (tulu) | | 15.00 |

Arve tasumata summa suureneb viivise võrra. Tulukonto `Late payment fees` lisab sinu kontoplaani Manager. Saad selle ümber nimetada või teise gruppi tõsta: `Settings` → `Chart of Accounts`.

## Varase tasumise allahindlused

Varase tasumise allahindlus on pakkumine: maksa teatud arvu päevade jooksul ja maksa vähem.

### Allahindluse pakkumine

Märgi arvel ruut `Early payment discount`. Sisesta allahindlus protsendi või summana ja päevade arv väljale `If paid within`.

Pakkumine trükitakse arvele. Sinu raamatupidamises ei muutu veel midagi, sest sa ei tea, kas klient seda kasutab.

Päevi loetakse arve kuupäevast. Protsent võetakse arve kogusummast koos maksuga.

See ei ole sama mis ridade veerg `Discount`. Rea allahindlus langetab hinda kõigile ja kohe. Varase tasumise allahindlus on tingimuslik ja kehtib kogu arve kohta.

### Kui klient seda kasutab

Klient maksab vähendatud summa õigel ajal. Kirjenda laekumine selles summas, mille tegelikult said.

Arvele jääb nüüd väike tasumata summa: allahindlus. Manager märkab, et arve tasuti allahindlusperioodi jooksul, ja toob selle vahekaardil `Credit Notes` välja ootel allahindlusena. Ava ootel olevate loend, märgi arve ja klõpsa `New Credit Note`. Kreeditarve katab järelejäänud summa ja vähendab sinu tulu allahindluse võrra.

Allahindluse saamiseks peab klient olema tähtajaks tasunud kõik peale allahindluse. Väiksem osamakse seda õigust ei anna.

::: example
Arve summas 300.00 pluss 10% maksu on kokku 330.00 ja pakub 5% allahindlust, kui see tasutakse 10 päeva jooksul. Allahindlus on 16.50.

Klient maksab 8. päeval 313.50. Kirjendad arve katteks laekumise 313.50, mille järel jääb tasuda 16.50. Manager toob arve välja ootel allahindlusena. `New Credit Note` tekitab sellise kande:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Müük | 15.00 | |
| Käibemaksu võlg | 1.50 | |
| Laekumata müügiarved (klient, selle arve all) | | 16.50 |

Arve staatus on nüüd `Paid in full`.
:::

Kreeditarve kuupäev on päev, mil sa selle koostad. See kasutab samu kontosid ja käibemaksu koode nagu arve read ning jaotab allahindluse nende vahel proportsionaalselt, nii et vähenevad nii tulu kui ka maks.

::: warning Maks allahindluselt
Enamikus riikides vähendab varase tasumise allahindlus maksustatavat hinda ja just seda kreeditarve teebki. Mõnes jääb maks tasuda täishinnalt. Kui see kehtib sinu kohta, muuda kreeditarvet ja eemalda selle ridadelt käibemaksu kood, nii et kogu allahindlus läheb tulust maha. Küsi oma raamatupidajalt, kumb reegel kehtib.
:::

### Kui klient maksab hilja

Klient võlgneb kogu summa. Kui ta maksis siiski vähendatud summa, jääb arve osaliselt tasumata. Nõua vahe sisse või koosta selle kohta käsitsi kreeditarve.
