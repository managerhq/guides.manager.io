---
title: "Betala leverantörer"
description: "Registrera betalning av inköpsfakturor, delbetalningar, förskottsbetalningar och kvittning."
sourceHash: "f6985db32757"
---
När du betalar en leverantörs faktura registrerar du en betalning mot `Accounts payable`. Kostnaden bokfördes när du registrerade inköpsfakturan, så betalningen får inte gå till ett kostnadskonto en gång till.

## Det snabba sättet

1. Öppna inköpsfakturan med `View`.
2. Klicka på `Copy to` → `New Payment`.
3. Manager fyller i leverantören, kontot, fakturan och det belopp som återstår att betala. Ange `Date` och välj konto i `Paid from`.
4. Klicka på `Create`.

## Det långa sättet

På en ny betalning:

1. `Payee`: `Supplier`, och välj leverantören.
2. På raden, `Account`: `Accounts payable`. Välj sedan `Supplier` och därefter `Invoice`, eller låt det fältet stå kvar på `Automatic`.
3. Ange beloppet.

## Vad den gör

| Konto | Debet | Kredit |
|---|--:|--:|
| Leverantörsskulder (leverantören) | 550.00 | |
| Kontantkonto och motsvarande (bankkontot) | | 550.00 |

## Flera fakturor i en betalning

Lägg till en rad per faktura, eller använd en enda rad med `Invoice` på `Automatic`. Den automatiska avräkningen fungerar som för kunder: pengarna går till leverantörens obetalda fakturor i förfallodatumordning. Se [Få betalt](/sales/getting-paid/) för regeln och ett exempel som du kan prova.

Så betalar du allt du är skyldig en leverantör, med varje faktura angiven: öppna `Reports` → `Supplier Statements (Unpaid Invoices)`, visa leverantörens kontoutdrag och klicka på `Copy to` → `New Payment`. Betalningen får en rad för varje obetald faktura. Ta bort raderna för de fakturor du inte betalar, välj konto i `Paid from` och klicka på `Create`.

## Delbetalningar

Ange det du har betalat. Fakturan behåller resten som `Balance due`.

## Betala i förskott

Vissa leverantörer vill ha en handpenning innan de levererar.

1. Registrera en betalning mot `Accounts payable` → leverantören, utan faktura.
2. Leverantörens status blir `Overpaid`: leverantören är skyldig dig varor eller pengarna.
3. När leverantörens faktura kommer och du registrerar den avräknas handpenningen mot den automatiskt.

På handpenningen:

- Välj ingen `Item`, även om handpenningen gäller lagerartiklar. Ingenting har köpts ännu. Varorna bokförs av inköpsfakturan.
- Lämna `Tax Code` tom, om inte dina momsregler behandlar själva handpenningen som momspliktig. Fråga din redovisningskonsult om du är osäker.

Samma hantering passar för en hotelldeposition, en förskottsbetalning till ett el- eller vattenbolag eller en hyresdeposition som betalas till en hyresvärd, förutsatt att leverantören fakturerar dig senare. Handpenningen förbrukas bara av en inköpsfaktura. En vanlig betalning mot ett kostnadskonto låter den ligga kvar.

## Kassarabatter

En leverantör erbjuder 5 % rabatt om du betalar inom 10 dagar. Du utnyttjar den. Rabatten är en prissänkning, och den måste Manager få veta om, annars förblir 5 % av fakturan obetalda.

En räkning på 300.00 plus 10 % moms blir 330.00. Du betalar 313.50. Rabatten är 16.50.

**Med en debetnota.** Registrera en [debetnota](/purchases/debit-notes/) för leverantören, med fakturan vald i `Purchase Invoice`:

- Rad: samma kostnadskonto som på fakturan, eller ett eget konto som ”Erhållna rabatter” om du vill se hur mycket du sparar. `Unit price` 16.50, samma `Tax Code`, och `Amounts are tax inclusive` markerat.

Fakturans saldo sjunker till 313.50. Betala det.

| Konto | Debet | Kredit |
|---|--:|--:|
| Leverantörsskulder (leverantören) | 16.50 | |
| Kostnadskontot | | 15.00 |
| Moms ing/utg | | 1.50 |

**Utan debetnota.** Lägg rabatten på själva betalningen, som en andra rad med negativt belopp:

| Rad | Konto | Momskod | Belopp |
|---|---|---|--:|
| 1 | `Accounts payable` → leverantören → fakturan | | 330.00 |
| 2 | Kostnadskontot | 10% | −16.50 |

Betalningen blir sammanlagt 313.50, fakturan är betald i sin helhet och bokningarna är desamma.

Om fakturan hade rader med olika skattesatser använder du en rabattrad per skattesats.

::: warning Minskar rabatten momsen?
På de flesta håll sänker en kassarabatt priset, och då sänker den också den moms du får dra av, som ovan. På vissa håll gör den inte det. Lämna då rabattraden utan momskod. Kontrollera vilken regel som gäller där du är.
:::

## En leverantör krediterar dig

Om leverantören sänker det du är skyldig registrerar du en [debetnota](/purchases/debit-notes/). Om leverantören skickar tillbaka pengar registrerar du en inbetalning (Manager kallar den ”Kvitto”) från leverantören mot `Accounts payable`.

## Kvittning mot ett kundsaldo

När samma part är både kund och leverantör och ni kommer överens om att kvitta de två saldona mot varandra använder du en journalpost:

| Konto | Debet | Kredit |
|---|--:|--:|
| Leverantörsskulder → leverantören | 300.00 | |
| Kundfordringar → kunden | | 300.00 |

## Planera vad du ska betala

`Reports` → `Aged Payables` visar obetalda fakturor efter ålder. På fliken `Purchase Invoices` kan du sortera efter `Due date` eller `Days overdue`.

## Betalningar som kommer in via en bankimport

Om du betalar via internetbanken och importerar kontoutdraget kommer betalningen in okategoriserad. Kategorisera den till `Accounts payable` → leverantören. En [bankregel](/banking/bank-rules/) kan göra det åt dig för leverantörer som du betalar regelbundet.
