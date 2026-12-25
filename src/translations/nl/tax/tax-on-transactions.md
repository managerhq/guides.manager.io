---
title: "Btw op transacties"
description: "Een btw-tarief op een regel zetten, bedragen inclusief en exclusief btw, en waar het selectievakje per document verschilt."
sourceHash: "faf4d62d41a2"
---
Zodra je ten minste één [btw-tarief](/tax/tax-codes/) hebt, verschijnt op de regels van je transacties de kolom `Tax Code`. Kies op een regel een btw-tarief en Manager berekent de btw voor die regel.

## Inclusief of exclusief

Een prijs kan **vóór** btw worden opgegeven (“100 plus btw”) of **inclusief** btw (“110 inclusief btw”). Je vertelt Manager welk soort bedrag je intypt.

<div data-widget="tax"></div>

De berekening, voor een bedrag van 110 tegen 10%:

| Je typt | Betekenis | Btw | Netto | Totaal |
|---|---|--:|--:|--:|
| 110, exclusief btw | 110 vóór btw | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, inclusief btw | 110 inclusief btw | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

De btw wordt per regel berekend en afgerond.

## Het selectievakje verschilt per document

Hier vergissen mensen zich vaak in.

| Document | Bedragen worden behandeld als | Om dat te wijzigen vink je aan |
|---|---|---|
| Verkoopoffertes, verkooporders en verkoopfacturen; creditnota's | **Exclusief** btw | `Amounts are tax inclusive` |
| Inkoopoffertes, inkooporders en inkoopfacturen; debetnota's | **Exclusief** btw | `Amounts are tax inclusive` |
| Onkostendeclaraties | **Exclusief** btw | `Amounts are tax inclusive` |
| Ontvangsten en betalingen | **Inclusief** btw | `Amounts are tax exclusive` |
| Memoriaalboekingen | **Inclusief** btw, altijd | – |

De gedachte erachter: een factuur wordt meestal opgebouwd uit prijzen vóór btw. Een ontvangst of betaling gaat uit van het bedrag dat werkelijk over de bank is gegaan, en dat is inclusief btw.

Werk je altijd op dezelfde manier, stel het selectievakje dan in bij `Form Defaults` voor dat tabblad.

::: warning Artikelprijzen worden niet omgerekend
Een verkoopprijs of inkoopprijs die bij een voorraadartikel of niet-voorraadartikel is opgeslagen, wordt ingevuld zoals hij is. Het selectievakje aan- of uitvinken rekent hem niet om. Bepaal of je artikelprijzen inclusief btw zijn en stel het selectievakje daarop af.
:::

## Wat er wordt geboekt

Het nettobedrag gaat naar de rekening op de regel. De btw gaat naar de rekening van het btw-tarief, normaal gesproken `Tax payable`.

Een verkoop van 100 plus 10% btw:

| Rekening | Debet | Credit |
|---|--:|--:|
| Debiteuren | 110.00 | |
| Verkopen | | 100.00 |
| Af te dragen BTW | | 10.00 |

Een inkoop van 100 plus 10% btw:

| Rekening | Debet | Credit |
|---|--:|--:|
| Reparaties | 100.00 | |
| Af te dragen BTW | 10.00 | |
| Crediteuren | | 110.00 |

Na beide staat `Tax payable` op nul: je hebt 10 geïnd en 10 betaald.

## Regels waarop je geen btw-tarief moet gebruiken

- **Een factuur betalen.** Een regel van een ontvangst of betaling op `Accounts receivable` of `Accounts payable` heeft geen btw-tarief. De btw is al op de factuur verwerkt.
- **Geld dat geen verkoop of inkoop is:** overboekingen, leningen, geld van de eigenaar, lonen.
- **De belastingdienst betalen.** Dat is een betaling op `Tax payable` zonder btw-tarief.
- **Inkopen waarvan je de btw niet kunt terugvragen.** Vul het volledige bedrag in zonder btw-tarief, zodat de btw deel van de kosten wordt.

## Deels privé gemaakte kosten

Als een deel van een inkoop voor privégebruik van de eigenaar is, kan de btw over dat deel meestal niet worden teruggevraagd. Splits de inkoop in twee regels: het zakelijke deel met het btw-tarief, en het privédeel, inclusief de btw erover, zonder btw-tarief en geboekt op de eigenaar.

::: example Brandstof voor 110 inclusief 10% btw, waarvan de helft privé
Ingevoerd op een betaling, waar bedragen inclusief btw zijn:

| Regel | Rekening | Bedrag | Btw-tarief |
|---|---|--:|---|
| Zakelijk deel | Autokosten | 55.00 | GST 10% |
| Privédeel | De kapitaalrekening van de eigenaar, als privéopname | 55.00 | Geen |

| Rekening | Debet | Credit |
|---|--:|--:|
| Autokosten | 50.00 | |
| Af te dragen BTW | 5.00 | |
| Kapitaalrekeningen (eigenaar) | 55.00 | |
| Liquide Middelen | | 110.00 |

Slechts 5 van de 10 btw wordt teruggevraagd, en de btw-rapporten tonen een inkoop van 50.
:::

Dezelfde splitsing werkt op een inkoopfactuur of een onkostendeclaratie. Vraag je accountant welk deel is toegestaan.

## Btw op memoriaalboekingen

Als een regel van een memoriaalboeking in de btw-rapporten moet komen, geef die dan een btw-tarief. Het bedrag wordt behandeld als inclusief btw en Manager splitst de btw eruit. Geef met `For tax purposes, this is` aan of de regel als verkoop of als inkoop telt.

## Verschillende tarieven op één document

Elke regel heeft zijn eigen btw-tarief, dus één factuur kan regels met het standaardtarief, het verlaagde tarief en het nultarief combineren.

## De btw-kolom op afgedrukte documenten

Vink op een document `Show tax amount column` aan om de btw per regel af te drukken. De totalen per btw-tarief worden onderaan afgedrukt.

## Btw op kasbasis

Als je de btw aangeeft wanneer je betaald wordt, niet wanneer je factureert, voer je alles toch op dezelfde manier in. Kies bij de btw-rapporten `Cash basis` als `Accounting method`. Zie [Btw-rapporten](/tax/tax-reports/).
