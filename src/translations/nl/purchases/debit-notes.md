---
title: "Debetnota's"
description: "Leg vast dat je een leverancier minder verschuldigd bent, bij retouren, te hoge facturen en kortingen achteraf."
sourceHash: "c7f8e7cf32bd"
---
Een debetnota is de tegenhanger van een creditnota aan de inkoopkant. Ze verlaagt wat je een leverancier verschuldigd bent en verlaagt de kosten of de voorraad die je had geboekt.

Leveranciers noemen het document dat ze je sturen meestal een “creditnota”, want vanuit hun kant gezien is het er een. In Manager voer je het in als debetnota.

Gebruik een debetnota wanneer:

- je goederen terugstuurt naar de leverancier,
- de leverancier te veel heeft gefactureerd en dat corrigeert, of
- de leverancier je na het factureren een korting geeft.

Schakel `Debit Notes` in via `Customize`.

## Een debetnota aanmaken

Vanuit de inkoopfactuur: `Copy to` → `New Debit Note`. Verwijder de regels waarop de correctie geen betrekking heeft en pas de rest aan.

Of klik op `New Debit Note`.

| Veld | Wat je invult |
|---|---|
| `Issue date` | De datum op de creditnota van de leverancier |
| `Reference` | Het documentnummer van de leverancier |
| `Supplier` | Van wie de nota komt |
| `Purchase Invoice` | De factuur waarop de nota betrekking heeft, of laat het veld op `Automatic` staan |
| Regels | Dezelfde artikelen of rekeningen als op de factuur, met de aantallen en prijzen die worden teruggedraaid |
| `Also acts as goods receipt` | Voor geretourneerde voorraadartikelen: met deze debetnota verlaten de goederen je voorraad |

Vul positieve getallen in.

Als je met goederenontvangsten werkt en de geretourneerde goederen met een goederenontvangst waren ontvangen, kun je `Also acts as goods receipt` ook uitgevinkt laten en het vertrek van de goederen vastleggen met een goederenontvangst met een negatief aantal.

Een debetnota is voor je eigen administratie. Je stuurt haar normaal gesproken niet naar de leverancier.

## Wat de debetnota doet

Een debetnota voor 100 plus 10% btw:

| Rekening | Debet | Credit |
|---|--:|--:|
| Crediteuren (de leverancier) | 110.00 | |
| De kostenrekening, of Magazijnvoorraad | | 100.00 |
| Af te dragen BTW | | 10.00 |

- Is de factuur nog niet betaald, dan daalt het openstaande bedrag.
- Had je al betaald, dan is de leverancier jou iets verschuldigd. De status van de leverancier wordt `Overpaid`. Het tegoed wordt verrekend met de volgende factuur.

Als je bij `Purchase Invoice` een betaalde factuur hebt gekozen, blijft het tegoed op die factuur staan en krijgt de factuur zelf de status `Overpaid`. Laat het veld op `Automatic` staan als je wilt dat het tegoed naar de volgende factuur gaat. Zie [Inkoopfacturen](/purchases/purchase-invoices/).

::: note Als de aankoop geen factuur was
Een debetnota verlaagt `Accounts payable`. Als je de aankoop met een gewone betaling hebt geboekt, is er niets via `Accounts payable` gelopen. Gebruik dan geen debetnota. Komt het geld terug, boek dan een ontvangst op dezelfde kostenrekening of hetzelfde artikel als de aankoop.
:::

## Geld terugkrijgen

Als de leverancier je het geld terugbetaalt in plaats van een tegoed te laten staan:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, en kies de leverancier.
3. Regel: `Accounts payable` → de leverancier. Bedrag: het terugbetaalde bedrag.
