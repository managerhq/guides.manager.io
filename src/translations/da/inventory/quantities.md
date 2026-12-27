---
title: "De antal, Manager holder styr på"
navTitle: "Antalstyper"
description: "Antal til rådighed, Antal i besiddelse, Antal for levering, Antal til faktura, Antal for modtagelse, Antal reserveret og resten. Hvad hvert af dem betyder, hvad der ændrer det, og en simulator, hvor du kan prøve det."
sourceHash: "41f0388ef16c"
---
De fleste lagersystemer har ét tal pr. vare: hvor mange der er. Manager har flere, fordi der er mere end ét ærligt svar på spørgsmålet »hvor mange har vi?«.

Forestil dig, at du i går fakturerede en kunde for 10 stole, og at stolene stadig står på dit lager og venter på kureren. Hvor mange stole har du? Der står ti. Ingen af dem er dine. Manager viser begge dele.

## To spørgsmål

**Hvem ejer det?** Ejerskabet skifter med **fakturaer**. En købsfaktura gør varerne til dine. En salgsfaktura gør dem til kundens. Det er ejerskabet, dine konti interesserer sig for: lagerværdien i din balance er værdien af det, du ejer.

**Hvor er det?** Placeringen skifter med **varemodtagelser og følgesedler**. En varemodtagelse lægger varer på din hylde. En følgeseddel tager dem ned igen. Disse dokumenter indeholder ingen beløb og berører aldrig dine konti.

Afstanden mellem de to spørgsmål giver to tal mere: varer, du ejer, som ikke er ankommet, og varer på din hylde, som ikke længere er dine.

Afstanden kan også gå den anden vej, når varerne flytter sig før fakturaen: varer på din hylde, som endnu ikke er dine, og varer, der er gået ud, men stadig er dine. Det giver to mere.

## Antalskolonnerne

Klik på `Edit columns` på fanen `Inventory Items` for at vise dem.

| Kolonne | Betydning | Hvordan det beregnes |
|---|---|---|
| `Qty on hand` | Fysisk i din besiddelse | Modtagne varer minus leverede varer |
| `Qty to receive` | Du er blevet faktureret, men varerne er ikke ankommet | Købsfakturaer minus varemodtagelser |
| `Qty awaiting invoice` | Varerne er ankommet, men leverandøren har ikke faktureret dig | Varemodtagelser minus købsfakturaer |
| `Qty to deliver` | Du har faktureret, men har ikke udleveret varerne | Salgsfakturaer minus følgesedler |
| `Qty to invoice` | Du har udleveret varerne, men har ikke faktureret | Følgesedler minus salgsfakturaer |
| `Qty owned` | Det, der tilhører dig | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Lovet på salgsordrer, der endnu ikke er faktureret eller leveret | Fra salgsordrer |
| `Qty available` | Det, du stadig kan love en ny kunde | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | På indkøbsordrer, der endnu ikke er faktureret eller modtaget | Fra indkøbsordrer |
| `Qty to be available` | Det, du kan sælge, når alt, hvad der er på vej, er ankommet | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Den lagerbeholdning, du gerne vil have | Genbestillingspunktet, der er angivet på varen |
| `Qty to order` | Hvor mange du skal købe for at komme tilbage på det ønskede niveau | `Qty desired` − `Qty to be available`, når det er mere end nul |

`Qty to deliver` og `Qty to invoice` er to sider af én saldo, der føres for hver kunde: salgsfakturaer minus følgesedler. Når en kunde er blevet faktureret for mere, end du har leveret, er forskellen `Qty to deliver`. Når du har leveret mere, end du har faktureret, er den `Qty to invoice`. En kunde har aldrig begge dele for den samme vare.

`Qty to receive` og `Qty awaiting invoice` fungerer på samme måde for hver leverandør.

Fordi saldoen føres for hver kunde og hver leverandør, udligner den ene ikke den anden. Hvis du skylder én kunde 10 stole og har leveret 4 stole til en anden uden at fakturere, viser varen `Qty to deliver` 10 og `Qty to invoice` 4.

Den, du skal huske, når fakturaen altid kommer først:

**Antal i besiddelse = Antal til rådighed + Antal for modtagelse − Antal for levering**

Den fulde udgave, når varerne også flytter sig før fakturaen:

**Antal i besiddelse = Antal til rådighed + Antal for modtagelse − Antal afventer faktura − Antal for levering + Antal til faktura**

## Prøv det

Registrér dokumenter for én vare, og hold øje med tallene.

Eksemplet begynder med de fire dokumenter og de fire antal, der betyder mest. Klik på en købsfaktura, en varemodtagelse, en salgsfaktura og en følgeseddel, og prøv dem så i en anden rækkefølge: lever, før du fakturerer, eller modtag varer, før leverandøren fakturerer dig. `Qty to invoice` og `Qty awaiting invoice` kommer frem i eksemplet, første gang du får brug for dem.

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

### Når varerne flytter sig før fakturaen

Tabellen ovenfor forudsætter, at fakturaen kommer først. Når varerne flytter sig først, er det det andet antal i parret, der ændrer sig:

| Dokument | Hvad der ændrer sig |
|---|---|
| Følgeseddel for varer, der endnu ikke er faktureret | `Qty to invoice` +q, og `Qty to deliver` ændrer sig ikke |
| Salgsfaktura for varer, der allerede er leveret | `Qty to invoice` −q, og `Qty to deliver` ændrer sig ikke |
| Varemodtagelse for varer, der endnu ikke er faktureret | `Qty awaiting invoice` +q, og `Qty to receive` ændrer sig ikke |
| Købsfaktura for varer, der allerede er modtaget | `Qty awaiting invoice` −q, og `Qty to receive` ændrer sig ikke |

