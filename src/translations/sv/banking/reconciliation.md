---
title: "Bankavstämning"
description: "Visa att din bokföring stämmer med kontoutdraget, och hitta skillnaden när den inte gör det."
sourceHash: "27eb22e19144"
---
Att stämma av innebär att kontrollera att saldot i Manager överensstämmer med saldot på ditt kontoutdrag per samma datum. Avstämningen fångar upp saknade transaktioner, dubbletter, felaktiga belopp och transaktioner på fel konto. Gör den för varje konto, varje gång ett kontoutdrag kommer.

## Tanken bakom

Din bokföring och bankens register beskriver samma konto, med en skillnad: **tidpunkten**. Du registrerar en betalning den dag du gör den. Banken registrerar den den dag den behandlas.

Manager hanterar detta med ett datum för bankens behandling på varje transaktion (se [Bank- och kontantkonton](/banking/bank-accounts/)):

- **Det behandlade saldot per ett datum** = allt som banken hade behandlat fram till det datumet. Det är den siffran som måste vara lika med kontoutdraget.
- **Väntande** transaktioner finns i din bokföring men ännu inte på något kontoutdrag.

Öva på exemplet nedan. Det börjar med ett fel i bokföringen. När du har rättat det använder du knappen ”+ Lägg till” högst upp för att prova ett felskrivet belopp och sedan en check som banken ännu inte har behandlat.

<div data-widget="reconciliation"></div>

## Stäm av ett konto

Slå på fliken `Bank Reconciliations` med `Customize`.

1. Öppna `Bank Reconciliations` och klicka på `New Bank Reconciliation`.
2. Ange:
   - `Date`: kontoutdragets slutdatum.
   - `Bank account`: kontot.
   - `Statement balance`: det utgående saldo som står på kontoutdraget.
3. Klicka på `Create`.

Manager jämför kontoutdragets saldo med summan av alla transaktioner på kontot som banken hade behandlat på eller före det datumet.

| `Status` | Betydelse |
|---|---|
| `Reconciled` | De två stämmer överens. Du är klar |
| `Not reconciled` | De skiljer sig åt. Kolumnen `Discrepancy` visar med hur mycket |

Du prickar inte av enskilda rader. Om summorna stämmer överens per kontoutdragets datum är kontot avstämt.

Klicka på `View` för en avstämning för att se uträkningen, som du kan skriva ut och spara:

| Rad | Betydelse |
|---|---|
| `Closing balance as per bank statement` | Den siffra du angav |
| `Pending deposit`, `Pending withdrawal` | En rad för varje transaktion som fanns i din bokföring per det datumet men som banken ännu inte hade behandlat |
| `Adjusted closing balance as per bank statement` | Kontoutdragets saldo efter de väntande posterna |
| `Closing balance as per balance sheet` | Kontots saldo i din bokföring per det datumet |
| `Discrepancy` | Skillnaden mellan de två sista. Noll när kontot är avstämt |

## Hitta en avvikelse

Klicka på beloppet under `Discrepancy`. Manager leder dig genom kontrollen:

1. Du ser det utgående saldo som du angav och, om det finns en tidigare avstämning, saldot från den. Kontrollera att du skrev in dem rätt.
2. Sedan listas de transaktioner som fortfarande är väntande. Kontrollera om någon av dem i själva verket hade nått banken före kontoutdragets datum. Klicka i så fall på `Edit` och ange det datum då banken behandlade den.
3. Därefter listas de transaktioner som banken har behandlat sedan den föregående avstämningen, med knapparna `New Receipt` och `New Payment` för rader som saknas. Nettorörelsen i dessa transaktioner måste vara lika med skillnaden mellan de två utgående saldona.

Jämför listan med kontoutdraget.

| Vad du hittar | Åtgärd |
|---|---|
| En rad på kontoutdraget som inte finns i Manager | För in den saknade inbetalningen (Manager kallar den ”Kvitto”) eller den saknade betalningen. Bankavgifter och räntor är de vanligaste bovarna |
| En transaktion i Manager som inte finns på kontoutdraget | Om den inte har nått banken än redigerar du den och sätter `Cleared` till `On a later date` utan datum, så att den blir väntande. Om den inte borde finnas raderar du den |
| Samma transaktion två gånger | Radera den ena |
| Ett annat belopp | Rätta beloppet i Manager |
| Rätt belopp, fel konto | Redigera transaktionen och välj rätt bankkonto |
| Ett datum för bankens behandling som ligger efter kontoutdragets datum, eller före det, fast kontoutdraget säger något annat | Rätta datumet |

Användbara knep:

- **Avvikelsen är lika med beloppet på en transaktion:** den transaktionen saknas eller är dubblerad.
- **Avvikelsen är dubbelt så stor som beloppet på en transaktion:** en inbetalning har förts in som en betalning eller tvärtom.
- **Avvikelsen är delbar med 9:** två siffror har bytt plats, till exempel 540 som skrevs in som 450.
- **Listan är lång:** Manager erbjuder dig att ange ett utgående saldo för ett datum mitt i perioden. Läs av den dagens saldo på ditt kontoutdrag och ange det. Den halva som stämmer är nu avstämd, och du behöver bara kontrollera den andra. Upprepa, så har du snart några få dagar att gå igenom i stället för en månad.
- **Avvikelsen har funnits sedan ett tidigare kontoutdrag:** stäm av det tidigare datumet först. Arbeta dig framåt från det senaste datum som gick att stämma av.

När du har rättat orsaken ändras statusen till `Reconciled` av sig själv. Du behöver inte redigera avstämningen.

## Checkar och insättningar som är på väg

En check som skrivs ut den 28 juni och som banken behandlar den 3 juli är rätt på båda ställena:

- I din bokföring lämnade pengarna kontot den 28 juni. Resultaträkningen för juni och balansräkningen per den 30 juni tar med den.
- På kontoutdraget per den 30 juni syns den inte. Banken behandlade den den 3 juli, så avstämningen per den 30 juni tar inte med den.

Det är därför som `Can have pending transactions` måste vara ikryssat på kontot: då får varje transaktion ett datum för bankens behandling som är skilt från dess eget datum.

## Hur ofta

Minst en gång i månaden, för varje bankkonto och kreditkort. Om du importerar kontoutdrag varje vecka tar det några sekunder varje gång att jämföra `Cleared balance` med bankens saldo.

## Efter avstämningen

Fliken `Bank and Cash Accounts` visar datumet i `Last Bank Reconciliation`. När en hel period är avstämd och kontrollerad bör du överväga att sätta [låsdatumet](/accountants/lock-date/).
