---
title: "Fanen Sum"
description: "Sådan læser du det første skærmbillede i enhver virksomhed, indstiller den periode, det dækker, og bruger det til at finde problemer."
sourceHash: "8e867a6b164a"
---
`Summary` er den første fane i enhver virksomhed. Den viser dine to vigtigste regnskabsopgørelser side om side, altid opdateret:

| Til venstre: `Balance Sheet` | Til højre: `Profit and Loss Statement` |
|---|---|
| Hvad virksomheden har og skylder | Hvad den har tjent og brugt |
| `Assets`, `Liabilities`, `Equity` | Indtægter, udgifter, `Net profit (loss)` |
| En stilling på en dato | En total over en periode |

Kontiene og deres rækkefølge kommer fra din [kontoplan](/accountants/chart-of-accounts/).

## Sådan læser du den

Begynd med fem tal.

| Se på | Det fortæller dig |
|---|---|
| `Net profit (loss)` | Om virksomheden har tjent eller tabt penge i perioden |
| `Cash & cash equivalents` | Hvor mange penge du har |
| `Accounts receivable` | Hvor meget kunderne skylder dig |
| `Accounts payable` | Hvor meget du skylder leverandørerne |
| `Equity` i alt | Hvad der ville være tilbage til ejerne, hvis alt blev solgt og al gæld betalt til bogført værdi |

To kontroller af, at regnskabet er i orden:

- Aktiver = Forpligtelser + Egenkapital. Det gælder altid i Manager. På skærmen hedder forpligtelserne »Passiver«.
- Der er ingen linje med `Suspense`. Er der det, er noget ikke gjort færdigt: se [Kontoen »Til kontrolkonto«](/accountants/suspense/).

Hvis ordene er nye for dig, så læs [Regnskab på ti minutter](/concepts/the-big-picture/).

## Hvert tal er et link

Klik på en hvilken som helst saldo for at se, hvad den består af.

- `Accounts receivable` → listen over kunder med saldi → én kundes fakturaer og betalinger → dokumentet.
- En udgiftskonto → alle transaktioner, der er bogført på den.
- `Retained earnings` → de indtægts- og udgiftsbogføringer, der ligger bag.

Knappen `Transactions` viser alle bogføringer i virksomheden.

## Indstil perioden

En ny virksomhed viser alt, hvad der nogensinde er indtastet. Det er fint det første år. Derefter ville resultatopgørelsessiden vise alle år lagt sammen, så du indstiller en periode.

1. Klik på `Edit` ved siden af titlen på fanen `Summary`.
2. Sæt flueben i `Show balances for specified period`.
3. Udfyld `From`: den første dag i dit aktuelle regnskabsår.
4. Lad `To` stå på i dag, eller vælg en dato. Med i dag er skærmbilledet altid aktuelt, og transaktioner dateret ude i fremtiden holdes ude, indtil deres dag kommer.
5. Klik på `Update`.

Balancen vises derefter pr. datoen i `To`, og resultatopgørelsen dækker fra `From` til `To`.

Ved begyndelsen af hvert regnskabsår vender du tilbage og flytter datoen i `From` frem. Mere skal der ikke til for at starte et nyt år i Manager: se [Årsafslutning](/accountants/year-end/).

::: tip Flyttet fra et andet system?
Hvis du har indtastet gamle ubetalte fakturaer dateret før din startdato, så indstil perioden med det samme. Ellers tælles indtægten på de gamle fakturaer med i det viste overskud.
:::

## Andre valgmuligheder i redigeringsformularen

| Valgmulighed | Hvad den gør |
|---|---|
| `Show balances on cash basis` | Udelader ubetalte fakturaer, så indtægter og udgifter tæller, når de er betalt. Kun til visning. Se [Overskud er ikke penge](/concepts/profit-vs-cash/) |
| `Show account codes` | Viser hver kontos kontonummer ved siden af navnet |
| `Exclude zero balances` | Skjuler konti, der ikke står noget på |
| `Groups to collapse` | Viser hver af de valgte grupper som én linje, så skærmbilledet bliver kortere |

## Overført resultat og nettoresultat

`Retained earnings` til venstre indeholder allerede det `Net profit (loss)`, der vises til højre. Overskuddet tilhører ejerne, så det er en del af egenkapitalen fra det øjeblik, det er tjent. Manager har intet trin, der »overfører« det ved årsafslutningen.

## Sum er ikke en rapport, du sender

Det er et arbejdsskærmbillede. Skal du bruge en opgørelse til at udskrive, sende pr. e-mail eller give til en bank, så brug fanen `Reports`: se [Regnskabsopgørelser](/reports/financial-statements/).

## Skjul tallene

To små ikoner øverst i arbejdsområdet hjælper, når nogen kigger dig over skulderen, eller du deler din skærm: det ene folder fanelisten sammen, det andet skjuler regnskabstallene.
