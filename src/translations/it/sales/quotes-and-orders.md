---
title: "Preventivi e ordini di vendita"
navTitle: "Preventivi e ordini"
description: "Inviare un preventivo, trasformarlo in un ordine e poi in una fattura. A che cosa serve ciascun documento e che cosa significa il suo stato."
sourceHash: "543675053929"
---
Preventivi e ordini vengono prima della fattura. Nessuno dei due incide sulla contabilità: registrano intenzioni, non vendite.

| Documento | Che cosa dice | Incide sulla contabilità | Incide sulle quantità di magazzino |
|---|---|---|---|
| Preventivo | «Ecco quanto costerebbe» | No | No |
| Ordine di vendita | «Il cliente ha accettato di acquistare» | No | Riserva la merce |
| Fattura di vendita | «Il cliente ci deve del denaro» | Sì | Sì |
| Documento di trasporto | «La merce è stata consegnata» | No | Sì |

Usare solo quelli che servono. Molte aziende passano direttamente alla fattura.

## La catena

Ogni documento può essere trasformato nel successivo con `Copy to` nella sua schermata di visualizzazione. Manager copia il cliente e le righe e collega il nuovo documento a quello precedente.

1. Creare un preventivo. Inviarlo.
2. Il cliente accetta: aprire il preventivo, `Copy to` → `New Sales Order`.
3. È il momento di fatturare: aprire l'ordine, `Copy to` → `New Sales Invoice`.
4. Si spedisce: aprire la fattura o l'ordine, `Copy to` → `New Delivery Note`.

Le date e i numeri di riferimento non vengono copiati, quindi ogni documento ha i propri. Si possono anche saltare dei passaggi: un preventivo può essere copiato direttamente in una fattura.

## Preventivi

Attivare `Sales Quotes`, la scheda dei preventivi (nella versione italiana di Manager compare con il nome «Vendite»). Fare clic su `New Sales Quote`.

Il modulo è simile a quello di una fattura, con queste differenze:

| Campo | Significato |
|---|---|
| `Valid for` … `Days` | Per quanto tempo l'offerta resta valida. Trascorso questo periodo il preventivo risulta scaduto |
| `Cancelled` | Spuntare per contrassegnare un preventivo rifiutato dal cliente o ritirato |
| `Hide total amount` | Per i preventivi che elencano prezzi unitari senza un totale complessivo |

Altri usi, oltre alla semplice offerta di prezzo:

- **Un preventivo per chi non è ancora cliente.** Lasciare vuoto `Customer` e digitare il nome e l'indirizzo in `Billing address`. Vengono stampati nella posizione consueta. Se il preventivo va a buon fine, creare il cliente in quel momento. Finché non lo si fa, il nome non viene riportato quando si copia il preventivo in un ordine o in una fattura.
- **Una scelta fra più opzioni.** Elencare ogni opzione su una riga a sé e spuntare `Hide total amount`, così il preventivo non somma alternative di cui il cliente ne sceglierà una sola.
- **Una fattura pro forma, una proposta o un listino prezzi.** Spuntare `Custom title` e digitare il nome che il documento deve portare.
- **Prezzi aggiornati per un ordine ripetuto.** Aprire la fattura precedente e scegliere `Copy to` → `New Sales Quote`.

### Stato del preventivo

Lo stato viene determinato da Manager. Non lo si imposta a mano.

| Stato | Quando |
|---|---|
| `Active` | Il preventivo è aperto e ancora valido |
| `Accepted` | Ne è stato ricavato un ordine di vendita o una fattura di vendita |
| `Expired` | Il periodo di validità è trascorso senza ordine né fattura |
| `Cancelled` | È stato spuntato `Cancelled` |

Un preventivo diventa `Accepted` solo attraverso il collegamento a un ordine o a una fattura. `Copy to` crea il collegamento. Se l'ordine o la fattura vengono digitati a mano, scegliere il preventivo nel loro campo `Sales Quote`.

I preventivi `Active` ed `Expired` sono quelli in attesa di una decisione. Tenere l'elenco aggiornato: quando un cliente dice di no, spuntare `Cancelled` invece di eliminare il preventivo, così resta traccia di ciò che è stato offerto.

