---
title: "Bankregler"
description: "Lär Manager att kategorisera importerade banktransaktioner åt dig genom att känna igen ord i deras beskrivningar."
sourceHash: "aab639849be3"
---
En bankregel säger: ”när en importerad transaktion ser ut så här, kategorisera den så där”. När du har byggt upp regler under några månader kategoriserar sig det mesta av varje import av sig självt.

Regler gäller bara importerade, okategoriserade transaktioner. De ändrar aldrig transaktioner som du har fört in för hand eller redan har kategoriserat.

## Skapa en regel

Enklast är att utgå från listan över okategoriserade transaktioner: bredvid en transaktion som saknar matchande regel använder du knappen för att skapa en regel. Manager fyller i beskrivningen åt dig.

Du kan också gå till `Settings` → `Bank Rules`. Där finns två listor: `Receipt Rules` för pengar in och `Payment Rules` för pengar ut. Klicka på `New Receipt Rule` eller `New Payment Rule`.

### Villkoren

Alla villkor måste vara uppfyllda för att regeln ska matcha.

| Villkor | Betydelse |
|---|---|
| `If bank account is:` | Regeln gäller bara det här kontot. Lämna tomt för att den ska gälla alla konton |
| `... and amount is` | `Any amount`, `Exactly`, `More than` eller `Less than` ett visst belopp |
| `... and description contains` | Ett eller flera ord eller fraser. Transaktionens beskrivning måste innehålla vart och ett av dem. Stora och små bokstäver spelar ingen roll |

En regel behöver minst ett beskrivningsord. En regel utan något matchar aldrig.

### Resultatet

| Fält | Betydelse |
|---|---|
| `Paid by` eller `Payee` | Kunden, leverantören eller ett annat namn som ska sättas på transaktionen |
| Rader | En eller flera rader, var och en med `Account` eller `Item` och, om du vill, `Description`, `Tax Code` och `Division` |

För att dela upp en transaktion lägger du till mer än en rad. Varje rad får antingen `Exact amount` eller `Percentage`. Procentsatserna räknas på det som återstår när de exakta beloppen har dragits av.

## Exempel

**Hyra till en hyresvärd**

- Beskrivningen innehåller: `ACME PROPERTY`
- Rad: konto `Rent`

**Bankavgifter, som alltid är små**

- Beskrivningen innehåller: `FEE`
- Beloppet är: `Less than` 50
- Rad: konto `Bank charges`

**En telefonräkning som till 30 % är privat**

- Beskrivningen innehåller: `TELCO MOBILE`
- Rad 1: konto `Telephone`, `Percentage` 70
- Rad 2: konto `Capital Accounts` → ägaren → egna uttag, `Percentage` 30

**En stamkund som betalar via överföring**

- Beskrivningen innehåller: `BLUE HARBOUR CAFE`
- Betald av: kunden Blue Harbour Café
- Rad: konto `Accounts receivable` → Blue Harbour Café

Manager räknar sedan av pengarna mot den kundens äldsta obetalda faktura. Se [Få betalt](/sales/getting-paid/).

## När mer än en regel matchar

Manager använder den mest specifika: den regel vars beskrivningsord är längst sammanlagt. En regel för `FUEL STATION MAIN ST` vinner alltså över en regel för `FUEL`.

## Tillämpa regler

1. På `Bank and Cash Accounts` klickar du på siffran under `Uncategorized Receipts` eller `Uncategorized Payments`.
2. Rader med en matchande regel visar det föreslagna kontot.
3. Om ett förslag är fel för att regeln är fel klickar du på `Edit Bank Rule` på raden och rättar regeln.
4. Kryssa i de rader du håller med om, eller kryssa i alla.
5. Klicka på `Batch Update`.

Transaktioner som du kategoriserar för hand med `Edit` försvinner från listan direkt, så det du kryssar i är normalt bara det som reglerna har matchat.

## Tips för bra regler

- **Använd den kortaste text som är unik.** Bankens beskrivningar innehåller ofta datum och referensnummer som ändras. Matcha `NETFLIX`, inte `NETFLIX.COM 0412 REF 88213`.
- **Använd beloppsvillkoret för att skilja på** två saker från samma betalningsmottagare, till exempel ett månadsabonnemang och ett årsabonnemang.
- **Lägg in namnet i regeln.** Importerade transaktioner kommer utan kund eller leverantör. En regel är det enklaste sättet att fylla i `Paid by` eller `Payee`.
- **Håll engångsposter utanför.** En transaktion som inte kommer igen går fortare att kategorisera med `Edit` än med en regel som du aldrig använder en andra gång.
- **Granska förslagen innan du tillämpar dem.** En regel som matchar `SHELL` matchar också ”SHELLEY CONSULTING”.
- **Städa upp.** Markera regler för leverantörer som du inte längre anlitar som inaktiva.
