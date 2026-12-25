---
title: "Kom igång med ett enmansföretag som säljer tjänster"
navTitle: "Ett enmansföretag som säljer tjänster"
description: "En uppsättning för frilansare, konsulter, hantverkare och andra egenföretagare som säljer sin tid. Vilka flikar du slår på, vilka konton du skapar och vad du kan hoppa över."
sourceHash: "dbb04d141310"
---
Den här uppsättningen passar dig som arbetar för dig själv och säljer tjänster: en redovisningskonsult, en jurist, en konsult, en rörmokare, en snickare, en reparatör, en formgivare, en utvecklare. Du har inget lager och inga medarbetare, du betalar oftast när du köper något och du har inga delägare.

Du vill lämna offerter, fakturera, registrera tid och kostnader för varje uppdrag, ta ut moms om du måste och se vad du har tjänat. Allt nedan tar ungefär en halvtimme.

## 1. Skapa företaget

Skapa det och fyll i dina uppgifter och din logotyp: se [Installera och skapa ett företag](/start/install/).

## 2. Slå på flikarna

Klicka på `Customize` och markera de här.

| Flik | Varför |
|---|---|
| `Bank and Cash Accounts` | Varje företag behöver minst ett ställe där pengarna finns, även om det är din egen ficka |
| `Receipts`, `Payments` | Pengar in och pengar ut |
| `Customers`, `Sales Invoices` | För att fakturera kunder och se vem som fortfarande är skyldig dig pengar |
| `Capital Accounts` | För att registrera pengar som du sätter in i företaget och tar ut ur det |

Lägg bara till de här om de är aktuella för dig.

| Flik eller inställning | Lägg till den om |
|---|---|
| `Sales Quotes` | Kunderna väntar sig en offert, en kostnadsuppskattning eller ett förslag innan du börjar |
| `Billable Time` | Du tar betalt per timme. Se [Fakturerbar tid och faktureringsbara kostnader](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Du betalar material eller andra kostnader för en kunds räkning och fakturerar dem vidare |
| `Expense Claims` | Du betalar ofta företagets kostnader med privata pengar. Se [Kostnadsutlägg](/purchases/expense-claims/) |
| `Inter Account Transfers` | Du har mer än ett bank- eller kontantkonto och flyttar pengar mellan dem |
| `Fixed Assets` | Du äger utrustning, verktyg eller ett fordon som du skriver av. Se [Anläggningstillgångar](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Du köper på kredit och betalar leverantörernas fakturor senare |

Om du är osäker på en flik låter du den vara avstängd. Du kan lägga till den den dag du behöver den.

## 3. Lägg till ditt bankkonto

Lägg till alla konton som företaget använder: se [Bank- och kontantkonton](/banking/bank-accounts/). Ett företagskreditkort och en handkassa läggs till på samma sätt.

## 4. Skapa dina konton

Gå till `Settings` → `Chart of Accounts` och skapa de intäkts- och kostnadskonton du behöver. Håll listan kort.

| Slag | Exempel |
|---|---|
| Intäkter | ”Arvoden”, eller ”Timarbete” och ”Fastprisarbete” om du vill se dem var för sig. ”Övriga intäkter” för det som inte passar någon annanstans |
| Kostnader | ”Hyra”, ”Telefon och internet”, ”Resor”, ”Verktyg och utrustning”, ”Försäkringar”, ”Konsultarvoden”, ”Bankavgifter” |

::: tip Följ din deklaration
Titta på kostnadskategorierna i den deklaration du lämnar som egenföretagare och döp dina kostnadskonton efter dem. Vid årets slut är det bara att föra över siffrorna.
:::

De konton som flikarna behöver lägger Manager till när du använder fliken första gången: `Accounts receivable` med din första faktura, `Billable time` med din första tidsregistrering. Du kan byta namn på dem, men inte radera dem så länge de används. För en ensam ägare betyder `Retained earnings` helt enkelt den vinst du har lämnat kvar i företaget. Du kan döpa om kontot till något i stil med ”Ägarens kapital”. Se [Kontoplan](/accountants/chart-of-accounts/).

## 5. Lägg till dig själv som ägare

Öppna `Capital Accounts` och lägg till ett kapitalkonto i ditt eget namn. Pengar som du sätter in är en inbetalning (Manager kallar den ”Kvitto”) mot det kontot. Pengar som du tar ut för egen del är en betalning mot det. Inget av det är en intäkt eller en kostnad. Se [Kapitalkonton](/assets/capital-accounts/).

## 6. Moms, om du tar ut den

Om du måste ta ut omsättningsskatt, moms eller GST på dina tjänster skapar du momskoderna under `Settings` → `Tax Codes` före din första faktura: se [Momskoder](/tax/tax-codes/). Titta först under `Extensions` i det övre fältet, ifall det finns en färdig uppsättning för ditt land. Om dina tjänster inte är momspliktiga hoppar du över det här, och momsfälten håller sig ur vägen.

## 7. Få fakturorna att se rätt ut

- Ställ in automatisk fakturanumrering och dina vanliga betalningsvillkor med `Form Defaults` på fliken `Sales Invoices`.
- Lägg dina bankuppgifter och betalningsanvisningar i en sidfot: se [Teman och sidfötter](/customize/themes-and-footers/).
- Ställ in [e-post](/customize/email/) så att du kan skicka fakturor från Manager.

## Det dagliga arbetet

| Vad som händer | Vad du registrerar |
|---|---|
| En kund frågar efter ett pris | En offert. När kunden tackar ja använder du `Copy to` för att skapa fakturan |
| Du arbetar per timme | Fakturerbar tid, allt eftersom. Fakturera den när du fakturerar kunden |
| Du avslutar ett uppdrag | En faktura |
| Kunden betalar | En inbetalning mot fakturan. Se [Få betalt](/sales/getting-paid/) |
| Du köper något till företaget från företagskontot | En betalning, mot kostnadskontot |
| Du köper något till företaget med dina egna pengar | Ett kostnadsutlägg med dig själv i `Paid by` |
| Du köper material till en kunds uppdrag | En betalning mot `Billable expenses`, med kunden vald |
| Du tar ut pengar för egen del | En betalning mot ditt kapitalkonto |

## Håll det enkelt

- Om alla kunder betalar på plats och ingen behöver en faktura kan du hoppa över `Customers` och `Sales Invoices` och registrera varje försäljning som en inbetalning.
- Om du börjar mitt under ett år, eller byter från ett annat program, registrerar du din ingående ställning: se [Kom igång på riktigt](/start/setup-checklist/).
- Osäker på hur något kommer att fungera? Prova det först i ett [testföretag](/start/practice-business/).
