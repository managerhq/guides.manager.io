---
title: "De antal, Manager holder styr på"
navTitle: "Antalstyper"
description: "Antal til rådighed, Antal i besiddelse, Antal for levering, Antal for modtagelse, Antal reserveret og resten. Hvad hvert af dem betyder, hvad der ændrer det, og en simulator, hvor du kan prøve det."
sourceHash: "7a78d14c9cc2"
---
De fleste lagersystemer har ét tal pr. vare: hvor mange der er. Manager har flere, fordi der er mere end ét ærligt svar på spørgsmålet »hvor mange har vi?«.

Forestil dig, at du i går fakturerede en kunde for 10 stole, og at stolene stadig står på dit lager og venter på kureren. Hvor mange stole har du? Der står ti. Ingen af dem er dine. Manager viser begge dele.

## To spørgsmål

**Hvem ejer det?** Ejerskabet skifter med **fakturaer**. En købsfaktura gør varerne til dine. En salgsfaktura gør dem til kundens. Det er ejerskabet, dine konti interesserer sig for: lagerværdien i din balance er værdien af det, du ejer.

**Hvor er det?** Placeringen skifter med **varemodtagelser og følgesedler**. En varemodtagelse lægger varer på din hylde. En følgeseddel tager dem ned igen. Disse dokumenter indeholder ingen beløb og berører aldrig dine konti.

Afstanden mellem de to spørgsmål giver to tal mere: varer, du ejer, som ikke er ankommet, og varer på din hylde, som ikke længere er dine.

## Antalskolonnerne

Klik på `Edit columns` på fanen `Inventory Items` for at vise dem.

| Kolonne | Betydning | Hvordan det beregnes |
|---|---|---|
| `Qty on hand` | Fysisk i din besiddelse | Modtagne varer minus leverede varer |
| `Qty to receive` | Du er blevet faktureret, men varerne er ikke ankommet | Købsfakturaer minus varemodtagelser |
| `Qty to deliver` | Du har faktureret, men har ikke udleveret varerne | Salgsfakturaer minus følgesedler |
| `Qty owned` | Det, der tilhører dig | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Lovet på salgsordrer, der endnu ikke er faktureret eller leveret | Fra salgsordrer |
| `Qty available` | Det, du stadig kan love en ny kunde | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | På indkøbsordrer, der endnu ikke er faktureret eller modtaget | Fra indkøbsordrer |
| `Qty to be available` | Det, du kan sælge, når alt, hvad der er på vej, er ankommet | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Den lagerbeholdning, du gerne vil have | Genbestillingspunktet, der er angivet på varen |
| `Qty to order` | Hvor mange du skal købe for at komme tilbage på det ønskede niveau | `Qty desired` − `Qty to be available`, når det er mere end nul |

Den, du skal huske:

**Antal i besiddelse = Antal til rådighed + Antal for modtagelse − Antal for levering**

## Prøv det

Registrér dokumenter for én vare, og hold øje med tallene.

Eksemplet begynder med de fire dokumenter og de fire antal, der betyder mest. Klik på en købsfaktura, en varemodtagelse, en salgsfaktura og en følgeseddel, og prøv dem så i en anden rækkefølge: lever, før du fakturerer, eller fakturér, før varerne ankommer.

Når det står klart, kan du bruge knappen »+ Tilføj« øverst i eksemplet til at hente fakturaer, der flytter varer i ét trin, derefter ordrer og til sidst genbestilling.

<div data-widget="inventory-qty"></div>

## Hvad hvert dokument ændrer

`q` er antallet på linjen. En streg betyder ingen ændring.

