---
title: "Algemene vrae en probleme"
navTitle: "Algemene vrae"
description: "Kort antwoorde op die vrae wat mense die meeste vra, elkeen met 'n skakel na die volledige gids."
sourceHash: "2faf14128f93"
---
## Om te begin

**Is die lessenaar-edisie regtig gratis?** Ja. Dit het elke funksie, sonder 'n tydsbeperking en sonder registrasie. Sien [Wat is Manager?](/start/what-is-manager/).

**Waar is my data?** In een lêer per besigheid, in die vouer `Manager.io` binne jou Dokumente-vouer. Sien [Skuif 'n besigheid](/admin/moving-data/).

**Waar is die Stoor-knoppie?** Daar is nie een vir die besigheid nie. Elke vorm word gestoor wanneer jy op `Create` of `Update` klik.

**Ek sien net vier oortjies.** Klik op `Customize` onder die oortjies en merk dié wat jy nodig het. Sien [Kies jou oortjies](/start/tabs/).

**Ek kry nie 'n veld wat 'n gids noem nie.** Velde verskyn wanneer hulle gebruik kan word. `Tax Code` verskyn eers as daar 'n belastingkode bestaan; `Currency` as daar 'n buitelandse geldeenheid is; `Division` as daar 'n afdeling is; `Control account` as daar 'n pasgemaakte kontrolerekening is. Ander sit agter 'n merkblokkie op die vorm.

**Kan twee mense die lessenaar-edisie gelyktydig gebruik?** Nee. Gebruik die bediener- of wolk-edisie. Sien [Gebruikers en toestemmings](/admin/users-and-permissions/).

## Die Opsomming-oortjie

**Daar is 'n rekening met die naam Opskort.** Iets is onvolledig. Klik op die saldo en maak elke transaksie reg. Sien [Die Opskort-rekening](/accountants/suspense/).

**Die wins lyk veels te hoog.** Gaan in hierdie volgorde na: die Opsomming-tydperk dek meer as een jaar ([Die Opsomming-oortjie](/reports/summary/)); lenings of die eienaar se geld is as inkomste aangeteken ([Nie inkomste nie, nie uitgawe nie](/concepts/not-income-not-expense/)); kliëntebetalings is as verkope aangeteken terwyl die faktuur dit reeds as verkope tel ([Om betaal te word](/sales/getting-paid/)); voorraaditems het geen eenheidskoste nie ([Voorraadkosteberekening](/inventory/costing/)).

**Die wins lyk veels te laag.** Toerusting of voorraad is as 'n uitgawe aangeteken; betalings aan verskaffers is as uitgawes aangeteken terwyl die aankoopsfaktuur dit reeds tel; loonbetalings is as 'n uitgawe aangeteken terwyl die betaalstrokie dit reeds tel.

**My banksaldo is reg, maar die wins is nie wat ek in die bank het nie.** Dit is twee verskillende dinge. Sien [Wins is nie kontant nie](/concepts/profit-vs-cash/).

**Hoe begin ek 'n nuwe finansiële jaar?** Verander die datum `From` op die oortjie `Summary`. Niks anders is nodig nie. Sien [Jaareinde](/accountants/year-end/).

**Teruggehoue verdienste verander elke dag.** Dit sluit die wins tot op datum in. Dit is hoe Manager werk. Sien [Jaareinde](/accountants/year-end/).

**Daar is 'n saldo in Tussenrekening oorplasings.** Een kant van 'n oorplasing ontbreek. Sien [Oorplasings tussen rekeninge](/banking/transfers/).

## Bank

**Die saldo in Manager stem nie ooreen met my bank s'n nie.** Vergelyk `Cleared balance`, nie `Actual balance` nie, met die bankstaat en rekonsilieer dan. Sien [Bankrekonsiliasie](/banking/reconciliation/).

**Ek het 'n bankstaat twee keer ingevoer.** Lyne met dieselfde datum en bedrag as bestaande verrekende transaksies word oorgeslaan, so gewoonlik word niks gedupliseer nie. Sien [Voer bankstate in](/banking/import-bank-statements/).

**Hoe teken ek 'n kredietkaart aan?** As 'n bankrekening op 'n kontrolerekening onder laste. Sien [Bank- en kontantrekeninge](/banking/bank-accounts/).

**Hoe teken ek 'n lening aan?** Die geld wat jy ontvang, gaan na 'n lasrekening, nie na inkomste nie. Sien [Spesiale rekeninge](/assets/special-accounts/).

## Verkope en aankope

**'n Faktuur wys nog as onbetaal nadat ek die betaling aangeteken het.** Die kwitansie is waarskynlik op 'n inkomsterekening geboek. Dit moet na `Accounts receivable` → die kliënt gaan. Sien [Om betaal te word](/sales/getting-paid/).

**'n Kliënt het vooruit betaal.** Boek die kwitansie op `Accounts receivable` → die kliënt. Dit word teen die kliënt se volgende faktuur verreken. Sien [Om betaal te word](/sales/getting-paid/).

**Hoe betaal ek 'n kliënt terug?** Vir 'n gefaktureerde verkoop: 'n kredietnota, en dan 'n betaling na `Accounts receivable`. Vir 'n kontantverkoop wat as 'n kwitansie aangeteken is: 'n negatiewe kwitansie. Sien [Kredietnotas en terugbetalings](/sales/credit-notes/).

**Hoe kry ek outomatiese faktuurnommers?** Merk `Automatic reference`, en stel dit in `Form Defaults` sodat dit altyd aan is. Sien [Verkoopsfakture](/sales/sales-invoices/).

**Die outomatiese faktuurnommer het na 'n reusagtige getal gespring.** 'n Vroeëre faktuur het 'n verwysing met letters of leestekens in, soos “INV2018-45”. Manager lees net die syfers, dus tel dit as 201845. Verander daardie verwysing na 'n gewone getal. Sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).

