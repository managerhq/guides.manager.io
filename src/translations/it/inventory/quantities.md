---
title: "Le quantità che Manager tiene sotto controllo"
navTitle: "Tipi di quantità"
description: "Quantità disponibile, posseduta, da consegnare, da fatturare, da ricevere, riservata e tutte le altre. Che cosa significa ciascuna, che cosa la modifica e un simulatore per fare delle prove."
sourceHash: "41f0388ef16c"
---
La maggior parte dei sistemi di magazzino conserva un solo numero per articolo: quanti ce ne sono. Manager ne conserva diversi, perché la domanda «quanti ne abbiamo?» ha più di una risposta corretta.

Si supponga di aver fatturato ieri 10 sedie a un cliente e che le sedie siano ancora in magazzino in attesa del corriere. Quante sedie si hanno? Dieci sono lì. Nessuna è più di proprietà dell'azienda. Manager mostra entrambi i fatti.

## Due domande

**Di chi è?** La proprietà cambia con le **fatture**. Una fattura d'acquisto rende la merce di proprietà dell'azienda. Una fattura di vendita la rende del cliente. La proprietà è ciò che conta per la contabilità: il valore della merce nello stato patrimoniale è il valore di ciò che si possiede.

**Dov'è?** Il luogo cambia con le **ricevute di beni e i documenti di trasporto**. Una ricevuta di beni mette la merce sullo scaffale. Un documento di trasporto la toglie. Questi documenti non riportano importi e non toccano mai la contabilità.

Lo scarto tra le due domande dà altri due numeri: la merce posseduta che non è ancora arrivata e la merce sullo scaffale che non è più propria.

Lo scarto può andare anche nell'altro senso, quando la merce si muove prima della fattura: la merce sullo scaffale che non è ancora propria e la merce che è uscita ma è ancora propria. Questo dà altri due numeri.

## Le colonne delle quantità

Nella scheda `Inventory Items`, fare clic su `Edit columns` per mostrarle.

| Colonna | Significato | Come si calcola |
|---|---|---|
| `Qty on hand` | Fisicamente in proprio possesso | Merce ricevuta meno merce consegnata |
| `Qty to receive` | La fattura è arrivata, ma la merce no | Fatture d'acquisto meno ricevute di beni |
| `Qty awaiting invoice` | La merce è arrivata, ma il fornitore non l'ha fatturata | Ricevute di beni meno fatture d'acquisto |
| `Qty to deliver` | La fattura è stata emessa, ma la merce non è stata consegnata | Fatture di vendita meno documenti di trasporto |
| `Qty to invoice` | La merce è stata consegnata, ma la fattura non è stata emessa | Documenti di trasporto meno fatture di vendita |
| `Qty owned` | Ciò che è di proprietà dell'azienda | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Promessa in ordini di vendita non ancora fatturati né consegnati | Dagli ordini di vendita |
| `Qty available` | Ciò che si potrebbe ancora promettere a un nuovo cliente | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | In ordini d'acquisto non ancora fatturati né ricevuti | Dagli ordini d'acquisto |
| `Qty to be available` | Ciò che si potrà vendere quando tutta la merce in arrivo sarà giunta | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Il livello di scorta che si vuole mantenere | Il punto di riordino impostato sull'articolo |
| `Qty to order` | Quante unità acquistare per tornare al livello desiderato | `Qty desired` − `Qty to be available`, quando il risultato è maggiore di zero |

`Qty to deliver` e `Qty to invoice` sono le due facce di un unico saldo, tenuto per ciascun cliente: fatture di vendita meno documenti di trasporto. Quando a un cliente è stato fatturato più di quanto gli è stato consegnato, la differenza è in `Qty to deliver`. Quando gli è stato consegnato più di quanto gli è stato fatturato, è in `Qty to invoice`. Un cliente non ha mai entrambe per lo stesso articolo.

