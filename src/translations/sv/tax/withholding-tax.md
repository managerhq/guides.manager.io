---
title: "Källskatt"
description: "När kunder måste hålla inne en del av det de är skyldiga dig och betala in den till staten, eller när du måste göra detsamma mot leverantörer."
sourceHash: "342a3184fd9f"
---
I vissa länder måste den som betalar en faktura hålla inne en viss procent och betala in den till skattemyndigheten för leverantörens räkning. Leverantören får mindre pengar och får ett intyg för att kunna tillgodoräkna sig skatten.

Det här är något annat än försäljningsskatt, moms eller GST, som hanteras med [momskoder](/tax/tax-codes/). Om det inte finns någon källskatt där du är verksam hoppar du över den här sidan.

Det är också något annat än skatt som dras från medarbetarnas lön, vilket är ett avdrag på [lönespecifikationen](/payroll/payslips/).

Manager hanterar båda riktningarna.

| Riktning | Vem håller inne | Inställning |
|---|---|---|
| Fordran | Dina kunder håller inne en del av det de betalar dig | `Withholding tax receivable` |
| Skuld | Du håller inne en del av det du betalar leverantörer | `Withholding tax payable` |

## Aktivera den

Gå till `Settings` → `Withholding tax` och kryssa i den ena eller båda. Var och en lägger till sitt konto i balansräkningen och kryssrutan `Withholding tax` på fakturor.

Källskatt registreras bara på fakturor. En inbetalning (Manager kallar den ”Kvitto”) eller en betalning har ingen sådan kryssruta, så en försäljning med källskatt måste registreras som en försäljningsfaktura, även om den betalas direkt.

## När kunder håller inne skatt från dig

### På fakturan

På en försäljningsfaktura kryssar du i `Withholding tax` och anger en procentsats i `Rate` eller ett belopp i `Amount`.

Procentsatsen i `Rate` tillämpas på fakturans totalbelopp, inklusive eventuell försäljningsskatt, moms eller GST. Om din regel är en annan, till exempel en procentsats av beloppet före moms eller olika satser för olika rader, räknar du själv ut siffran och anger den i `Amount`.

Fakturans totalbelopp är oförändrat. Den innehållna delen tas bort från det kunden är skyldig dig och flyttas till ett separat saldo, också det per kund: `Withholding tax receivable`.

::: example
Faktura på 1,000. Kunden måste hålla inne 10 %.

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundfordringar (kund) | 900.00 | |
| Källskattsfordringar (kund) | 100.00 | |
| Försäljning | | 1,000.00 |

Kunden betalar dig 900 och fakturan är betald i sin helhet.
:::

Fliken `Customers` har kolumnen `Withholding tax receivable`, som visar vad varje kund har hållit inne och ännu inte lämnat intyg på.

En [kreditnota](/sales/credit-notes/) har samma kryssruta `Withholding tax`. Använd den när du krediterar en faktura med innehållen skatt, så att även det innehållna beloppet minskas.

### När intyget kommer

Kunden ger dig ett intyg som visar att kunden har betalat in beloppet 100 till skattemyndigheten.

Snabbast går det från fliken `Customers`: klicka på kundens siffra i kolumnen `Withholding tax receivable` och sedan på `New Receipt`. Kunden är redan ifylld. Ange `Date`, `Amount` och en `Description`, till exempel intygets nummer.

Du kan också aktivera fliken `Withholding Tax Receipts` med `Customize` och klicka på `New Withholding Tax Receipt`. Fliken visar alla intyg som du har registrerat.

| Konto | Debet | Kredit |
|---|--:|--:|
| Källskatt | 100.00 | |
| Källskattsfordringar (kund) | | 100.00 |

`Withholding tax` är en tillgång: skatt som redan har betalats för din räkning och som du kan räkna av mot din egen skatt. Kontot visas när du har registrerat ditt första kvitto på källskatt.

### När du tillgodoräknar dig skatten i din deklaration

Du tillgodoräknar dig skatten i deklarationen, inte i Manager. Efteråt tar du bort det belopp du har tillgodoräknat dig med en [journalpost](/accountants/journal-entries/) som krediterar `Withholding tax`. Vad som ska debiteras beror på vems skatt den betalade:

| Skatten är | Debitera |
|---|---|
| En skatt som företaget betalar, till exempel bolagsskatt | Det konto för skattekostnad eller skatteskuld som den minskar |
| Ägarens personliga inkomstskatt, som för en enskild näringsidkare eller ett handelsbolag | Ägarens kapitalkonto, som uttag |

| Konto | Debet | Kredit |
|---|--:|--:|
| Skattekostnad | 100.00 | |
| Källskatt | | 100.00 |

Din redovisningskonsult kan tala om vilket som gäller.

## När du håller inne skatt från leverantörer

### På inköpsfakturan

Registrera inköpsfakturan till hela kostnaden, med de vanliga kontona och momskoderna. Kryssa sedan i `Withholding tax` och ange procentsatsen eller beloppet. Den innehållna skatten är inte din kostnad: kostnaden står kvar till hela beloppet, och det är bara din skuld till leverantören som minskar.

::: example
En leverantörs faktura på 2,000. Du måste hålla inne 5 %.

| Konto | Debet | Kredit |
|---|--:|--:|
| Konsultarvoden | 2,000.00 | |
| Leverantörsskulder (leverantör) | | 1,900.00 |
| Källskatt att betala (leverantör) | | 100.00 |

Du betalar leverantören 1,900.
:::

Fliken `Suppliers` har kolumnen `Withholding tax payable`.

### Betala in den till skattemyndigheten

På fliken `Suppliers` klickar du på leverantörens siffra i kolumnen `Withholding tax payable` och sedan på `New Payment`. Betalningen öppnas med en rad där `Withholding tax payable`, leverantören och det utestående beloppet redan är ifyllda. Välj bankkonto och spara.

Du kan också utgå från `Payments`: på raden väljer du kontot `Withholding tax payable` och sedan leverantören.

| Konto | Debet | Kredit |
|---|--:|--:|
| Källskatt att betala (leverantör) | 100.00 | |
| Kontantkonto och motsvarande | | 100.00 |

Det här ändrar inte vad du är skyldig leverantören. Betala resterande 1,900 till leverantören som vanligt.

Om du måste ge leverantörerna ett intyg, eller räkna upp dem i en deklaration, visar skärmen bakom varje siffra i kolumnen `Withholding tax payable` alla belopp som har hållits inne och betalats in för den leverantören.

## Sådant du bör kontrollera lokalt

Procentsatser, vilka betalningar som omfattas, om procentsatsen tillämpas före eller efter moms och hur intygen ser ut beror på ditt land. Fråga din redovisningskonsult eller skattemyndigheten, och ange ett belopp i `Amount` i stället för en procentsats i `Rate` när beräkningen inte är en enkel procentsats av fakturan.
