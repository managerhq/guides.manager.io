---
title: "Documenti di trasporto"
description: "Registrare l'uscita della merce separatamente dalla sua fatturazione."
sourceHash: "e7ca13e9f2eb"
---
Un documento di trasporto elenca la merce consegnata a un cliente. Riporta le quantità e non i prezzi. Accompagna la merce, e il cliente lo firma.

In Manager un documento di trasporto modifica soltanto le quantità di magazzino. Non tocca mai la contabilità.

## Servono i documenti di trasporto?

| La situazione | Usare i documenti di trasporto? |
|---|---|
| Si vendono servizi | No |
| La merce esce quando si fattura, o quasi | No. Spuntare invece `Also acts as delivery note` sulle fatture |
| Si spedisce prima o dopo la fatturazione e occorre sapere che cosa resta da consegnare | Sì |
| Ci sono più magazzini e occorre registrare da quale è uscita la merce | Sì |

::: warning Se si vendono articoli di inventario, scegliere una delle due strade
In Manager una fattura per articoli di inventario non toglie da sola la merce dallo scaffale. Registra che si deve della merce al cliente (`Qty to deliver`). La merce esce da `Qty on hand` quando si inserisce un documento di trasporto, oppure quando sulla fattura è spuntato `Also acts as delivery note`.

Se non si fa né l'una né l'altra cosa, `Qty on hand` non diminuisce mai. Se non si vogliono usare i documenti di trasporto, spuntare `Also acts as delivery note` in `Form Defaults` per le fatture di vendita, così è attivo su ogni nuova fattura.
:::

## Creare un documento di trasporto

Attivare `Delivery Notes`. Di solito si parte dalla fattura o dall'ordine di vendita: aprirlo e scegliere `Copy to` → `New Delivery Note`.

| Campo | Che cosa inserire |
|---|---|
| `Delivery date` | Quando è uscita la merce |
| `Reference` | Il numero del documento di trasporto |
| `From` | La posizione dell'inventario da cui è uscita la merce |
| `To` | Il cliente |
| `Order number`, `Invoice number` | Collegamenti all'ordine di vendita e alla fattura di vendita |
| `Delivery address` | Dall'anagrafica del cliente |
| Righe | `Item`, `Description`, `Qty` |

Cose da sapere sul modulo:

- `Delivery address` viene compilato solo se nell'anagrafica del cliente è presente un valore in `Delivery address`. Manager non ripiega sull'indirizzo di fatturazione, quindi digitare l'indirizzo se il campo è vuoto.
- Un documento di trasporto preleva la merce da una sola posizione dell'inventario. Per merce che esce da due posizioni servono due documenti di trasporto.
- È il collegamento all'ordine di vendita che permette a Manager di liberare la `Qty reserved` dell'ordine e di determinarne il valore di `Status`. `Copy to` compila i collegamenti automaticamente. Se si digita un documento di trasporto da zero, scegliere a mano l'ordine e la fattura.
- `Custom title` rinomina il documento, per esempio in «Packing List».
- Merce che rientra dal cliente: inserire un documento di trasporto con `Qty` negativa che accompagni la [nota di credito](/sales/credit-notes/), a meno che sulla nota di credito sia spuntato `Also acts as delivery note`.

## Che cosa fa

Per ogni articolo di inventario presente nel documento:

- `Qty on hand` diminuisce.
- `Qty to deliver` diminuisce, se la merce è già stata fatturata al cliente.
- `Qty to invoice` aumenta, in caso contrario. Diminuisce di nuovo quando la si fattura.

`Qty owned` non cambia: la proprietà passa al cliente con la fattura, non con la consegna. Tutto questo è spiegato, con un esempio con cui fare delle prove, in [Le quantità che Manager tiene sotto controllo](/inventory/quantities/).

## Vedere che cosa resta da consegnare

- Scheda `Customers`, colonna `Qty to deliver`: fare clic su una cifra per vedere gli articoli.
- Scheda `Inventory Items`, colonna `Qty to deliver`: fare clic su una cifra per vedere i clienti.
- Scheda `Sales Orders`, colonna `Qty reserved`: merce in ordini che non è stata né fatturata né consegnata.

## Vedere che cosa resta da fatturare

La merce consegnata prima di essere fatturata si dimentica facilmente. Manager la tiene in vista:

- Scheda `Customers`, colonna `Qty to invoice`: fare clic su una cifra per vedere gli articoli.
- Scheda `Inventory Items`, colonna `Qty to invoice`: fare clic su una cifra per vedere i clienti.
