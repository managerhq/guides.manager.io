---
title: "Leverantörer"
description: "Lägg upp de företag du köper av på kredit och håll reda på vad du är skyldig vart och ett."
sourceHash: "d66bb6988759"
---
En leverantör i Manager är någon som skickar fakturor till dig som du betalar senare. Du behöver ingen leverantörspost för sådant du betalar direkt: registrera en [betalning](/banking/receipts-and-payments/) och skriv in namnet.

Aktivera fliken `Suppliers` med `Customize`.

## Lägg upp en leverantör

Öppna `Suppliers`, klicka på `New Supplier`, fyll i formuläret och klicka på `Create`.

| Fält | Vad det gör |
|---|---|
| `Name` | Leverantörens namn |
| `Code` | Valfritt. Du kan skriva koden i stället för namnet |
| `Credit limit` | Det högsta belopp leverantören låter dig vara skyldig. Manager visar hur mycket som återstår |
| `Currency` | Visas om du har utländska valutor. Order, fakturor och debetnotor för leverantören är då i den valutan |
| `Address` | Skrivs ut på inköpsorder |
| `Email` | Används när du skickar en inköpsorder med e-post |
| `Division` | Visas om du använder avdelningar |
| `Control account` | Visas om du har skapat egna kontrollkonton för leverantörer |
| `Inactive` | Döljer leverantören i listor |

En leverantör som har transaktioner kan inte raderas, eftersom transaktionerna då skulle förlora sin leverantör. Markera `Inactive` i stället. Inaktiva leverantörer ligger kvar längst ned i listan `Suppliers`, nedtonade, och där kan du redigera dem och ta bort markeringen igen.

`Code` är användbart för mer än snabb inmatning: med koden kan du skilja på två leverantörer med samma namn, eller på två orderavdelningar i samma företag som du har lagt upp som separata leverantörer. Vill du registrera något annat om en leverantör, till exempel en kontaktperson, lägger du till ett [anpassat fält](/customize/custom-fields/).

## Läs listan

| Kolumn | Betydelse |
|---|---|
| `Accounts payable` | Vad du är skyldig leverantören just nu, i leverantörens valuta. Klicka för att se transaktionerna |
| `Status` | `Paid` när saldot är noll, `Unpaid` när du är skyldig leverantören pengar, `Overpaid` när leverantören är skyldig dig |
| `Available credit` | `Credit limit` minus `Accounts payable` |
| `Qty to receive` | Varor som leverantören har fakturerat men som inte har kommit fram |
| `Qty awaiting invoice` | Varor som har kommit fram men som leverantören inte har fakturerat |
| `Withholding tax payable` | Skatt som du har hållit inne på betalningar till leverantören och fortfarande är skyldig skattemyndigheten |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Hur många det finns av varje. Klicka för att se dem |

Summan av kolumnen `Accounts payable` är raden `Accounts payable` i din balansräkning.

## Kontoutdrag och åldersanalys

| Rapport | Visar |
|---|---|
| `Aged Payables` | Obetalda inköpsfakturor efter hur länge de har varit förfallna. Använd den för att planera betalningar |
| `Supplier Summary` | Ingående saldo, fakturerat, betalt och utgående saldo för varje leverantör under en period |
| `Supplier Statements (Unpaid Invoices)` | En leverantörs obetalda fakturor |
| `Supplier Statements (Transactions)` | Allt som har hänt med en leverantör under en period, att stämma av mot det kontoutdrag leverantören har skickat till dig |

Kontoutdragen för leverantörer är till för ditt eget bruk. De skickas sällan till leverantören.

I `Supplier Statements (Transactions)` visas debet och kredit utifrån vad du är skyldig: en faktura är en kredit, eftersom den ökar skulden, och en betalning är en debet.

Bara det som har gått via `Accounts payable` finns med på ett kontoutdrag. En räkning som du har betalat med en vanlig betalning mot ett kostnadskonto finns inte med, även om du valde leverantören som `Payee`.

## När du inte behöver leverantörer alls

Om du betalar varje räkning när den kommer kan du hoppa över `Suppliers` och `Purchase Invoices` och registrera varje räkning som en betalning mot ett kostnadskonto. Du går miste om möjligheten att se vad du är skyldig, eftersom du aldrig är skyldig något särskilt länge.

Du kan blanda de två sätten: fakturor för de leverantörer som ger dig kredit, vanliga betalningar för butiken, el och vatten och allt som köps med kort. Tänk på att en vanlig betalning inte förbrukar en deposition eller ett tillgodohavande som du har hos en leverantör, och att den inte ingår i leverantörens historik. Vill du det registrerar du en inköpsfaktura och betalar den.

Använd leverantörer och inköpsfakturor när:

- du betalar räkningar en tid efter att du har fått dem,
- du vill att kostnader räknas till den månad de hör till, inte den månad du betalar,
- du köper varor till lagret på kredit, eller
- du behöver en lista över vad du är skyldig.
