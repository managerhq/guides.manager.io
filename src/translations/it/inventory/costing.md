---
title: "Valorizzazione dell'inventario"
description: "Come Manager determina quanto è costata la merce venduta. Costo medio, costi unitari e la correzione del costo dell'inventario che occorre eseguire."
sourceHash: "88594c6d35e8"
---
Quando si vende un articolo, Manager deve sapere quanto è costato, per poter mostrare l'utile. Se lo stesso articolo è stato acquistato nel tempo a prezzi diversi, quale prezzo si applica?

## Costo medio

Manager usa una **media ponderata mobile**. Tutte le unità di un articolo sono trattate come un unico insieme. Ogni acquisto aggiunge all'insieme la propria quantità e il proprio costo. Il costo di una unità è il costo totale dell'insieme diviso per la sua quantità. Ogni vendita preleva unità a quel costo medio.

::: example
Si acquistano 10 unità a 5.00 e poi 10 a 7.00. Si possiedono 20 unità costate 120.00, quindi la media è 6.00. Se ne vendono 8: il loro costo è 48.00. Restano 12 unità a 6.00, per un valore di 72.00.
:::

Si può provare qui. Acquistare a prezzi diversi, vendere e osservare la media.

<div data-widget="average-cost"></div>

Aspetti da notare:

- Un acquisto a un prezzo nuovo sposta la media di tutta la merce in magazzino.
- Una vendita non sposta la media.
- Il prezzo di vendita non ha nulla a che vedere con il costo.

## Dove Manager conserva il costo: i costi unitari

Manager conserva il costo per unità di ogni articolo come un elenco datato, in `Settings` → `Inventory Unit Costs`. Ogni voce ha i campi `Date`, `Inventory Item` e `Unit cost`, quest'ultimo nella valuta di riferimento.

Quando si vende un articolo, lo si scarica dall'inventario o lo si impiega nella produzione, Manager cerca il costo unitario dell'articolo **alla data della transazione o prima di essa** e usa il più recente. Una voce resta valida finché non viene sostituita da una con data successiva.

| Se | Allora |
|---|---|
| L'articolo ha un costo unitario alla data della vendita o prima di essa | Costo della vendita = quantità × quel costo unitario |
| L'articolo non ha alcun costo unitario | Costo della vendita = zero. Le quantità si muovono comunque. L'utile risulta sopravvalutato finché non si rimedia |

## Correzione del costo dell'inventario

I costi unitari **non** si aggiornano automaticamente a ogni acquisto. Si aggiornano eseguendo la funzione `Inventory Cost Correction`.

La funzione ripercorre in ordine di data tutti gli acquisti, le vendite, le svalutazioni dell'inventario e gli ordini di produzione di ciascun articolo, calcola la media mobile in ogni momento e confronta il risultato con i costi unitari esistenti. Poi mostra le modifiche che propone.

### Eseguirla

1. Andare in `Settings` → `Inventory Unit Costs` e fare clic su `Inventory Cost Correction`. In alternativa, nella scheda `Inventory Items`, fare clic su `Recalculate` sopra la colonna `Total cost`.
2. Manager elenca, articolo per articolo, i costi unitari che creerebbe, aggiornerebbe o eliminerebbe.
3. Lasciare selezionati quelli che si accettano e fare clic su `Apply Changes`.

I rendiconti cambiano subito: costo delle vendite, utile e valore della merce usano tutti i nuovi costi unitari.

### Quando eseguirla

- Prima di esaminare l'utile di un periodo: almeno una volta al mese.
- Dopo aver inserito o corretto acquisti con data passata.
- Dopo aver inserito ordini di produzione.
- A fine esercizio, prima di chiudere il periodo.

### Perché non è automatica

La modifica di un solo acquisto può cambiare il costo di tutte le vendite successive di quell'articolo e di tutto ciò che è stato prodotto con esso. Farlo in silenzio, a ogni salvataggio di un documento, farebbe cambiare i dati del passato senza preavviso. Eseguendola di persona si mantiene il controllo sul momento in cui i numeri cambiano.

La funzione rispetta la [data di chiusura](/accountants/lock-date/): i costi unitari di un periodo chiuso non vengono toccati.

### I costi unitari si possono impostare anche a mano

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. È utile per il metodo dei costi standard, o per assegnare a un articolo il suo primo costo nel giorno in cui si inizia.

## Lo stesso esempio con le date

| Data | Documento | Q.tà | Valore | Quantità posseduta | Costo totale | Media |
|---|---|--:|--:|--:|--:|--:|
| 1 mar | Fattura d'acquisto, 10 a 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mar | Fattura d'acquisto, 10 a 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mar | Fattura di vendita, 8 a 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

La funzione `Inventory Cost Correction` crea per l'articolo un solo costo unitario: 15 marzo, 6.00. La vendita del 15 marzo genera quindi queste registrazioni:

| Conto | Dare | Avere |
|---|--:|--:|
| Crediti vs. Clienti | 96.00 | |
| Inventario - vendite | | 96.00 |
| Inventario - costo | 48.00 | |
| Inventario | | 48.00 |

Finché non la si esegue, l'articolo non ha un costo unitario e le ultime due righe sono a zero.

## Che cosa rientra nel costo

