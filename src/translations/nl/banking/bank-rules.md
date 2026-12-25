---
title: "Bankregels"
description: "Leer Manager om geïmporteerde banktransacties voor je te categoriseren aan de hand van woorden in hun omschrijving."
sourceHash: "aab639849be3"
---
Een bankregel zegt: “als een geïmporteerde transactie er zo uitziet, categoriseer haar dan zo”. Als je een paar maanden regels hebt opgebouwd, categoriseert het grootste deel van elke import zichzelf.

Regels gelden alleen voor geïmporteerde, niet gecategoriseerde transacties. Ze wijzigen nooit transacties die je met de hand hebt ingevoerd of al hebt gecategoriseerd.

## Een regel aanmaken

Het makkelijkst gaat dat vanuit de lijst met niet gecategoriseerde transacties: gebruik naast een transactie waarvoor geen regel is gevonden de knop om een regel aan te maken. Manager vult de omschrijving voor je in.

Je kunt ook naar `Settings` → `Bank Rules` gaan. Daar staan twee lijsten: `Receipt Rules` voor geld dat binnenkomt en `Payment Rules` voor geld dat eruit gaat. Klik op `New Receipt Rule` of `New Payment Rule`.

### De voorwaarden

Een regel is alleen van toepassing als aan alle voorwaarden is voldaan.

| Voorwaarde | Betekenis |
|---|---|
| `If bank account is:` | De regel geldt alleen voor deze rekening. Laat leeg voor alle rekeningen |
| `... and amount is` | `Any amount`, `Exactly`, `More than` of `Less than` een bepaald bedrag |
| `... and description contains` | Een of meer woorden of woordgroepen. De omschrijving van de transactie moet ze allemaal bevatten. Hoofdletters en kleine letters maken geen verschil |

Een regel heeft minstens één woord uit de omschrijving nodig. Een regel zonder woorden is nooit van toepassing.

### Het resultaat

| Veld | Betekenis |
|---|---|
| `Paid by` of `Payee` | De klant, leverancier of andere naam die op de transactie komt te staan |
| Regels | Een of meer regels, elk met een `Account` of `Item`, en eventueel `Description`, `Tax Code` en `Division` |

Voeg meer dan één regel toe om een transactie te splitsen. Elke regel krijgt een `Exact amount` of een `Percentage`. Percentages worden berekend over wat overblijft nadat de vaste bedragen eraf zijn gehaald.

## Voorbeelden

**Huur aan een verhuurder**

- Omschrijving bevat: `ACME PROPERTY`
- Regel: rekening `Rent`

**Bankkosten, die altijd klein zijn**

- Omschrijving bevat: `FEE`
- Bedrag is: `Less than` 50
- Regel: rekening `Bank charges`

**Een telefoonrekening die voor 30% privé is**

- Omschrijving bevat: `TELCO MOBILE`
- Regel 1: rekening `Telephone`, `Percentage` 70
- Regel 2: rekening `Capital Accounts` → eigenaar → privéopnamen, `Percentage` 30

**Een vaste klant die per overboeking betaalt**

- Omschrijving bevat: `BLUE HARBOUR CAFE`
- Betaald door: klant Blue Harbour Café
- Regel: rekening `Accounts receivable` → Blue Harbour Café

Manager boekt het geld dan af op de oudste onbetaalde factuur van die klant. Zie [Betaald krijgen](/sales/getting-paid/).

## Als meer dan één regel van toepassing is

Manager gebruikt de meest specifieke: de regel waarvan de woorden uit de omschrijving samen het langst zijn. Een regel voor `FUEL STATION MAIN ST` gaat dus voor op een regel voor `FUEL`.

## Regels toepassen

1. Klik op `Bank and Cash Accounts` op het aantal onder `Uncategorized Receipts` of `Uncategorized Payments`.
2. Bij rijen waarvoor een regel is gevonden, staat de voorgestelde rekening.
3. Is een voorstel onjuist omdat de regel niet klopt, klik dan in de rij op `Edit Bank Rule` en verbeter de regel.
4. Vink de rijen aan waarmee je het eens bent, of vink ze allemaal aan.
5. Klik op `Batch Update`.

Transacties die je met de hand categoriseert via `Edit`, verdwijnen meteen uit de lijst. Wat je aanvinkt, is dus normaal gesproken alleen wat de regels hebben herkend.

## Tips voor goede regels

- **Gebruik de kortste tekst die uniek is.** Bankomschrijvingen bevatten vaak datums en referentienummers die telkens anders zijn. Zoek op `NETFLIX`, niet op `NETFLIX.COM 0412 REF 88213`.
- **Gebruik de voorwaarde voor het bedrag om onderscheid te maken** tussen twee dingen van dezelfde ontvanger, zoals een maandabonnement en een jaarabonnement.
- **Zet de naam in de regel.** Geïmporteerde transacties komen binnen zonder klant of leverancier. Een regel is de makkelijkste manier om `Paid by` of `Payee` in te vullen.
- **Maak geen regels voor eenmalige transacties.** Een transactie die niet terugkomt, categoriseer je sneller met `Edit` dan met een regel die je nooit een tweede keer gebruikt.
- **Controleer de voorstellen voordat je ze toepast.** Een regel die `SHELL` herkent, herkent ook “SHELLEY CONSULTING”.
- **Ruim op.** Zet regels voor leveranciers waarvan je niet meer afneemt op inactief.
