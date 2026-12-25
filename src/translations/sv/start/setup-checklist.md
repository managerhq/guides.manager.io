---
title: "Kom igång på riktigt"
navTitle: "Checklista för uppsättning"
description: "En checklista för att sätta upp ett riktigt företag i Manager, i den ordning som ger minst omarbete."
sourceHash: "f716d3b98d47"
---
Gå igenom den här listan en gång. De flesta steg tar en minut. Varje steg länkar till guiden som förklarar det.

## Innan du registrerar något

| Steg | Var | Guide |
|---|---|---|
| Ange företagets namn, adress och logotyp | `Settings` → `Business Details` | [Installera och skapa ett företag](/start/install/) |
| Ställ in basvalutan | `Settings` → `Currencies` → `Base Currency` | [Ställ in valutor](/currencies/setup/) |
| Ställ in datum- och talformat | `Settings` → `Date & Number Format` | |
| Slå på de flikar du behöver | `Customize` | [Välj dina flikar](/start/tabs/) |
| Installera momsuppsättningen för ditt land, om det finns en | `Extensions` i det övre fältet | [Tillägg](/customize/extensions/) |

## Bygg stommen

| Steg | Var | Guide |
|---|---|---|
| Skapa intäkts- och kostnadskonton | `Settings` → `Chart of Accounts` | [Kontoplan](/accountants/chart-of-accounts/) |
| Skapa momskoder, om du tar ut eller drar av moms | `Settings` → `Tax Codes` | [Momskoder](/tax/tax-codes/) |
| Lägg till bank- och kontantkonton | `Bank and Cash Accounts` | [Bank- och kontantkonton](/banking/bank-accounts/) |
| Lägg till ägarna | `Capital Accounts` | [Kapitalkonton](/assets/capital-accounts/) |
| Lägg till kunder och leverantörer | `Customers`, `Suppliers` | [Kunder](/sales/customers/), [Leverantörer](/purchases/suppliers/) |
| Lägg till lagerartiklar, om du har lager | `Inventory Items` | [Grunderna i lagerhantering](/inventory/basics/) |
| Lägg till medarbetare och lönearter, om du har personal | `Employees`, `Settings` → `Payslip Items` | [Medarbetare](/payroll/employees/) |
| Lägg till anläggningstillgångar | `Fixed Assets` | [Anläggningstillgångar](/assets/fixed-assets/) |

## För in din ingående ställning

Hoppa över det här om företaget är helt nytt.

Välj ett startdatum, oftast första dagen i ett räkenskapsår eller i en månad. Ange sedan vad företaget ägde och var skyldigt dagen före.

| Steg | Var |
|---|---|
| Banksaldon | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Obetalda försäljningsfakturor | Registrera var och en i `Sales Invoices` med sitt ursprungliga datum |
| Obetalda inköpsfakturor | Registrera var och en i `Purchase Invoices` med sitt ursprungliga datum |
| Lagerkvantiteter och anskaffningsvärde | `Settings` → `Starting Balances` → `Inventory Items` |
| Anläggningstillgångar: anskaffningsvärde och avskrivningar hittills | `Settings` → `Starting Balances` → `Fixed Assets` |
| Lån, ägarnas saldon och andra balanskonton | `Settings` → `Starting Balances` |

Fullständiga anvisningar finns i [Ingångssaldon](/accountants/starting-balances/).

## Få dokumenten att se rätt ut

| Steg | Var | Guide |
|---|---|---|
| Slå på automatisk fakturanumrering och förvalda betalningsvillkor | `Form Defaults` på fliken `Sales Invoices` | [Listor och massverktyg](/customize/lists-and-bulk-tools/) |
| Lägg till betalningsanvisningar på fakturorna | `Settings` → `Footers` | [Teman och sidfötter](/customize/themes-and-footers/) |
| Ställ in e-post | `Settings` → `Email Settings` | [E-post](/customize/email/) |

## Skydda ditt arbete

| Steg | Guide |
|---|---|
| Gör en säkerhetskopia och bestäm hur ofta du ska göra en | [Säkerhetskopiera och återställa](/admin/backup/) |
| I server- eller molnversionen: lägg till användare och ställ in vad var och en får göra | [Användare och behörigheter](/admin/users-and-permissions/) |

## Kontrollera

Öppna fliken `Summary`.

- Är `Cash & cash equivalents` lika med summan av dina verkliga banksaldon på startdatumet, plus eller minus det du har registrerat sedan dess?
- Stämmer `Accounts receivable` och `Accounts payable` med vad kunderna är skyldiga dig och vad du är skyldig leverantörerna?
- Finns det en rad `Suspense`? Klicka i så fall på den och rätta det som ligger där. Se [Kontot Avräkningskonto](/accountants/suspense/).
