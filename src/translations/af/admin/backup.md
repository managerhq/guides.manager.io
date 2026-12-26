---
title: "Rugsteun en herstel"
description: "Maak 'n kopie van 'n besigheid wat jy ná 'n fout, 'n stukkende rekenaar of 'n diefstal kan herstel. Hoe gereeld, waar om dit te bêre, en hoe om dit terug te kry."
sourceHash: "2274e2bbb696"
---
'n Rugsteun is 'n kopie van een besigheid in 'n enkele lêer. Daarmee kan jy jou boeke terugkry ná 'n skyffout, 'n gesteelde skootrekenaar of 'n fout wat jy nie kan ontdoen nie. Daarsonder kan jy alles verloor.

Op die lessenaar- en bediener-edisie is **rugsteune jou verantwoordelikheid**. Niks maak hulle vir jou nie.

## Maak 'n rugsteun

1. Maak die besigheid oop.
2. Klik regs bo op `Backup`.
3. Kies die opsies:

| Opsie | Wat dit doen |
|---|---|
| `Timestamp` | Voeg vandag se datum by die lêernaam, byvoorbeeld `Northwind (2026-03-31).manager`. Merk dit, sodat rugsteune mekaar nie oorskryf nie |
| `Attachments` | Sluit die lêers in wat jy by rekords aangeheg het. Die rugsteun is dan 'n `.tar`-lêer wat die besigheid en sy aanhangsels bevat |

4. Stoor die lêer.

'n Rugsteun bevat een besigheid. As jy verskeie besighede het, rugsteun elkeen.

::: warning Aanhangsels is apart
Die `.manager`-lêer bevat al jou rekeningkundige data: transaksies, verstellings, geskiedenis en die log van gestuurde e-pos. Dit bevat **nie** aangehegte lêers soos geskandeerde rekeninge nie. As jy aanhangsels gebruik, merk `Attachments`, anders is hulle nie in jou rugsteun nie.
:::

## Waar om rugsteune te bêre

'n Rugsteun op dieselfde skyf as die oorspronklike beskerm jou teen foute, maar nie teen die verlies van die rekenaar nie. Hou kopieë op 'n ander plek:

- 'n eksterne skyf wat jy daarna uitprop,
- 'n wolkbergingsdiens,
- 'n ander rekenaar.

Hou meer as een. As iets drie weke gelede skeefgeloop het en jy dit eers vandag agtergekom het, het gister se rugsteun dieselfde probleem.

## Hoe gereeld

Die toets is eenvoudig: rugsteun gereeld genoeg dat jy bereid, en in staat, sou wees om alles wat sedert die laaste rugsteun aangeteken is, weer in te voer.

| Aktiwiteit | Rugsteun |
|---|---|
| Daaglikse gebruik | Elke dag waarop jy data invoer, of ten minste weekliks |
| Voor 'n bondelbewerking of 'n bankinvoer | Elke keer |
| Voordat jy Manager opdateer | Elke keer |
| Nadat jy 'n maand of 'n jaar afgesluit het | Hou daardie rugsteun permanent |

'n Eenvoudige roetine: merk `Timestamp` en rugsteun aan die einde van elke werksdag na 'n vouer wat jou wolkbergingsdiens sinchroniseer.

## Herstel 'n rugsteun

Om te herstel beteken om die rugsteun as 'n besigheid in te voer.

1. Gaan na die skerm `Businesses`.
2. Klik `Add Business` → `Import Business`.
3. Kies die rugsteunlêer: 'n `.manager`-lêer, of 'n `.tar`-lêer as dit aanhangsels insluit.
4. Klik `Import Business`.

Die invoer **oorskryf nooit** 'n bestaande besigheid nie. As daar reeds 'n besigheid met dieselfde naam is, word die ingevoerde een bygevoeg met 'n nommer agter sy naam, soos “Northwind(1)”. Kyk of dit die een is wat jy wil hê, verwyder dan die oue en herbenoem die nuwe.

Die ingevoerde besigheid kry die naam van die lêer. 'n Rugsteun wat met `Timestamp` gemaak is, kom dus aan met die datum in sy naam, soos “Northwind (2026-03-31)”, wat jou wys na watter kopie jy kyk. Om van die datum ontslae te raak, herbenoem die lêer voordat jy dit invoer, of gebruik daarna `Rename`. Die naam wat op jou dokumente gedruk word, word nie geraak nie: dit is `Business Name` onder `Settings` → `Business Details`.

Maak die ingevoerde besigheid oop en kyk na `Summary` voordat jy daarop staatmaak. Maak dan seker dat net een kopie in gebruik is. Twee besighede met byna dieselfde naam lok inskrywings in die verkeerde een uit.

Oefen 'n herstel een keer, voordat jy dit nodig het.

'n Rugsteun wat deur 'n nuwer weergawe van Manager gemaak is, kan nie deur 'n ouer weergawe oopgemaak word nie. Dateer Manager eers op.

## Ontdoen sonder 'n rugsteun

Vir 'n enkele fout het jy dalk glad nie 'n rugsteun nodig nie:

- **Wysig of skrap** die verkeerde transaksie. Verslae korrigeer hulself.
- **Geskiedenis**, regs bo in die besigheid, lys elke verandering met wie dit gemaak het en wanneer, en wys hoe 'n rekord voorheen gelyk het. Sien [Geskiedenis, opdaterings en instandhouding](/admin/history-and-updates/).
- **'n Verwyderde besigheid** word nie geskrap nie. Dit gaan na 'n asblik, waaruit jy dit kan herstel.

## Verwyder 'n besigheid

Klik op die skerm `Businesses` op `Remove Business`, kies die besigheid en bevestig. Dit skuif na die asblik.

Klik op die asblik-ikoon om verwyderde besighede te sien. Van daar af kan jy `Restore Business` gebruik. Permanente skrapping is eers moontlik nadat 'n besigheid langer as 30 dae in die asblik was.

## Die wolk-edisie

Op die wolk-edisie hou die diens rugsteune vir jou. Jy kan steeds jou eie met `Backup` aflaai, en dit is wys om dit aan elke jaareinde te doen.

## Lessenaar: 'n outomatiese kopie buite jou perseel

Die lessenaar-edisie hou alle besighede in een datavouer. As jy daardie vouer skuif tot binne 'n vouer wat deur 'n wolkbergingsdiens gesinchroniseer word, word elke verandering outomaties van jou rekenaar af gekopieer: sien [Skuif 'n besigheid](/admin/moving-data/). Dit is 'n nuttige ekstra, nie 'n plaasvervanger vir gedateerde rugsteune nie, want 'n fout word ook gesinchroniseer.
