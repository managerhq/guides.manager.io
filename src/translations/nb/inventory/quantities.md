---
title: "Antallene Manager holder rede på"
navTitle: "Antallstyper"
description: "«Tilgjengelig antall», «Eid mengde», «Antall til levering», «Antall å motta», «Antall reservert» og resten. Hva hvert av dem betyr, hva som endrer dem, og en simulator der du kan prøve selv."
sourceHash: "7a78d14c9cc2"
---
De fleste lagersystemer har ett tall per vare: hvor mange som finnes. Manager har flere, fordi «hvor mange har vi?» har mer enn ett ærlig svar.

Tenk deg at du fakturerte en kunde for 10 stoler i går, og at stolene fortsatt står på lageret ditt og venter på budbilen. Hvor mange stoler har du? Ti står der. Ingen av dem er dine. Manager viser begge deler.

## To spørsmål

**Hvem eier varen?** Eierskapet endres med **fakturaer**. En kjøpsfaktura (Manager kaller den «Transport faktura») gjør varene til dine. En salgsfaktura gjør dem til kundens. Det er eierskapet regnskapet ditt bryr seg om: lagerverdien i balansen er verdien av det du eier.

**Hvor er varen?** Stedet endres med **varemottak og pakksedler**. Et varemottak setter varene på hyllen din. En pakkseddel tar dem ned. Disse dokumentene inneholder ingen beløp og berører aldri regnskapskontoene dine.

Avstanden mellom de to spørsmålene gir to tall til: varer du eier, men som ikke har kommet, og varer på hyllen din som ikke lenger er dine.

## Antallskolonnene

Klikk på `Edit columns` på fanen `Inventory Items` for å vise dem.

| Kolonne | Betydning | Hvordan det regnes ut |
|---|---|---|
| `Qty on hand` | Fysisk i din besittelse | Mottatte varer minus leverte varer |
| `Qty to receive` | Du er fakturert, men varene har ikke kommet | Kjøpsfakturaer minus varemottak |
| `Qty to deliver` | Du har fakturert, men har ikke levert varene | Salgsfakturaer minus pakksedler |
| `Qty owned` | Det som tilhører deg | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Lovet bort på salgsordrer som ennå ikke er fakturert eller levert | Fra salgsordrer |
| `Qty available` | Det du fortsatt kan love en ny kunde | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | På innkjøpsordrer som ennå ikke er fakturert eller mottatt | Fra innkjøpsordrer |
| `Qty to be available` | Det du kan selge når alt som er på vei, har kommet | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Lagernivået du vil holde | Gjenbestillingspunktet som er satt på varen |
| `Qty to order` | Hvor mange du må kjøpe for å komme tilbake til ønsket nivå | `Qty desired` − `Qty to be available`, når det er mer enn null |

Den du bør huske:

**Eid mengde = Tilgjengelig antall + Antall å motta − Antall til levering**

## Prøv selv

Registrer dokumenter for én vare og følg med på tallene.

Eksempelet starter med de fire dokumentene og de fire antallene som betyr mest. Klikk på en kjøpsfaktura, et varemottak, en salgsfaktura og en pakkseddel, og prøv dem deretter i en annen rekkefølge: lever før du fakturerer, eller fakturer før varene kommer.

Når det er klart, bruker du knappen «+ Legg til» øverst i eksempelet for å ta inn fakturaer som flytter varer i ett trinn, deretter ordrer og til slutt gjenbestilling.

<div data-widget="inventory-qty"></div>

## Hva hvert dokument endrer

`q` er antallet på linjen. En strek betyr ingen endring.

