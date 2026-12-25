---
title: "Le quantità che Manager tiene sotto controllo"
navTitle: "Tipi di quantità"
description: "Quantità disponibile, posseduta, da consegnare, da ricevere, riservata e tutte le altre. Che cosa significa ciascuna, che cosa la modifica e un simulatore per fare delle prove."
sourceHash: "7a78d14c9cc2"
---
La maggior parte dei sistemi di magazzino conserva un solo numero per articolo: quanti ce ne sono. Manager ne conserva diversi, perché la domanda «quanti ne abbiamo?» ha più di una risposta corretta.

Si supponga di aver fatturato ieri 10 sedie a un cliente e che le sedie siano ancora in magazzino in attesa del corriere. Quante sedie si hanno? Dieci sono lì. Nessuna è più di proprietà dell'azienda. Manager mostra entrambi i fatti.

## Due domande

**Di chi è?** La proprietà cambia con le **fatture**. Una fattura d'acquisto rende la merce di proprietà dell'azienda. Una fattura di vendita la rende del cliente. La proprietà è ciò che conta per la contabilità: il valore della merce nello stato patrimoniale è il valore di ciò che si possiede.

**Dov'è?** Il luogo cambia con le **ricevute di beni e i documenti di trasporto**. Una ricevuta di beni mette la merce sullo scaffale. Un documento di trasporto la toglie. Questi documenti non riportano importi e non toccano mai la contabilità.

Lo scarto tra le due domande dà altri due numeri: la merce posseduta che non è ancora arrivata e la merce sullo scaffale che non è più propria.

## Le colonne delle quantità

Nella scheda `Inventory Items`, fare clic su `Edit columns` per mostrarle.

| Colonna | Significato | Come si calcola |
|---|---|---|
| `Qty on hand` | Fisicamente in proprio possesso | Merce ricevuta meno merce consegnata |
| `Qty to receive` | La fattura è arrivata, ma la merce no | Fatture d'acquisto meno ricevute di beni |
| `Qty to deliver` | La fattura è stata emessa, ma la merce non è stata consegnata | Fatture di vendita meno documenti di trasporto |
| `Qty owned` | Ciò che è di proprietà dell'azienda | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Promessa in ordini di vendita non ancora fatturati né consegnati | Dagli ordini di vendita |
| `Qty available` | Ciò che si potrebbe ancora promettere a un nuovo cliente | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | In ordini d'acquisto non ancora fatturati né ricevuti | Dagli ordini d'acquisto |
| `Qty to be available` | Ciò che si potrà vendere quando tutta la merce in arrivo sarà giunta | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Il livello di scorta che si vuole mantenere | Il punto di riordino impostato sull'articolo |
| `Qty to order` | Quante unità acquistare per tornare al livello desiderato | `Qty desired` − `Qty to be available`, quando il risultato è maggiore di zero |

Quella da ricordare:

**Quantità posseduta = Quantità disponibile + Quantità da ricevere − Quantità da consegnare**

## Provare

Registrare documenti per un articolo e osservare i numeri.

L'esempio parte dai quattro documenti e dalle quattro quantità più importanti. Fare clic su una fattura d'acquisto, una ricevuta di beni, una fattura di vendita e un documento di trasporto, poi provarli in un ordine diverso: consegnare prima di fatturare, o fatturare prima che la merce arrivi.

Quando questo è chiaro, usare il pulsante «+ Aggiungi» in alto nell'esempio per introdurre le fatture che spostano la merce in un solo passaggio, poi gli ordini, poi il riordino.

<div data-widget="inventory-qty"></div>

## Che cosa cambia con ogni documento

`q` è la quantità nella riga. Un trattino significa nessuna variazione.

