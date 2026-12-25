---
title: "Kostnadsutlägg"
description: "Registrera företagets kostnader som någon har betalat med egna pengar, och betala tillbaka dem."
sourceHash: "c3de8b983313"
---
En medarbetare köper skrivarpapper med sitt eget kort. Ägaren betalar en affärslunch kontant ur egen plånbok. Företaget har inte betalat, så det finns ingen betalning att registrera, men det finns en kostnad, och företaget är nu skyldigt den personen pengar.

Ett kostnadsutlägg registrerar båda delarna.

Använd ett kostnadsutlägg också för en kostnad i verksamheten som har dragits på ett privat kreditkort. Lägg inte upp det privata kortet som ett bankkonto.

Kostnadsutlägg fungerar även för ersättningar: ett belopp per kilometer för att använda egen bil, eller ett dagligt måltidstraktamente. Ingen butik har fått betalt, men företaget har en kostnad och är skyldigt personen pengar. Beskriv ersättningen i `Payee` eller `Description`, till exempel ”Milersättning”, och ange antal och belopp per enhet på raden.

Aktivera `Expense Claims` med `Customize`.

## Vem som kan vara betalare

| Betalare | Läggs upp på | Företagets skuld till personen hamnar på |
|---|---|---|
| En medarbetare | Fliken `Employees` | `Employee clearing account` |
| En ägare | Fliken `Capital Accounts` | Ägarens kapitalkonto |
| Någon annan | `Settings` → `Expense Claim Payers` | `Expense claims` |

En person kan läggas upp på mer än ett av dessa sätt. En delägare kan till exempel även läggas upp som kostnadsutläggsbetalare, för att hålla vardagliga utlägg utanför kapitalkontot. Personen står då två gånger i listan `Paid by`, så ge de två posterna namn som du kan skilja åt.

## Registrera ett utlägg

Öppna `Expense Claims` och klicka på `New Expense Claim`.

| Fält | Vad du anger |
|---|---|
| `Date` | Datumet på kvittot |
| `Reference` | Valfritt |
| `Paid by` | Den person som betalade |
| `Payee` | Den butik eller leverantör som fick pengarna |
| `Description` | Valfritt |
| Rader | `Account` (kostnaden), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Markera om beloppen på kvittot är inklusive moms, vilket de oftast är |

Bifoga ett foto av kvittot när du har sparat.

Om kostnaden ska vidarefaktureras till en kund väljer du `Billable expenses` som konto och därefter kunden. Se [Fakturerbar tid och faktureringsbara kostnader](/sales/billable-time/).

## Vad det gör

Ett utlägg av en medarbetare på 66.00 för kontorsmaterial inklusive 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontorsmaterial | 60.00 | |
| Moms ing/utg | 6.00 | |
| Medarbetares avräkningskonto (medarbetaren) | | 66.00 |

## Betala tillbaka till personen

Registrera en betalning mot samma konto som utlägget krediterade:

| Betalaren var | Betalningsrad |
|---|---|
| En medarbetare | `Employee clearing account` → medarbetaren. Eller lägg beloppet på nästa löneutbetalning: utlägget ingår redan i medarbetarens saldo |
| En ägare | Ofta ingenting. Utlägget ökade det företaget är skyldigt ägaren, precis som en insättning. Om du ändå betalar ut det: `Capital Accounts` → ägaren |
| En kostnadsutläggsbetalare | `Expense claims` → betalaren |

En styrelseledamot eller enskild näringsidkare som är upplagd som kostnadsutläggsbetalare vill kanske inte ha pengarna tillbaka. Reglera då utlägget med en [journalpost](/accountants/journal-entries/): debitera `Expense claims` → betalaren, kreditera styrelseledamotens avräkningskonto eller ägarens konto för eget kapital.

## Kostnadsutlägg eller betalning?

| Vem betalade | Använd |
|---|---|
| Företaget, från sitt bankkonto, sitt kort eller sin kassa | En betalning |
| En person, med egna pengar | Ett kostnadsutlägg |
| En leverantör, på kredit | En inköpsfaktura |

`Reports` → `Expense Claims Summary` visar utlägg, återbetalningar och det saldo företaget är skyldigt varje kostnadsutläggsbetalare. Rapporten innehåller inte utlägg av medarbetare, som ingår i varje medarbetares saldo på fliken `Employees`, eller av ägare, som finns på deras kapitalkonton. Om du vill ha allas utlägg i en och samma rapport lägger du upp alla som kostnadsutläggsbetalare.
