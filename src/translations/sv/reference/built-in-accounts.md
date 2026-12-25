---
title: "Inbyggda konton"
description: "Referens: alla konton som Manager skapar på egen hand, var de ligger, vad som gör att de dyker upp och vad de används till."
sourceHash: "1efad2ad0ded"
---
Manager lägger till konton i din [kontoplan](/accountants/chart-of-accounts/) i takt med att du börjar använda funktioner. Du kan byta namn på dem, ge dem en kod och flytta dem till en annan grupp. Du kan inte radera dem så länge funktionen som behöver dem används. De försvinner när den inte längre gör det.

## Balansräkning: tillgångar

| Konto | Dyker upp när | Innehåller |
|---|---|---|
| `Cash & cash equivalents` | Du lägger till ett bank- eller kontantkonto | Summan av alla bank- och kontantkonton |
| `Accounts receivable` | Du lägger till en kund | Det kunderna är skyldiga dig |
| `Inventory on hand` | Du lägger till en lagerartikel | Anskaffningsvärdet på det lager du äger |
| `Negative inventory clearing` | Du lägger till en lagerartikel | Kostnad som hör till artiklar där det ägda antalet är noll eller negativt. Normalt tomt |
| `Fixed assets, at cost` | Du lägger till en anläggningstillgång | Det du betalade för anläggningstillgångarna |
| `Fixed assets, accumulated depreciation` | Du lägger till en anläggningstillgång | Avskrivningar som gjorts hittills (ett negativt belopp) |
| `Intangible assets, at cost` | Du lägger till en immateriell tillgång | Det du betalade för de immateriella tillgångarna |
| `Intangible assets, accumulated amortization` | Du lägger till en immateriell tillgång | Avskrivningar som gjorts hittills |
| `Investments` | Du lägger till en investering | Investeringar till marknadsvärde |
| `Special Accounts` | Du lägger till ett specialkonto | Summan av specialkontona på standardkontrollkontot |
| `Billable time` | Du registrerar fakturerbar tid | Utfört arbete som ännu inte har fakturerats |
| `Billable expenses` | Du aktiverar faktureringsbara kostnader | Kostnader som ska vidarefaktureras till kunder |
| `Withholding tax receivable` | Du aktiverar det under `Settings` → `Withholding tax` | Skatt som kunder har hållit inne, i väntan på intyg |
| `Withholding tax` | Du registrerar ett kvitto för källskatt | Intygad källskatt som du kan tillgodoräkna dig |

## Balansräkning: skulder

| Konto | Dyker upp när | Innehåller |
|---|---|---|
| `Accounts payable` | Du lägger till en leverantör | Det du är skyldig leverantörerna |
| `Tax payable` | Du lägger till en momskod med en skattesats, på standardkontot | Uttagen moms minus betald moms: det du är skyldig skattemyndigheten |
| `Employee clearing account` | Du lägger till en medarbetare | Det du är skyldig medarbetarna, eller de är skyldiga dig |
| `Expense claims` | Du lägger till en kostnadsutläggsbetalare | Det du är skyldig personer som har betalat företagets kostnader |
| `Withholding tax payable` | Du aktiverar det under `Settings` → `Withholding tax` | Skatt som du har hållit inne från leverantörer och är skyldig skattemyndigheten |
| `Interdivisional loan` | Du lägger till en avdelning | Det avdelningarna är skyldiga varandra. Blir noll för företaget som helhet |

## Balansräkning: eget kapital

| Konto | Dyker upp när | Innehåller |
|---|---|---|
| `Retained earnings` | Alltid | Allt resultat hittills, plus motposterna till ingångssaldon och direkta bokningar |
| `Capital Accounts` | Du lägger till ett kapitalkonto | Ägarnas andelar |
| `Inter Account Transfers` | Du lägger till ett bank- eller kontantkonto | Ett clearingkonto för överföringar som registrerats som en separat betalning och en separat inbetalning. Ska vara noll |
| `Suspense` | Alltid, men visas bara när det har ett saldo | Belopp som Manager inte kunde placera. Ska vara noll |

## Resultaträkning: intäkter

| Konto | Dyker upp när | Innehåller |
|---|---|---|
| `Inventory - sales` | Du lägger till en lagerartikel | Försäljning av lagerartiklar |
| `Billable time - invoiced` | Du registrerar fakturerbar tid | Fakturerad tid |
| `Billable time - movement` | Du registrerar fakturerbar tid | Registrerad tid minus tid som fakturerats eller skrivits av |
| `Billable expenses - invoiced` | Du aktiverar faktureringsbara kostnader | Vidarefakturerade kostnader |
| `Late payment fees` | Du registrerar en förseningsavgift | Avgifter som debiterats kunder |
| `Investment gains (losses)` | Du lägger till en investering | Förändring i investeringarnas marknadsvärde |

## Resultaträkning: kostnader

| Konto | Dyker upp när | Innehåller |
|---|---|---|
| `Inventory - cost` | Du lägger till en lagerartikel | Anskaffningsvärdet på sålda lagerartiklar |
| Lagernedskrivningar | Du registrerar en lagernedskrivning | Anskaffningsvärdet på lager som skrivits av |
| `Billable expenses - cost` | Du aktiverar faktureringsbara kostnader | Kostnaden för det som vidarefakturerats |
| `Fixed assets - depreciation` | Du lägger till en anläggningstillgång | Periodens avskrivningar |
| `Fixed assets - loss on disposal` | Du avyttrar en anläggningstillgång | Bokfört värde på avyttrade tillgångar, minus försäljningsintäkten |
| `Intangible assets - amortization` | Du lägger till en immateriell tillgång | Periodens avskrivningar |
| `Intangible assets - loss on disposal` | Du avyttrar en immateriell tillgång | Bokfört värde på avyttrade immateriella tillgångar, minus försäljningsintäkten |
| `Foreign exchange gains (losses)` | Du lägger till en utländsk valuta | Valutakursvinster och valutakursförluster, realiserade och orealiserade |
| `Rounding expense` | Du använder `Rounding` på en faktura | Avrundningsdifferenser |

## Kontrollkonton och egna varianter av dem

Många av balanskontona ovan är kontrollkonton: en rad som summerar en reskontra. Du kan skapa fler av varje slag under `Settings` → `Control Accounts` och koppla poster till dem. När ingenting längre använder standardkontot försvinner det. Se [Kontrollkonton](/accountants/control-accounts/).

## Konton som du skapar själv

Allt annat: dina försäljningskonton för tjänster, alla vanliga kostnader, lån, aktiekapital, upplupna och förutbetalda poster. Se [Kontoplan](/accountants/chart-of-accounts/).
