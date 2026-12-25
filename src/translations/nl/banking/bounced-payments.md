---
title: "Geweigerde en teruggedraaide betalingen"
navTitle: "Geweigerde betalingen"
description: "Wat je doet als een cheque van een klant onbetaald terugkomt of de bank een storting terugdraait die je al had vastgelegd."
sourceHash: "15e4fd83a520"
---
Je hebt een ontvangst van een klant vastgelegd. Daarna komt de cheque onbetaald terug, of de bank draait de storting terug. De klant is je het geld nog steeds verschuldigd, en dat moet in je boekhouding te zien zijn.

Welke van de drie oplossingen je gebruikt, hangt af van één vraag: **heeft het geld ooit op je bankafschrift gestaan?**

| Wat er bij de bank is gebeurd | Wat je in Manager doet |
|---|---|
| Nog niets. De cheque wordt opnieuw aangeboden | Laat de ontvangst lopend |
| Niets. De cheque is waardeloos en heeft je afschrift nooit bereikt | Verwijder de ontvangst |
| De storting stond op het afschrift en is daarna teruggedraaid | Leg de terugboeking vast als betaling |

## Lopend laten

Gebruik dit als het probleem tijdelijk is en de bank de cheque opnieuw accepteert.

Bewerk de ontvangst, zet `Cleared` op `On a later date` en laat de datum leeg. De ontvangst is nu `Pending`. Vul de datum in zodra de cheque uiteindelijk is verwerkt.

Dit werkt alleen bij een bankrekening waarbij `Can have pending transactions` is aangevinkt. Zie [Bank- en kasrekeningen](/banking/bank-accounts/).

## De ontvangst verwijderen

Een cheque die nooit is uitbetaald, is hetzelfde als helemaal geen betaling. Heeft hij nooit op je bankafschrift gestaan, verwijder dan de ontvangst. De factuur is dan weer onbetaald.

::: warning Niet bij een contante verkoop
Was de ontvangst een contante verkoop, zonder verkoopfactuur erachter, dan is de ontvangst de enige vastlegging van de verkoop en van de voorraad die daarbij is uitgegaan. Als je haar verwijdert, verwijder je de verkoop. Draai haar in plaats daarvan terug, zoals hieronder beschreven.
:::

## De terugboeking vastleggen

Als de bank de storting heeft geboekt en daarna heeft teruggedraaid, staan er twee regels op je afschrift: geld erbij en geld eraf. Je boekhouding heeft ze allebei nodig, anders lukt het [afstemmen](/banking/reconciliation/) van de rekening niet.

Laat de oorspronkelijke ontvangst staan. Leg een betaling vast voor het geld dat van de rekening af is gegaan:

| Veld | Wat je invult |
|---|---|
| `Date` | De datum waarop de bank de storting heeft teruggedraaid |
| `Paid from` | De bankrekening |
| `Payee` | `Customer`, en kies de klant |
| `Account` | `Accounts receivable`, daarna de klant, daarna dezelfde factuur waarop de ontvangst was afgeboekt |
| Bedrag | Het bedrag van de cheque |
| `Description` | Bijvoorbeeld “Cheque 1234 onbetaald teruggekomen” |

| Rekening | Debet | Credit |
|---|--:|--:|
| Debiteuren (de klant) | 550.00 | |
| Liquide Middelen (de bankrekening) | | 550.00 |

De factuur is weer onbetaald en wordt als achterstallig getoond als de vervaldatum is verstreken.

Als je bankafschriften importeert, komt de terugboeking vanzelf binnen als een niet gecategoriseerde betaling. Categoriseer haar op dezelfde manier.

### Als er geen factuur was

Bij een contante verkoop is er geen factuur om opnieuw te openen en misschien ook geen klant in je administratie. Maak de klant aan en leg de betaling daarna vast op `Accounts receivable` en de klant, zonder factuur. De verkoop en de voorraadmutatie blijven zoals ze waren, en de klant is je het geld nu verschuldigd.

Als de klant alsnog echt betaalt, leg je een ontvangst vast op `Accounts receivable` en de klant. Gebeurt dat nooit, boek het saldo dan af als oninbare vordering: zie [Memoriaalboekingen](/accountants/journal-entries/#write-off-a-bad-debt).

## De kosten van de bank

Kosten die de bank je voor de teruggekomen cheque in rekening brengt, zijn een aparte betaling: `Payee` de bank, rekening je kostenrekening voor bankkosten.

Als je de kosten doorberekent aan de klant, maak je daarvoor een aparte verkoopfactuur. Tel ze niet op bij de terugboeking.