## Ordini di vendita

Attivare `Sales Orders`, la scheda degli ordini di vendita (nella versione italiana di Manager compare con il nome «Preventivi»). Fare clic su `New Sales Order`, oppure copiare da un preventivo.

Un ordine di vendita registra che il cliente si è impegnato. È utile soprattutto quando fra l'ordine e la fattura passa del tempo: merce da produrre o da acquistare, oppure consegne scaglionate.

### Colonne degli ordini

| Colonna | Significato |
|---|---|
| `Order Amount` | Il valore dell'ordine |
| `Invoice Amount` | Il totale delle fatture collegate |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` o `Invoiced` |
| `Qty reserved` | Per gli articoli di inventario: ciò che non è ancora stato né fatturato né consegnato |
| `Status` | `Pending`, `Completed` o `Cancelled` |

`Status` indica se l'ordine richiede ancora attenzione:

- `Pending` finché almeno un articolo di inventario dell'ordine non è stato né fatturato né consegnato.
- `Completed` quando ogni articolo di inventario dell'ordine è stato fatturato oppure consegnato, a seconda di quale evento si verifica per primo.
- `Cancelled` se è stato spuntato `Cancelled`.

Basta una delle due cose, perché da quel momento Manager segue la merce per il cliente, non per l'ordine. La merce fatturata ma non ancora consegnata compare in `Qty to deliver`. La merce consegnata ma non ancora fatturata compare in `Qty to invoice`. Entrambe sono colonne delle schede `Customers` e `Inventory Items`. Un ordine `Completed` può quindi avere ancora una consegna o una fattura da fare, ed è lì che vanno cercate. Per le ragioni di questa scelta, vedere [Perché funziona così](/inventory/quantities/#why-it-works-this-way).

Un ordine senza articoli di inventario è `Completed` quando le fatture collegate raggiungono il valore di `Order Amount`. Se un ordine ha sia articoli di inventario sia altre righe, `Status` segue soltanto gli articoli di inventario, quindi controllare anche `Invoice Status`.

Gli stati dell'ordine non dicono nulla sul pagamento: quello si segue sulla fattura.

Spuntare `Cancelled` su un ordine che non avrà seguito.

### Ordini e magazzino

Un ordine di vendita per articoli di inventario li riserva. `Qty reserved` dell'articolo aumenta e `Qty available` diminuisce, così si vede che la merce sullo scaffale è già promessa. Quando si fattura o si consegna a fronte dell'ordine, la prenotazione viene liberata e la merce passa in `Qty to deliver` o `Qty to invoice`. Vedere [Le quantità che Manager tiene sotto controllo](/inventory/quantities/).

### Fatturare una parte di un ordine

Copiare l'ordine in una fattura ed eliminare o ridurre le righe che per ora non si fatturano. L'ordine mostra `Partially Invoiced`. Ripetere più tardi per il resto. Ogni fattura deve mantenere il collegamento all'ordine: il campo `Sales Order` della fattura.

`Invoice Status` confronta importi, non righe. L'ordine è `Invoiced` quando le fatture collegate raggiungono almeno il valore di `Order Amount`. Se alla fine si fattura meno di quanto diceva l'ordine, per esempio dopo una variazione di prezzo, l'ordine resta `Partially Invoiced` finché non lo si modifica per farlo corrispondere. Una fattura digitata da zero e non collegata all'ordine non viene conteggiata affatto.

### Consegnare in più volte

Copiare l'ordine in un documento di trasporto per ciò che si spedisce adesso. In seguito copiare ogni documento di trasporto in una fattura, oppure fatturare l'intero ordine alla fine. Fino ad allora, ciò che è stato consegnato compare in `Qty to invoice` del cliente.

## Suggerimenti

- Dare a preventivi, ordini e fatture numerazioni distinte. Attivare `Automatic reference` in `Form Defaults` in ciascuna scheda.
- Per rivedere un preventivo: usare `Clone`, modificare la copia e spuntare `Cancelled` sull'originale.
- Preventivi e ordini possono essere ricorrenti. Vedere [Transazioni ricorrenti](/customize/recurring-transactions/).
