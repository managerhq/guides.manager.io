---
title: "Overførsler mellem konti"
description: "Flyt penge mellem dine egne bank- og kontantkonti, uden at det ligner en indtægt eller en udgift."
sourceHash: "5e8de1d3eefe"
---
Når du flytter penge fra en af dine konti til en anden, bliver virksomheden hverken rigere eller fattigere. Det må ikke fremstå som en indtægt på den ene konto og en udgift på den anden. Manager har et dokument til formålet: den interne kontooverførsel.

Typiske overførsler:

- Kontanter fra kassen sættes i banken
- Håndkassen fyldes op
- Penge flyttes til en opsparingskonto
- Et kreditkort betales af
- Midler flyttes mellem en konto i fremmedvaluta og din hovedkonto

## Registrér en overførsel

Slå `Inter Account Transfers` til med `Customize`. Åbn fanen, og klik på `New Inter Account Transfer`.

| Felt | Hvad du skal angive |
|---|---|
| `Date` | Den dag, pengene blev flyttet |
| `Reference` | Valgfrit |
| `Description` | Valgfrit |
| `Paid from` | Den konto, pengene forlod |
| `Amount` | Hvor meget |
| `Received in` | Den konto, pengene gik ind på |

Hvis en af kontiene kan have afventende transaktioner, har hver side sit eget felt `Cleared`, fordi pengene kan forlade den ene bank om mandagen og nå frem til den anden om onsdagen.

Klik på `Create`. Den ene konto falder, og den anden stiger med det samme beløb.

En overførsel vises ikke på fanerne `Receipts` eller `Payments`. Du ser den på fanen `Inter Account Transfers` og blandt transaktionerne på hver af de to konti.

Når du registrerer en overførsel, bliver der ikke flyttet nogen penge. Du skal stadig selv foretage overførslen i banken eller bære kontanterne derhen.

## Overførsler mellem valutaer

Hvis de to konti er i forskellige valutaer, vises der endnu et `Amount` ved siden af `Received in`. Angiv, hvad der forlod den første konto, og hvad der kom ind på den anden. Den valutakurs, banken gav dig, fremgår af de to beløb.

Hvis begge konti er i fremmedvalutaer, som er forskellige fra hinanden, vises der også et felt `Exchange rate`, så Manager kan værdiansætte overførslen i din basisvaluta. Se [Transaktioner i fremmedvaluta](/currencies/transactions/).

## Overførsler og importerede kontoudtog

Når du importerer kontoudtog for begge konti, dukker en overførsel op to gange: som en betaling på den ene kontos kontoudtog og som en indbetaling (i Manager: »Kvittering«) på den andens. Hvis du kategoriserede den ene som en udgift og den anden som en indtægt, ville begge dele være forkert.

Kategorisér begge på kontoen `Inter Account Transfers`, og vælg på hver af dem den anden bankkonto:

| Importeret linje | Konto | Vælg derefter |
|---|---|---|
| Betaling på 2,000 ud af hovedkontoen | `Inter Account Transfers` | Opsparingskonto |
| Indbetaling på 2,000 ind på opsparingskontoen | `Inter Account Transfers` | Hovedkonto |

De to udligner hinanden. `Inter Account Transfers` er en mellemregningskonto: pengene passerer igennem den, og den skal ende på nul.

Hvis du kun importerer kontoudtog for den ene af de to konti, skal du i stedet registrere overførslen manuelt som en intern kontooverførsel og springe den importerede linje over, ellers får den anden konto aldrig sin side.

::: warning En saldo på Interne konto overførsler
Hvis `Inter Account Transfers` viser en saldo på fanen `Summary`, mangler den ene side af en overførsel: en betaling er kategoriseret dér, men den tilsvarende indbetaling er ikke, eller beløbene er forskellige. Klik på saldoen for at se transaktionerne og finde den, der mangler sit modstykke.
:::

En [bankregel](/banking/bank-rules/) kan gøre det for dig. For eksempel: beskrivelsen indeholder `TRANSFER TO SAVINGS`, konto `Inter Account Transfers`.
