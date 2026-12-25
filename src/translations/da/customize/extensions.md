---
title: "Udvidelser"
description: "Tilføjelser, der sætter dit lands moms og skatter op, opbygger en kontoplan, leverer dokumenttemaer og meget mere."
sourceHash: "388f8d754fd8"
---
Udvidelser tilføjer ting til Manager, som ikke er indbygget for alle: landespecifikke momsopsætninger og angivelser, færdige kontoplaner, dokumentdesign og værktøjer til bestemte opgaver.

## Find og åbn en udvidelse

Klik på `Extensions` på den øverste bjælke. Oversigten viser, hvad der er tilgængeligt, grupperet efter region og tilpasset dit sprog.

Du finder blandt andet:

| Type | Eksempler |
|---|---|
| Opsætningsværktøjer | Et værktøj til at opbygge en kontoplan; et værktøj, der kopierer opsætningen fra én virksomhed til en anden |
| Udseende | Dokumenttemaer |
| Landepakker | Momskoder, momsangivelser og lønhjælpere til bestemte lande, blandt andet Australien, Storbritannien, Irland, New Zealand, Nederlandene, Sydafrika, De Forenede Arabiske Emirater, Saudi-Arabien, Bahrain, Oman og Ghana |
| Fællesskab | Udvidelser skrevet af andre brugere |

Klik på en udvidelse for at åbne den. Den åbnes i et panel ved siden af dit arbejde.

::: tip Start her, når du sætter op
Hvis der findes en pakke til dit land, så kør den, før du opretter momskoder i hånden. Det sparer tid, og rapportkategorierne bliver rigtige.
:::

## Hvad en udvidelse kan gøre

En udvidelse er en lille webside, der arbejder med din virksomheds data gennem Managers programmeringsgrænseflade. Den handler som **dig**: den kan kun se og ændre det, som din egen bruger har lov til. Den kan ikke give sig selv mere adgang.

Det betyder også, at en udvidelse kan ændre dine data. Lav en [backup](/admin/backup/), før du kører en udvidelse, der foretager ændringer.

## Brugerdefinerede knapper

En brugerdefineret knap anbringer en udvidelse på en bestemt skærm, så den kun er ét klik væk, dér hvor du har brug for den.

Gå til `Settings` → `Custom Buttons`, og klik på `New Custom Button`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Name` | Teksten på knappen |
| Kilde | Enten en ekstern webadresse, der begynder med https, eller selve sidens HTML |
| `Placement` | Den skærm, knappen vises på, for eksempel visningen af en salgsfaktura |

## Skriv din egen

Hvis du kan skrive en webside, kan du skrive en udvidelse. Den taler med Manager gennem den samme grænseflade, som er beskrevet i [API'et](/admin/api/). Dokumentation for udviklere findes på [www.manager.io](https://www.manager.io/extend/).

## Ældre scriptudvidelser

Virksomheder, der brugte den tidligere type udvidelse, finder dem under `Settings` → `Obsolete Features`. De er bevaret, så gamle filer bliver ved med at virke, og bør ikke bruges til noget nyt.
