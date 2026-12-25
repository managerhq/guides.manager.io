---
title: "Forsinkelsesgebyrer og rabatt for tidlig betaling"
description: "Belast kunder som betaler for sent, og belønn dem som betaler tidlig."
sourceHash: "6f0ed76f5a3a"
---
## Forsinkelsesgebyrer

Et forsinkelsesgebyr er et tillegg på en forfalt faktura. I Manager er det et eget lite dokument som legges til det kunden skylder på den fakturaen.

### Sett det opp

1. Slå på fanen `Late Payment Fees` med `Customize`.
2. På hver faktura som skal kunne få gebyr, krysser du av for `Late payment fees` og skriver inn den månedlige prosentsatsen. Skal det gjelde hver ny faktura, setter du det i `Form Defaults` for fakturaer.

### Belast gebyrene

Manager legger ikke til gebyrer i det stille. Programmet regner ut hvilke som har forfalt, og spør deg.

1. Åpne fanen `Late Payment Fees`. Hvis det er gebyrer som har forfalt, viser Manager en melding med antallet som venter.
2. Åpne ventelisten. Hver rad er en forfalt faktura med gebyret Manager har regnet ut.
3. Kryss av for dem du vil belaste, og klikk på `New Late Payment Fee`.

Slik beregnes gebyret:

- Det første gebyret forfaller dagen etter fakturaens forfallsdato.
- Hvert senere gebyr forfaller én måned etter det forrige.
- Beløpet er fakturaens utestående beløp på det tidspunktet multiplisert med den månedlige prosentsatsen.

::: example Gebyrene gir gebyr på gebyr
En faktura på 100.00 har et gebyr på 1.5 % per måned. Dagen etter forfall foreslår Manager et gebyr på 1.50, og det utestående beløpet blir 101.50. En måned senere er den fortsatt ubetalt, så det neste gebyret er 1.5 % av 101.50, altså 1.52. Hvert gebyr regnes av det som er skyldig, medregnet tidligere gebyrer.
:::

Detaljer det er verdt å kjenne til:

- **Ett gebyr per faktura om gangen.** Hvis en faktura er flere måneder på etterskudd, viser ventelisten bare det neste gebyret. Opprett det, så viser listen det påfølgende. Gjenta til ingenting venter. Det er nødvendig fordi hvert gebyr avhenger av det forrige.
- **Korte måneder.** «Én måned senere» følger kalenderen. Et gebyr datert 31. oktober følges av 30. november, deretter 30. desember.
- **Klokken går fra det siste gebyret på fakturaen**, også et du har lagt inn for hånd. Et manuelt gebyr datert i dag skyver det neste automatiske til en måned fra i dag.
- **En betalt faktura får ikke flere gebyrer.** Gebyrene stopper når det utestående beløpet er null.
- En faktura som er merket med `Closed invoice`, gir ikke lenger gebyrer.

::: tip Forlik på et lavere beløp
Hvis dere blir enige om et lavere gebyr for å få betalt en gammel faktura, sletter du gebyrene som allerede er belastet, på fanen `Late Payment Fees`, legger inn det avtalte beløpet for hånd som ett gebyr, og fjerner krysset for `Late payment fees` på fakturaen, slik at det ikke foreslås flere.
:::

Du kan også legge inn et gebyr for hånd: `New Late Payment Fee`, deretter `Date`, `Customer`, `Sales Invoice` og `Amount`.

### Hva det gjør

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundefordringer (kunden, på den fakturaen) | 15.00 | |
| Forsinkelsesgebyr (inntekt) | | 15.00 |

Fakturaens utestående beløp øker med gebyret. Inntektskontoen `Late payment fees` legges til i kontoplanen din av Manager. Du kan gi den et nytt navn eller flytte den til en annen gruppe under `Settings` → `Chart of Accounts`.

## Rabatt for tidlig betaling

En rabatt for tidlig betaling er et tilbud: betal innen et visst antall dager, og betal mindre.

### Tilby rabatten

Kryss av for `Early payment discount` på fakturaen. Skriv inn rabatten som en prosentsats eller et beløp, og antall dager i `If paid within`.

Tilbudet skrives ut på fakturaen. Ingenting endres i regnskapet ditt ennå, for du vet ikke om kunden kommer til å benytte seg av det.

Dagene telles fra fakturaens utstedelsesdato. En prosentsats regnes av fakturaens totalbeløp, inkludert avgift (på skjermen kalt «skatt»).

Dette er ikke det samme som kolonnen `Discount` på linjene. En linjerabatt senker prisen for alle, med en gang. En rabatt for tidlig betaling er betinget og gjelder hele fakturaen.

### Når kunden benytter seg av den

Kunden betaler det reduserte beløpet i tide. Registrer innbetalingen (i Manager kalt «Kvittering») med det du faktisk mottok.

Fakturaen har nå et lite utestående beløp igjen: rabatten. Manager oppdager at fakturaen ble betalt innen rabattfristen, og viser den som en ventende rabatt på fanen `Credit Notes`. Åpne ventelisten, kryss av for fakturaen og klikk på `New Credit Note`. Kreditnotaen nuller ut restbeløpet og reduserer inntekten din med rabatten.

For å få rabatten må kunden ha betalt alt unntatt rabatten innen fristen. En mindre delbetaling gir ikke rett til den.

::: example
En faktura på 300.00 pluss 10 % avgift blir til sammen 330.00 og tilbyr 5 % ved betaling innen 10 dager. Rabatten er 16.50.

Kunden betaler 313.50 på dag 8. Du registrerer en innbetaling på 313.50 mot fakturaen, og da gjenstår 16.50. Manager viser fakturaen som en ventende rabatt. `New Credit Note` oppretter dette:

| Konto | Debet | Kredit |
|---|--:|--:|
| Salg | 15.00 | |
| Betalbar skatt | 1.50 | |
| Kundefordringer (kunden, på den fakturaen) | | 16.50 |

Fakturaen har nå statusen `Paid in full`.
:::

Kreditnotaen dateres den dagen du oppretter den. Den bruker de samme kontoene og skattekodene som fakturalinjene og fordeler rabatten forholdsmessig på dem, slik at både inntekt og avgift går ned.

::: warning Avgift på rabatten
De fleste steder reduserer en rabatt for tidlig betaling det avgiftspliktige beløpet, og det er det kreditnotaen gjør. Noen steder skal det fortsatt betales avgift av full pris. Hvis det gjelder deg, redigerer du kreditnotaen og fjerner skattekoden fra linjene, slik at hele rabatten trekkes fra inntekten. Spør regnskapsføreren din hvilken regel som gjelder.
:::

### Når kunden betaler for sent

Kunden skylder hele beløpet. Hvis kunden likevel betalte det reduserte beløpet, forblir fakturaen delvis ubetalt. Krev inn differansen, eller utsted en kreditnota for den for hånd.