`Qty to receive` e `Qty awaiting invoice` funzionano allo stesso modo per ciascun fornitore.

Poiché il saldo è tenuto per ciascun cliente e ciascun fornitore, l'uno non annulla l'altro. Se si devono 10 sedie a un cliente e se ne sono consegnate 4 a un altro senza fatturarle, l'articolo mostra `Qty to deliver` 10 e `Qty to invoice` 4.

Quella da ricordare, quando la fattura viene sempre per prima:

**Quantità posseduta = Quantità disponibile + Quantità da ricevere − Quantità da consegnare**

La versione completa, per quando la merce si muove anche prima della fattura:

**Quantità posseduta = Quantità disponibile + Quantità da ricevere − Quantità in attesa di fattura − Quantità da consegnare + Quantità da fatturare**

## Provare

Registrare documenti per un articolo e osservare i numeri.

L'esempio parte dai quattro documenti e dalle quattro quantità più importanti. Fare clic su una fattura d'acquisto, una ricevuta di beni, una fattura di vendita e un documento di trasporto, poi provarli in un ordine diverso: consegnare prima di fatturare, o ricevere la merce prima che il fornitore la fatturi. `Qty to invoice` e `Qty awaiting invoice` compaiono nell'esempio la prima volta che servono.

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

### Quando la merce si muove prima della fattura

La tabella qui sopra presuppone che la fattura venga per prima. Quando è la merce a muoversi per prima, cambia l'altra quantità della coppia:

| Documento | Che cosa cambia |
|---|---|
| Documento di trasporto per merce non ancora fatturata | `Qty to invoice` +q, e `Qty to deliver` non cambia |
| Fattura di vendita per merce già consegnata | `Qty to invoice` −q, e `Qty to deliver` non cambia |
| Ricevuta di beni per merce non ancora fatturata | `Qty awaiting invoice` +q, e `Qty to receive` non cambia |
| Fattura d'acquisto per merce già ricevuta | `Qty awaiting invoice` −q, e `Qty to receive` non cambia |

La quantità posseduta e quella disponibile cambiano come nella tabella qui sopra.

Manager abbina fatture e movimenti per cliente e articolo, o per fornitore e articolo, non documento per documento. La fattura di vendita non deve indicare il documento di trasporto, e nessuno dei due deve essere collegato a un ordine di vendita.

Un documento può fare un po' dell'una e un po' dell'altra cosa. Se a un cliente sono state fatturate 6 sedie che sono ancora in magazzino e se ne consegnano 10, `Qty to deliver` scende di 6 e `Qty to invoice` sale di 4.

### Come vengono evasi gli ordini

Una riga d'ordine smette di contare come riservata, o in ordine, non appena viene fatturata **oppure** consegnata, a seconda di quale evento si verifica per primo. Da quel momento la quantità è seguita per il cliente o per il fornitore, non per l'ordine, oppure è semplicemente uscita:

| Che cosa è avvenuto per primo | Dove va la quantità |
|---|---|
| Fattura di vendita | `Qty to deliver`, finché non si consegna |
| Documento di trasporto | `Qty to invoice`, finché non si fattura |
| Fattura d'acquisto | `Qty to receive`, finché la merce non arriva |
| Ricevuta di beni | `Qty awaiting invoice`, finché il fornitore non emette la fattura |

Ecco perché basta una delle due cose per chiudere con l'ordine. Qualunque sia la metà che deve ancora venire, c'è una quantità che continua a ricordarla.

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

La stessa vendita con la merce che esce per prima. I passaggi da 1 a 4 sono come sopra.

| Passaggio | Documento | Disponibile | Da consegnare | Da fatturare | Posseduta | Riservata |
|---|---|--:|--:|--:|--:|--:|
| 4 | Ordine di vendita per 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Documento di trasporto per 8, collegato all'ordine | 12 | 0 | 8 | 20 | 0 |
| 6 | Fattura di vendita per 8 | 12 | 0 | 0 | 12 | 0 |

