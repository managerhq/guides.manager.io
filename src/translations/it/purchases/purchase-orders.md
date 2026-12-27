---
title: "Preventivi d'acquisto, ordini e ricevute di beni"
description: "Chiedere i prezzi ai fornitori, emettere ordini e registrare l'arrivo della merce separatamente dalla fattura."
navTitle: "Ordini e ricevute di beni"
sourceHash: "5aa6aea78fda"
---
Questi tre documenti ruotano attorno alla fattura d'acquisto. Nessuno di essi incide sui conti.

| Documento | Dice | Incide sui conti | Incide sulle quantità di magazzino |
|---|---|---|---|
| Preventivo d'acquisto | «Quanto costerebbe?» oppure «Questo è ciò che il fornitore ha offerto» | No | No |
| Ordine d'acquisto | «Ordiniamo questo» | No | `Qty on order` |
| Fattura d'acquisto | «Siamo in debito con il fornitore» | Sì | Sì |
| Ricevuta di beni | «La merce è arrivata» | No | Sì |

Usare soltanto ciò che serve. A un'azienda che compra al banco non ne serve nessuno.

## La catena

Ciascuno può essere copiato nel successivo con `Copy to`:

1. Preventivo d'acquisto → `New Purchase Order`
2. Ordine d'acquisto → `New Goods Receipt` quando arriva la merce
3. Ordine d'acquisto → `New Purchase Invoice` quando arriva la fattura

Il nuovo documento è collegato a quello da cui deriva.

`Copy to` permette anche di passare dalle vendite agli acquisti. Se la merce viene acquistata soltanto dopo che un cliente l'ha ordinata, aprire il preventivo di vendita, l'ordine di vendita o la fattura di vendita e usare `Copy to` → `New Purchase Order`. Le righe vengono riportate e si sceglie il fornitore. Quando le righe provengono da più fornitori, copiare una volta per ciascuno ed eliminare le righe che non lo riguardano.

## Preventivi d'acquisto

Attivare `Purchase Quotes`. Servono per registrare le offerte dei fornitori oppure per inviare una richiesta.

Selezionare `Request for quotation` per produrre un documento che elenca ciò che si desidera, senza prezzi, da inviare ai fornitori.

Quando il fornitore risponde, si può modificare la richiesta, deselezionare `Request for quotation` e compilare i suoi prezzi, oppure lasciare la richiesta com'è e inserire la sua offerta come secondo preventivo d'acquisto. Il secondo modo conserva traccia di entrambi.

| Stato | Quando |
|---|---|
| `Active` | Aperto |
| `Accepted` | Ne è stato creato un ordine d'acquisto o una fattura d'acquisto |
| `Cancelled` | È stata selezionata l'opzione `Cancelled` |

## Ordini d'acquisto

Attivare `Purchase Orders`. Fare clic su `New Purchase Order`, inserire il fornitore e le righe, e inviarlo al fornitore con `Email`, `PDF` o `Print`.

| Colonna | Significato |
|---|---|
| `Order Amount` | Il valore dell'ordine |
| `Invoice Amount` | Il totale delle fatture d'acquisto collegate |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` oppure `Invoiced` |
| `Qty on order` | Per gli articoli d'inventario: ciò che non è ancora stato né fatturato né ricevuto |
| `Status` | `Pending`, `Completed` oppure `Cancelled` |

Un ordine d'acquisto di articoli d'inventario aumenta il valore `Qty on order` di quegli articoli: così si sa che la merce è in arrivo prima di riordinarla per errore.

`Status` indica se l'ordine richiede ancora attenzione:

- `Pending` finché almeno un articolo d'inventario dell'ordine non è stato né fatturato né ricevuto.
- `Completed` quando ogni articolo d'inventario dell'ordine è stato fatturato oppure ricevuto, a seconda di quale evento si verifica per primo.
- `Cancelled` se è stata selezionata l'opzione `Cancelled`.

Basta una delle due cose, perché da quel momento Manager segue la merce per il fornitore, non per l'ordine. La merce fatturata ma non ancora ricevuta compare in `Qty to receive`. La merce ricevuta ma non ancora fatturata compare in `Qty awaiting invoice`. Entrambe sono colonne delle schede `Suppliers` e `Inventory Items`. Un ordine `Completed` può quindi avere ancora merce o una fattura in arrivo, ed è lì che vanno cercate. Per le ragioni di questa scelta, vedere [Perché funziona così](/inventory/quantities/#why-it-works-this-way).

Un ordine senza articoli d'inventario è `Completed` quando le fatture collegate raggiungono il valore di `Order Amount`. Se un ordine ha sia articoli d'inventario sia altre righe, `Status` segue soltanto gli articoli d'inventario, quindi controllare anche `Invoice Status`.

Le righe di un ordine d'acquisto possono riportare un valore nel campo `Project`. La scheda [Divisioni e progetti](/accountants/divisions-and-projects/) mostra gli ordini d'acquisto non fatturati come costi impegnati.

Selezionare `Cancelled` su un ordine che non verrà evaso.

## Ricevute di beni

Una ricevuta di beni registra che la merce è fisicamente arrivata. Contiene quantità e nessun prezzo.

### Servono le ricevute di beni?

| La situazione | Usare le ricevute di beni? |
|---|---|
| Non si tiene merce a magazzino | No |
| Merce e fattura arrivano insieme, o quasi | No. Selezionare `Also acts as goods receipt` sulle fatture d'acquisto |
| La merce arriva prima o dopo la fattura, e occorre sapere che cosa non è arrivato | Sì |
| Ci sono più posizioni e occorre registrare dove è andata la merce | Sì |

::: warning Se si acquistano articoli d'inventario, scegliere una delle due soluzioni
Una fattura d'acquisto di articoli d'inventario rende la merce di proprietà dell'azienda in Manager, ma non la mette sullo scaffale. La merce resta in attesa in `Qty to receive` finché non viene inserita una ricevuta di beni, oppure finché sulla fattura non è selezionata l'opzione `Also acts as goods receipt`.

Se non si vogliono usare le ricevute di beni, selezionare `Also acts as goods receipt` in `Form Defaults` per le fatture d'acquisto.
:::

### Creare una ricevuta di beni

Attivare `Goods Receipts`. Copiare dall'ordine d'acquisto o dalla fattura, oppure fare clic su `New Goods Receipt`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | Quando è arrivata la merce |
| `Reference` | Il proprio numero, oppure il numero del documento di trasporto del fornitore |
| `From` | Il fornitore |
| `To` | La posizione dell'inventario in cui è stata messa la merce |
| Collegamenti a ordine e fattura | L'ordine d'acquisto e la fattura d'acquisto |
| Righe | `Item`, `Qty` |

Aumenta il valore `Qty on hand`. Se il fornitore ha già fatturato la merce, riduce il valore `Qty to receive`. In caso contrario aumenta il valore `Qty awaiting invoice`, che scende di nuovo quando si inserisce la fattura d'acquisto. Vedere [Le quantità che Manager tiene sotto controllo](/inventory/quantities/).

## Consegne incomplete

Il fornitore invia 80 pezzi dei 100 ordinati.

1. Ricevuta di beni per 80. `Qty on hand` aumenta di 80, e `Qty awaiting invoice` mostra 80 finché non si inserisce la fattura.
2. Se il fornitore fattura tutti i 100, `Qty to receive` mostra 20 finché non arriva il resto.
3. Se ne fattura soltanto 80, l'ordine mostra `Partially Invoiced` e `Qty on order` mostra 20.
