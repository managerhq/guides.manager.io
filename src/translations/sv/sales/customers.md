---
title: "Kunder"
description: "Lägg upp de personer och företag du säljer till på kredit, se vad var och en är skyldig och skicka kontoutdrag."
sourceHash: "810b109ce1fd"
---
En kund i Manager är någon som du skickar fakturor till och som betalar senare. Du behöver inte lägga upp en kund för någon som betalar direkt: registrera en [inbetalning](/banking/receipts-and-payments/) och skriv in namnet.

Slå på fliken `Customers` med `Customize`.

## Lägga till en kund

Öppna `Customers`, klicka på `New Customer`, fyll i formuläret och klicka på `Create`.

| Fält | Vad det gör |
|---|---|
| `Name` | Kundens namn, som skrivs ut på dokument |
| `Code` | Valfritt. Du kan skriva koden i stället för namnet när du väljer kunden |
| `Credit limit` | Det högsta belopp du är beredd att ha i fordran på kunden. Manager visar hur mycket kredit som återstår. Det hindrar dig inte från att fakturera över gränsen |
| `Currency` | Visas om du har utländska valutor. Alla offerter, order, fakturor och kreditnotor för kunden är då i den valutan |
| `Billing address` | Fylls i automatiskt på offerter, order, fakturor och kreditnotor |
| `Delivery address` | Fylls i på följesedlar. Visas om du använder fliken `Delivery Notes` |
| `Email` | Används när du skickar ett dokument med e-post till kunden |
| `Division` | Visas om du använder avdelningar |
| `Control account` | Visas om du har skapat egna kontrollkonton för kunder |
| `Autofill` → `Sales Invoice` → `Due date` | Dina betalningsvillkor för kunden, till exempel `Net` 30 `Days`. Nya fakturor till kunden börjar med de villkoren |
| `Autofill` → `Billable Time` → `Hourly rate` | Visas om du använder fakturerbar tid |
| `Inactive` | Döljer kunden i listor. Historiken finns kvar |

::: tip Vad koder är bra för
Med fältet `Code` kan du skilja på två kunder med samma namn. Du kan också lägga upp varje avdelning eller filial hos en stor kund som en egen kund, var och en med egna fakturor och eget saldo.
:::

Vill du spara något annat om en kund, till exempel en leveransrutt eller ett säljdistrikt, lägger du till ett [anpassat fält](/customize/custom-fields/).

En ny kund är inte skyldig något. Om en kund redan var skyldig dig pengar när du började använda Manager lägger du in kundens obetalda fakturor: se [Ingångssaldon](/accountants/starting-balances/).

## Ta bort en kund

Du kan bara radera en kund så länge ingenting hänvisar till den: `Edit` och sedan `Delete`. När en kund har fakturor eller andra transaktioner vägrar Manager och visar vad som hänvisar till kunden. Markera `Inactive` i stället. Avmarkera rutan om kunden kommer tillbaka.

## Läsa listan

Välj kolumner med `Edit columns`. De mest användbara:

| Kolumn | Betydelse |
|---|---|
| `Accounts receivable` | Vad kunden är skyldig dig just nu, i kundens valuta. Klicka för att se transaktionerna bakom beloppet |
| `Status` | `Paid` när saldot är noll, `Unpaid` när kunden är skyldig dig pengar, `Overpaid` när du är skyldig kunden pengar |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Tom om ingen gräns är satt |
| `Uninvoiced` | Fakturerbar tid och faktureringsbara kostnader för kunden som du ännu inte har fakturerat. Klicka för att fakturera dem |
| `Qty to deliver` | Varor som du har fakturerat kunden men ännu inte levererat |
| `Qty to invoice` | Varor som du har levererat till kunden men ännu inte fakturerat |
| `Withholding tax receivable` | Skatt som kunden har hållit inne från betalningar och som du väntar på intyg för |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Hur många av varje slag kunden har. Klicka på en siffra för att se dem |

Summan av kolumnen `Accounts receivable` är raden `Accounts receivable` i din balansräkning.

## En kund med tillgodohavande

`Overpaid` och ett negativt belopp i `Accounts receivable` betyder att du är skyldig kunden pengar. Det händer när:

