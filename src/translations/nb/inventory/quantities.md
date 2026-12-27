---
title: "Antallene Manager holder rede på"
navTitle: "Antallstyper"
description: "«Tilgjengelig antall», «Eid mengde», «Antall til levering», «Antall til fakturering», «Antall å motta», «Antall reservert» og resten. Hva hvert av dem betyr, hva som endrer dem, og en simulator der du kan prøve selv."
sourceHash: "41f0388ef16c"
---
De fleste lagersystemer har ett tall per vare: hvor mange som finnes. Manager har flere, fordi «hvor mange har vi?» har mer enn ett ærlig svar.

Tenk deg at du fakturerte en kunde for 10 stoler i går, og at stolene fortsatt står på lageret ditt og venter på budbilen. Hvor mange stoler har du? Ti står der. Ingen av dem er dine. Manager viser begge deler.

## To spørsmål

**Hvem eier varen?** Eierskapet endres med **fakturaer**. En kjøpsfaktura (Manager kaller den «Transport faktura») gjør varene til dine. En salgsfaktura gjør dem til kundens. Det er eierskapet regnskapet ditt bryr seg om: lagerverdien i balansen er verdien av det du eier.

**Hvor er varen?** Stedet endres med **varemottak og pakksedler**. Et varemottak setter varene på hyllen din. En pakkseddel tar dem ned. Disse dokumentene inneholder ingen beløp og berører aldri regnskapskontoene dine.

Avstanden mellom de to spørsmålene gir to tall til: varer du eier, men som ikke har kommet, og varer på hyllen din som ikke lenger er dine.

Avstanden kan også gå den andre veien, når varene flyttes før fakturaen: varer på hyllen din som ikke er dine ennå, og varer som har gått ut, men fortsatt er dine. Det gir to tall til.

## Antallskolonnene

Klikk på `Edit columns` på fanen `Inventory Items` for å vise dem.

| Kolonne | Betydning | Hvordan det regnes ut |
|---|---|---|
| `Qty on hand` | Fysisk i din besittelse | Mottatte varer minus leverte varer |
| `Qty to receive` | Du er fakturert, men varene har ikke kommet | Kjøpsfakturaer minus varemottak |
| `Qty awaiting invoice` | Varene har kommet, men leverandøren har ikke fakturert deg | Varemottak minus kjøpsfakturaer |
| `Qty to deliver` | Du har fakturert, men har ikke levert varene | Salgsfakturaer minus pakksedler |
| `Qty to invoice` | Du har levert varene, men har ikke fakturert | Pakksedler minus salgsfakturaer |
| `Qty owned` | Det som tilhører deg | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Lovet bort på salgsordrer som ennå ikke er fakturert eller levert | Fra salgsordrer |
| `Qty available` | Det du fortsatt kan love en ny kunde | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | På innkjøpsordrer som ennå ikke er fakturert eller mottatt | Fra innkjøpsordrer |
| `Qty to be available` | Det du kan selge når alt som er på vei, har kommet | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Lagernivået du vil holde | Gjenbestillingspunktet som er satt på varen |
| `Qty to order` | Hvor mange du må kjøpe for å komme tilbake til ønsket nivå | `Qty desired` − `Qty to be available`, når det er mer enn null |

`Qty to deliver` og `Qty to invoice` er to sider av én saldo, som holdes for hver kunde: salgsfakturaer minus pakksedler. Når en kunde er fakturert for mer enn du har levert, er differansen `Qty to deliver`. Når du har levert mer enn du har fakturert, er den `Qty to invoice`. En kunde har aldri begge deler for samme vare.

`Qty to receive` og `Qty awaiting invoice` virker på samme måte for hver leverandør.

Fordi saldoen holdes for hver kunde og hver leverandør, opphever ikke den ene den andre. Hvis du skylder én kunde 10 stoler og har levert 4 stoler til en annen uten å fakturere, viser varen `Qty to deliver` 10 og `Qty to invoice` 4.

Den du bør huske, når fakturaen alltid kommer først:

**Eid mengde = Tilgjengelig antall + Antall å motta − Antall til levering**

Den fullstendige versjonen, for når varer også flyttes før fakturaen:

**Eid mengde = Tilgjengelig antall + Antall å motta − Antall som venter på faktura − Antall til levering + Antall til fakturering**

## Prøv selv

Registrer dokumenter for én vare og følg med på tallene.

Eksempelet starter med de fire dokumentene og de fire antallene som betyr mest. Klikk på en kjøpsfaktura, et varemottak, en salgsfaktura og en pakkseddel, og prøv dem deretter i en annen rekkefølge: lever før du fakturerer, eller motta varer før leverandøren fakturerer deg. `Qty to invoice` og `Qty awaiting invoice` dukker opp i eksempelet første gang du trenger dem.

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

### Når varene flyttes før fakturaen

Tabellen over forutsetter at fakturaen kommer først. Når varene flyttes først, er det det andre antallet i paret som endres:

| Dokument | Hva som endres |
|---|---|
| Pakkseddel for varer som ennå ikke er fakturert | `Qty to invoice` +q, og `Qty to deliver` endres ikke |
| Salgsfaktura for varer som allerede er levert | `Qty to invoice` −q, og `Qty to deliver` endres ikke |
| Varemottak for varer som ennå ikke er fakturert | `Qty awaiting invoice` +q, og `Qty to receive` endres ikke |
| Kjøpsfaktura for varer som allerede er mottatt | `Qty awaiting invoice` −q, og `Qty to receive` endres ikke |

Eid og fysisk på lager endres som i tabellen over.

