---
title: "Posizioni, trasferimenti e svalutazioni"
description: "Tenere traccia della merce in più luoghi, spostarla dall'uno all'altro e registrare la merce persa, danneggiata o consumata."
sourceHash: "83c1ffe0bb75"
---
## Posizioni dell'inventario

Se la merce si trova in più luoghi, ad esempio un magazzino e un negozio, due magazzini o un furgone, Manager può tenere traccia della quantità presente in ciascuno.

### Configurare le posizioni

Andare in `Settings` → `Inventory Locations`. Esiste sempre una posizione incorporata, quella predefinita, che si può rinominare. Fare clic su `New Inventory Location` per aggiungerne altre. Ognuna ha un campo `Name` e un campo facoltativo `Code`.

Quando si aggiungono le prime posizioni, tutto ciò che si possiede già si trova nella posizione predefinita. Contare che cosa c'è e dove, poi spostarlo con i [trasferimenti di inventario](#inventory-transfers).

Quando una posizione non si usa più, modificarla e selezionare la casella `Inactive`. Scompare dagli elenchi e la sua cronologia resta.

### Usarle

Quando esiste più di una posizione, i documenti che spostano fisicamente la merce chiedono dove:

| Documento | Campo |
|---|---|
| Ricevuta di beni | `To` |
| Documento di trasporto | `From` |
| Fattura di vendita con la casella `Also acts as delivery note` | `Inventory Location` |
| Fattura d'acquisto con la casella `Also acts as goods receipt` | `Inventory Location` |
| Incasso, pagamento o nota spese con un articolo di inventario | `Inventory Location` |
| Svalutazione dell'inventario, ordine di produzione | `Inventory Location` |

Se il campo resta vuoto, viene usata la posizione predefinita.

### Vedere le quantità per posizione

- Fare clic sul valore della colonna `Qty on hand` di un articolo nella scheda `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Le posizioni riguardano solo la colonna `Qty on hand`. La proprietà e il costo sono seguiti per l'articolo nel suo insieme: il costo medio è lo stesso ovunque si trovi l'articolo.

## Trasferimenti di inventario

Un trasferimento sposta la merce da una posizione a un'altra. Non cambia quanto si possiede né quanto vale, e non tocca la contabilità.

Attivare la scheda `Inventory Transfers` con `Customize`. Fare clic su `New Inventory Transfer`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | Quando la merce è stata spostata |
| `Reference` | Facoltativo |
| `From` | La posizione che la merce ha lasciato |
| `To` | La posizione in cui è arrivata |
| Righe | `Item`, `Qty` |

Il valore della colonna `Qty on hand` diminuisce in una posizione e aumenta nell'altra. Il totale resta invariato.

Un trasferimento sposta tutto ciò che è fisicamente presente, che sia ancora di proprietà dell'azienda o già fatturato a un cliente.

## Svalutazioni dell'inventario

Una svalutazione dell'inventario toglie la merce che non c'è più per un motivo diverso da una vendita:

- merce danneggiata, scaduta o rubata,
- un ammanco riscontrato in una conta fisica,
- merce usata dall'azienda stessa o regalata come campione.

Attivare la scheda `Inventory Write-offs`. Fare clic su `New Write-off`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | Quando la perdita è avvenuta o è stata scoperta |
| `Reference` | Facoltativo |
| `Inventory Location` | Dove si trovava la merce |
| `Description` | Il motivo |
| Righe | `Inventory Item`, `Qty` |
| `Account` | Il conto di spesa a cui va il costo. Lasciare quello predefinito per le perdite ordinarie |
| `Tax Code` | Se le norme fiscali prevedono un'imposta sulla merce prelevata per uso proprio |
| `Project`, `Division` | Se si usano |

### Che cosa fa

I valori delle colonne `Qty on hand` e `Qty owned` diminuiscono. Il costo degli articoli, al loro costo unitario a quella data, esce dal conto `Inventory on hand`.

Scaricando 3 unità con un costo unitario di 6.00:

| Conto | Dare | Avere |
|---|--:|--:|
| Rimanenze di magazzino | 18.00 | |
| Inventario | | 18.00 |

### Scegliere un conto diverso

| Situazione | Conto |
|---|---|
| Campioni regalati | Un conto di spesa per il marketing |
| Merce usata in ufficio | Il conto di spesa pertinente |
| Merce trasformata in attrezzatura per l'azienda | `Fixed assets, at cost`, poi il bene |
| Merce prelevata dal titolare | `Capital Accounts` → il titolare, come prelievi |

## Merce ritrovata: il carico in inventario

A volte si ha più merce di quanta ne risulti dalle registrazioni: una conta trova unità in più, un fornitore ha consegnato più di quanto ha fatturato, oppure ricompare merce già scaricata. Non esiste una scheda per i carichi. Si usa una scrittura contabile.

1. `Journal Entries` → `New Journal Entry`.
2. Selezionare `Column` → `Item` e `Column` → `Qty`.
3. Nella prima riga scegliere l'articolo di inventario. Il conto diventa `Inventory on hand`. Inserire nel campo `Qty` la quantità trovata e, nella colonna `Debit`, il valore di quelle unità.
4. Nella seconda riga registrare in avere lo stesso importo nel conto usato per le rettifiche di magazzino. Di solito si sceglie il conto a cui vanno le svalutazioni dell'inventario, in modo che le differenze positive e negative delle conte si compensino in un unico punto.

Manager non calcola il valore. Lo si sceglie:

| Situazione | Valore da usare |
|---|---|
| Unità in più trovate in una conta | Quantità × il valore attuale della colonna `Average cost` dell'articolo. La media resta invariata |
| Merce scaricata in precedenza che è ricomparsa | L'importo della svalutazione originale, in modo da stornarla esattamente |
| Un articolo non acquistato da molto tempo | Quantità × un prezzo attuale del fornitore, se le norme contabili lo consentono |

Carico di 2 lampade a un costo medio di 196.06:

| Conto | Dare | Avere |
|---|--:|--:|
| Inventario (Lampada da tavolo, Q.tà 2) | 392.12 | |
| Rimanenze di magazzino | | 392.12 |

Una sola scrittura contabile può caricare più articoli: aggiungere una riga in dare per ciascuno e una riga in avere per il totale.

## Conte fisiche

Contare la merce con regolarità: almeno a fine esercizio.

1. Aggiungere la colonna `Qty on hand` all'elenco della scheda `Inventory Items` e fare clic su `Copy to clipboard` per incollarlo in un foglio di calcolo da usare come foglio di conta.
2. Contare.
3. Per ogni articolo in cui la conta è **inferiore** al dato di Manager, inserire una svalutazione dell'inventario per la differenza.
4. Per ogni articolo in cui la conta è **superiore**, scoprire prima il motivo. Di solito non è stato inserito un acquisto o una ricevuta di beni, oppure una vendita è stata inserita due volte. Correggere l'errore. Se non si trova alcuna causa, caricare l'eccedenza. Vedere [Merce ritrovata: il carico in inventario](#stock-you-find-writing-on).
5. Eseguire la funzione `Inventory Cost Correction`.

Per inserire molte righe di svalutazione in una volta, usare `Batch Create`. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).
