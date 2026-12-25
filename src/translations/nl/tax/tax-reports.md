---
title: "Btw-rapporten en de btw betalen"
description: "Haal de cijfers voor je btw-aangifte op, controleer ze en leg de betaling aan de belastingdienst vast."
navTitle: "Btw-rapporten"
sourceHash: "b35b156167b0"
---
Aan het eind van elk btw-tijdvak heb je twee dingen nodig: de cijfers die je in de aangifte invult, en een boeking van de betaling of de teruggaaf.

## De rapporten

Ze staan op het tabblad `Reports` onder de kop `Tax Codes`, zodra je een btw-tarief hebt.

| Rapport | Toont | Gebruik het voor |
|---|---|---|
| `Tax Summary` | Per btw-tarief: de btw die je op verkopen hebt geïnd, de btw die je op inkopen hebt betaald, en het nettobedrag | De belangrijkste cijfers voor de aangifte |
| `Tax Audit` | Per btw-tarief: de netto verkopen en inkopen en de btw, met doorklikken naar elke transactie | De cijfers controleren en er vragen over beantwoorden |
| `Tax Totals` | Per btw-tarief en onderdeel: totaal exclusief btw, btw, totaal inclusief btw | Aangiftes die om de belaste omzet vragen |
| `Tax Transactions` | Elke regel met btw in de periode | Een volledige lijst, om na te kijken of te exporteren |
| `Tax Reconciliation` | De btw-rekeningen: beginsaldo, btw die uit btw-tarieven voortkomt, betalingen en teruggaven, eindsaldo | Aantonen dat de balans aansluit op je aangiftes |
| `Taxable Sales per Customer` | Belaste verkopen, gegroepeerd per klant | Aangiftes waarin je klanten moet opgeven |
| `Taxable Purchases per Supplier` | Belaste inkopen, gegroepeerd per leverancier | Aangiftes waarin je leveranciers moet opgeven |

## Een rapport aanmaken

1. Klik op de naam van het rapport en daarna op `New Report`.
2. Vul de periode in bij `From` en `To`.
3. Kies de `Accounting method`:
   - `Accrual basis`: de btw telt op de factuurdatum.
   - `Cash basis`: de btw telt wanneer de factuur wordt betaald, naar verhouding van het betaalde bedrag.
4. Klik op `Create`.

Rapporten worden bewaard. Open in de volgende periode het rapport van de vorige periode, klik op `Clone` en wijzig de datums.

## Controleer voordat je aangifte doet

1. **Werk `Suspense` weg** en categoriseer alle geïmporteerde banktransacties. Alles wat niet is gecategoriseerd, heeft geen btw-tarief.
2. **Open `Tax Audit`** en loop de transacties van elk btw-tarief na. Let op inkopen met een btw-tarief voor verkopen, en op grote of onbekende bedragen.
3. **Zoek naar ontbrekende btw-tarieven.** Klik op `Summary` op het saldo van een opbrengstrekening en controleer of elke regel waarop btw hoort te zitten die ook heeft.
4. **Sluit aan.** In `Tax Reconciliation` moet het eindsaldo van `Tax payable` gelijk zijn aan het bedrag dat je gaat betalen, plus wat er uit eerdere perioden nog openstaat.

## De betaling vastleggen

Als je de belastingdienst betaalt:

1. `Payments` → `New Payment`.
2. `Paid from`: je bankrekening. `Payee`: `Other`, de belastingdienst.
3. Regel: `Account` `Tax payable`. Bedrag: wat je hebt betaald. **Geen btw-tarief.**

| Rekening | Debet | Credit |
|---|--:|--:|
| Af te dragen BTW | 1,850.00 | |
| Liquide Middelen | | 1,850.00 |

Een teruggaaf van de belastingdienst is op dezelfde manier een ontvangst op `Tax payable`.

Na de betaling hoort `Tax payable` alleen nog de btw te tonen die is ontstaan na het einde van de periode waarvoor je hebt betaald.

## Afronding en correcties

Aangiftes worden vaak op hele eenheden afgerond. Als je 1,850 betaalt en de boekhouding 1,850.37 aangeeft, blijft de 0.37 op `Tax payable` staan. Boek die weg met een kleine memoriaalboeking naar een kosten- of opbrengstrekening.

Boetes en rente die de belastingdienst in rekening brengt, zijn geen btw: boek ze op een kostenrekening, niet op `Tax payable`.

## De periode blokkeren

Zet na het indienen de [blokkeerdatum](/accountants/lock-date/) op de laatste dag van de periode, zodat de cijfers die je hebt aangegeven niet meer kunnen veranderen.

## Landspecifieke aangiftes

De aangiftes van sommige landen hebben rubrieken die niet één op één met btw-tarieven overeenkomen. Kijk voor jouw land bij `Extensions` in de bovenste balk: verschillende uitbreidingen leveren een werkblad of een aangifte in de officiële indeling. Zie [Uitbreidingen](/customize/extensions/).
