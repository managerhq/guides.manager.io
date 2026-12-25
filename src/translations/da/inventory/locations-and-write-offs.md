---
title: "Lokationer, overførsler og afskrivninger"
description: "Hold styr på lager flere steder, flyt varer mellem dem, og registrér varer, der er gået tabt, beskadiget eller brugt."
sourceHash: "83c1ffe0bb75"
---
## Lagerlokationer

Hvis du har varer liggende mere end ét sted, for eksempel på et lager og i en butik, på to lagre eller i en varebil, kan Manager holde styr på antallet til rådighed hvert sted.

### Opret lokationer

Gå til `Settings` → `Inventory Locations`. Der er altid én indbygget lokation, standardlokationen, som du kan omdøbe. Klik på `New Inventory Location` for at tilføje flere. Hver lokation har et `Name` og en valgfri `Code`.

Når du tilføjer dine første lokationer, ligger alt, hvad du allerede har, på standardlokationen. Tæl op, hvad der ligger hvor, og flyt det så med [lageroverførsler](#inventory-transfers).

Når du holder op med at bruge en lokation, redigerer du den og sætter flueben ved `Inactive`. Den forsvinder fra listerne, og dens historik bliver stående.

### Brug dem

Når du har mere end én lokation, spørger de dokumenter, der fysisk flytter varer, hvor:

| Dokument | Felt |
|---|---|
| Varemodtagelse | `To` |
| Følgeseddel | `From` |
| Salgsfaktura med `Also acts as delivery note` | `Inventory Location` |
| Købsfaktura med `Also acts as goods receipt` | `Inventory Location` |
| Indbetaling (i Manager: »Kvittering«), betaling eller udgiftsbilag med en lagervare | `Inventory Location` |
| Lagerafskrivning, produktionsordre | `Inventory Location` |

Hvis du lader feltet stå tomt, bruges standardlokationen.

### Se antal pr. lokation

- Klik på en vares `Qty on hand` på fanen `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Lokationer gælder kun for `Qty on hand`. Ejerskab og kostpris følges for varen som helhed: den gennemsnitlige kostpris er den samme, uanset hvor varen ligger.

## Lageroverførsler

En overførsel flytter varer fra én lokation til en anden. Den ændrer ikke, hvor meget du ejer, eller hvad det er værd, og den berører ikke dine konti.

Slå `Inventory Transfers` til med `Customize`. Klik på `New Inventory Transfer`.

| Felt | Hvad du indtaster |
|---|---|
| `Date` | Hvornår varerne blev flyttet |
| `Reference` | Valgfrit |
| `From` | Den lokation, de forlod |
| `To` | Den lokation, de kom til |
| Linjer | `Item`, `Qty` |

`Qty on hand` falder på den ene lokation og stiger på den anden. Det samlede antal er uændret.

En overførsel flytter det, der fysisk ligger der, uanset om du stadig ejer det eller allerede har faktureret det til en kunde.

## Lagerafskrivninger

En afskrivning fjerner varer, der er væk af en anden grund end et salg:

- beskadigede, for gamle eller stjålne varer,
- en manko, der er fundet ved en lageroptælling,
- varer, som virksomheden selv har brugt, eller som er givet væk som vareprøver.

Slå `Inventory Write-offs` til. Klik på `New Write-off`.

| Felt | Hvad du indtaster |
|---|---|
| `Date` | Hvornår tabet skete eller blev opdaget |
| `Reference` | Valgfrit |
| `Inventory Location` | Hvor varerne lå |
| `Description` | Hvorfor |
| Linjer | `Inventory Item`, `Qty` |
| `Account` | Den udgiftskonto, kostprisen bogføres på. Behold standardkontoen ved almindelige tab |
| `Tax Code` | Hvis dine momsregler kræver moms af varer, der er udtaget til eget brug |
| `Project`, `Division` | Hvis du bruger dem |

### Hvad den gør

`Qty on hand` og `Qty owned` falder. Varernes kostpris, til deres enhedsomkostning på den dato, flyttes ud af `Inventory on hand`.

Afskrivning af 3 enheder med en enhedsomkostning på 6.00:

| Konto | Debet | Kredit |
|---|--:|--:|
| Lagerafskrivninger | 18.00 | |
| Nuværende beholdning | | 18.00 |

### Vælg en anden konto

| Situation | Konto |
|---|---|
| Vareprøver, der er givet væk | En udgiftskonto for markedsføring |
| Varer brugt på kontoret | Den relevante udgiftskonto |
| Varer, der er blevet til udstyr i virksomheden | `Fixed assets, at cost`, derefter aktivet |
| Varer, som ejeren har taget ud | `Capital Accounts` → ejeren, som hævninger |

## Varer, du finder: opskrivning

Nogle gange har du mere, end dine registreringer siger: en optælling finder ekstra enheder, en leverandør har leveret mere, end der blev faktureret, eller varer, du har afskrevet, dukker op igen. Der er ingen fane til opskrivning. Brug en postering.

1. `Journal Entries` → `New Journal Entry`.
2. Sæt flueben ved `Column` → `Item` og `Column` → `Qty`.
3. Vælg lagervaren på den første linje. Kontoen bliver `Inventory on hand`. Indtast det fundne `Qty` og, som `Debit`, værdien af disse enheder.
4. Kreditér på den anden linje det samme beløb på den konto, du bruger til lagerreguleringer. Den konto, dine afskrivninger bogføres på, er det sædvanlige valg, så gevinster og tab fra optællinger udligner hinanden ét sted.

Manager beregner ikke værdien for dig. Du vælger den:

| Situation | Værdi, du bruger |
|---|---|
| Ekstra enheder fundet ved en optælling | Antal × varens aktuelle `Average cost`. Gennemsnittet er uændret |
| Tidligere afskrevne varer, der er dukket op | Beløbet fra den oprindelige afskrivning, så den tilbageføres præcist |
| En vare, der ikke er købt i lang tid | Antal × en aktuel leverandørpris, hvis dine regnskabsregler tillader det |

Opskrivning af 2 lamper til en gennemsnitlig kostpris på 196.06:

| Konto | Debet | Kredit |
|---|--:|--:|
| Nuværende beholdning (Bordlampe, Antal 2) | 392.12 | |
| Lagerafskrivninger | | 392.12 |

Én postering kan opskrive flere varer: tilføj en debetlinje for hver vare og én kreditlinje for totalen.

## Lageroptællinger

Tæl dit lager op jævnligt: mindst ved årets udgang.

1. Tilføj kolonnen `Qty on hand` til listen `Inventory Items`, og klik på `Copy to clipboard` for at indsætte den i et regneark som optællingsliste.
2. Tæl op.
3. For hver vare, hvor det optalte antal er **lavere** end Managers tal, indtaster du en afskrivning på forskellen.
4. For hver vare, hvor det optalte antal er **højere**, finder du først ud af hvorfor. Som regel er et køb eller en varemodtagelse ikke blevet indtastet, eller et salg er indtastet to gange. Ret det. Hvis du ikke finder nogen årsag, opskriver du overskuddet. Se [Varer, du finder: opskrivning](#stock-you-find-writing-on).
5. Kør `Inventory Cost Correction`.

Hvis du vil indtaste mange afskrivningslinjer på én gang, kan du bruge `Batch Create`. Se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).