| Documento | Effetto sul costo |
|---|---|
| Fattura d'acquisto, pagamento o nota spese con l'articolo | Aggiunge al conto `Inventory on hand` l'importo della riga, convertito nella valuta di riferimento al tasso di cambio del documento |
| `Freight-in` in una fattura d'acquisto | Aggiunge spese di spedizione, dazi e costi analoghi agli articoli di inventario di quella fattura, ripartiti in proporzione al valore di ciascuna riga |
| Una riga d'acquisto con l'articolo e il campo `Qty` vuoto | Aggiunge l'importo al valore dell'articolo senza cambiarne la quantità. Vedere [Trasporto fatturato da terzi](#freight-billed-by-someone-else) |
| Nota di addebito | Toglie l'importo reso |
| Ordine di produzione | Il costo dell'articolo finito è dato dai materiali impiegati più gli eventuali altri costi aggiunti. Vedere [Kit e ordini di produzione](/inventory/kits-and-production/) |
| Saldo iniziale | Quantità posseduta × il costo medio inserito |

L'imposta che si può recuperare non fa parte del costo.

### Esempio di spese di spedizione

Una fattura d'acquisto ha due righe: articolo A per 600 e articolo B per 400. La spedizione costa 100. Selezionare la casella `Freight-in` e aggiungere una riga di 100.

- Il costo dell'articolo A diventa 600 + 60 = 660.
- Il costo dell'articolo B diventa 400 + 40 = 440.

### Trasporto fatturato da terzi

La casella `Freight-in` funziona solo quando la spedizione è nella stessa fattura d'acquisto della merce. Spesso non è così: uno spedizioniere, un doganalista o l'ufficio doganale emettono una fattura a parte, oppure li si paga subito.

Questi costi vanno aggiunti agli articoli a mano. Nella fattura d'acquisto o nel pagamento relativi al trasporto:

1. Aggiungere una riga e scegliere l'articolo di inventario a cui il costo si riferisce.
2. Cancellare il contenuto del campo `Qty`, in modo che resti vuoto.
3. Inserire il costo come importo e indicare di che cosa si tratta nella descrizione.

L'importo viene aggiunto al valore dell'articolo nel conto `Inventory on hand`. La quantità non cambia, quindi il costo medio dell'articolo aumenta. Aggiungere una riga per ogni articolo che partecipa al costo.

::: example
Si acquistano 100 unità a 4.00 da un fornitore. Un corriere fattura 20.00 per la consegna. Nella fattura del corriere aggiungere una riga con l'articolo, senza quantità e con 20.00. L'articolo comprende ora 100 unità costate 420.00: una media di 4.20.
:::

Lo stesso tipo di riga si può usare nella fattura del fornitore stesso, al posto della casella `Freight-in`, quando il costo non va ripartito in proporzione al valore. Un articolo pesante ed economico può meritare una quota di spedizione maggiore rispetto a uno leggero e costoso. La ripartizione si decide liberamente.

I due documenti possono avere date diverse. Il costo aggiuntivo conta dalla data del documento di trasporto. Eseguire poi la funzione `Inventory Cost Correction`.

## Quando viene rilevato il costo

Il costo delle vendite viene registrato alla **data della fattura** (o alla data dell'incasso, per una vendita in contanti), non alla data di consegna. Il ricavo e il relativo costo ricadono nello stesso periodo.

## Anche un saldo iniziale richiede un costo unitario

Un saldo iniziale imposta la quantità e il valore di partenza. Non crea un costo unitario. Dopo aver inserito i saldi iniziali, eseguire la funzione `Inventory Cost Correction` quando sono presenti alcune transazioni, oppure aggiungere per ogni articolo un costo unitario con la data di inizio, pari al suo costo medio iniziale.

## Il campo Metodo di valutazione

Ogni articolo ha un campo `Valuation method` con le opzioni `First in, first out`, `Weighted average cost` e `Manual`. Indica il metodo adottato per l'articolo e può essere mostrato come colonna. La funzione `Inventory Cost Correction` calcola una media ponderata mobile.

Il rendiconto `Inventory Costing Calculation Worksheet` può valutare le rimanenze finali a una certa data sia con il metodo «primo entrato, primo uscito» sia con il costo medio ponderato. È uno strumento di calcolo e non modifica la contabilità.

## Per i contabili

::: accountant
- Il sistema è a inventario permanente. Gli acquisti vengono capitalizzati nel conto di controllo dell'inventario; il costo delle vendite viene rilasciato alla data della vendita, al costo unitario datato.
- Il costo unitario è una serie temporale di dati anagrafici, non uno strato a livello di transazione. Modificare o eliminare un costo unitario ricalcola il costo di tutte le uscite comprese nel suo intervallo di validità.
- La correzione percorre ogni articolo in ordine cronologico, mantiene quantità e valore progressivi, imposta il costo unitario di ogni giorno con uscite a valore ÷ quantità e accorpa i costi uguali consecutivi. Itera in modo che le catene di ordini di produzione convergano.
- Le uscite che porterebbero la quantità sotto zero vengono valorizzate quando entrate successive riportano la quantità a un valore non negativo.
- Al momento del rendiconto, per ogni articolo con quantità posseduta pari a zero o negativa e un valore residuo, quel valore viene spostato nel conto `Negative inventory clearing`. Vedere [Problemi di inventario](/inventory/troubleshooting/).
- Il rendiconto `Inventory Value Summary` deve coincidere con i conti di controllo dell'inventario nello stato patrimoniale.
:::
