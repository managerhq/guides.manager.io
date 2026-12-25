---
title: "Bankafstemming"
description: "Toon aan dat je boekhouding overeenkomt met het bankafschrift, en vind het verschil als dat niet zo is."
sourceHash: "27eb22e19144"
---
Afstemmen betekent controleren of het saldo in Manager op dezelfde datum gelijk is aan het saldo op je bankafschrift. Je vindt er ontbrekende transacties, dubbele transacties, verkeerde bedragen en transacties op de verkeerde rekening mee. Doe het voor elke rekening, elke keer dat je een afschrift ontvangt.

## Het idee

Je boekhouding en de administratie van de bank beschrijven dezelfde rekening, met één verschil: **het tijdstip**. Jij legt een betaling vast op de dag waarop je haar doet. De bank legt haar vast op de dag waarop ze wordt verwerkt.

Manager lost dit op met de datum waarop de bank de transactie heeft verwerkt, die bij elke transactie wordt bijgehouden (zie [Bank- en kasrekeningen](/banking/bank-accounts/)):

- **Verwerkt saldo op een datum** (op het scherm “Goedgekeurd saldo”) = alles wat de bank op die datum had verwerkt. Dit is het getal dat gelijk moet zijn aan het afschrift.
- **Lopende** transacties staan wel in je boekhouding, maar nog niet op een afschrift.

Oefen met het voorbeeld hieronder. Het begint met één fout in de boekhouding. Als je die hebt hersteld, gebruik je de knop “+ … toevoegen” bovenaan om een verkeerd ingetypt bedrag te proberen, en daarna een cheque die de bank nog niet heeft verwerkt.

<div data-widget="reconciliation"></div>

## Een rekening afstemmen

Zet het tabblad `Bank Reconciliations` aan via `Customize`.

1. Open `Bank Reconciliations` en klik op `New Bank Reconciliation`.
2. Vul in:
   - `Date`: de einddatum van het bankafschrift.
   - `Bank account`: de rekening.
   - `Statement balance`: het eindsaldo dat op het afschrift staat.
3. Klik op `Create`.

Manager vergelijkt het saldo van het afschrift met het totaal van alle transacties op de rekening die de bank op of vóór die datum had verwerkt.

| `Status` | Betekenis |
|---|---|
| `Reconciled` | De twee zijn gelijk. Je bent klaar |
| `Not reconciled` | Ze verschillen. De kolom `Discrepancy` laat zien hoeveel |

Je hoeft geen afzonderlijke regels af te vinken. Als de totalen op de datum van het afschrift gelijk zijn, is de rekening afgestemd.

Klik bij een afstemming op `View` om de berekening te zien. Die kun je afdrukken voor je administratie:

| Regel | Betekenis |
|---|---|
| `Closing balance as per bank statement` | Het bedrag dat je hebt ingevuld |
| `Pending deposit`, `Pending withdrawal` | Eén regel voor elke transactie die op die datum in je boekhouding stond, maar die de bank nog niet had verwerkt |
| `Adjusted closing balance as per bank statement` | Het saldo van het afschrift na die lopende posten |
| `Closing balance as per balance sheet` | Het saldo van de rekening in je boekhouding op die datum |
| `Discrepancy` | Het verschil tussen de laatste twee. Nul als de rekening is afgestemd |

## Een verschil opsporen

Klik op het bedrag bij `Discrepancy`. Manager leidt je door de controle:

1. Je ziet het eindsaldo dat je hebt ingevuld, en dat van de afstemming ervoor als die er is. Controleer of je ze goed hebt ingetypt.
2. Je ziet de transacties die nog lopend zijn. Controleer of er een bij is die op de datum van het afschrift in werkelijkheid al bij de bank was aangekomen. Zo ja, klik dan op `Edit` en vul de datum in waarop de bank haar heeft verwerkt.
3. Je ziet de transacties die sinds de vorige afstemming zijn verwerkt, met de knoppen `New Receipt` en `New Payment` voor regels die ontbreken. De nettomutatie van deze transacties moet gelijk zijn aan het verschil tussen de twee eindsaldi.

Vergelijk de lijst met het afschrift.

| Wat je vindt | Oplossing |
|---|---|
| Een regel op het afschrift die niet in Manager staat | Voer de ontbrekende ontvangst of betaling in. Bankkosten en rente zijn de gebruikelijke boosdoeners |
| Een transactie in Manager die niet op het afschrift staat | Is ze nog niet bij de bank aangekomen, bewerk haar dan en zet `Cleared` op `On a later date` zonder datum, zodat ze lopend is. Hoort ze er niet te zijn, verwijder haar dan |
| Dezelfde transactie twee keer | Verwijder er één |
| Een ander bedrag | Verbeter het bedrag in Manager |
| Juiste bedrag, verkeerde rekening | Bewerk de transactie en kies de juiste bankrekening |
| Een verwerkingsdatum na de datum van het afschrift, of ervoor, terwijl het afschrift iets anders zegt | Verbeter de verwerkingsdatum |

Handige trucs:

- **Het verschil is gelijk aan het bedrag van één transactie:** die transactie ontbreekt of staat er dubbel in.
- **Het verschil is twee keer het bedrag van een transactie:** een ontvangst is ingevoerd als betaling, of andersom.
- **Het verschil is deelbaar door 9:** twee cijfers zijn verwisseld, bijvoorbeeld 540 ingetypt als 450.
- **De lijst is lang:** Manager biedt aan om een eindsaldo voor een datum halverwege de periode in te vullen. Lees het saldo van die dag af van je afschrift en vul het in. De helft die klopt, is nu afgestemd, en je controleert alleen nog de andere helft. Herhaal dit, en al snel kijk je naar een paar dagen in plaats van een maand.
- **Het verschil bestaat al sinds een eerder afschrift:** stem eerst de eerdere datum af. Werk vooruit vanaf de laatste datum waarop de rekening was afgestemd.

Zodra je de oorzaak hebt hersteld, verandert de status vanzelf in `Reconciled`. Je hoeft de afstemming niet te bewerken.

## Cheques en stortingen die onderweg zijn

Een cheque die op 28 juni is uitgeschreven en die de bank op 3 juli verwerkt, is op beide plekken juist:

- In je boekhouding is het geld op 28 juni van de rekening af gegaan. De winst- en verliesrekening over juni en de balans per 30 juni bevatten het.
- Op het afschrift van 30 juni staat de cheque niet. De bank heeft hem op 3 juli verwerkt, dus de afstemming per 30 juni laat hem buiten beschouwing.

Daarom moet bij de rekening `Can have pending transactions` zijn aangevinkt: zo krijgt elke transactie naast haar eigen datum een aparte datum waarop de bank haar heeft verwerkt.

## Hoe vaak

Minstens maandelijks, voor elke bankrekening en creditcard. Als je wekelijks afschriften importeert, kost het elke keer maar een paar seconden om `Cleared balance` te vergelijken met het saldo van de bank.

## Na het afstemmen

Het tabblad `Bank and Cash Accounts` toont de datum in `Last Bank Reconciliation`. Als een hele periode is afgestemd en gecontroleerd, overweeg dan om de [blokkeerdatum](/accountants/lock-date/) in te stellen.