Manager avstemmer fakturaer og vareflyttinger per kunde og vare, eller per leverandør og vare, ikke dokument for dokument. Salgsfakturaen trenger ikke å oppgi pakkseddelen, og ingen av dem trenger å være koblet til en salgsordre.

Ett dokument kan gjøre litt av hvert. Hvis en kunde er fakturert for 6 stoler som fortsatt står hos deg, og du leverer 10, faller `Qty to deliver` med 6, og `Qty to invoice` øker med 4.

### Hvordan ordrer frigis

En ordrelinje slutter å telle som reservert, eller som på ordre, så snart den **enten** er fakturert **eller** levert, avhengig av hva som skjer først. Fra da av følges antallet for kunden eller leverandøren, ikke for ordren, eller det er rett og slett borte:

| Hva som skjedde først | Hvor antallet havner |
|---|---|
| Salgsfaktura | `Qty to deliver`, til du leverer |
| Pakkseddel | `Qty to invoice`, til du fakturerer |
| Kjøpsfaktura | `Qty to receive`, til varene kommer |
| Varemottak | `Qty awaiting invoice`, til leverandøren fakturerer deg |

Derfor er én av delene nok til å bli ferdig med ordren. Uansett hvilken halvdel som gjenstår, finnes det et antall som fortsetter å minne deg på den.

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

Det samme salget, der varene går ut først. Trinn 1 til 4 er som over.

| Trinn | Dokument | Fysisk på lager | Til levering | Til fakturering | Eid | Reservert |
|---|---|--:|--:|--:|--:|--:|
| 4 | Salgsordre på 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Pakkseddel på 8, koblet til ordren | 12 | 0 | 8 | 20 | 0 |
| 6 | Salgsfaktura på 8 | 12 | 0 | 0 | 12 | 0 |

Etter trinn 5 har stolene gått ut, ordren reserverer ikke lenger noe, og du eier fortsatt 20: de åtte i `Qty to invoice` er dine til du fakturerer dem.

## Se detaljene

Hvert antall er en lenke.

| Klikk på | For å se |
|---|---|
| `Qty on hand` | Antallet på hvert lagersted, og deretter transaksjonene |
| `Qty owned` | Alle transaksjoner for varen, med løpende total |
| `Qty to deliver` | Hvilke kunder som venter |
| `Qty to invoice` | Hvilke kunder som har varer du ikke har fakturert |
| `Qty to receive` | Hvilke leverandører som ennå ikke har levert |
| `Qty awaiting invoice` | Hvilke leverandører som ennå ikke har fakturert deg |
| `Qty reserved` | Salgsordrene |
| `Qty on order` | Innkjøpsordrene |

## Gjenbestilling

Kryss av for `Reorder point` på en vare og legg inn `Qty desired`. Legg til kolonnen `Qty to order` i listen. Sorter etter den, så har du en handleliste som allerede tar hensyn til varer som er på vei, og varer som allerede er lovet bort.

## Hvorfor det virker slik

Tre valg i måten Manager teller på, er det verdt å kjenne grunnene til.

### En ordre trenger bare én av de to

Det kan virke som om en ordre burde stå åpen til den er både fakturert og levert. Manager slipper den etter den første av de to, av disse grunnene:

- **Ikke alle bruker begge dokumentene.** Hvis du krysser av for `Also acts as delivery note`, eller ikke følger opp leveranser i det hele tatt, ville en regel som ventet på begge, la hver eneste ordre stå åpen for alltid.
- **Bare ett dokument må være koblet til ordren.** Den andre halvdelen finnes ut fra kunde og vare, så den telles med selv om ingen valgte ordren på den.
- **Ingenting går tapt.** Halvdelen som gjenstår, blir ikke glemt, den blir flyttet: til `Qty to deliver` eller `Qty to invoice` for et salg, til `Qty to receive` eller `Qty awaiting invoice` for et kjøp. Disse tallene blir stående til det andre dokumentet er lagt inn.

En ordre svarer altså på ett spørsmål: finnes det noe på den som ingen har gjort noe med ennå? Hva du fortsatt skylder en kunde, eller hva en kunde fortsatt skylder deg, er et spørsmål om kunden, og det er der Manager svarer på det.

### Fakturaer og leveranser avstemmes per vare, ikke én for én

Ti stoler av samme slag kan byttes om hverandre. Hvis du har levert 10 til en kunde på tre turer og fakturerer dem samlet ved månedsslutt, spiller det ingen rolle hvilken fakturalinje som dekker hvilken tur: 10 levert og 10 fakturert gir ingenting utestående.

Derfor trenger ikke en salgsfaktura å oppgi pakksedlene sine, og derfor virker samlefakturering av mange små leveranser uten ekstra trinn.

### Hver kunde og hver leverandør telles for seg

Varer du skylder én kunde, dekkes ikke av varer du har levert til en annen. Hvis de to ble lagt sammen, ville 10 stoler du fortsatt skylder én kunde, og 10 som er levert uten faktura til en annen, vise at det ikke er noe å gjøre, når det er to ting å gjøre. Det samme gjelder leverandører.

## Negativt «Tilgjengelig antall»

Manager lar `Qty on hand` gå under null og viser det i rødt. Det betyr at mer har gått ut enn det som har kommet inn, ifølge det du har lagt inn. Vanlige årsaker: et varemottak som ikke er lagt inn, et kjøp som er lagt inn etter salget, eller en kjøpsfaktura uten `Also acts as goods receipt`. Se [Lagerproblemer](/inventory/troubleshooting/).
