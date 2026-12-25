---
title: "Kapitaalrekeningen"
description: "Houd bij wat elke eigenaar in het bedrijf heeft gestoken, eruit heeft gehaald en heeft verdiend."
sourceHash: "7187821dab87"
---
Een kapitaalrekening legt het aandeel van één eigenaar in het bedrijf vast. Gebruik haar voor eenmanszaken, vennoten en leden van vergelijkbare bedrijven die door de eigenaren zelf worden geleid.

::: owner
In de boekhouding zijn het bedrijf en de eigenaar gescheiden, ook als de wet ze als één beschouwt. Als je eigen geld naar de zakelijke bankrekening overmaakt, heeft het bedrijf dat niet verdiend: het is het jou verschuldigd. Als je geld voor jezelf opneemt, heeft het bedrijf dat niet uitgegeven: het heeft een deel van jouw aandeel teruggegeven. Op een kapitaalrekening wordt beide vastgelegd.
:::

## Instellen

1. Schakel `Capital Accounts` in via `Customize`.
2. Klik op `New Capital Account` en vul de naam van de eigenaar in. Voeg er een toe voor elke eigenaar.

Alle kapitaalrekeningen samen vormen de regel `Capital Accounts` onder het eigen vermogen op de balans. Het saldo van elke rekening staat op het tabblad `Capital Accounts`.

Hoeveel je er nodig hebt, hangt af van het bedrijf: één voor een eenmanszaak, één voor elke vennoot in een personenvennootschap, één voor elke begunstigde van een trust, één voor elke deelnemer in een fonds.

Je kunt de balansregel een andere naam geven, bijvoorbeeld “Ondernemingsvermogen” voor een eenmanszaak. Bewerk de rekening onder `Settings` → `Chart of Accounts`.

Als een eigenaar vertrekt, kan zijn of haar kapitaalrekening niet worden verwijderd, omdat er transacties naar verwijzen. Bewerk de rekening en vink `Inactive` aan.

## Transacties met de eigenaar boeken

| Wat er gebeurde | Boek | Regel |
|---|---|---|
| De eigenaar stort geld in het bedrijf | Ontvangst | `Capital Accounts` → de eigenaar |
| De eigenaar neemt geld op | Betaling | `Capital Accounts` → de eigenaar |
| Het bedrijf betaalt een privérekening voor de eigenaar | Betaling | `Capital Accounts` → de eigenaar |
| De eigenaar betaalt zakelijke kosten uit eigen zak | [Onkostendeclaratie](/purchases/expense-claims/) met de eigenaar bij `Paid by` | De kostenrekening |
| De eigenaar neemt voorraad mee voor zichzelf | [Afschrijving van voorraad](/inventory/locations-and-write-offs/) | Rekening: `Capital Accounts` → de eigenaar |
| Een betaling is deels privé, zoals een telefoonrekening | Betaling met twee regels | De kostenrekening voor het zakelijke deel, `Capital Accounts` → de eigenaar voor de rest |

Geen van deze boekingen is een opbrengst of een kostenpost, dus geen ervan verandert de winst.

## Subrekeningen: zien waaruit het saldo bestaat

Het saldo van een kapitaalrekening is één getal. Om te zien hoe het is opgebouwd, gebruik je subrekeningen. Ga naar `Settings` → `Capital subaccounts` en maak bijvoorbeeld aan:

- Stortingen
- Opnames
- Winstverdeling

Dezelfde subrekeningen gelden voor elke kapitaalrekening. Als je op `Capital Accounts` boekt, kies je daarna de eigenaar en de subrekening.

`Reports` → `Capital Accounts Summary` toont per eigenaar het beginsaldo, de mutaties per subrekening en het eindsaldo.

## Winst

Winst wordt niet automatisch bij de kapitaalrekeningen opgeteld. Ze hoopt zich op in `Retained earnings`.

- **Eenmanszaak:** je kunt de winst daar laten staan. Het eigen vermogen is `Capital Accounts` plus `Retained earnings`, en beide zijn van jou.
- **Personenvennootschap:** verdeel de winst aan het einde van het jaar over de vennoten met een memoriaalboeking. Zo stapelt de winst zich niet jaar na jaar op in `Retained earnings`, en zie je hoeveel ervan nu aan elke vennoot toekomt.

| Rekening | Debet | Credit |
|---|--:|--:|
| Niet uitgekeerde winst | 60,000.00 | |
| Kapitaalrekeningen → Vennoot A → Winstverdeling | | 36,000.00 |
| Kapitaalrekeningen → Vennoot B → Winstverdeling | | 24,000.00 |

Zie [Jaareinde](/accountants/year-end/).

## Loon van de eigenaar

In veel landen kan de eigenaar van een eenmanszaak of een vennoot niet in dienst zijn van het eigen bedrijf. Het geld dat zo iemand opneemt, is dan een privéopname en geen loon. Boek het op de kapitaalrekening van die persoon. Een bestuurder van een vennootschap die op de loonlijst staat, is een [werknemer](/payroll/employees/). Vraag je accountant wat voor jou geldt.

## Vennootschappen met aandelen

Het eigen vermogen van een vennootschap met aandelen bestaat meestal uit aandelenkapitaal en niet-uitgekeerde winst, niet uit kapitaalrekeningen. Maak in het rekeningschema een rekening “Aandelenkapitaal” aan onder `Equity`. Gebruik voor de rekening-courant van een bestuurder of aandeelhouder een [bijzondere rekening](/assets/special-accounts/) of een schuldenrekening.
