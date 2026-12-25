---
title: "Ingebouwde rekeningen"
description: "Naslag: elke rekening die Manager zelf aanmaakt, waar ze staat, waardoor ze verschijnt en waarvoor ze dient."
sourceHash: "1efad2ad0ded"
---
Manager voegt rekeningen toe aan je [rekeningschema](/accountants/chart-of-accounts/) zodra je functies gaat gebruiken. Je kunt ze een andere naam en een code geven en ze naar een andere groep verplaatsen. Je kunt ze niet verwijderen zolang de functie die ze nodig heeft in gebruik is. Ze verdwijnen wanneer dat niet meer zo is.

## Balans: activa

| Rekening | Verschijnt wanneer | Bevat |
|---|---|---|
| `Cash & cash equivalents` | Je een bank- of kasrekening toevoegt | Het totaal van alle bank- en kasrekeningen |
| `Accounts receivable` | Je een klant toevoegt | Wat klanten je schuldig zijn |
| `Inventory on hand` | Je een voorraadartikel toevoegt | De kostprijs van de voorraad die je eigendom is |
| `Negative inventory clearing` | Je een voorraadartikel toevoegt | Kosten van artikelen waarvan het aantal in eigendom nul of negatief is. Normaal leeg |
| `Fixed assets, at cost` | Je een vast actief toevoegt | Wat je voor vaste activa hebt betaald |
| `Fixed assets, accumulated depreciation` | Je een vast actief toevoegt | De tot nu toe geboekte afschrijving (een negatief bedrag) |
| `Intangible assets, at cost` | Je een immaterieel vast actief toevoegt | Wat je voor immateriële vaste activa hebt betaald |
| `Intangible assets, accumulated amortization` | Je een immaterieel vast actief toevoegt | De tot nu toe geboekte afschrijving |
| `Investments` | Je een belegging toevoegt | Beleggingen tegen marktwaarde |
| `Special Accounts` | Je een bijzondere rekening toevoegt | Het totaal van de bijzondere rekeningen op de standaardcontrolerekening |
| `Billable time` | Je factureerbare tijd vastlegt | Verricht werk dat nog niet is gefactureerd |
| `Billable expenses` | Je factureerbare kosten inschakelt | Kosten die je aan klanten gaat doorberekenen |
| `Withholding tax receivable` | Je dit inschakelt bij `Settings` → `Withholding tax` | Belasting die klanten hebben ingehouden, in afwachting van de verklaringen |
| `Withholding tax` | Je een ontvangst van bronbelasting vastlegt | Bronbelasting waarvoor je een verklaring hebt en die je kunt verrekenen |

## Balans: vreemd vermogen

| Rekening | Verschijnt wanneer | Bevat |
|---|---|---|
| `Accounts payable` | Je een leverancier toevoegt | Wat je leveranciers schuldig bent |
| `Tax payable` | Je een btw-tarief met een percentage toevoegt, op de standaardrekening | Ontvangen btw min betaalde btw: wat je de belastingdienst schuldig bent |
| `Employee clearing account` | Je een werknemer toevoegt | Wat je werknemers schuldig bent, of zij jou |
| `Expense claims` | Je een declaratiebetaler toevoegt | Wat je schuldig bent aan mensen die zakelijke kosten hebben voorgeschoten |
| `Withholding tax payable` | Je dit inschakelt bij `Settings` → `Withholding tax` | Belasting die je op betalingen aan leveranciers hebt ingehouden en aan de belastingdienst moet afdragen |
| `Interdivisional loan` | Je een divisie toevoegt | Wat divisies elkaar schuldig zijn. Voor het bedrijf als geheel is het saldo nul |

## Balans: eigen vermogen

| Rekening | Verschijnt wanneer | Bevat |
|---|---|---|
| `Retained earnings` | Altijd | Alle winst en verlies tot nu toe, plus de tegenboekingen van beginsaldi en rechtstreekse boekingen |
| `Capital Accounts` | Je een kapitaalrekening toevoegt | De aandelen van de eigenaren in het bedrijf |
| `Inter Account Transfers` | Je een bank- of kasrekening toevoegt | Een verrekeningsrekening voor overboekingen die als aparte betaling en ontvangst zijn vastgelegd. Hoort op nul te staan |
| `Suspense` | Altijd, maar alleen zichtbaar als er een saldo op staat | Bedragen die Manager nergens kon onderbrengen. Hoort op nul te staan |

## Winst- en verliesrekening: opbrengsten

| Rekening | Verschijnt wanneer | Bevat |
|---|---|---|
| `Inventory - sales` | Je een voorraadartikel toevoegt | Verkopen van voorraadartikelen |
| `Billable time - invoiced` | Je factureerbare tijd vastlegt | Gefactureerde tijd |
| `Billable time - movement` | Je factureerbare tijd vastlegt | Vastgelegde tijd min gefactureerde of afgeboekte tijd |
| `Billable expenses - invoiced` | Je factureerbare kosten inschakelt | Doorberekende kosten |
| `Late payment fees` | Je een toeslag voor te late betaling vastlegt | Toeslagen die aan klanten in rekening zijn gebracht |
| `Investment gains (losses)` | Je een belegging toevoegt | Verandering in de marktwaarde van beleggingen |

## Winst- en verliesrekening: kosten

| Rekening | Verschijnt wanneer | Bevat |
|---|---|---|
| `Inventory - cost` | Je een voorraadartikel toevoegt | Kostprijs van verkochte voorraadartikelen |
| Afschrijvingen Voorraad | Je een afschrijving van voorraad vastlegt | Kostprijs van afgeschreven voorraad |
| `Billable expenses - cost` | Je factureerbare kosten inschakelt | Kostprijs van doorberekende kosten |
| `Fixed assets - depreciation` | Je een vast actief toevoegt | Afschrijving over de periode |
| `Fixed assets - loss on disposal` | Je een vast actief afstoot | Boekwaarde van afgestoten activa, min de opbrengst |
| `Intangible assets - amortization` | Je een immaterieel vast actief toevoegt | Afschrijving over de periode |
| `Intangible assets - loss on disposal` | Je een immaterieel vast actief afstoot | Boekwaarde van afgestoten immateriële vaste activa, min de opbrengst |
| `Foreign exchange gains (losses)` | Je een vreemde valuta toevoegt | Valutawinsten en -verliezen, gerealiseerd en ongerealiseerd |
| `Rounding expense` | Je `Rounding` gebruikt op een verkoopfactuur | Afrondingsverschillen |

## Controlerekeningen en hun eigen varianten

Veel van de balansrekeningen hierboven zijn controlerekeningen: één regel die een subadministratie optelt. Onder `Settings` → `Control Accounts` kun je van elke soort meer rekeningen aanmaken en er records aan toewijzen. Zodra niets de standaardrekening meer gebruikt, verdwijnt die. Zie [Controlerekeningen](/accountants/control-accounts/).

## Rekeningen die je zelf aanmaakt

Al het andere: je omzetrekeningen voor diensten, alle gewone kosten, leningen, aandelenkapitaal, overlopende posten en vooruitbetalingen. Zie [Rekeningschema](/accountants/chart-of-accounts/).
