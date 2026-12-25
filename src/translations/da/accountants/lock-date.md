---
title: "Låsedato"
description: "Forhindr, at transaktioner i en afsluttet periode bliver tilføjet, ændret eller slettet."
sourceHash: "39a4e0c0ca23"
---
Fordi Manager beregner sine rapporter ud fra dine bilag, ændrer en rettelse i et gammelt bilag også gamle rapporter. Det er nyttigt, mens en periode er åben, og farligt, når den er rapporteret. Låsedatoen beskytter afsluttede perioder.

## Sæt den

1. Gå til `Settings` → `Lock Date`.
2. Sæt flueben i `Lock accounting periods`.
3. Indtast den sidste dag i den periode, du vil beskytte, i `Until`.
4. Klik på `Update`.

Der vises en hængelås øverst i virksomheden, så længe der er sat en låsedato. Hold musen over den for at se datoen. Klik på den for at gå direkte til formularen `Lock Date`.

## Hvad den blokerer

Transaktioner dateret **på eller før** låsedatoen kan ikke:

- oprettes,
- slettes eller
- redigeres på en måde, der ville ændre regnskabet.

Du kan stadig rette ting, der ikke påvirker tallene, såsom en beskrivelse, på en låst transaktion.

Den blokerer også:

- valutakurser og enhedsomkostninger for lagervarer, der er dateret i den låste periode,
- `Batch Delete` af låste transaktioner,
- importerede kontoudtogslinjer dateret på eller før låsedatoen, som springes over.

`Inventory Cost Correction` genberegner kun datoer efter låsedatoen.

## Hvornår du skal flytte den

| Hvornår | Sæt låsedatoen til |
|---|---|
| Du har indberettet moms for en periode | Den sidste dag i den periode |
| Din revisor har gjort årsregnskabet færdigt | Balancedagen |
| Du har afsluttet og kontrolleret en måned | Den sidste dag i den måned, hvis du vil have kontrol måned for måned |

## Ændring i en låst periode

Hvis du er nødt til at rette noget i en låst periode:

1. Gå til `Settings` → `Lock Date`, og flyt datoen tilbage, eller fjern fluebenet.
2. Foretag ændringen.
3. Sæt låsedatoen igen.

Mens låsen er slået fra, vises hængelåsen åben som en påmindelse om at slå den til igen.

Låsedatoen er en sikring mod uheld, ikke en sikkerhedsbarriere: enhver, der kan åbne indstillingen `Lock Date`, kan ændre den. På server- og cloududgaverne bør du kun give den rettighed til dem, der skal have den. Se [Brugere og rettigheder](/admin/users-and-permissions/).

::: warning Tænk dig om, før du låser op
Er periodens tal allerede sendt til skattemyndighederne, en bank eller aktionærerne, betyder en ændring, at bøgerne ikke længere stemmer med det, der blev rapporteret. Ofte er det bedre at foretage rettelsen i den aktuelle periode og notere hvorfor.
:::
