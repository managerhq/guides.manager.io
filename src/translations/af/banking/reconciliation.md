---
title: "Bankrekonsiliasie"
description: "Bewys dat jou rekords met die bankstaat ooreenstem, en vind die verskil wanneer hulle nie ooreenstem nie."
sourceHash: "27eb22e19144"
---
Rekonsilieer beteken om na te gaan dat die saldo in Manager op dieselfde datum met die saldo op jou bankstaat ooreenstem. Dit vang ontbrekende transaksies, duplikate, verkeerde bedrae en transaksies in die verkeerde rekening uit. Doen dit vir elke rekening, elke keer wanneer 'n bankstaat aankom.

## Die idee

Jou boeke en die bank se rekords beskryf dieselfde rekening, met een verskil: **tydsberekening**. Jy teken 'n betaling aan op die dag waarop jy dit maak. Die bank teken dit aan op die dag waarop dit verwerk word.

Manager hanteer dit met die verrekeningsdatum op elke transaksie (sien [Bank- en kontantrekeninge](/banking/bank-accounts/)):

- **Verrekende saldo op 'n datum** = alles wat die bank teen daardie datum verwerk het. Dit is die getal wat gelyk moet wees aan die bankstaat.
- **Hangende** transaksies is in jou boeke, maar nog nie op 'n bankstaat nie.

Oefen op die voorbeeld hieronder. Dit begin met een ding wat verkeerd is in die boeke. Sodra jy dit reggestel het, gebruik die knoppie “+ Voeg by” bo om 'n bedrag wat verkeerd getik is te probeer, en daarna 'n tjek wat die bank nog nie verwerk het nie.

<div data-widget="reconciliation"></div>

## Rekonsilieer 'n rekening

Skakel die oortjie `Bank Reconciliations` aan met `Customize`.

1. Maak `Bank Reconciliations` oop en klik `New Bank Reconciliation`.
2. Vul in:
   - `Date`: die einddatum van die bankstaat.
   - `Bank account`: die rekening.
   - `Statement balance`: die eindsaldo wat op die bankstaat gedruk is.
3. Klik `Create`.

Manager vergelyk die saldo van die bankstaat met die totaal van al die transaksies in die rekening wat op of voor daardie datum verreken is.

| `Status` | Betekenis |
|---|---|
| `Reconciled` | Die twee stem ooreen. Jy is klaar |
| `Not reconciled` | Hulle verskil. Die kolom `Discrepancy` wys met hoeveel |

Individuele inskrywings word nie afgemerk nie. As die totale op die bankstaat se datum ooreenstem, is die rekening gerekonsilieer.

Klik `View` by 'n rekonsiliasie om die berekening te sien, wat jy vir jou rekords kan druk:

| Lyn | Betekenis |
|---|---|
| `Closing balance as per bank statement` | Die bedrag wat jy ingevul het |
| `Pending deposit`, `Pending withdrawal` | Een lyn vir elke transaksie wat teen daardie datum in jou boeke was, maar wat die bank nog nie verwerk het nie |
| `Adjusted closing balance as per bank statement` | Die saldo van die bankstaat ná daardie hangende items |
| `Closing balance as per balance sheet` | Die saldo van die rekening in jou boeke op daardie datum |
| `Discrepancy` | Die verskil tussen die laaste twee. Nul wanneer dit gerekonsilieer is |

## Vind 'n verskil

Klik op die bedrag onder `Discrepancy`. Manager lei jou deur die kontrole:

1. Dit wys die eindsaldo wat jy ingevul het, en dié van die vorige rekonsiliasie as daar een is. Maak seker dat jy hulle korrek getik het.
2. Dit lys transaksies wat nog hangend is. Gaan na of enige van hulle teen die datum van die bankstaat tog reeds die bank bereik het. Indien wel, klik `Edit` en vul die verrekeningsdatum in.
3. Dit lys die verrekende transaksies sedert die vorige rekonsiliasie, met die knoppies `New Receipt` en `New Payment` vir inskrywings wat ontbreek. Die netto beweging van hierdie transaksies moet gelyk wees aan die verskil tussen die twee eindsaldo's.

Vergelyk die lys met die bankstaat.

| Wat jy vind | Oplossing |
|---|---|
| 'n Inskrywing op die bankstaat wat nie in Manager is nie | Voer die ontbrekende kwitansie of betaling in. Bankkoste en rente is die gewone skuldiges |
| 'n Transaksie in Manager wat nie op die bankstaat is nie | As dit nog nie die bank bereik het nie, wysig dit en stel `Cleared` op `On a later date` sonder 'n datum, sodat dit hangend is. As dit nie behoort te bestaan nie, skrap dit |
| Dieselfde transaksie twee keer | Skrap een |
| 'n Ander bedrag | Maak die bedrag in Manager reg |
| Regte bedrag, verkeerde rekening | Wysig die transaksie en kies die regte bankrekening |
| 'n Verrekeningsdatum ná die datum van die bankstaat, of daarvoor, terwyl die bankstaat iets anders sê | Maak die verrekeningsdatum reg |

Nuttige wenke:

- **Die verskil is gelyk aan een transaksie se bedrag:** daardie transaksie ontbreek of is gedupliseer.
- **Die verskil is twee keer 'n transaksie se bedrag:** 'n kwitansie is as 'n betaling ingevoer, of andersom.
- **Die verskil is deelbaar deur 9:** twee syfers is omgeruil, byvoorbeeld 540 wat as 450 getik is.
- **Die lys is lank:** Manager bied aan om 'n eindsaldo vir 'n datum in die middel van die tydperk te neem. Lees daardie dag se saldo van jou bankstaat af en vul dit in. Die helfte wat ooreenstem, is nou gerekonsilieer, en jy gaan net die ander helfte na. Herhaal dit, en jy kyk gou na 'n paar dae in plaas van 'n maand.
- **Die verskil bestaan al sedert 'n vroeër bankstaat:** rekonsilieer eers die vroeër datum. Werk vorentoe vanaf die laaste datum wat gerekonsilieer het.

Sodra jy die oorsaak reggestel het, verander die status vanself na `Reconciled`. Jy hoef nie die rekonsiliasie te wysig nie.

## Tjeks en deposito's in transito

'n Tjek wat op 28 Junie uitgeskryf is en wat die bank op 3 Julie verwerk, is op albei plekke korrek:

- In jou boeke het die geld op 28 Junie uitgegaan. Die inkomstestaat vir Junie en die balansstaat op 30 Junie sluit dit in.
- Op die bankstaat van 30 Junie verskyn dit nie. Die verrekeningsdatum is 3 Julie, dus laat die rekonsiliasie van 30 Junie dit uit.

Dit is hoekom `Can have pending transactions` op die rekening gemerk moet wees: dit gee elke transaksie 'n verrekeningsdatum wat los staan van sy eie datum.

## Hoe gereeld

Ten minste maandeliks, vir elke bankrekening en kredietkaart. As jy bankstate weekliks invoer, neem dit elke keer net sekondes om `Cleared balance` teen die bank se saldo na te gaan.

## Ná die rekonsiliasie

Die oortjie `Bank and Cash Accounts` wys die datum in `Last Bank Reconciliation`. Wanneer 'n hele tydperk gerekonsilieer en nagegaan is, oorweeg dit om die [sluitdatum](/accountants/lock-date/) te stel.
