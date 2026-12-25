---
title: "Anlægsaktiver og afskrivninger"
description: "Registrér udstyr, køretøjer og bygninger, fordel deres kostpris over de år, du bruger dem, og håndter salg eller skrotning."
sourceHash: "60f9b8881bfa"
---
Et anlægsaktiv er noget, virksomheden køber for at bruge det i flere år: et køretøj, en maskine, en computer, inventar, en bygning. Kostprisen er ikke en udgift i det år, du køber det. Den fordeles over aktivets brugstid. Den del, der udgiftsføres hvert år, kaldes **afskrivning**.

::: owner
Du køber en varebil til 20,000 og regner med at bruge den i fem år. Hvis alle 20,000 ramte årets resultat, ville dette år se elendigt ud og de næste fire alt for gode, selvom varebilen arbejdede lige hårdt i hvert af dem. Afskrivningen lægger en andel på hvert år.
:::

## De tre konti

| Konto | Type | Indeholder |
|---|---|---|
| `Fixed assets, at cost` | Aktiv | Hvad du har betalt for aktiverne |
| `Fixed assets, accumulated depreciation` | Aktiv (negativ) | Alle afskrivninger, der er foretaget indtil nu |
| `Fixed assets - depreciation` | Udgift | Periodens afskrivninger |

**Bogført værdi** = kostpris − akkumulerede afskrivninger. Det er den værdi, aktivet står til på balancen. Manager kalder den »Indre værdi«.

## 1. Opret aktivet

Slå `Fixed Assets` til under `Customize`. Klik på `New Fixed Asset`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Item code` | Valgfrit: et aktivnummer |
| `Item name` | For eksempel »Varebil, ABC-123« |
| `Description` | Valgfrit: serienummer, placering |
| `Depreciation rate` | Procent pr. år. Bruges af arbejdsarket til beregning af afskrivninger |
| `Division` | Hvis du bruger afdelinger |
| Samlekonti | Hvis du har oprettet dine egne, for kostpris og for akkumulerede afskrivninger |
| `Custom depreciation expense account` | Hvis afskrivningerne på dette aktiv skal bogføres på en anden udgiftskonto |

Der er ikke noget felt til kostprisen. Kostprisen kommer fra den transaktion, du købte aktivet med.

## 2. Registrér købet

På betalingen eller købsfakturaen for aktivet:

1. Vælg kontoen `Fixed assets, at cost` på linjen.
2. Vælg aktivet i feltet `Fixed asset`, som kommer frem.
3. Indtast beløbet.

| Konto | Debet | Kredit |
|---|--:|--:|
| Fast ejendom, anskaffelsessum (Varebil) | 20,000.00 | |
| Kontanter og lignende | | 20,000.00 |

Aktivets `Acquisition cost` vises nu på fanen `Fixed Assets`.

Når du opretter aktivet, bogføres der ikke noget på dine konti. Indtil du indtaster købet, står det på fanen `Fixed Assets` uden kostpris. Hvilket dokument du skal bruge, afhænger af, hvordan du betalte:

| Hvordan du købte det | Registrér |
|---|---|
| Betalt med det samme fra en bank- eller kassekonto | Betaling |
| På kredit hos en leverandør | [Købsfaktura](/purchases/purchase-invoices/) |
| Nogen betalte af egen lomme | [Udgiftsbilag](/purchases/expense-claims/) |
| Med et lån, der blev udbetalt direkte til sælgeren | [Postering](/accountants/journal-entries/): Debitér `Fixed assets, at cost` → aktivet, kreditér lånekontoen |

::: note Afdrag på lån er ikke en del af aktivet
Når et lån betaler for et aktiv, så opret først en gældskonto til lånet. Afdragene går til den lånekonto og renterne til en udgiftskonto. De ændrer ikke aktivets kostpris, afskrivninger eller bogførte værdi.
:::

Senere omkostninger, der forbedrer aktivet, for eksempel en ny motor, lægges til på samme måde. Reparationer og service er almindelige udgifter.

Hvis du allerede ejede aktivet, før du begyndte at bruge Manager, så indtast dets kostpris og afskrivningerne indtil da under `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Registrér afskrivninger