| Dokument | Eid | Fysisk på lager | Å motta | Til levering | Reservert | På ordre |
|---|---|---|---|---|---|---|
| Innkjøpsordre | – | – | – | – | – | +q |
| Kjøpsfaktura | +q | – | +q | – | – | −q hvis koblet til ordren |
| Kjøpsfaktura med `Also acts as goods receipt` | +q | +q | – | – | – | −q hvis koblet |
| Varemottak | – | +q | −q | – | – | −q hvis koblet og ennå ikke fakturert |
| Debetnota (retur til leverandør) | −q | – | −q | – | – | – |
| Debetnota med `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Salgsordre | – | – | – | – | +q | – |
| Salgsfaktura | −q | – | – | +q | −q hvis koblet til ordren | – |
| Salgsfaktura med `Also acts as delivery note` | −q | −q | – | – | −q hvis koblet | – |
| Pakkseddel | – | −q | – | −q | −q hvis koblet og ennå ikke fakturert | – |
| Kreditnota (retur fra kunde) | +q | – | – | −q | – | – |
| Kreditnota med `Also acts as delivery note` | +q | +q | – | – | – | – |
| Innbetaling (i Manager kalt «Kvittering») med varen på en linje (kontantsalg) | −q | −q | – | – | – | – |
| Betaling eller utlegg med varen (kontantkjøp) | +q | +q | – | – | – | – |
| Lageravskrivning | −q | −q | – | – | – | – |
| Lageroverføring | – | −q på ett lagersted, +q på et annet | – | – | – | – |
| Produksjonsordre | Ferdig vare +, materialer − | Det samme | – | – | – | – |

Kontantsalg og kontantkjøp flytter varene med en gang: det finnes ikke noe «til levering»-trinn når kunden går ut med varene.

### Hvordan ordrer frigis

En ordrelinje slutter å telle som reservert, eller som på ordre, så snart den **enten** er fakturert **eller** levert, avhengig av hva som skjer først. Fra da av følges antallet i `Qty to deliver` eller `Qty to receive`, eller det er rett og slett borte.

For at dette skal virke, må fakturaen eller pakkseddelen være koblet til ordren. Det er den når du oppretter den med `Copy to` fra ordren, eller velger ordren i skjemaet.

## Avkrysningsboksen som avgjør alt

På en salgsfaktura: `Also acts as delivery note`.
På en kjøpsfaktura: `Also acts as goods receipt`.

| | Krysset av | Ikke krysset av |
|---|---|---|
| Salgsfaktura | Varene går ut av `Qty on hand` nå | Varene blir stående på lager og vises i `Qty to deliver` til du legger inn en pakkseddel |
| Kjøpsfaktura | Varene legges til `Qty on hand` nå | Varene vises i `Qty to receive` til du legger inn et varemottak |

Dette er et valg på hvert dokument, ikke en innstilling for bedriften eller varen. Manager ser ikke på om fanene `Delivery Notes` eller `Goods Receipts` er slått på.

::: warning Den vanligste lagerfeilen
Hvis du aldri krysser av i boksen og aldri legger inn pakksedler eller varemottak, blir `Qty on hand` stående der det startet, mens `Qty to deliver` og `Qty to receive` vokser uten grense. `Qty owned` er fortsatt riktig.

Bestem deg for hvordan du arbeider, og angi det deretter i `Form Defaults`:

- **Varene følger fakturaen:** kryss av i begge boksene i `Form Defaults` for salgsfakturaer og kjøpsfakturaer.
- **Varene flyttes for seg:** la boksene stå uten kryss, og bruk fanene `Delivery Notes` og `Goods Receipts`.
:::

## Gjennomgått eksempel

Du selger stoler. Ingenting på lager.

| Trinn | Dokument | Fysisk på lager | Å motta | Til levering | Eid | Reservert | På ordre |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Innkjøpsordre på 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Kjøpsfaktura på 20, koblet til ordren | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Varemottak på 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Salgsordre på 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Salgsfaktura på 8, koblet til ordren | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Pakkseddel på 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Etter trinn 4 er `Qty available` 12: tjue på hyllen, åtte lovet bort. Etter trinn 5 er det fortsatt 12: tjue på hyllen, åtte som tilhører en kunde.

## Se detaljene

Hvert antall er en lenke.

| Klikk på | For å se |
|---|---|
| `Qty on hand` | Antallet på hvert lagersted, og deretter transaksjonene |
| `Qty owned` | Alle transaksjoner for varen, med løpende total |
| `Qty to deliver` | Hvilke kunder som venter |
| `Qty to receive` | Hvilke leverandører som ennå ikke har levert |
| `Qty reserved` | Salgsordrene |
| `Qty on order` | Innkjøpsordrene |

## Gjenbestilling

Kryss av for `Reorder point` på en vare og legg inn `Qty desired`. Legg til kolonnen `Qty to order` i listen. Sorter etter den, så har du en handleliste som allerede tar hensyn til varer som er på vei, og varer som allerede er lovet bort.

## Negativt «Tilgjengelig antall»

Manager lar `Qty on hand` gå under null og viser det i rødt. Det betyr at mer har gått ut enn det som har kommet inn, ifølge det du har lagt inn. Vanlige årsaker: et varemottak som ikke er lagt inn, et kjøp som er lagt inn etter salget, eller en kjøpsfaktura uten `Also acts as goods receipt`. Se [Lagerproblemer](/inventory/troubleshooting/).
