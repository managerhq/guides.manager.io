---
title: "Momsrapporter och betalning av moms"
description: "Ta fram siffrorna till din momsdeklaration, kontrollera dem och registrera betalningen till skattemyndigheten."
navTitle: "Momsrapporter"
sourceHash: "b35b156167b0"
---
I slutet av varje momsperiod behöver du två saker: siffrorna som ska in i deklarationen och en registrering av betalningen eller återbetalningen.

## Rapporterna

De finns på fliken `Reports` under rubriken `Tax Codes`, så snart du har en momskod.

| Rapport | Visar | Använd den för |
|---|---|---|
| `Tax Summary` | För varje momskod: moms som tagits ut på försäljning, moms som betalats på inköp och nettobeloppet | Huvudsiffrorna till deklarationen |
| `Tax Audit` | För varje momskod: försäljning och inköp netto samt momsen, med möjlighet att klicka sig ned till varje transaktion | Att kontrollera siffrorna och svara på frågor om dem |
| `Tax Totals` | För varje momskod och del: summa före moms, moms, summa inklusive moms | Deklarationer som frågar efter skattepliktig omsättning |
| `Tax Transactions` | Varje rad med moms under perioden | En fullständig förteckning, för granskning eller export |
| `Tax Reconciliation` | Momskontona: ingående saldo, moms som uppkommit genom momskoder, betalningar och återbetalningar, utgående saldo | Att visa att balansräkningen stämmer med dina deklarationer |
| `Taxable Sales per Customer` | Skattepliktig försäljning grupperad per kund | Deklarationer som räknar upp kunder |
| `Taxable Purchases per Supplier` | Skattepliktiga inköp grupperade per leverantör | Deklarationer som räknar upp leverantörer |

## Skapa en rapport

1. Klicka på rapportens namn och sedan på `New Report`.
2. Ange perioden i `From` och `To`.
3. Välj `Accounting method`:
   - `Accrual basis`: momsen räknas på fakturadatumet.
   - `Cash basis`: momsen räknas när fakturan betalas, i proportion till hur mycket som betalas.
4. Klicka på `Create`.

Rapporterna sparas. Nästa period öppnar du förra periodens rapport, klickar på `Clone` och ändrar datumen.

## Kontrollera innan du lämnar in

1. **Töm kontot `Suspense`** och kategorisera alla importerade banktransaktioner. Det som inte är kategoriserat har ingen momskod.
2. **Öppna `Tax Audit`** och gå igenom transaktionerna för varje kod. Leta efter inköp med en kod som är avsedd för försäljning, och efter stora eller obekanta belopp.
3. **Leta efter koder som saknas.** Klicka på saldot för ett intäktskonto på `Summary` och kontrollera att alla rader som ska ha moms har det.
4. **Stäm av.** I `Tax Reconciliation` ska det utgående saldot på `Tax payable` vara det belopp du ska betala, plus det som är obetalt från tidigare perioder.

## Registrera betalningen

När du betalar till skattemyndigheten:

1. `Payments` → `New Payment`.
2. `Paid from`: ditt bankkonto. `Payee`: `Other`, skattemyndigheten.
3. Rad: `Account` `Tax payable`. Belopp: det du betalade. **Ingen momskod.**

| Konto | Debet | Kredit |
|---|--:|--:|
| Moms ing/utg | 1,850.00 | |
| Kontantkonto och motsvarande | | 1,850.00 |

En återbetalning från skattemyndigheten är på samma sätt en inbetalning till `Tax payable`.

Efter betalningen ska `Tax payable` bara visa moms som har uppkommit efter slutet av den period du betalade för.

## Avrundning och justeringar

Deklarationer avrundas ofta till hela tal. Om du betalar 1,850 och bokföringen säger 1,850.37 ligger 0.37 kvar på `Tax payable`. Ta bort det med en liten journalpost mot ett kostnads- eller intäktskonto.

Förseningsavgifter, skattetillägg och ränta som skattemyndigheten påför är inte moms: bokför dem på ett kostnadskonto, inte på `Tax payable`.

## Lås perioden

När du har lämnat in deklarationen sätter du [låsdatumet](/accountants/lock-date/) till periodens sista dag, så att de siffror du har redovisat inte kan ändras.

## Landsspecifika deklarationer

Vissa länders deklarationer har rutor som inte motsvarar momskoderna en till en. Titta under `Extensions` i det övre fältet efter ditt land: flera tillägg ger dig ett arbetsblad eller en deklaration i den officiella uppställningen. Se [Tillägg](/customize/extensions/).
