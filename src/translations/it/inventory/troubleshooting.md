---
title: "Problemi di inventario e come risolverli"
navTitle: "Problemi di inventario"
description: "Quantità negative, costo delle vendite a zero, un saldo nel conto Liquidazione negativa dell'inventario e quantità che non diminuiscono mai."
sourceHash: "2d39c5898243"
---
La maggior parte dei problemi di inventario deriva da una di queste tre cause: documenti inseriti nell'ordine sbagliato, la casella «Funziona anche come», oppure costi unitari non aggiornati. Questa pagina elenca i sintomi e la soluzione per ciascuno.

## La quantità disponibile non diminuisce mai (o non aumenta mai)

**Sintomo.** Si vende da mesi e il valore della colonna `Qty on hand` è invariato. Quello della colonna `Qty to deliver` è elevato.

**Causa.** Nelle fatture di vendita la casella `Also acts as delivery note` non è selezionata e non si inseriscono documenti di trasporto. La variante sul lato acquisti: il valore della colonna `Qty to receive` è elevato perché nelle fatture d'acquisto la casella `Also acts as goods receipt` non è selezionata.

**Soluzione.**

1. Per il futuro, selezionare la casella in `Form Defaults` nelle schede `Sales Invoices` e `Purchase Invoices`.
2. Per le fatture esistenti, usare `Batch Update` in quelle schede per selezionare la casella su tutte in una volta. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).

Vedere [Le quantità che Manager tiene sotto controllo](/inventory/quantities/).

## Il costo delle vendite è zero, o l'utile sembra troppo alto

**Sintomo.** Il conto `Inventory - cost` è a zero o è decisamente troppo basso. Il rendiconto `Inventory Profit Margin` mostra un margine vicino al 100%.

**Causa.** Gli articoli non hanno un costo unitario, oppure i costi unitari non sono aggiornati.

**Soluzione.** Eseguire la funzione `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, poi `Apply Changes`. Vedere [Valorizzazione dell'inventario](/inventory/costing/).

## La quantità posseduta o la quantità disponibile è negativa

**Sintomo.** Una quantità è inferiore a zero, mostrata in rosso.

**Causa.** Secondo le registrazioni è stato venduto o consegnato più di quanto sia mai stato acquistato o ricevuto. Manager lo consente, perché nella realtà la vendita viene spesso inserita prima dell'acquisto. Motivi abituali:

| Motivo | Soluzione |
|---|---|
| L'acquisto non è ancora stato inserito | Inserirlo |
| L'acquisto ha una data successiva alla vendita | Correggere la data |
| L'acquisto è stato inserito su un articolo diverso | Modificare l'acquisto e scegliere l'articolo giusto |
| Una vendita è stata inserita due volte | Eliminare il duplicato |
| C'era merce prima di iniziare a usare Manager | Inserire un saldo iniziale per l'articolo |
| Le unità non corrispondono: acquistato a scatole, venduto a pezzi | Usare sempre la stessa unità, oppure convertire con un ordine di produzione |

Fare clic sulla quantità per vedere le transazioni in ordine di data e trovare il punto in cui è diventata negativa per la prima volta.

::: note Vendite in contanti di merce non ancora disponibile
Un incasso toglie sempre la merce dallo scaffale immediatamente. Se si incassa il pagamento di qualcosa che non è in magazzino, l'articolo diventa negativo e nella colonna `Qty to deliver` non compare nulla a ricordare che il cliente sta ancora aspettando. Conviene tenere una propria nota di ciò che è dovuto. Oppure registrare la vendita come fattura di vendita senza la casella `Also acts as delivery note`, con un incasso a fronte di quella fattura: la merce compare allora nella colonna `Qty to deliver` finché non viene consegnata.
:::

## Un saldo nel conto Liquidazione negativa dell'inventario

**Sintomo.** Un conto chiamato `Negative inventory clearing` mostra un saldo nella scheda `Summary`.

**Che cos'è.** Quando la quantità posseduta di un articolo è zero o negativa, sullo scaffale non c'è nulla a cui il conto `Inventory on hand` possa attribuire un valore. Qualsiasi importo di costo ancora associato all'articolo viene mostrato invece nel conto `Negative inventory clearing`, in modo che il conto `Inventory on hand` mostri sempre e solo il valore della merce effettivamente posseduta.

Un saldo in quel conto significa: questi articoli hanno una quantità pari o inferiore a zero e i loro costi non sono stati pareggiati.

**Soluzione.**

1. Fare clic sul saldo. Manager elenca gli articoli interessati.
2. Intervenire sulla causa: di solito un acquisto mancante o tardivo, come nella tabella precedente.
3. Fare clic su `Recalculate` per eseguire la funzione `Inventory Cost Correction`.

Quando l'articolo torna ad avere scorte e i suoi costi sono ricalcolati, il saldo si azzera da solo.

Se rimane un piccolo importo per un articolo che non si tiene più a magazzino, nella stessa schermata c'è un pulsante `New Journal Entry`. Prepara una scrittura che sposta i saldi selezionati nel conto `Inventory - cost`.

## Il costo totale nella scheda Oggetti inventario non corrisponde allo stato patrimoniale

**Verificare.**

- `Negative inventory clearing`: gli importi di questo conto non sono compresi nel conto `Inventory on hand`.
- Conti di controllo personalizzati: gli articoli assegnati a un altro conto di controllo si trovano in un'altra riga dello stato patrimoniale.
- Date: la scheda mostra la situazione di oggi; lo stato patrimoniale può riferirsi a un'altra data.

`Reports` → `Inventory Value Summary` riconcilia valore iniziale, movimenti e valore finale di ogni articolo.

## Il costo medio di un articolo sembra sbagliato

Fare clic sul valore della colonna `Total cost` o `Qty owned` dell'articolo per elencare tutte le transazioni con il relativo importo.

| Che cosa si vede | Significato |
|---|---|
| Un acquisto con una quantità e senza importo, o con un importo e senza quantità | Una riga inserita in modo errato. Modificare il documento |
| Un acquisto in valuta estera con un valore anomalo | Il tasso di cambio di quella fattura è sbagliato |
| Una fattura d'acquisto con prezzi comprensivi di imposta e senza codice di tassazione | L'imposta è stata inclusa nel costo |
| Vendite valorizzate a costi unitari molto diversi in date vicine | I costi unitari sono stati inseriti a mano, oppure una correzione è in ritardo. Eseguire la funzione `Inventory Cost Correction` |

## Ho modificato un vecchio acquisto e il costo delle vendite non è cambiato

I costi unitari si aggiornano solo quando si esegue la funzione `Inventory Cost Correction`. Eseguirla.

Se il periodo è chiuso, i costi unitari che vi rientrano non vengono modificati. Vedere [Data di chiusura](/accountants/lock-date/).

## Non riesco a eliminare un articolo di inventario

È usato in almeno un documento. Manager li elenca. In alternativa, selezionare la casella `Inactive` sull'articolo: scompare dagli elenchi e la sua cronologia resta.
