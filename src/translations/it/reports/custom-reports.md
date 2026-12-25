---
title: "Rendiconti personalizzati e query avanzate"
navTitle: "Rendiconti personalizzati"
description: "Come costruire un rendiconto su misura a partire dal libro mastro, o una vista su misura di qualsiasi elenco, scegliendo colonne, filtri, ordinamento e raggruppamento."
sourceHash: "1ab2f21e90d6"
---
Quando nessun rendiconto predefinito risponde alla domanda, Manager offre due strumenti per progettarne uno su misura. Entrambi usano gli stessi quattro elementi:

| Elemento | Stabilisce |
|---|---|
| `Select` | Quali colonne mostrare |
| `Where` | Quali righe includere |
| `Order by` | Come ordinare |
| `Group by` | In base a che cosa calcolare i totali |

`Select` è sempre presente. Gli altri tre sono caselle di controllo: spuntandone una si aggiungono le sue righe.

| | Rendiconti personalizzati | Query avanzate |
|---|---|---|
| Lavorano su | Le transazioni del libro mastro: ogni registrazione dell'azienda | Le righe di una scheda, per esempio le fatture di vendita o i clienti |
| Dove si trovano | `Reports` → `Custom Reports` | Nell'elenco a discesa accanto a `Search`, in qualsiasi elenco |
| Adatti per | «Costi per fornitore», «vendite per progetto e per mese» | «Fatture non pagate superiori a 1,000», «clienti di una stessa città» |

## Query avanzate

Una query avanzata è una vista salvata di un elenco.

### Crearne una

1. Aprire la scheda, per esempio `Sales Invoices`.
2. Aprire l'elenco a discesa accanto alla casella `Search` e fare clic su `New Advanced Query`.
3. Assegnarle un nome nel campo `Name`.
4. In `Select` scegliere le colonne.
5. Se serve, aggiungere condizioni, ordinamento e raggruppamento.
6. Fare clic su `Create`.

La query viene salvata per quella scheda. Basta sceglierla dallo stesso elenco a discesa ogni volta che serve.

### Condizioni

Ogni condizione confronta una colonna con un valore: uguale a, contiene, maggiore di, è vuoto e così via. Una riga viene mostrata solo se tutte le condizioni sono vere.

### Raggruppamento

Raggruppando per una colonna si ottiene una riga per ogni valore. Le colonne numeriche vengono sommate.

### Esempi

| Scheda | Query | Impostazione |
|---|---|---|
| `Sales Invoices` | Scaduto per cliente | Condizione: `Status` uguale a `Overdue`. Raggruppamento per `Customer`. Colonne: `Customer`, `Balance due` |
| `Sales Invoices` | Fatture di questo mese | Condizione: `Issue date` compresa nel mese. Ordinamento per `Issue date` |
| `Payments` | Pagamenti a un solo beneficiario | Condizione: `Payee` contiene il nome |
| `Inventory Items` | Articoli da riordinare | Condizione: `Qty to order` maggiore di 0. Colonne: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Clienti oltre il limite di credito | Condizione: `Available credit` minore di 0 |

I campi personalizzati si possono usare come colonne, condizioni e gruppi. È il motivo principale per aggiungerli: vedere [Campi personalizzati](/customize/custom-fields/).

Con `Copy to clipboard` si porta il risultato in un foglio di calcolo.

## Rendiconti personalizzati

Un rendiconto personalizzato interroga il libro mastro: ogni dare e ogni avere che Manager ricava dai documenti inseriti.

### Crearne uno

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Inserire un nome in `Name` e il periodo in `From` e `To`.
3. Scegliere l'opzione di `Accounting method`.
4. Costruire la query con `Select` e, se serve, con condizioni, ordinamento e raggruppamento.
5. Fare clic su `Create`.

Ogni riga di `Select` diventa una colonna. Se il nome del campo è lungo, si può digitare un'intestazione più breve in `Alias`. Con `Group by` spuntato si può spuntare anche `Groups to collapse`, che mostra ogni gruppo come un'unica riga di totale.

### Che cosa si può chiedere

Ogni registrazione in contabilità conosce la propria data, il conto, l'importo, il documento da cui proviene e, dove pertinente, il cliente, il fornitore, l'articolo di inventario, il progetto, la divisione e il codice di tassazione. Si possono quindi porre domande come queste:

| Domanda | Raggruppamento per | Condizione |
|---|---|---|
| Costi per fornitore | Fornitore | Il conto appartiene ai gruppi dei costi |
| Vendite per progetto | Progetto | Il conto è il conto delle vendite |
| Spesa per divisione e per conto | Divisione, conto | – |

Conviene partire da una selezione ridotta e da un periodo breve, guardare il risultato e poi affinare.

Due aspetti traggono spesso in inganno:

- **Le righe sono registrazioni, non documenti.** Una sola fattura di vendita per un articolo di inventario genera registrazioni su crediti, vendite, imposte, inventario e costo del venduto, quindi senza una condizione compare più volte. Aggiungere una condizione `Where` sul conto per tenere solo le registrazioni che interessano.
- **Le condizioni sono unite da «e».** Una registrazione deve soddisfarle tutte. Non esiste «o»: per ottenere «questo o quello» bisogna invece escludere tutto il resto.

Per creare una variante di un rendiconto, aprirlo con `View`, fare clic su `Clone` e modificare la copia.

## Quale strumento usare

| Che cosa serve | Che cosa usare |
|---|---|
| Un insieme diverso di colonne in un elenco | `Edit columns`: vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/) |
| Un elenco di documenti filtrato o con totali | Una query avanzata |
| Totali dei movimenti dei conti secondo una certa dimensione | Un rendiconto personalizzato |
| Prospetti standard | I [rendiconti predefiniti](/reports/all-reports/) |
