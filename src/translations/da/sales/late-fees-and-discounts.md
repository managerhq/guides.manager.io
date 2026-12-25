---
title: "Rykkergebyrer og rabat for tidlig betaling"
description: "Opkræv gebyr hos kunder, der betaler for sent, og beløn dem, der betaler tidligt."
sourceHash: "6f0ed76f5a3a"
---
## Rykkergebyrer

Et rykkergebyr er et ekstra beløb, der lægges på en forfalden faktura. I Manager er det et lille dokument for sig, som lægges oven i det, kunden skylder på den pågældende faktura.

### Sæt det op

1. Slå fanen `Late Payment Fees` til under `Customize`.
2. Sæt flueben ved `Late payment fees` på hver faktura, der skal kunne pålægges gebyr, og indtast den månedlige procentsats. Skal det gælde alle nye fakturaer, sætter du det i `Form Defaults` for salgsfakturaer.

### Opkræv gebyrerne

Manager tilføjer ikke gebyrer i det stille. Programmet beregner, hvilke der er forfaldne, og spørger dig.

1. Åbn fanen `Late Payment Fees`. Hvis der er gebyrer, der kan opkræves, viser Manager en besked med antallet af afventende gebyrer.
2. Åbn listen over afventende gebyrer. Hver række er en forfalden faktura med det gebyr, Manager har beregnet.
3. Sæt flueben ved dem, du vil opkræve, og klik på `New Late Payment Fee`.

Sådan beregnes gebyret:

- Det første gebyr forfalder dagen efter fakturaens forfaldsdato.
- Hvert følgende gebyr forfalder en måned efter det foregående.
- Beløbet er fakturaens restbeløb på det tidspunkt ganget med den månedlige procentsats.

::: example Gebyrer giver rentes rente
En faktura på 100.00 pålægges 1.5 % om måneden. Dagen efter forfald foreslår Manager et gebyr på 1.50, og restbeløbet bliver 101.50. En måned senere er den stadig ubetalt, så det næste gebyr er 1.5 % af 101.50, altså 1.52. Hvert gebyr beregnes af det skyldige beløb inklusive tidligere gebyrer.
:::

Detaljer, der er værd at kende:

- **Ét gebyr pr. faktura ad gangen.** Hvis en faktura er flere måneder bagud, viser listen over afventende gebyrer kun det næste. Opret det, så viser listen det følgende. Gentag, til der ikke er flere afventende. Det er nødvendigt, fordi hvert gebyr afhænger af det foregående.
- **Korte måneder.** »En måned senere« følger kalenderen. Efter et gebyr dateret 31. oktober kommer 30. november og derefter 30. december.
- **Uret går fra det seneste gebyr på fakturaen**, også et, du har indtastet manuelt. Et manuelt gebyr dateret i dag skubber det næste automatiske til en måned fra i dag.
- **En betalt faktura pålægges ikke mere.** Gebyrerne stopper, når restbeløbet når nul.
- En faktura, der er markeret som `Closed invoice`, giver ikke flere gebyrer.

::: tip Forlig om et mindre beløb
Hvis du går med til et mindre gebyr for at få en gammel faktura betalt, skal du slette de gebyrer, der allerede er opkrævet, på fanen `Late Payment Fees`, indtaste det aftalte beløb manuelt som ét gebyr og fjerne fluebenet ved `Late payment fees` på fakturaen, så der ikke foreslås flere.
:::

Du kan også indtaste et gebyr manuelt: `New Late Payment Fee` og derefter `Date`, `Customer`, `Sales Invoice` og `Amount`.

### Hvad det gør

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilgodehavender (kunden, på den pågældende faktura) | 15.00 | |
| Mora renter og gebyr (indtægt) | | 15.00 |

Fakturaens restbeløb stiger med gebyret. Indtægtskontoen `Late payment fees` tilføjes til din kontoplan af Manager. Du kan omdøbe den eller flytte den til en anden gruppe under `Settings` → `Chart of Accounts`.

## Rabat for tidlig betaling

En rabat for tidlig betaling er et tilbud: betal inden for et bestemt antal dage, og betal mindre.

### Tilbyd rabatten

Sæt flueben ved `Early payment discount` på fakturaen. Indtast rabatten som en procentsats eller et beløb, og antallet af dage i `If paid within`.

Tilbuddet udskrives på fakturaen. Der ændres endnu ikke noget i dit regnskab, for du ved ikke, om kunden tager imod det.

Dagene tælles fra fakturaens dato. En procentsats beregnes af fakturaens total inklusive moms.

Det er ikke det samme som kolonnen `Discount` på linjerne. En linjerabat sænker prisen for alle, med det samme. En rabat for tidlig betaling er betinget og gælder hele fakturaen.

### Når kunden tager imod den

Kunden betaler det nedsatte beløb til tiden. Registrér indbetalingen (i Manager: »Kvittering«) på det beløb, du faktisk har modtaget.

Fakturaen har nu et lille restbeløb: rabatten. Manager opdager, at fakturaen er betalt inden for rabatperioden, og viser den som en afventende rabat på fanen `Credit Notes`. Åbn listen over afventende rabatter, sæt flueben ved fakturaen, og klik på `New Credit Note`. Kreditnotaen udligner restbeløbet og nedsætter din indtægt med rabatten.

For at få rabatten skal kunden have betalt alt undtagen rabatten inden fristen. En mindre delbetaling giver ikke ret til den.

::: example
En faktura på 300.00 plus 10 % moms er i alt på 330.00 og tilbyder 5 % ved betaling inden for 10 dage. Rabatten er 16.50.

Kunden betaler 313.50 på dag 8. Du registrerer en indbetaling på 313.50 på fakturaen, og så mangler der 16.50. Manager viser fakturaen som en afventende rabat. `New Credit Note` opretter dette:

| Konto | Debet | Kredit |
|---|--:|--:|
| Salg | 15.00 | |
| Skyldig moms | 1.50 | |
| Tilgodehavender (kunden, på den pågældende faktura) | | 16.50 |

Fakturaen har nu status `Paid in full`.
:::

Kreditnotaen dateres den dag, du opretter den. Den bruger de samme konti og momskoder som fakturaens linjer og fordeler rabatten forholdsmæssigt på dem, så både indtægt og moms falder.

::: warning Moms af rabatten
De fleste steder nedsætter en rabat for tidlig betaling den momspligtige pris, og det er det, kreditnotaen gør. Nogle steder skal der fortsat betales moms af den fulde pris. Hvis det gælder for dig, skal du redigere kreditnotaen og fjerne momskoden fra linjerne, så hele rabatten går fra indtægten. Spørg din revisor, hvilken regel der gælder.
:::

### Når kunden betaler for sent

Kunden skylder det fulde beløb. Hvis kunden alligevel har betalt det nedsatte beløb, er fakturaen fortsat delvist ubetalt. Ryk for forskellen, eller udsted manuelt en kreditnota på den.