Manager afskriver ikke automatisk. Du indtaster selv afskrivningerne, typisk en gang om året eller en gang om måneden.

Slå `Depreciation Entries` til. Klik på `New Depreciation Entry`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Date` | Periodens sidste dag |
| `Reference`, `Description` | Valgfrit |
| Linjer | `Fixed asset` og `Amount` for hvert aktiv |

| Konto | Debet | Kredit |
|---|--:|--:|
| Aktiver - afskrivning | 4,000.00 | |
| Anlægsaktiver, akkumulerede afskrivninger (Varebil) | | 4,000.00 |

Manager lægger det, du indtaster, sammen. På fanen `Fixed Assets` kan du klikke på et aktivs tal under `Depreciation` for at se alle de afskrivninger, der er bogført på det.

::: example Lineær afskrivning, månedlig
En pakkemaskine koster 10,500 og skal holde i 10 år, det vil sige 120 måneder. Hver måned indtaster du 10,500 ÷ 120 = 87.50.
:::

### Lad Manager beregne dem

`Reports` → `Depreciation Calculation Worksheet` regner beløbene ud for dig.

1. Klik på `New Report`, og indtast perioden.
2. For hvert aktiv vises den afskrivning, rapporten beregner, den afskrivning, du allerede har indtastet for perioden, og forskellen.
3. Klik på `New Depreciation Entry` i rapporten. Manager udfylder en afskrivningspostering med forskellene, dateret periodens sidste dag. Kontrollér tallene, ret dem, der skal rettes, og klik på `Create`.

Arbejdsarket bruger **saldometoden**: I hver periode anvendes aktivets `Depreciation rate` på den bogførte værdi ved periodens begyndelse, i forhold til antallet af dage. Aktiver, der er købt i løbet af perioden, afskrives fra den dag, du købte dem.

To ting, du skal vide:

- **Arbejd i datorækkefølge.** Arbejdsarket går ud fra hvert aktivs bogførte værdi på periodens første dag. Hvis afskrivningen for en tidligere periode ikke er indtastet endnu, er den bogførte værdi for høj, og det er resultatet også. Indtast de tidligere perioder først.
- **Satsen gælder pr. 365 dage.** En dags afskrivning er årssatsen ÷ 365, så et skudår bliver en anelse højere end et almindeligt år.

### To metoder sammenlignet

| Metode | Årets afskrivning | Forløb |
|---|---|---|
| Lineær afskrivning | Kostpris × sats | Den samme hvert år, ned til nul |
| Saldometoden | Bogført værdi × sats | Størst i begyndelsen, mindre senere, aldrig helt nul |

<div data-widget="depreciation"></div>

Hvis du bruger lineær afskrivning eller en anden metode, som dine skatteregler foreskriver, så regn selv beløbene ud, og skriv dem i afskrivningsposteringen. Arbejdsarket er en hjælp, ikke et krav.

## Læs fanen Anlægsaktiver

| Kolonne | Betydning |
|---|---|
| `Acquisition cost` | Summen af, hvad du har betalt |
| `Depreciation` | Akkumulerede afskrivninger |
| `Book value` | Kostpris minus afskrivninger |
| `Status` | `Active` eller `Disposed` |

`Reports` → `Fixed Asset Summary` viser kostpris, afskrivninger og bogført værdi for en periode: et anlægskartotek.

## 4. Sælg eller skrot et aktiv

Når et aktiv bliver solgt, skrottet, mistet eller foræret væk, skal det tages ud af balancen. Ellers bliver kostpris og akkumulerede afskrivninger ved med at vokse med aktiver, du ikke længere har.

Gør det i denne rækkefølge:

1. **Bogfør afskrivninger** frem til afhændelsesdatoen, hvis det er din praksis.
2. **Hvis du har solgt det, så registrér salget først.** Indtast en indbetaling, som Manager kalder en kvittering (eller en salgsfaktura, hvis køberen betaler senere), dateret på afhændelsesdatoen eller før. Vælg kontoen `Fixed assets, at cost` på linjen og derefter aktivet, og indtast salgsprisen. Det nedsætter den værdi, aktivet står til i dit regnskab.
3. **Markér det som afhændet.** Redigér aktivet, sæt flueben i `Disposed fixed asset`, indtast `Date of disposal`, og klik på `Update`.

På afhændelsesdatoen fjerner Manager det, der er tilbage for aktivet på `Fixed assets, at cost` og på `Fixed assets, accumulated depreciation`, og lægger forskellen på udgiftskontoen `Fixed assets - loss on disposal`. Vil du bruge en anden konto, så vælg den i feltet `Account`, som kommer frem ved siden af datoen.

Fordi salgsprisen allerede er trukket fra aktivet, er det beløb, der ender på `Fixed assets - loss on disposal`, den bogførte værdi minus salgsprisen: dit tab ved salget. Hvis du solgte for mere end den bogførte værdi, er det en negativ udgift, altså en gevinst. Hvis du skrottede aktivet og ikke fik noget for det, er det hele den bogførte værdi.

::: example
Varebilen kostede 20,000 og har akkumulerede afskrivninger på 12,000, så dens bogførte værdi er 8,000. Du sælger den for 9,500.

Indbetalingen:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontanter og lignende | 9,500.00 | |
| Fast ejendom, anskaffelsessum (Varebil) | | 9,500.00 |

Afhændelsen, som Manager bogfører:

| Konto | Debet | Kredit |
|---|--:|--:|
| Anlægsaktiver, akkumulerede afskrivninger (Varebil) | 12,000.00 | |
| Fast ejendom, anskaffelsessum (Varebil) | | 10,500.00 |
| Aktiver - tab ved realisering | | 1,500.00 |

En kreditpostering på 1,500 på en udgiftskonto: en gevinst ved salget på 1,500.
:::

::: warning Registrér salget, før du sætter fluebenet
Et afhændet aktiv kan ikke længere vælges på nye transaktioner, og kun beløb, der er dateret på afhændelsesdatoen eller før, tages med i afhændelsen. Hvis du allerede har afhændet aktivet, kan du enten fjerne fluebenet, indtaste salget og sætte fluebenet igen, eller registrere indbetalingen direkte på `Fixed assets - loss on disposal`. Resultatet bliver det samme i begge tilfælde.
:::

`Reports` → `Fixed Asset Summary` viser hele forløbet for en periode. For hvert aktiv står køb under `Acquisition cost`, et salg registreret som beskrevet ovenfor under `Consideration received` og de beløb, der blev fjernet ved afhændelsen, under `Profit (loss)`. Et salg, der er registreret direkte på `Fixed assets - loss on disposal`, står ikke i denne rapport, fordi det ikke blev bogført på aktivet.

Et afhændet aktiv bliver stående på fanen `Fixed Assets` med status `Disposed`, og dets historik bevares.

## Afskrivning af hele kostprisen i det første år

Nogle skatteregler giver dig lov til at trække hele kostprisen for et aktiv fra i det år, du køber det. Opret alligevel aktivet, og registrér købet som beskrevet ovenfor. Indtast derefter en afskrivningspostering på hele kostprisen. Aktivet bliver stående i dit kartotek med en bogført værdi på nul, og det er netop meningen: Du ejer det stadig, og hvis du sælger det senere, er salgsprisen en gevinst.

Hvis sådanne regler kræver, at aktivet bliver i brug i et antal år, så hold styr på det med [brugerdefinerede felter](/customize/custom-fields/) på anlægsaktiver, for eksempel datoen for ibrugtagning, den anvendte metode og den dato, perioden udløber. Når felterne vises som kolonner, bliver fanen `Fixed Assets` til et kartotek, du kan tjekke, inden du afhænder noget.

## Småanskaffelser

De fleste virksomheder fastsætter en beløbsgrænse, under hvilken et køb bare er en udgift, selvom det holder i årevis: en hæftemaskine, en stol. Dine skatteregler fastsætter måske denne grænse for dig.