Dopo il passaggio 5 le sedie sono uscite, l'ordine non riserva più nulla e se ne possiedono ancora 20: le otto nella colonna `Qty to invoice` restano proprie finché non vengono fatturate.

## Esaminare il dettaglio

Ogni quantità è un collegamento.

| Fare clic su | Per vedere |
|---|---|
| `Qty on hand` | La quantità in ciascuna posizione dell'inventario, poi le transazioni |
| `Qty owned` | Tutte le transazioni dell'articolo, con un totale progressivo |
| `Qty to deliver` | Quali clienti stanno aspettando |
| `Qty to invoice` | Quali clienti hanno merce non ancora fatturata |
| `Qty to receive` | Quali fornitori devono ancora consegnare |
| `Qty awaiting invoice` | Quali fornitori devono ancora emettere la fattura |
| `Qty reserved` | Gli ordini di vendita |
| `Qty on order` | Gli ordini d'acquisto |

## Riordino

Selezionare la casella `Reorder point` su un articolo e compilare il campo `Qty desired`. Aggiungere all'elenco la colonna `Qty to order`. Ordinando l'elenco in base a questa colonna si ottiene una lista della spesa che tiene già conto della merce in arrivo e di quella già promessa.

## Perché funziona così

Di tre scelte nel modo in cui Manager conta vale la pena conoscere le ragioni.

### A un ordine basta una delle due cose

Può sembrare che un ordine debba restare aperto finché non è sia fatturato sia consegnato. Manager lo lascia andare dopo la prima delle due cose, per queste ragioni:

- **Non tutti usano entrambi i documenti.** Se si seleziona la casella `Also acts as delivery note`, o non si tiene affatto traccia delle consegne, una regola che aspettasse entrambi lascerebbe ogni ordine aperto per sempre.
- **Un solo documento deve essere collegato all'ordine.** La seconda metà viene trovata per cliente e articolo, quindi è contata anche se nessuno vi ha scelto l'ordine.
- **Nulla va perso.** La metà che deve ancora venire non è dimenticata, è spostata: in `Qty to deliver` o `Qty to invoice` per una vendita, in `Qty to receive` o `Qty awaiting invoice` per un acquisto. Queste cifre restano finché non si inserisce il secondo documento.

Un ordine risponde quindi a una sola domanda: c'è ancora qualcosa su cui nessuno è intervenuto? Che cosa si deve ancora a un cliente, o che cosa un cliente deve ancora all'azienda, è una domanda che riguarda il cliente, ed è lì che Manager risponde.

### Fatture e consegne sono abbinate per articolo, non una per una

Dieci sedie dello stesso tipo sono intercambiabili. Se se ne sono consegnate 10 a un cliente in tre viaggi e le si fattura una sola volta a fine mese, non importa quale riga di fattura copre quale viaggio: 10 consegnate e 10 fatturate non lasciano nulla in sospeso.

Ecco perché una fattura di vendita non deve indicare i propri documenti di trasporto, e perché fatturare in blocco molte piccole consegne funziona senza passaggi aggiuntivi.

### Ogni cliente e ogni fornitore è contato separatamente

La merce dovuta a un cliente non è coperta dalla merce consegnata a qualcun altro. Se le due venissero sommate, 10 sedie ancora dovute a un cliente e 10 consegnate senza fattura a un altro apparirebbero come nulla da fare, mentre le cose da fare sono due. Lo stesso vale per i fornitori.

## Una quantità disponibile negativa

Manager consente al valore della colonna `Qty on hand` di scendere sotto zero e lo mostra in rosso. Significa che, secondo quanto è stato inserito, è uscita più merce di quanta ne sia entrata. Cause abituali: una ricevuta di beni non inserita, un acquisto inserito dopo la vendita, oppure una fattura d'acquisto senza la casella `Also acts as goods receipt`. Vedere [Problemi di inventario](/inventory/troubleshooting/).