| Documento | Posseduta | Disponibile | Da ricevere | Da consegnare | Riservata | In ordine |
|---|---|---|---|---|---|---|
| Ordine d'acquisto | – | – | – | – | – | +q |
| Fattura d'acquisto | +q | – | +q | – | – | −q se collegata all'ordine |
| Fattura d'acquisto con la casella `Also acts as goods receipt` | +q | +q | – | – | – | −q se collegata |
| Ricevuta di beni | – | +q | −q | – | – | −q se collegata e non ancora fatturata |
| Nota di addebito (reso al fornitore) | −q | – | −q | – | – | – |
| Nota di addebito con la casella `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Ordine di vendita | – | – | – | – | +q | – |
| Fattura di vendita | −q | – | – | +q | −q se collegata all'ordine | – |
| Fattura di vendita con la casella `Also acts as delivery note` | −q | −q | – | – | −q se collegata | – |
| Documento di trasporto | – | −q | – | −q | −q se collegato e non ancora fatturato | – |
| Nota di credito (reso dal cliente) | +q | – | – | −q | – | – |
| Nota di credito con la casella `Also acts as delivery note` | +q | +q | – | – | – | – |
| Incasso con l'articolo in una riga (vendita in contanti) | −q | −q | – | – | – | – |
| Pagamento o nota spese con l'articolo (acquisto in contanti) | +q | +q | – | – | – | – |
| Svalutazione dell'inventario | −q | −q | – | – | – | – |
| Trasferimento di inventario | – | −q in una posizione, +q in un'altra | – | – | – | – |
| Ordine di produzione | Articolo finito +, materiali − | Lo stesso | – | – | – | – |

Le vendite e gli acquisti in contanti spostano la merce subito: non c'è una fase «da consegnare» quando il cliente esce con la merce.

### Come vengono evasi gli ordini

Una riga d'ordine smette di contare come riservata, o in ordine, non appena viene fatturata **oppure** consegnata, a seconda di quale evento si verifica per primo. Da quel momento la quantità è seguita nella colonna `Qty to deliver` o `Qty to receive`, oppure è semplicemente uscita.

Perché questo funzioni, la fattura o il documento di trasporto devono essere collegati all'ordine. Lo sono quando vengono creati con `Copy to` a partire dall'ordine, oppure quando si sceglie l'ordine nel loro modulo.

## La casella che decide tutto

In una fattura di vendita: `Also acts as delivery note`.
In una fattura d'acquisto: `Also acts as goods receipt`.

| | Casella selezionata | Casella non selezionata |
|---|---|---|
| Fattura di vendita | La merce esce subito dalla colonna `Qty on hand` | La merce resta in magazzino e compare nella colonna `Qty to deliver` finché non si inserisce un documento di trasporto |
| Fattura d'acquisto | La merce viene aggiunta subito alla colonna `Qty on hand` | La merce compare nella colonna `Qty to receive` finché non si inserisce una ricevuta di beni |

È una scelta fatta su ogni documento, non un'impostazione dell'azienda o dell'articolo. Manager non verifica se le schede `Delivery Notes` o `Goods Receipts` sono attive.

::: warning L'errore di inventario più comune
Se non si seleziona mai la casella e non si inseriscono mai documenti di trasporto né ricevute di beni, il valore della colonna `Qty on hand` resta quello di partenza, mentre quelli delle colonne `Qty to deliver` e `Qty to receive` crescono senza limite. Il valore della colonna `Qty owned` resta comunque corretto.

Decidere come si lavora, poi impostarlo in `Form Defaults`:

- **La merce si muove con la fattura:** selezionare entrambe le caselle in `Form Defaults` per le fatture di vendita e le fatture d'acquisto.
- **La merce si muove separatamente:** lasciare le caselle deselezionate e usare le schede `Delivery Notes` e `Goods Receipts`.
:::

## Esempio pratico

Si vendono sedie. In magazzino non c'è nulla.

| Passaggio | Documento | Disponibile | Da ricevere | Da consegnare | Posseduta | Riservata | In ordine |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Ordine d'acquisto per 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Fattura d'acquisto per 20, collegata all'ordine | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Ricevuta di beni per 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Ordine di vendita per 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Fattura di vendita per 8, collegata all'ordine | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Documento di trasporto per 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Dopo il passaggio 4, il valore della colonna `Qty available` è 12: venti sullo scaffale, otto promesse. Dopo il passaggio 5 è ancora 12: venti sullo scaffale, otto appartenenti a un cliente.

## Esaminare il dettaglio

Ogni quantità è un collegamento.

| Fare clic su | Per vedere |
|---|---|
| `Qty on hand` | La quantità in ciascuna posizione dell'inventario, poi le transazioni |
| `Qty owned` | Tutte le transazioni dell'articolo, con un totale progressivo |
| `Qty to deliver` | Quali clienti stanno aspettando |
| `Qty to receive` | Quali fornitori devono ancora consegnare |
| `Qty reserved` | Gli ordini di vendita |
| `Qty on order` | Gli ordini d'acquisto |

## Riordino

Selezionare la casella `Reorder point` su un articolo e compilare il campo `Qty desired`. Aggiungere all'elenco la colonna `Qty to order`. Ordinando l'elenco in base a questa colonna si ottiene una lista della spesa che tiene già conto della merce in arrivo e di quella già promessa.

## Una quantità disponibile negativa

Manager consente al valore della colonna `Qty on hand` di scendere sotto zero e lo mostra in rosso. Significa che, secondo quanto è stato inserito, è uscita più merce di quanta ne sia entrata. Cause abituali: una ricevuta di beni non inserita, un acquisto inserito dopo la vendita, oppure una fattura d'acquisto senza la casella `Also acts as goods receipt`. Vedere [Problemi di inventario](/inventory/troubleshooting/).
