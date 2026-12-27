---
title: "Leveranciers"
description: "Voeg de bedrijven toe waarbij je op rekening koopt en houd bij wat je elk van hen verschuldigd bent."
sourceHash: "d66bb6988759"
---
Een leverancier is in Manager iemand die je facturen stuurt die je later betaalt. Voor dingen die je meteen afrekent, heb je geen leverancier nodig: boek een [betaling](/banking/receipts-and-payments/) en typ de naam in.

Schakel het tabblad `Suppliers` in via `Customize`.

## Een leverancier toevoegen

Open `Suppliers`, klik op `New Supplier`, vul het formulier in en klik op `Create`.

| Veld | Wat het doet |
|---|---|
| `Name` | De naam van de leverancier |
| `Code` | Optioneel. Je kunt de code intypen in plaats van de naam |
| `Credit limit` | Het hoogste bedrag dat je van de leverancier mag hebben openstaan. Manager toont hoeveel ruimte er nog is |
| `Currency` | Zichtbaar als je vreemde valuta gebruikt. Orders, facturen en debetnota's voor de leverancier luiden dan in die valuta |
| `Address` | Wordt afgedrukt op inkooporders |
| `Email` | Wordt gebruikt wanneer je een inkooporder e-mailt |
| `Division` | Zichtbaar als je divisies gebruikt |
| `Control account` | Zichtbaar als je eigen controlerekeningen voor leveranciers hebt aangemaakt |
| `Inactive` | Verbergt de leverancier in lijsten |

Een leverancier met transacties kun je niet verwijderen, want dan zouden de transacties hun leverancier kwijtraken. Vink in plaats daarvan `Inactive` aan. Inactieve leveranciers blijven vervaagd onderaan de lijst `Suppliers` staan, waar je ze kunt bewerken en het vinkje weer kunt weghalen.

`Code` is voor meer nuttig dan snel invoeren: je houdt er twee leveranciers met dezelfde naam mee uit elkaar, of twee bestelafdelingen van één bedrijf die je als aparte leveranciers hebt aangemaakt. Wil je nog iets anders over een leverancier vastleggen, zoals een contactpersoon, voeg dan een [eigen veld](/customize/custom-fields/) toe.

## De lijst lezen

| Kolom | Betekenis |
|---|---|
| `Accounts payable` | Wat je de leverancier nu verschuldigd bent, in de valuta van de leverancier. Klik erop voor de transacties |
| `Status` | `Paid` als het saldo nul is, `Unpaid` als jij de leverancier iets verschuldigd bent, `Overpaid` als de leverancier jou iets verschuldigd is |
| `Available credit` | `Credit limit` min `Accounts payable` |
| `Qty to receive` | Goederen die de leverancier heeft gefactureerd en die nog niet binnen zijn |
| `Qty awaiting invoice` | Goederen die binnen zijn maar die de leverancier nog niet heeft gefactureerd |
| `Withholding tax payable` | Belasting die je op betalingen aan de leverancier hebt ingehouden en nog aan de belastingdienst moet afdragen |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Hoeveel er van elk zijn. Klik erop om ze te bekijken |

Het totaal van de kolom `Accounts payable` is de regel `Accounts payable` op je balans.

## Overzichten en ouderdom

| Rapport | Toont |
|---|---|
| `Aged Payables` | Onbetaalde inkoopfacturen, ingedeeld naar hoelang ze al vervallen zijn. Gebruik het om betalingen te plannen |
| `Supplier Summary` | Beginsaldo, gefactureerd, betaald en eindsaldo per leverancier over een periode |
| `Supplier Statements (Unpaid Invoices)` | De onbetaalde facturen van één leverancier |
| `Supplier Statements (Transactions)` | Alles met één leverancier in een periode, om te vergelijken met het overzicht dat de leverancier je heeft gestuurd |

Rekeningoverzichten per leverancier zijn voor eigen gebruik. Ze worden zelden naar de leverancier gestuurd.

Op `Supplier Statements (Transactions)` staan debet en credit vanuit het oogpunt van wat jij verschuldigd bent: een factuur staat credit, want ze verhoogt de schuld, en een betaling staat debet.

Op een overzicht staat alleen wat via `Accounts payable` is gelopen. Een factuur die je met een gewone betaling op een kostenrekening hebt betaald, staat er niet op, ook niet als je de leverancier als `Payee` hebt gekozen.

## Wanneer je helemaal geen leveranciers nodig hebt

Als je elke factuur betaalt zodra ze binnenkomt, kun je `Suppliers` en `Purchase Invoices` overslaan en elke factuur boeken als een betaling op een kostenrekening. Je kunt dan niet meer zien wat je verschuldigd bent, omdat je nooit lang iets verschuldigd bent.

Je kunt de twee ook combineren: facturen voor de leveranciers bij wie je op rekening koopt, gewone betalingen voor de winkel, de nutsbedrijven en alles wat je met een kaart betaalt. Houd er wel rekening mee dat een gewone betaling geen aanbetaling of tegoed verbruikt dat je bij een leverancier hebt staan, en ook niet in de historie van die leverancier komt. Voer daarvoor een inkoopfactuur in en betaal die.

Gebruik leveranciers en inkoopfacturen wanneer:

- je facturen pas enige tijd na ontvangst betaalt,
- je wilt dat kosten meetellen in de maand waarin ze thuishoren, niet in de maand waarin je betaalt,
- je voorraad op rekening koopt, of
- je een lijst nodig hebt van wat je verschuldigd bent.