| Dokument | I besiddelse | Til rådighed | For modtagelse | For levering | Reserveret | På ordre |
|---|---|---|---|---|---|---|
| Indkøbsordre | – | – | – | – | – | +q |
| Købsfaktura | +q | – | +q | – | – | −q, hvis den er knyttet til ordren |
| Købsfaktura med `Also acts as goods receipt` | +q | +q | – | – | – | −q, hvis den er tilknyttet |
| Varemodtagelse | – | +q | −q | – | – | −q, hvis den er tilknyttet og endnu ikke faktureret |
| Debetnota (returnering til leverandør) | −q | – | −q | – | – | – |
| Debetnota med `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Salgsordre | – | – | – | – | +q | – |
| Salgsfaktura | −q | – | – | +q | −q, hvis den er knyttet til ordren | – |
| Salgsfaktura med `Also acts as delivery note` | −q | −q | – | – | −q, hvis den er tilknyttet | – |
| Følgeseddel | – | −q | – | −q | −q, hvis den er tilknyttet og endnu ikke faktureret | – |
| Kreditnota (returnering fra kunde) | +q | – | – | −q | – | – |
| Kreditnota med `Also acts as delivery note` | +q | +q | – | – | – | – |
| Indbetaling (i Manager: »Kvittering«) med varen på en linje (kontantsalg) | −q | −q | – | – | – | – |
| Betaling eller udgiftsbilag med varen (kontantkøb) | +q | +q | – | – | – | – |
| Lagerafskrivning | −q | −q | – | – | – | – |
| Lageroverførsel | – | −q på én lokation, +q på en anden | – | – | – | – |
| Produktionsordre | Færdig vare +, materialer − | Det samme | – | – | – | – |

Kontantsalg og kontantkøb flytter varerne med det samme: der er ikke noget trin »for levering«, når kunden går ud ad døren med varerne.

### Hvordan ordrer frigives

En ordrelinje holder op med at tælle som reserveret eller på ordre, så snart den **enten** er faktureret **eller** leveret, alt efter hvad der sker først. Fra da af følges antallet i `Qty to deliver` eller `Qty to receive`, eller det er simpelthen væk.

For at det virker, skal fakturaen eller følgesedlen være knyttet til ordren. Det er den, når du opretter den med `Copy to` fra ordren eller vælger ordren i dens formular.

## Afkrydsningsfeltet, der afgør alt

På en salgsfaktura: `Also acts as delivery note`.
På en købsfaktura: `Also acts as goods receipt`.

| | Flueben sat | Flueben ikke sat |
|---|---|---|
| Salgsfaktura | Varerne går ud af `Qty on hand` nu | Varerne bliver stående til rådighed og vises i `Qty to deliver`, indtil du indtaster en følgeseddel |
| Købsfaktura | Varerne lægges til `Qty on hand` nu | Varerne vises i `Qty to receive`, indtil du indtaster en varemodtagelse |

Det er et valg på hvert dokument, ikke en indstilling for virksomheden eller varen. Manager ser ikke på, om fanerne `Delivery Notes` eller `Goods Receipts` er slået til. Det er de to faner, hvor du indtaster følgesedler og varemodtagelser.

::: warning Den mest almindelige lagerfejl
Hvis du aldrig sætter fluebenet og aldrig indtaster følgesedler eller varemodtagelser, bliver `Qty on hand` stående, hvor det begyndte, mens `Qty to deliver` og `Qty to receive` vokser uden grænse. `Qty owned` er stadig rigtigt.

Beslut, hvordan du arbejder, og angiv det så i `Form Defaults`:

- **Varerne flytter sig med fakturaen:** sæt begge flueben i `Form Defaults` for salgsfakturaer og købsfakturaer.
- **Varerne flytter sig særskilt:** lad felterne stå uden flueben, og brug fanerne `Delivery Notes` og `Goods Receipts`.
:::

## Gennemregnet eksempel

Du sælger stole. Intet på lager.

| Trin | Dokument | Til rådighed | For modtagelse | For levering | I besiddelse | Reserveret | På ordre |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Indkøbsordre på 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Købsfaktura på 20, knyttet til ordren | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Varemodtagelse på 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Salgsordre på 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Salgsfaktura på 8, knyttet til ordren | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Følgeseddel på 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Efter trin 4 er `Qty available` 12: tyve på hylden, otte lovet væk. Efter trin 5 er det stadig 12: tyve på hylden, otte tilhører en kunde.

## Se, hvad der ligger bag

Hvert antal er et link.

| Klik på | For at se |
|---|---|
| `Qty on hand` | Antallet på hver lagerlokation, derefter transaktionerne |
| `Qty owned` | Alle transaktioner for varen med løbende saldo |
| `Qty to deliver` | Hvilke kunder der venter |
| `Qty to receive` | Hvilke leverandører der mangler at levere |
| `Qty reserved` | Salgsordrerne |
| `Qty on order` | Indkøbsordrerne |

## Genbestilling

Sæt flueben ved `Reorder point` på en vare, og indtast `Qty desired`. Tilføj kolonnen `Qty to order` til listen. Sortér efter den, og du har en indkøbsliste, der allerede tager højde for varer, der er på vej, og varer, der allerede er lovet væk.

## Negativt »Antal til rådighed«

Manager lader `Qty on hand` gå under nul og viser det med rødt. Det betyder, at der ifølge det, du har indtastet, er gået mere ud, end der er kommet ind. Sædvanlige årsager: en varemodtagelse, der ikke er indtastet, et køb, der er indtastet efter salget, eller en købsfaktura uden `Also acts as goods receipt`. Se [Lagerproblemer](/inventory/troubleshooting/).
