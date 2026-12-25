---
title: "Momsrapporter og betaling af moms"
description: "Find tallene til din momsangivelse, kontrollér dem, og registrér betalingen til skattemyndighederne."
navTitle: "Momsrapporter"
sourceHash: "b35b156167b0"
---
Ved udgangen af hver momsperiode har du brug for to ting: tallene, der skal på angivelsen, og en registrering af betalingen eller tilbagebetalingen.

## Rapporterne

De findes på fanen `Reports` under overskriften `Tax Codes`, når du har en momskode.

| Rapport | Viser | Brug den til |
|---|---|---|
| `Tax Summary` | For hver momskode: moms opkrævet af salg, moms betalt af køb og nettobeløbet | Hovedtallene til angivelsen |
| `Tax Audit` | For hver momskode: nettosalg og nettokøb og momsen, med mulighed for at klikke sig ned til hver transaktion | At kontrollere tallene og besvare spørgsmål om dem |
| `Tax Totals` | For hver momskode og komponent: total før moms, moms, total inklusive moms | Angivelser, der beder om den momspligtige omsætning |
| `Tax Transactions` | Hver linje med moms i perioden | En komplet oversigt, til gennemgang eller eksport |
| `Tax Reconciliation` | Momskontiene: primosaldo, moms fra momskoder, betalinger og tilbagebetalinger, ultimosaldo | At dokumentere, at balancen stemmer med dine angivelser |
| `Taxable Sales per Customer` | Momspligtigt salg grupperet efter kunde | Angivelser, der oplister kunder |
| `Taxable Purchases per Supplier` | Momspligtige køb grupperet efter leverandør | Angivelser, der oplister leverandører |

## Opret en rapport

1. Klik på rapportens navn og derefter på `New Report`.
2. Indtast perioden i `From` og `To`.
3. Vælg `Accounting method`:
   - `Accrual basis`: momsen tæller på fakturadatoen.
   - `Cash basis`: momsen tæller, når fakturaen betales, i forhold til hvor meget der er betalt.
4. Klik på `Create`.

Rapporterne gemmes. I næste periode åbner du rapporten for sidste periode, klikker på `Clone` og retter datoerne.

## Kontrollér, før du indberetter

1. **Tøm kontoen `Suspense`**, og kategorisér alle importerede banktransaktioner. Alt, hvad der ikke er kategoriseret, har ingen momskode.
2. **Åbn `Tax Audit`**, og løb transaktionerne for hver kode igennem. Hold øje med køb med en kode, der hører til salg, og med store eller ukendte beløb.
3. **Led efter manglende koder.** Klik på saldoen for en indtægtskonto i `Summary`, og kontrollér, at alle linjer, der skal have moms, også har det.
4. **Afstem.** I `Tax Reconciliation` skal ultimosaldoen for `Tax payable` være det beløb, du står over for at betale, plus eventuelle ubetalte beløb fra tidligere perioder.

## Registrér betalingen

Når du betaler til skattemyndighederne:

1. `Payments` → `New Payment`.
2. `Paid from`: din bankkonto. `Payee`: `Other`, skattemyndighederne.
3. Linje: `Account` `Tax payable`. Beløb: det, du har betalt. **Ingen momskode.**

| Konto | Debet | Kredit |
|---|--:|--:|
| Skyldig moms | 1,850.00 | |
| Kontanter og lignende | | 1,850.00 |

En tilbagebetaling fra skattemyndighederne er på samme måde en indbetaling (i Manager: »Kvittering«) til `Tax payable`.

Efter betalingen bør `Tax payable` kun vise moms, der er opstået efter udgangen af den periode, du har betalt for.

## Afrunding og reguleringer

Angivelser afrundes ofte til hele enheder. Hvis du betaler 1,850, og regnskabet viser 1,850.37, bliver de 0.37 stående på `Tax payable`. Udlign dem med en lille postering til en udgifts- eller indtægtskonto.

Bøder og renter, som skattemyndighederne opkræver, er ikke moms: bogfør dem på en udgiftskonto, ikke på `Tax payable`.

## Lås perioden

Når du har indberettet, skal du sætte [låsedatoen](/accountants/lock-date/) til den sidste dag i perioden, så de tal, du har indberettet, ikke kan ændre sig.

## Landespecifikke angivelser

Nogle landes angivelser har rubrikker, der ikke svarer en til en til momskoder. Se under `Extensions` på den øverste bjælke, om der er noget til dit land: flere af dem leverer et arbejdsark eller en angivelse i den officielle opstilling. Se [Udvidelser](/customize/extensions/).
