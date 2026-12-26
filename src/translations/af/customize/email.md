---
title: "E-pos"
description: "Stuur fakture, state en betaalstrokies direk uit Manager. Hoe om die e-posbediener op te stel en sjablone te skryf."
sourceHash: "ade6c2793dca"
---
Sodra e-pos opgestel is, verskyn 'n `Email`-knoppie op dokumente en verslae. As jy daarop klik, maak 'n boodskap oop met die dokument as 'n PDF aangeheg, gereed om te stuur.

## Opstelling

Gaan na `Settings` → `Email Settings` → `SMTP server`.

Kies 'n `Protocol`:

### SMTP

Gebruik die uitgaande e-posbediener van jou eie e-posverskaffer. Boodskappe kom van jou eie adres af.

| Veld | Wat om in te voer |
|---|---|
| Bediener | Jou verskaffer se uitgaande e-posbediener, byvoorbeeld `smtp.gmail.com` |
| `Port` | 465, 587 of 25, soos jou verskaffer aandui |
| `Username` | Gewoonlik jou volledige e-posadres |
| `Password` | Jou e-poswagwoord, of 'n toepassingswagwoord |
| `Email address` | Slegs as jou gebruikersnaam nie 'n e-posadres is nie |

Jou e-posverskaffer se hulpbladsye lys dit onder “SMTP-instellings”.

Opsies:

- `Send a copy of every email to this address`: gee jou 'n rekord in jou eie posbus.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: slegs vir jou eie e-posbediener met 'n selfondertekende sertifikaat. Los dit ongemerk vir Gmail, Outlook en ander verskaffers.

Jou verskaffer kan beperk hoeveel boodskappe jy per dag mag stuur. As jy baie stuur, of fakture apart van jou persoonlike e-pos wil hou, gebruik 'n afsonderlike posbus of 'n e-pos-aanstuurdiens vir Manager.

::: warning Gmail, Yahoo, Outlook en tweestapaanmelding
Verskaffers wat tweestapverifikasie gebruik, aanvaar nie jou gewone wagwoord hier nie. Skep 'n **toepassingswagwoord** in die sekuriteitsinstellings van jou e-posrekening en gebruik dit.
:::

### HTTP

Stuur deur 'n aanstuurdiens oor die web in plaas van deur jou eie e-posbediener. Voer die diens se adres in, en 'n `Reply-to`-adres sodat antwoorde jou bereik. Manager bedryf 'n gratis openbare diens by `email.manager.io`. Dit is nuttig wanneer jou netwerk SMTP blokkeer, of wanneer jy nie 'n posbus wil opstel nie.

### Toets dit

Gebruik `Test email settings` voordat jy `Update` klik. As die toets misluk, sê die boodskap gewoonlik hoekom: verkeerde wagwoord, verkeerde poort, of die verskaffer wat die aanmelding weier.

## Stuur 'n dokument

1. Maak die dokument of verslag oop met `View`.
2. Klik `Email`.
3. `To` word ingevul uit die kliënt, verskaffer of werknemer se `Email`-veld. Om aan verskeie mense te stuur, skei die adresse met kommas of kommapunte.
4. Gaan die `Subject` en die boodskap na. Jy kan albei vir hierdie een e-pos verander.
5. Klik `Send`.

Die dokument word as 'n PDF aangeheg. 'n Voorskou van die PDF word langs die boodskap gewys, sodat jy presies sien wat die ontvanger kry.

Die boodskap word as geformateerde teks gestuur. Reëlbreuke word behou, en eenvoudige Markdown werk: `**bold**` word in vetdruk gestuur.

### Stuur stawende lêers saam

Lêers wat by die rekord aangeheg is, kan in dieselfde e-pos saamgaan. Heg hulle eers aan, op die dokument se aansigskerm: sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/). Die e-posskerm lys dan elke lêer met 'n merkblokkie langs die PDF. Merk dié wat jy wil insluit.

::: example
Jy e-pos 'n verkoopskwotasie vir 'n beligtingsinstallasie. Die tekening en die kontrakvoorwaardes is by die kwotasie aangeheg, dus merk jy albei, en die kliënt kry drie lêers: die kwotasie, die tekening en die voorwaardes.
:::

## Sjablone

Sodat jy nie elke keer dieselfde boodskap hoef te tik nie, stel 'n verstekonderwerp en -boodskap vir elke soort dokument.

Gaan na `Settings` → `Email Settings` → `Email Templates`. Daar is 'n sjabloon vir verkoopskwotasies, verkoopsbestellings en verkoopsfakture, kredietnotas, afleweringsnotas, kliëntestate, aankoopkwotasies, aankoopsbestellings en aankoopsfakture, debietnotas, kwitansies, betalings en betaalstrokies. Elkeen word gelys sodra sy oortjie aangeskakel is.

Elke sjabloon het 'n `Subject` en 'n `Message body`. Jy kan albei steeds op elke e-pos verander voordat jy dit stuur.

Een plekhouer word vervang wanneer die e-pos geskep word: `{{reference}}`, die dokument se verwysingsnommer. Tik dit presies so, sonder spasies binne die krulhakies. Dit werk in die onderwerp en in die boodskap.

::: example 'n Sjabloon vir verkoopsfakture
**Onderwerp:** Faktuur {{reference}} van Northwind Traders

**Boodskap:**
Geagte kliënt

Jou faktuur is aangeheg. Die betalingsbesonderhede verskyn onderaan die faktuur.

Dankie vir jou ondersteuning.
:::

Daar is geen plekhouers vir die kliënt se naam of die bedrag nie. Hou die bewoording algemeen, of voeg die naam met die hand by voordat jy stuur.

Enigiets sonder 'n sjabloon, soos 'n finansiële verslag, begin met sy titel as die onderwerp en 'n leë boodskap.

## Die logboek van gestuurde e-pos

Elke boodskap wat gestuur word, word aangeteken. Maak `Emails` regs bo in die besigheid oop om te sien wat gestuur is, aan wie en wanneer. As verskeie gebruikers e-pos stuur, filtreer 'n aftreklys die lys volgens gebruiker. `View` wys die boodskap soos dit gestuur is. Gestuurde e-posse kan nie gewysig word nie.

Die logboek wys dat Manager die boodskap aan die e-posbediener oorhandig het. Dit sê nie of die ontvanger dit oopgemaak het nie.

## Baie tegelyk stuur

Daar is geen grootmaatknoppie om alle fakture tegelyk te e-pos nie. Om state aan alle kliënte te stuur, maak elke staat oop en stuur dit. Om in grootmaat te druk, wys `Batch View` baie dokumente op een bladsy: sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).

## As e-posse nie aankom nie

| Simptoom | Gaan na |
|---|---|
| Die toets misluk met 'n aanmeldfout | Gebruikersnaam, wagwoord, toepassingswagwoord |
| Die toets misluk met 'n verbindingsfout | Bedienernaam en poort. Jou netwerk of internetverskaffer blokkeer dalk die poort: probeer 587 |
| Gestuur, maar kliënte ontvang dit nie | Hul gemorsposvouer. Die beste aflewering kry jy as jy van jou eie domein se adres af deur jou eie verskaffer stuur |
| Geen `Email`-knoppie nie | Die e-posverstellings is nog nie gestoor nie |
