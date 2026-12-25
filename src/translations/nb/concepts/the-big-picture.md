---
title: "Regnskap på ti minutter"
navTitle: "Regnskap på ti minutter"
description: "Hele ideen bak bokføring på én side, for deg som aldri har lært det. Med et lite bakeri du kan drive selv."
sourceHash: "d15c51860822"
---
Du trenger ikke å være regnskapsfører for å bruke Manager. Du trenger derimot et grovt bilde av hva tallene på skjermen betyr, for Manager viser deg dem fra første dag. Denne siden gir deg det bildet.

## Hva bokføring gir svar på

Å føre regnskap gir svar på to spørsmål:

1. **Hvordan står bedriften akkurat nå?** Hva har den, og hvem har krav på det?
2. **Hvordan gikk det i en periode?** Tjente den mer enn den brukte opp?

Hvert spørsmål har sin egen rapport. Den første er **balansen**. Den andre er **resultatregnskapet**. I Manager står begge på det første skjermbildet du ser, fanen `Summary`, side om side.

## Fem typer kontoer

Alt du registrerer, sorteres på **kontoer**. En konto er bare en haug med et navn på, som «penger i banken» eller «husleie». Hver konto hører til én av fem typer:

| Type | Hva den inneholder | Eksempler | Rapport |
|---|---|---|---|
| **Eiendeler** | Det bedriften har | Penger i banken, penger kundene skylder deg, varelager, utstyr | Balanse |
| **Gjeld** | Det bedriften skylder andre | Ubetalte kjøpsfakturaer, lån, avgift som er krevd inn for staten | Balanse |
| **Egenkapital** | Det som er igjen til eierne | Penger eierne har satt inn, pluss overskudd som er beholdt i bedriften | Balanse |
| **Inntekter** | Det bedriften har tjent | Salg, mottatte renter | Resultatregnskap |
| **Utgifter** | Det bedriften har brukt opp for å tjene det | Husleie, lønn, kostnaden for varene den solgte | Resultatregnskap |

## Den ene regelen

Alt bedriften har, kom fra et sted. Enten har noen lånt det ut, eller eierne har skutt det inn, eller bedriften har tjent det. Derfor gjelder alltid dette:

**Eiendeler = Gjeld + Egenkapital**

Den setningen kalles regnskapsligningen. Den er grunnen til at en balanse «balanserer». Det er ikke noe du må sørge for at stemmer: hvis hver hendelse er riktig registrert, kan den ikke være usann.

Overskuddet tilhører eierne, så **overskuddet er en del av egenkapitalen**. Når bedriften tjener 100, øker eiendelene med 100, og det samme gjør egenkapitalen. Det er koblingen mellom de to rapportene.

## Hver hendelse berører to kontoer

Fordi ligningen alltid må stemme, kan ingenting endre seg bare ett sted. Kommer det penger inn i banken, finnes det alltid en grunn: en kunde har betalt, et lån er utbetalt, eieren har skutt inn midler. Å registrere begge sidene av hver hendelse kalles **dobbelt bokholderi**.

De to sidene har rare navn, **debet** og **kredit**. Tenk på dem foreløpig som «venstre side» og «høyre side». Den neste veiledningen, [Debet og kredit](/concepts/debits-and-credits/), forklarer dem skikkelig.

## Prøv selv: driv et bakeri

Klikk på hendelsene nedenfor i hvilken rekkefølge du vil. Følg med på to ting: posteringen som blir registrert, og de to stolpene som alltid er like lange.

Eksemplet starter i det små, med fem hendelser. Når det gir mening, bruker du knappen «+ Legg til» øverst i eksemplet for å ta med de to rapportene, deretter salg på kreditt og lån, og til slutt varelager.

<div data-widget="ledger"></div>

Dette er verdt å prøve:

I den enkle versjonen:

- Klikk på `Owner puts in 10,000`. Kontantbeholdningen er 10,000, og ingenting er tjent. **Penger som kommer inn, er ikke det samme som inntekt.**
- Klikk på `Buy an oven for 3,000`. Stolpene endrer ikke lengde. **Å kjøpe noe som varer, er ikke en utgift.** Det bytter én eiendel mot en annen.
- Klikk på `Sell 400 of bread for cash` og deretter på `Pay 600 rent`. En inntekt får eiernes side til å vokse, en utgift får den til å krympe.

Når du har lagt til de to rapportene, gjentar du klikkene og ser hvilken rapport hver hendelse havner i.

Når du har lagt til kreditt og lån:

- Klikk på `Borrow 5,000 from the bank`. Kontantbeholdningen øker, men overskuddet gjør det ikke. Å låne er heller ikke inntekt.
- Klikk på `Invoice a café 1,200 for cakes`. Overskuddet øker selv om det ikke har kommet inn noen penger. **Du tjener inntekten når du gjennomfører salget, ikke når du får betalt.**
- Klikk på `The café pays 1,200`. Kontantbeholdningen øker. Overskuddet endrer seg ikke.
- Klikk på `Owner takes out 500`. Kontantbeholdningen går ned. Overskuddet endrer seg ikke. **Penger eieren tar ut, er ikke en utgift.**

Når du har lagt til varelager:

- Klikk på `Buy 800 of flour on credit`. Ingen utgift ennå: melet er en eiendel på hyllen din.
- Klikk på `Invoice a café 1,200 for cakes`. Denne gangen flytter salget også ingredienser for 500 fra hyllen over i en utgift, så overskuddet øker med 700, ikke 1,200.

::: manager Slik ser det ut i Manager
Du skriver aldri posteringer som dem ovenfor. Du fyller ut en innbetaling (i Manager kalt «Kvittering»), en betaling, en faktura eller en kjøpsfaktura, og Manager lager posteringen. Bakeriets `Cash & cash equivalents`, `Accounts receivable` og `Accounts payable` er kontoer som Manager oppretter for deg. Se [Slik fører Manager regnskapet for deg](/concepts/documents-not-journals/).
:::

## Det samme eksemplet i en tabell

Hvis du heller vil lese enn klikke, er dette én vei gjennom bakeriets måned.

| Hendelse | Eiendeler | Gjeld | Egenkapital | Overskudd så langt |
|---|--:|--:|--:|--:|
| Eieren setter inn 10,000 | 10,000 | 0 | 10,000 | 0 |
| Låner 5,000 i banken | 15,000 | 5,000 | 10,000 | 0 |
| Kjøper en ovn for 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Kjøper mel for 800 på kreditt | 15,800 | 5,800 | 10,000 | 0 |
| Fakturerer en kafé 1,200 (kakene kostet 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kafeen betaler 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Betaler 600 i husleie | 15,900 | 5,800 | 10,100 | 100 |

I hver rad er eiendelene lik gjelden pluss egenkapitalen.

## Dette bør du huske

- **Balansen** er et fotografi på én dato. **Resultatregnskapet** er en film av en periode.
- Eiendeler = Gjeld + Egenkapital, alltid.
- Overskudd er den veksten i egenkapitalen som bedriften selv har tjent.
- Penger og overskudd er to forskjellige ting. [Overskudd er ikke penger](/concepts/profit-vs-cash/) forklarer hvorfor.
