---
title: "Nozioni di base sull'inventario"
description: "Che cos'è un articolo di inventario, come si crea e che cosa succede quando lo si acquista e lo si vende."
sourceHash: "8b1343ea0c40"
---
Un articolo di inventario è un bene fisico che si acquista o si produce, si tiene in magazzino e si vende. Manager ne registra due aspetti: **quante unità** si possiedono e **quanto sono costate**.

Gli articoli di inventario servono quando occorre conoscere le quantità o l'utile su ciascun prodotto. Chi vende solo servizi, o acquista beni e li utilizza subito, non ne ha bisogno. Per i servizi e i compensi che si fatturano ripetutamente si usano gli articoli non inventariati: vedere [Fatture di vendita](/sales/sales-invoices/).

## Il concetto in un paragrafo

Acquistare merce non è una spesa. Si scambia denaro con beni, e i beni restano nello stato patrimoniale, nel conto `Inventory on hand`. Quando si vende un articolo succedono due cose: il prezzo di vendita è un ricavo (conto `Inventory - sales`) e il costo di quell'articolo passa dal conto `Inventory on hand` a un conto di spesa (`Inventory - cost`). La differenza è l'utile lordo sulla vendita.

## Creare un articolo

Attivare la scheda `Inventory Items` con `Customize`. Aprirla e fare clic su `New Inventory Item`.

| Campo | A che cosa serve |
|---|---|
| `Item code` | Facoltativo. Un codice di magazzino o SKU. Viene mostrato come «codice - nome». Non usare numeri di serie: ogni unità diventerebbe un articolo distinto |
| `Item name` | Il nome dell'articolo sui documenti |
| `Unit Name` | Facoltativo: pezzo, scatola, kg, metro. Viene stampato dopo le quantità. Un articolo ha una sola unità, quindi va acquistato, venduto e contato in quella unità |
| `Valuation method` | Un'etichetta che indica il metodo adottato. Per sapere come Manager calcola il costo, vedere [Valorizzazione dell'inventario](/inventory/costing/) |
| `Division` | Se si usano le divisioni |
| `Control account` | Se sono stati creati conti di controllo personalizzati per l'inventario |
| `Reorder point` | Selezionare per impostare il campo `Qty desired`: il livello di scorta che si vuole mantenere. Manager indica poi quante unità ordinare |
| `Custom income account` | Selezionare per registrare le vendite di questo articolo in un conto diverso da `Inventory - sales` |
| `Custom expense account` | Selezionare per registrare il relativo costo delle vendite in un conto diverso da `Inventory - cost` |
| `Autofill` → `Line description` | Testo inserito nella riga quando si sceglie l'articolo |
| `Autofill` → `Purchases` → `Unit price` | Il prezzo d'acquisto abituale |
| `Autofill` → `Sales` → `Unit price` | Il prezzo di vendita abituale |
| `Autofill` → `Tax Code` | Il codice di tassazione inserito nella riga |
| `Hide item name on printed documents` | Stampa solo il codice |
| `Inactive` | Nasconde un articolo che non si vende più |

Se in seguito si modificano i prezzi o il testo di compilazione automatica di un articolo, la modifica vale solo per i nuovi documenti. I documenti già inseriti conservano i propri valori.

Un articolo nuovo non ha quantità. Per la merce già in magazzino occorre inserire un saldo iniziale: vedere [Saldi iniziali](/accountants/starting-balances/).

Quando si aggiunge il primo articolo, nel piano dei conti compaiono quattro conti:

| Conto | Tipo | Contiene |
|---|---|---|
| `Inventory on hand` | Attivo | Il costo della merce posseduta |
| `Inventory - sales` | Ricavi | Le vendite di articoli di inventario |
| `Inventory - cost` | Spese | Il costo degli articoli venduti |
| `Negative inventory clearing` | Attivo | Di solito vuoto. Vedere [Problemi di inventario](/inventory/troubleshooting/) |

## Acquistare merce

Scegliere l'articolo nella riga di una fattura d'acquisto (o di un pagamento, se si paga subito). Inserire la quantità e il prezzo pagato.

Un acquisto di 10 unità a 5.00:

| Conto | Dare | Avere |
|---|--:|--:|
| Inventario | 50.00 | |
| Debiti vs. Fornitori | | 50.00 |

Ancora nessuna spesa.

## Vendere merce

Scegliere l'articolo nella riga di una fattura di vendita (o di un incasso, per una vendita in contanti). Inserire la quantità e il prezzo di vendita.

Una vendita di 4 unità a 12.00, costate 5.00 ciascuna:

| Conto | Dare | Avere |
|---|--:|--:|
| Crediti vs. Clienti | 48.00 | |
| Inventario - vendite | | 48.00 |
| Inventario - costo | 20.00 | |
| Inventario | | 20.00 |