- kunden betalade en handpenning innan du fakturerade,
- kunden betalade två gånger eller för mycket, eller
- du utfärdade en kreditnota efter att kunden hade betalat.

Tillgodohavandet används automatiskt av kundens nästa faktura. Vill du i stället betala tillbaka pengarna, se [Kreditnotor och återbetalningar](/sales/credit-notes/).

## Kontoutdrag

Ett kontoutdrag är en sammanställning som du skickar till en kund för att påminna om vad kunden är skyldig. Det finns två sorter, båda under `Reports`:

| Rapport | Visar | Använd den |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Varje obetald faktura med förfallodatum och återstående belopp | För att driva in betalning |
| `Customer Statements (Transactions)` | Alla fakturor, kreditnotor och betalningar under en period, med löpande saldo | När en kund vill stämma av sin bokföring mot din |

Klicka på rapporten, sedan på `New Report`, välj kund och datum och klicka på `Create`. Från kontoutdraget kan du välja `Print`, skapa en `PDF` eller skicka det med `Email`.

Ett kontoutdrag påverkar inte din bokföring. På ett kontoutdrag med transaktioner är fakturor debet (kunden är skyldig mer) och betalningar kredit (kunden är skyldig mindre).

::: note Kontantförsäljning syns inte på kontoutdrag
Ett kontoutdrag visar det som har gått genom kundens saldo i `Accounts receivable`. En försäljning som bara har registrerats som en inbetalning mot ett intäktskonto har aldrig rört det saldot och visas därför inte, även om du valde kunden i `Paid by`.
:::

## Vem är skyldig dig pengar, och hur sent är det

`Reports` → `Aged Receivables` visar obetalda fakturor efter hur länge de har varit förfallna. Titta på den varje vecka. Se [Alla rapporter](/reports/all-reports/).

## Kundportal

I server- och molnversionen kan du låta en kund se sina egna dokument på nätet.

### Skapa en portal

Gå till `Settings` → `Customer Portals`, klicka på `New Customer Portal`, välj kunden och markera vad kunden får se: offerter, kundorder, fakturor, kreditnotor, följesedlar.

### Ge kunden åtkomst

Det finns varken användarnamn eller lösenord. Portalen är en webbadress som innehåller en lång slumpmässig identifierare, och den som har adressen kan öppna portalen.

1. Klicka på `View` vid portalen under `Settings` → `Customer Portals`.
2. Fältet `Customer Portal` visar en länk, `Go to Customer Portal`. Kopiera länkens adress.
3. Skicka adressen till kunden.

### Vad kunden ser

- En sida med namnet `Summary` som visar kundens namn, faktureringsadress, leveransadress och e-postadress så som du har dem registrerade.
- En lista för varje dokumenttyp som du markerade. Fakturalistan visar varje fakturas totalbelopp, vad som återstår att betala och om den är betald.
- Varje dokument kan öppnas och skrivas ut.

Portalen är skrivskyddad. Kunden kan inte ändra något och kan inte se inbetalningar, kontoutdrag eller rapporter. Den läser dina aktuella uppgifter, så en ny eller ändrad faktura syns nästa gång kunden tittar.

### Bra att veta

- Kundens webbläsare måste kunna nå din Manager. I molnversionen är det alltid så. I serverversionen måste din server vara nåbar från internet. I skrivbordsversionen går länken bara att öppna på din egen dator.
- Vill du ändra vad kunden ser redigerar du portalen och markerar eller avmarkerar dokumenttyper.
- Vill du stänga portalen redigerar du den och klickar på `Delete`. Adressen slutar fungera omedelbart.

::: warning Behandla länken som en nyckel
Alla som får tag på adressen ser samma dokument, med dina priser på. Den går inte att gissa, men den kan skickas vidare. Markera bara de dokumenttyper som kunden behöver, och radera portalen om adressen hamnar i fel händer.
:::

## En leverantör som också är kund

Lägg upp parten en gång på varje flik. På en kunds sida `View` kopierar `Copy to` → `New Supplier` över uppgifterna. De två saldona hålls åtskilda. Vill du kvitta det ena mot det andra, se [Betala leverantörer](/purchases/paying-suppliers/).
