---
title: "Il conto Sospeso"
description: "Che cos'è il conto Sospeso, che cosa vi fa confluire degli importi e come azzerarlo."
sourceHash: "a7119c5a9774"
---
`Suspense` è il conto in cui Manager mette un importo quando non sa dove collocarlo. Permette di salvare un lavoro non finito senza che la contabilità smetta di quadrare.

Compare nella scheda `Summary`, sotto `Equity`, solo quando ha un saldo. **Una contabilità completa non ha alcuna riga Sospeso.**

Il conto `Suspense` non si può creare, rinominare, spostare né eliminare, e non è elencato nel piano dei conti. Ovunque un modulo mostri `Suspense` in grigio in un campo conto vuoto, è lì che l'importo andrà finché non si sceglie qualcosa.

## Che cosa fa confluire importi nel conto Sospeso

| Causa | Come rimediare |
|---|---|
| Una riga di un incasso, di un pagamento o di una fattura non ha né `Account` né `Item` | Aprire il documento e scegliere il conto |
| Transazioni bancarie importate e non ancora categorizzate | Categorizzarle: vedere [Importare gli estratti conto](/banking/import-bank-statements/) |
| Una riga usa un conto di controllo ma manca il sottoconto, ad esempio `Accounts receivable` senza cliente o `Fixed assets, at cost` senza immobilizzazione | Scegliere il cliente, il fornitore, l'immobilizzazione, il dipendente o altro sottoconto |
| Una scrittura contabile in cui il dare e l'avere differiscono | Correggere la scrittura |
| Un incasso o un pagamento con `Fixed total` spuntato, in cui la somma delle righe non corrisponde al totale | Correggere le righe o il totale |
| Un incasso o un pagamento senza conto bancario selezionato | Scegliere il conto |
| Un articolo non inventariato per cui non è impostato alcun conto | Impostare il conto sull'articolo in `Settings` → `Non-inventory Items` |
| Un elemento della busta paga per cui non è impostato alcun conto | Impostare il conto in `Settings` → `Payslip Items` |
| Una nota spese senza alcuna scelta in `Paid by` | Aprire la nota spese e scegliere chi ha pagato |

## Azzerarlo

1. Nella scheda `Summary`, fare clic sul saldo del conto `Suspense`.
2. Manager elenca tutte le transazioni che vi contribuiscono.
3. Aprire ciascuna con `Edit` e completarla.

Quando l'ultima è stata sistemata, la riga scompare.

::: warning Non azzerare il conto Sospeso con una scrittura contabile
Una scrittura contabile che sposta il saldo altrove fa sparire la riga e lascia ogni transazione difettosa com'era. Lo stato patrimoniale e il conto economico risultano allora entrambi sbagliati e i problemi sono molto più difficili da trovare. Correggere le transazioni stesse.
:::

::: tip Molte in una volta
Se decine di transazioni sono nel conto Sospeso per lo stesso motivo, ad esempio centinaia di righe bancarie importate, non correggerle una alla volta. Usare le [regole bancarie](/banking/bank-rules/) per le righe importate, oppure `Batch Update` per tutto il resto. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).
:::

## È mai opportuno registrare di proposito nel conto Sospeso?

A volte, per poco tempo. Se arriva del denaro e non si sa ancora a che cosa si riferisce, registrarlo senza conto è meglio che tirare a indovinare: resterà nel conto `Suspense`, dove non lo si può dimenticare. Tornarci sopra e sistemarlo appena si hanno le informazioni.

Non usarlo come collocazione definitiva per alcunché, e azzerarlo prima di produrre rendiconti per una dichiarazione fiscale o per il commercialista.