Utile lordo: 28.00. La seconda coppia di righe non va mai digitata. La aggiunge Manager, usando il costo unitario dell'articolo alla data della vendita.

::: warning Due cose indispensabili perché tutto funzioni
**1. Comunicare a Manager quando la merce arriva ed esce fisicamente.** Una fattura cambia il proprietario della merce. Non la mette sullo scaffale né la toglie, a meno che non si selezioni la casella `Also acts as goods receipt` (fatture d'acquisto) o `Also acts as delivery note` (fatture di vendita), oppure si inseriscano ricevute di beni e documenti di trasporto separati. Vedere [Le quantità che Manager tiene sotto controllo](/inventory/quantities/).

**2. Tenere aggiornati i costi unitari.** Il costo di una vendita deriva dal costo unitario dell'articolo, e i costi unitari si aggiornano quando si esegue la funzione `Inventory Cost Correction`. Se un articolo non ha un costo unitario, le sue vendite vengono registrate con costo zero. Vedere [Valorizzazione dell'inventario](/inventory/costing/).
:::

## Resi e sostituzioni

La merce restituita da un cliente a cui è stata emessa fattura si registra con una [nota di credito](/sales/credit-notes/). La merce rimandata a un fornitore che ha emesso fattura si registra con una [nota di addebito](/purchases/debit-notes/).

Quando non c'è alcuna fattura, perché la merce è stata pagata subito, lo scambio si può registrare in un solo documento. Si assegna a ogni articolo una riga propria e si inserisce una quantità **negativa** per l'articolo reso.

| Chi | Documento | Quantità positiva | Quantità negativa |
|---|---|---|---|
| Un cliente sostituisce un articolo | Incasso | L'articolo che il cliente prende | L'articolo che il cliente riporta |
| Si sostituisce un articolo presso un fornitore | Pagamento | L'articolo che si riceve | L'articolo che si rimanda |

Per l'articolo reso usare lo stesso prezzo e lo stesso codice di tassazione della vendita o dell'acquisto originali. Il totale è la differenza di prezzo. Un totale negativo significa che il denaro va nella direzione opposta: in un incasso, si sta rimborsando il cliente.

::: example
Un cliente che ha pagato 195 in contanti per una lampada la riporta e prende al suo posto un kit lampada dal prezzo di 87. Inserire un incasso con due righe: kit lampada, quantità 1, prezzo 87, e lampada, quantità −1, prezzo 195. Il totale è −108, l'importo da restituire. Le lampade aumentano di una unità e i kit lampada diminuiscono di una.
:::

Usare un incasso per un cliente e un pagamento per un fornitore, non il contrario. Un incasso tratta le proprie righe come vendite, quindi l'articolo reso storna il ricavo e il costo delle vendite. Un pagamento tratta le proprie righe come acquisti, quindi l'articolo reso esce dal conto `Inventory on hand` al prezzo inserito.

## Leggere la scheda Oggetti inventario

L'elenco inizia con queste colonne:

| Colonna | Significato |
|---|---|
| `Item name` | |
| `Qty owned` | Quante unità si possiedono |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Quanto è costata la merce posseduta. Il totale di questa colonna corrisponde al conto `Inventory on hand` |

Le colonne delle quantità sono molte di più. Si aggiungono con `Edit columns`. Sono tutte spiegate in [Le quantità che Manager tiene sotto controllo](/inventory/quantities/).

Fare clic su qualsiasi cifra per vedere le transazioni da cui deriva.

## Una configurazione semplice che funziona

Per un piccolo negozio o un commerciante che non ha bisogno di documenti di trasporto né di ricevute di beni:

1. Attivare le schede `Inventory Items`, `Suppliers`, `Purchase Invoices` e, se si vende a credito, `Customers` e `Sales Invoices`.
2. In `Form Defaults` per le fatture d'acquisto selezionare la casella `Also acts as goods receipt`. In `Form Defaults` per le fatture di vendita selezionare la casella `Also acts as delivery note`.
3. Creare gli articoli con i prezzi di vendita.
4. Inserire acquisti e vendite man mano che avvengono.
5. Una volta al mese, o prima di esaminare l'utile, eseguire la funzione `Inventory Cost Correction`.
6. Contare la merce di tanto in tanto e scaricare la differenza. Vedere [Posizioni, trasferimenti e svalutazioni](/inventory/locations-and-write-offs/).

## Rendiconti

| Rendiconto | Mostra |
|---|---|
| `Inventory Value Summary` | Per ogni articolo in un periodo: valore iniziale, acquisti, produzione, rettifiche, costo delle vendite, valore finale |
| `Inventory Quantity Summary` | Lo stesso in unità |
| `Inventory Profit Margin` | Vendite, costo delle vendite, utile e margine per ogni articolo |
| `Inventory Price List` | I prezzi di vendita |
| `Inventory Quantity by Location` | La quantità presente in ciascuna posizione |
