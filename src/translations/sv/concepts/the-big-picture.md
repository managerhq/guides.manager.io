---
title: "Bokföring på tio minuter"
navTitle: "Bokföring på tio minuter"
description: "Hela idén med bokföring på en sida, för dig som aldrig har läst ämnet. Med ett litet bageri som du kan driva själv."
sourceHash: "d15c51860822"
---
Du behöver inte vara redovisningskonsult för att använda Manager. Däremot behöver du en ungefärlig bild av vad siffrorna på skärmen betyder, eftersom Manager visar dem för dig från första dagen. Den här sidan ger dig den bilden.

## Vad bokföringen svarar på

Bokföring svarar på två frågor:

1. **Var står företaget just nu?** Vad har det, och vem har anspråk på det?
2. **Hur gick det under en period?** Tjänade det mer än det förbrukade?

Varje fråga har sin egen rapport. Den första är **balansräkningen**. Den andra är **resultaträkningen**. I Manager finns båda på den första skärmen du ser, fliken `Summary`, sida vid sida.

## Fem slags konton

Allt du bokför sorteras in på **konton**. Ett konto är helt enkelt en hög med ett namn, som ”pengar på banken” eller ”hyra”. Varje konto hör till ett av fem slag:

| Slag | Vad det innehåller | Exempel | Rapport |
|---|---|---|---|
| **Tillgångar** | Vad företaget har | Pengar på banken, pengar som kunder är skyldiga dig, lager, utrustning | Balansräkning |
| **Skulder** | Vad företaget är skyldigt andra | Obetalda inköpsfakturor, lån, moms som har tagits ut för statens räkning | Balansräkning |
| **Eget kapital** | Vad som blir kvar till ägarna | Pengar som ägarna har satt in, plus vinst som har behållits i företaget | Balansräkning |
| **Intäkter** (i Manager: Inkomster) | Vad företaget har tjänat | Försäljning, ränteintäkter | Resultaträkning |
| **Kostnader** | Vad företaget har förbrukat för att tjäna det | Hyra, löner, kostnaden för de varor det har sålt | Resultaträkning |

## Den enda regeln

Allt som företaget har kom någonstans ifrån. Antingen har någon lånat ut det, eller så har ägarna skjutit till det, eller så har företaget tjänat det. Därför gäller alltid:

**Tillgångar = Skulder + Eget kapital**

Den meningen kallas balansekvationen. Den är skälet till att en balansräkning ”balanserar”. Det är inget du måste se till att göra sant: om varje händelse bokförs rätt kan det inte vara falskt.

Vinsten tillhör ägarna, så **vinsten är en del av det egna kapitalet**. När företaget tjänar 100 växer tillgångarna med 100, och det gör det egna kapitalet också. Det är länken mellan de två rapporterna.

## Varje händelse berör två konton

Eftersom ekvationen alltid måste gälla kan ingenting ändras på bara ett ställe. Om pengar kommer in på banken finns det alltid en orsak: en kund betalade, ett lån betalades ut, ägaren sköt till pengar. Att bokföra båda sidorna av varje händelse kallas **dubbel bokföring**.

De två sidorna har underliga namn, **debet** och **kredit**. Se dem tills vidare som ”vänster sida” och ”höger sida”. Nästa guide, [Debet och kredit](/concepts/debits-and-credits/), förklarar dem ordentligt.

## Prova själv: driv ett bageri

Klicka på händelserna nedan i valfri ordning. Håll ögonen på två saker: posten som bokförs och de två staplarna som alltid förblir lika långa.

Exemplet börjar i liten skala, med fem händelser. När det känns begripligt använder du knappen ”+ Lägg till” högst upp i exemplet för att ta in de två rapporterna, sedan försäljning på kredit och lån, och till sist lager.

<div data-widget="ledger"></div>

Saker som är värda att prova:

I den enkla versionen:

- Klicka på `Owner puts in 10,000`. Kassan är 10,000 och inget har tjänats. **Pengar som kommer in är inte samma sak som intäkter.**
- Klicka på `Buy an oven for 3,000`. Staplarna ändrar inte längd. **Att köpa något som håller länge är ingen kostnad.** Det byter en tillgång mot en annan.
- Klicka på `Sell 400 of bread for cash` och sedan på `Pay 600 rent`. En intäkt får ägarnas sida att växa, en kostnad får den att krympa.

När du har lagt till de två rapporterna upprepar du klicken och ser vilken rapport varje händelse hamnar i.

När du har lagt till kredit och lån:

- Klicka på `Borrow 5,000 from the bank`. Kassan ökar men vinsten gör det inte. Att låna är inte heller en intäkt.
- Klicka på `Invoice a café 1,200 for cakes`. Vinsten stiger fast inga pengar har kommit in. **Du får intäkten när du gör försäljningen, inte när du får betalt.**
- Klicka på `The café pays 1,200`. Kassan ökar. Vinsten ändras inte.
- Klicka på `Owner takes out 500`. Kassan minskar. Vinsten ändras inte. **Pengar som ägaren tar ut är ingen kostnad.**

När du har lagt till lager:

- Klicka på `Buy 800 of flour on credit`. Ingen kostnad ännu: mjölet är en tillgång på din hylla.
- Klicka på `Invoice a café 1,200 for cakes`. Den här gången flyttar försäljningen också ingredienser för 500 från hyllan till en kostnad, så vinsten stiger med 700, inte 1,200.

::: manager Så ser det ut i Manager
Du skriver aldrig in poster som de ovan. Du fyller i en inbetalning, en betalning, en faktura eller en inköpsfaktura, och Manager skapar posten. Bageriets `Cash & cash equivalents`, `Accounts receivable` och `Accounts payable` är konton som Manager skapar åt dig. Se [Så sköter Manager bokföringen åt dig](/concepts/documents-not-journals/).
:::

## Samma exempel i en tabell

Om du hellre läser än klickar kommer här en väg genom bageriets månad.

| Händelse | Tillgångar | Skulder | Eget kapital | Vinst hittills |
|---|--:|--:|--:|--:|
| Ägaren sätter in 10,000 | 10,000 | 0 | 10,000 | 0 |
| Lån på 5,000 från banken | 15,000 | 5,000 | 10,000 | 0 |
| Köp av en ugn för 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Köp av mjöl för 800 på kredit | 15,800 | 5,800 | 10,000 | 0 |
| Faktura på 1,200 till ett kafé (tårtorna kostade 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kaféet betalar 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Hyra på 600 betalas | 15,900 | 5,800 | 10,100 | 100 |

På varje rad är tillgångarna lika med skulderna plus det egna kapitalet.

## Vad du ska komma ihåg

- **Balansräkningen** är ett fotografi från en viss dag. **Resultaträkningen** är en film över en period.
- Tillgångar = Skulder + Eget kapital, alltid.
- Vinsten är den ökning av det egna kapitalet som företaget självt har tjänat in.
- Pengar och vinst är olika saker. [Vinst är inte pengar](/concepts/profit-vs-cash/) förklarar varför.
