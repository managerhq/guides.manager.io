---
title: "Regnskab på ti minutter"
navTitle: "Regnskab på ti minutter"
description: "Hele idéen bag bogføring på én side, for dig, der aldrig har lært det. Med et lille bageri, som du selv kan drive."
sourceHash: "d15c51860822"
---
Du behøver ikke at være bogholder eller revisor for at bruge Manager. Men du har brug for et groft billede af, hvad tallene på skærmen betyder, for Manager viser dig dem fra første dag. Denne side giver dig det billede.

## Hvad bogføring giver svar på

Bogføring besvarer to spørgsmål:

1. **Hvor står virksomheden lige nu?** Hvad har den, og hvem har krav på det?
2. **Hvordan klarede den sig i en periode?** Tjente den mere, end den brugte?

Hvert spørgsmål har sin egen rapport. Den første er **balancen**. Den anden er **resultatopgørelsen**. I Manager står de begge side om side på det første skærmbillede, du ser, nemlig fanen `Summary`.

## Fem typer konti

Alt, hvad du registrerer, bliver sorteret på **konti**. En konto er bare en bunke med et navn, som »penge i banken« eller »husleje«. Hver konto hører til en af fem typer:

| Type | Hvad den indeholder | Eksempler | Rapport |
|---|---|---|---|
| **Aktiver** | Det, virksomheden har | Penge i banken, penge, som kunderne skylder dig, varelager, udstyr | Balance |
| **Forpligtelser** (i Manager: »Passiver«) | Det, virksomheden skylder andre | Ubetalte regninger fra leverandører, lån, moms opkrævet for staten | Balance |
| **Egenkapital** | Det, der er tilbage til ejerne | Penge, som ejerne har skudt ind, plus overskud, der er blevet i virksomheden | Balance |
| **Indtægter** | Det, virksomheden har tjent | Salg, renteindtægter | Resultatopgørelse |
| **Udgifter** | Det, virksomheden har brugt for at tjene det | Husleje, løn, kostprisen for de varer, den har solgt | Resultatopgørelse |

## Den ene regel

Alt, hvad virksomheden har, er kommet et sted fra. Enten har nogen lånt den det, eller ejerne har skudt det ind, eller virksomheden har tjent det. Derfor gælder dette altid:

**Aktiver = Forpligtelser + Egenkapital**

Den sætning kaldes regnskabsligningen. Den er grunden til, at en balance »stemmer«. Det er ikke noget, du skal sørge for bliver sandt: hvis hver hændelse er registreret korrekt, kan det ikke være falsk.

Overskuddet tilhører ejerne, så **overskud er en del af egenkapitalen**. Når virksomheden tjener 100, vokser dens aktiver med 100, og det gør egenkapitalen også. Det er forbindelsen mellem de to rapporter.

## Hver hændelse berører to konti

Fordi ligningen skal blive ved med at gælde, kan intet ændre sig kun ét sted. Kommer der penge ind i banken, er der altid en grund: en kunde har betalt, et lån er udbetalt, ejeren har skudt penge ind. At registrere begge sider af hver hændelse kaldes **dobbelt bogholderi**.

De to sider har nogle sære navne, **debet** og **kredit**. Tænk indtil videre på dem som »venstre side« og »højre side«. Den næste vejledning, [Debet og kredit](/concepts/debits-and-credits/), forklarer dem ordentligt.

## Prøv selv: driv et bageri

Klik på hændelserne nedenfor i en hvilken som helst rækkefølge. Hold øje med to ting: den postering, der bliver registreret, og de to bjælker, som altid er lige lange.

Eksemplet begynder i det små med fem hændelser. Når det giver mening for dig, kan du med knappen »+ Tilføj« øverst i eksemplet tage de to rapporter med, derefter salg på kredit og lån og til sidst varelager.

<div data-widget="ledger"></div>

Det er værd at prøve:

I den enkle udgave:

- Klik på `Owner puts in 10,000`. Pengebeholdningen er 10,000, og der er ikke tjent noget. **Penge, der kommer ind, er ikke det samme som indtægter.**
- Klik på `Buy an oven for 3,000`. Bjælkerne ændrer ikke længde. **At købe noget, der holder længe, er ikke en udgift.** Det bytter ét aktiv ud med et andet.
- Klik på `Sell 400 of bread for cash` og derefter på `Pay 600 rent`. En indtægt får ejernes side til at vokse, en udgift får den til at skrumpe.

Når du har tilføjet de to rapporter, så gentag de klik, og se, hvilken rapport hver hændelse lander i.

Når du har tilføjet kredit og lån:

- Klik på `Borrow 5,000 from the bank`. Pengebeholdningen stiger, og overskuddet gør ikke. At låne er heller ikke en indtægt.
- Klik på `Invoice a café 1,200 for cakes`. Overskuddet stiger, selv om der ikke er kommet nogen penge. **Du tjener indtægten, når du gennemfører salget, ikke når du får pengene.**
- Klik på `The café pays 1,200`. Pengebeholdningen stiger. Overskuddet ændrer sig ikke.
- Klik på `Owner takes out 500`. Pengebeholdningen falder. Overskuddet ændrer sig ikke. **Penge, som ejeren tager ud, er ikke en udgift.**

Når du har tilføjet varelager:

- Klik på `Buy 800 of flour on credit`. Der er ingen udgift endnu: melet er et aktiv på din hylde.
- Klik på `Invoice a café 1,200 for cakes`. Denne gang flytter salget også ingredienser for 500 fra hylden over i en udgift, så overskuddet stiger med 700 og ikke med 1,200.

::: manager Sådan ser det ud i Manager
Du skriver aldrig posteringer som dem ovenfor. Du udfylder en indbetaling (i Manager: »Kvittering«), en betaling, en salgsfaktura eller en købsfaktura, og Manager laver posteringen. Bageriets `Cash & cash equivalents`, `Accounts receivable` og `Accounts payable` er konti, som Manager opretter for dig. Se [Sådan fører Manager regnskabet for dig](/concepts/documents-not-journals/).
:::

## Det samme eksempel i en tabel

Vil du hellere læse end klikke, er her én vej gennem bageriets måned.

| Hændelse | Aktiver | Forpligtelser | Egenkapital | Overskud indtil nu |
|---|--:|--:|--:|--:|
| Ejeren skyder 10,000 ind | 10,000 | 0 | 10,000 | 0 |
| Låner 5,000 i banken | 15,000 | 5,000 | 10,000 | 0 |
| Køber en ovn for 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Køber mel for 800 på kredit | 15,800 | 5,800 | 10,000 | 0 |
| Fakturerer en café 1,200 (kagerne kostede 500) | 16,500 | 5,800 | 10,700 | 700 |
| Caféen betaler 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Betaler 600 i husleje | 15,900 | 5,800 | 10,100 | 100 |

I hver række er aktiverne lig med forpligtelserne plus egenkapitalen.

## Det skal du huske

- **Balancen** er et fotografi på én dato. **Resultatopgørelsen** er en film af en periode.
- Aktiver = Forpligtelser + Egenkapital, altid.
- Overskud er den vækst i egenkapitalen, som virksomheden selv har tjent.
- Penge og overskud er to forskellige ting. [Overskud er ikke penge](/concepts/profit-vs-cash/) forklarer hvorfor.
