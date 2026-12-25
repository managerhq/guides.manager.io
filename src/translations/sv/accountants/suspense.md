---
title: "Kontot Avräkningskonto"
description: "Vad Avräkningskonto är, vad som gör att belopp hamnar där och hur du tömmer det."
sourceHash: "a7119c5a9774"
---
`Suspense` är kontot där Manager lägger ett belopp när programmet inte vet var beloppet hör hemma. Det motsvarar det som i bokföring brukar kallas ett observationskonto, och det låter dig spara ofärdigt arbete utan att bokföringen hamnar i obalans.

Det visas på fliken `Summary`, under `Equity`, bara när det har ett saldo. **En färdig bokföring har ingen rad för Avräkningskonto.**

Du kan inte skapa, byta namn på, flytta eller radera `Suspense`, och det finns inte med i kontoplanen. Överallt där ett formulär visar `Suspense` i grått i ett tomt kontofält är det dit beloppet går tills du väljer något.

## Vad som gör att belopp hamnar på Avräkningskonto

| Orsak | Så rättar du det |
|---|---|
| En rad på en inbetalning, en betalning eller en faktura har varken `Account` eller `Item` | Öppna dokumentet och välj kontot |
| Importerade banktransaktioner som ännu inte är kategoriserade | Kategorisera dem: se [Importera kontoutdrag](/banking/import-bank-statements/) |
| En rad använder ett kontrollkonto men underkontot saknas, till exempel `Accounts receivable` utan kund eller `Fixed assets, at cost` utan tillgång | Välj kunden, leverantören, tillgången, medarbetaren eller ett annat underkonto |
| En journalpost där debet och kredit inte är lika stora | Rätta posten |
| En inbetalning eller en betalning med `Fixed total` ikryssat, där raderna inte summerar till totalbeloppet | Rätta raderna eller totalbeloppet |
| En inbetalning eller en betalning utan valt bankkonto | Välj kontot |
| En icke-lagerartikel som inte har något konto angivet | Ange kontot på artikeln under `Settings` → `Non-inventory Items` |
| En lönespecifikationsartikel som inte har något konto angivet | Ange kontot under `Settings` → `Payslip Items` |
| Ett kostnadsutlägg där ingenting är valt i `Paid by` | Öppna utlägget och välj vem som betalade |

## Töm det

1. Klicka på saldot för `Suspense` på fliken `Summary`.
2. Manager listar alla transaktioner som bidrar till det.
3. Öppna var och en med `Edit` och gör den färdig.

När den sista är rättad försvinner raden.

::: warning Töm inte Avräkningskonto med en journalpost
En journalpost som flyttar saldot någon annanstans får raden att försvinna och lämnar varje felaktig transaktion som den var. Då är både balansräkningen och resultaträkningen fel, och problemen blir mycket svårare att hitta. Rätta själva transaktionerna.
:::

::: tip Många på en gång
Om dussintals transaktioner ligger på Avräkningskonto av samma skäl, till exempel hundratals importerade bankrader, ska du inte rätta dem en i taget. Använd [bankregler](/banking/bank-rules/) för importerade rader, eller `Batch Update` för allt annat. Se [Listor och massverktyg](/customize/lists-and-bulk-tools/).
:::

## Ska jag någonsin bokföra på Avräkningskonto med avsikt?

Ibland, för en kort tid. Om pengar kommer in och du ännu inte vet vad de avser är det bättre att registrera dem utan konto än att gissa: de ligger då på `Suspense`, där du inte kan glömma dem. Gå tillbaka och rätta det när du vet.

Använd det inte som en permanent plats för någonting, och töm det innan du tar fram rapporter till en deklaration eller till din redovisningskonsult.