**Hoe sit ek my bankbesonderhede op fakture?** Met 'n voetskrif. Sien [Temas en voetskrifte](/customize/themes-and-footers/).

**Kan ek ander lêers saam met 'n faktuur per e-pos stuur?** Ja. Heg hulle eers aan die faktuur en merk hulle dan op die e-posskerm. Sien [E-pos](/customize/email/).

**Kan ek sien of die kliënt my e-pos oopgemaak het?** Nee. `Emails` wys wat gestuur is, aan wie en wanneer.

**Kan ek die kliënt se naam in 'n e-possjabloon sit?** Nee. Die enigste plekhouer is `{{reference}}`, die dokument se nommer. Sien [E-pos](/customize/email/).

**Hoe skryf ek 'n slegte skuld af?** Sien [Joernaalinskrywings](/accountants/journal-entries/).

**Hoe teken ek 'n afslag aan?** Skakel die afslagkolom op die faktuur aan. Reik ná fakturering 'n kredietnota uit.

## Voorraad

**Aantal voorhande verander nooit.** Merk `Also acts as delivery note` op verkoopsfakture en `Also acts as goods receipt` op aankoopsfakture, of gebruik afleweringsnotas en goedere-ontvangste. Sien [Die hoeveelhede wat Manager byhou](/inventory/quantities/).

**Koste van verkope is nul.** Laat `Inventory Cost Correction` loop. Sien [Voorraadkosteberekening](/inventory/costing/).

**Daar is 'n saldo in Negatiewe voorraad skoonmaak.** Sien [Voorraadprobleme](/inventory/troubleshooting/).

**Wat is die verskil tussen Aantal voorhande en Aantal besit?** Voorhande is wat fisies by jou is. Besit is wat aan jou behoort. Sien [Die hoeveelhede wat Manager byhou](/inventory/quantities/).

## Belasting

**Belasting word bygetel terwyl my pryse dit reeds insluit.** Merk `Amounts are tax inclusive` op die faktuur. Sien [Belasting op transaksies](/tax/tax-on-transactions/).

**Hoe teken ek aan dat ek my belasting betaal het?** 'n Betaling na `Tax payable`, sonder 'n belastingkode. Sien [Belastingverslae](/tax/tax-reports/).

**Die belastingkoers het verander.** Skep 'n nuwe belastingkode. Moenie die ou een wysig nie. Sien [Belastingkodes](/tax/tax-codes/).

**'n Deel van 'n uitgawe is privaat.** Verdeel dit in twee lyne: die besigheidsdeel met die belastingkode, die privaat deel sonder een en op die eienaar geboek. Sien [Belasting op transaksies](/tax/tax-on-transactions/).

**Ek koop uit die buiteland en moet self die belasting verantwoord.** Gebruik 'n belastingkode waarop `Reverse charged` gemerk is. Sien [Belastingkodes](/tax/tax-codes/).

**'n Kliënt het minder betaal omdat belasting teruggehou is.** Teken die terughouding op die verkoopsfaktuur aan, nie op die kwitansie nie. Sien [Terughoudingsbelasting](/tax/withholding-tax/).

## Betaalstaat

**Werknemer aansuiweringsrekening hou aan groei.** Loonbetalings gaan waarskynlik na 'n uitgawerekening. Hulle moet na `Employee clearing account` → die werknemer gaan. Sien [Betaalstrokies](/payroll/payslips/).

**Bereken Manager lone-belasting?** Nee. Jy voer self die bedrae in. Sien [Betaalstrokies](/payroll/payslips/).

## Geldeenhede

**'n Buitelandse saldo wys 'n reusagtige wins of verlies.** 'n Wisselkoers ontbreek of is onderstebo ingevoer. Sien [Valutawinste en -verliese](/currencies/gains-and-losses/).

**Hoe faktureer ek in 'n ander geldeenheid?** Stel die kliënt se `Currency`. Sien [Stel geldeenhede op](/currencies/setup/).

## Data

**Hoe maak ek 'n rugsteun?** `Backup`, regs bo in die besigheid. Sien [Rugsteun en herstel](/admin/backup/).

**Ek het iets per ongeluk geskrap.** Kyk in `History`. Sien [Geskiedenis en opdaterings](/admin/history-and-updates/).

**Hoe stuur ek my boeke vir my rekenmeester?** Met 'n rugsteunlêer, of voeg jou rekenmeester as gebruiker by. Sien [Skuif 'n besigheid](/admin/moving-data/).

**Kan ek data uit 'n sigblad invoer?** Ja, met `Batch Create`. Sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).

**Kan ek na 'n sigblad uitvoer?** Ja: `Copy to clipboard` op enige lys of verslag.

**Kan ek 'n som in 'n bedragveld tik?** Ja. Tik `1200/12` of `(40+25)*2` en Manager gebruik die uitkoms. Sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).

**Die soektog kry niks nie, maar ek weet die rekord is daar.** Die soektog kyk net in die kolomme wat gewys word. Voeg die kolom by met `Edit columns`. Sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).


**Manager sê 'n nuwer weergawe is nodig.** Die lêer is deur 'n nuwer weergawe gestoor. Dateer Manager op. Sien [Geskiedenis en opdaterings](/admin/history-and-updates/).

## Sit jy nog vas?

Deursoek hierdie gidse met die soekblokkie bo-aan die bladsy, of vra op die [forum](https://forum.manager.io).
