---
title: "Uitgawe-eise"
description: "Teken sakekoste aan wat iemand met hul eie geld betaal het, en betaal hulle terug."
sourceHash: "c3de8b983313"
---
'n Werknemer koop drukkerpapier met hul eie kaart. Die eienaar betaal kontant uit hul eie beursie vir 'n sake-ete. Die besigheid het nie betaal nie, dus is daar geen betaling om aan te teken nie, maar daar is 'n uitgawe, en die besigheid skuld nou daardie persoon.

'n Uitgawe-eis teken albei aan.

Gebruik een ook vir 'n sakekoste wat op 'n persoonlike kredietkaart gehef is. Moenie die persoonlike kaart as 'n bankrekening opstel nie.

Uitgawe-eise werk ook vir toelaes: 'n tarief per kilometer vir die gebruik van 'n private motor, of 'n daaglikse etetoelaag. Geen winkel is betaal nie, maar die besigheid het 'n koste en skuld die persoon. Beskryf die toelaag in `Payee` of `Description`, byvoorbeeld “Kilometertoelaag”, en voer die hoeveelheid en tarief op die lyn in.

Skakel `Expense Claims` aan met `Customize`.

## Wie die betaler kan wees

| Betaler | Opgestel by | Die besigheid skuld hulle dan deur |
|---|---|---|
| 'n Werknemer | Die oortjie `Employees` | `Employee clearing account` |
| 'n Eienaar | Die oortjie `Capital Accounts` | Hul kapitaalrekening |
| Enigiemand anders | `Settings` → `Expense Claim Payers` | `Expense claims` |

'n Persoon kan by meer as een hiervan opgestel word. 'n Vennoot kan ook as 'n uitgawe-eisbetaler bygevoeg word, om alledaagse eise uit hul kapitaalrekening te hou. Hulle verskyn dan twee keer in die lys `Paid by`, dus gee die twee rekords name wat jy van mekaar kan onderskei.

## Voer 'n eis in

Maak `Expense Claims` oop en klik op `New Expense Claim`.

| Veld | Wat om in te voer |
|---|---|
| `Date` | Die datum op die strokie |
| `Reference` | Opsioneel |
| `Paid by` | Die persoon wat betaal het |
| `Payee` | Die winkel of verskaffer na wie die geld gegaan het |
| `Description` | Opsioneel |
| Lyne | `Account` (die uitgawe), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Merk as die bedrae op die strokie belasting insluit, soos gewoonlik die geval is |

Heg 'n foto van die strokie aan nadat jy gestoor het.

As die koste na 'n kliënt deurgegee gaan word, kies `Billable expenses` as die rekening en dan die kliënt. Sien [Faktureerbare tyd en uitgawes](/sales/billable-time/).

## Wat dit doen

'n Eis deur 'n werknemer vir 66.00 se skryfbehoeftes, 10% belasting ingesluit:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Skryfbehoeftes | 60.00 | |
| Belasting betaalbaar | 6.00 | |
| Werknemer aansuiweringsrekening (die werknemer) | | 66.00 |

## Betaal die persoon terug

Teken 'n betaling aan teen dieselfde rekening wat deur die eis gekrediteer is:

| Betaler was | Betalingslyn |
|---|---|
| 'n Werknemer | `Employee clearing account` → die werknemer. Of tel die bedrag by hul volgende loonbetaling: die eis is reeds in hul saldo |
| 'n Eienaar | Dikwels niks. Die eis het vermeerder wat die besigheid die eienaar skuld, net soos 'n bydrae. As jy dit wel uitbetaal: `Capital Accounts` → die eienaar |
| 'n Uitgawe-eisbetaler | `Expense claims` → die betaler |

'n Direkteur of alleeneienaar wat as 'n uitgawe-eisbetaler opgestel is, wil dalk nie die geld terughê nie. Vereffen die eis dan met 'n [joernaalinskrywing](/accountants/journal-entries/): debiteer `Expense claims` → die betaler, krediteer die direkteur se leningsrekening of die eienaar se eienaarsbelangrekening.

## Uitgawe-eis of betaling?

| Wie het betaal | Gebruik |
|---|---|
| Die besigheid, uit sy bankrekening, kaart of kasregister | 'n Betaling |
| 'n Persoon, met hul eie geld | 'n Uitgawe-eis |
| 'n Verskaffer op krediet | 'n Aankoopsfaktuur |

`Reports` → `Expense Claims Summary` wys eise, terugbetalings en die saldo verskuldig vir elke uitgawe-eisbetaler. Dit sluit nie eise deur werknemers in nie, wat in elke werknemer se saldo op die oortjie `Employees` is, of eise deur eienaars nie, wat in hul kapitaalrekeninge is. As jy almal se eise in die een verslag wil hê, stel almal as 'n uitgawe-eisbetaler op.