I besiddelse og til rådighed ændrer sig som i tabellen ovenfor.

Manager afstemmer fakturaer og varebevægelser pr. kunde og vare eller pr. leverandør og vare, ikke dokument for dokument. Salgsfakturaen behøver ikke at nævne følgesedlen, og ingen af dem behøver at være knyttet til en salgsordre.

Et dokument kan gøre lidt af hvert. Hvis en kunde er blevet faktureret for 6 stole, der stadig står hos dig, og du leverer 10, falder `Qty to deliver` med 6, og `Qty to invoice` stiger med 4.

### Hvordan ordrer frigives

En ordrelinje holder op med at tælle som reserveret eller på ordre, så snart den **enten** er faktureret **eller** leveret, alt efter hvad der sker først. Fra da af følges antallet for kunden eller leverandøren, ikke for ordren, eller det er simpelthen væk:

| Hvad der skete først | Hvor antallet havner |
|---|---|
| Salgsfaktura | `Qty to deliver`, indtil du leverer |
| Følgeseddel | `Qty to invoice`, indtil du fakturerer |
| Købsfaktura | `Qty to receive`, indtil varerne ankommer |
| Varemodtagelse | `Qty awaiting invoice`, indtil leverandøren fakturerer dig |

Derfor er den ene af de to nok til at afslutte ordren. Uanset hvilken halvdel der mangler, er der et antal, som bliver ved med at minde dig om den.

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

Det samme salg, hvor varerne går ud først. Trin 1 til 4 er som ovenfor.

| Trin | Dokument | Til rådighed | For levering | Til faktura | I besiddelse | Reserveret |
|---|---|--:|--:|--:|--:|--:|
| 4 | Salgsordre på 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Følgeseddel på 8, knyttet til ordren | 12 | 0 | 8 | 20 | 0 |
| 6 | Salgsfaktura på 8 | 12 | 0 | 0 | 12 | 0 |

Efter trin 5 er stolene gået ud, ordren reserverer ikke længere noget, og du ejer stadig 20: de otte i `Qty to invoice` er dine, indtil du fakturerer dem.

## Se, hvad der ligger bag

Hvert antal er et link.

| Klik på | For at se |
|---|---|
| `Qty on hand` | Antallet på hver lagerlokation, derefter transaktionerne |
| `Qty owned` | Alle transaktioner for varen med løbende saldo |
| `Qty to deliver` | Hvilke kunder der venter |
| `Qty to invoice` | Hvilke kunder der har varer, du ikke har faktureret |
| `Qty to receive` | Hvilke leverandører der mangler at levere |
| `Qty awaiting invoice` | Hvilke leverandører der mangler at fakturere dig |
| `Qty reserved` | Salgsordrerne |
| `Qty on order` | Indkøbsordrerne |

## Genbestilling

Sæt flueben ved `Reorder point` på en vare, og indtast `Qty desired`. Tilføj kolonnen `Qty to order` til listen. Sortér efter den, og du har en indkøbsliste, der allerede tager højde for varer, der er på vej, og varer, der allerede er lovet væk.

## Hvorfor det fungerer sådan

Der er tre valg i Managers måde at tælle på, som det er værd at kende begrundelsen for.

### En ordre behøver kun det ene af de to

Det kan se ud, som om en ordre burde stå åben, indtil den både er faktureret og leveret. Manager slipper den efter det første af de to af disse grunde:

- **Ikke alle bruger begge dokumenter.** Hvis du sætter flueben ved `Also acts as delivery note` eller slet ikke holder styr på leveringer, ville en regel, der ventede på begge dele, lade alle ordrer stå åbne for evigt.
- **Kun ét dokument skal være knyttet til ordren.** Den anden halvdel findes ud fra kunde og vare, så den tælles med, selv om ingen har valgt ordren på den.
- **Intet går tabt.** Den halvdel, der mangler, bliver ikke glemt, den bliver flyttet: til `Qty to deliver` eller `Qty to invoice` ved et salg, til `Qty to receive` eller `Qty awaiting invoice` ved et køb. De tal bliver stående, indtil det andet dokument er indtastet.

En ordre svarer altså på ét spørgsmål: er der noget på den, som ingen har gjort noget ved endnu? Hvad du stadig skylder en kunde, eller hvad en kunde stadig skylder dig, er et spørgsmål om kunden, og det er dér, Manager besvarer det.

### Fakturaer og leveringer afstemmes pr. vare, ikke én for én

Ti stole af samme slags kan erstatte hinanden. Hvis du har leveret 10 til en kunde på tre ture og fakturerer dem på én gang sidst på måneden, er det ligegyldigt, hvilken fakturalinje der dækker hvilken tur: 10 leveret og 10 faktureret efterlader intet udestående.

Derfor behøver en salgsfaktura ikke at nævne sine følgesedler, og derfor fungerer samlet fakturering af mange små leveringer uden ekstra trin.

### Hver kunde og hver leverandør tælles for sig

Varer, du skylder én kunde, er ikke dækket af varer, du har leveret til en anden. Hvis de to blev lagt sammen, ville 10 stole, du stadig skylder én kunde, og 10, du har leveret uden faktura til en anden, se ud, som om der ikke var noget at gøre, selv om der er to ting at gøre. Det samme gælder for leverandører.

## Negativt »Antal til rådighed«

Manager lader `Qty on hand` gå under nul og viser det med rødt. Det betyder, at der ifølge det, du har indtastet, er gået mere ud, end der er kommet ind. Sædvanlige årsager: en varemodtagelse, der ikke er indtastet, et køb, der er indtastet efter salget, eller en købsfaktura uden `Also acts as goods receipt`. Se [Lagerproblemer](/inventory/troubleshooting/).
