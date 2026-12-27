---
title: "Clienti"
description: "Aggiungere le persone e le aziende a cui si vende a credito, leggere quanto deve ciascuna e inviare gli estratti conto."
sourceHash: "810b109ce1fd"
---
In Manager un cliente è qualcuno a cui si inviano fatture e che paga in un secondo momento. Per chi paga subito non serve un'anagrafica cliente: basta registrare un [incasso](/banking/receipts-and-payments/) e digitarne il nome.

Attivare la scheda `Customers` con `Customize`.

## Aggiungere un cliente

Aprire `Customers`, fare clic su `New Customer`, compilare il modulo e fare clic su `Create`.

| Campo | A cosa serve |
|---|---|
| `Name` | Il nome del cliente, stampato sui documenti |
| `Code` | Facoltativo. Quando si sceglie il cliente si può digitare il codice al posto del nome |
| `Credit limit` | L'importo massimo di credito che si è disposti a concedere. Manager mostra quanto credito resta. Non impedisce di fatturare oltre il limite |
| `Currency` | Compare se si usano valute estere. Ogni preventivo, ordine, fattura e nota di credito per questo cliente è allora in quella valuta |
| `Billing address` | Compilato automaticamente su preventivi, ordini, fatture e note di credito |
| `Delivery address` | Compilato sui documenti di trasporto. Compare se si usa la scheda `Delivery Notes` |
| `Email` | Usato quando si invia un documento al cliente per email |
| `Division` | Compare se si usano le divisioni |
| `Control account` | Compare se sono stati creati conti di controllo personalizzati per i clienti |
| `Autofill` → `Sales Invoice` → `Due date` | Le condizioni di pagamento per questo cliente, per esempio `Net` 30 `Days`. Le nuove fatture per il cliente partono da queste condizioni |
| `Autofill` → `Billable Time` → `Hourly rate` | Compare se si usa il tempo fatturabile |
| `Inactive` | Nasconde il cliente dagli elenchi. Lo storico viene conservato |

::: tip A cosa servono i codici
Il campo `Code` permette di distinguere due clienti con lo stesso nome. Permette anche di impostare ogni reparto o filiale di un grande cliente come cliente a sé, ciascuno con le proprie fatture e il proprio saldo.
:::

Per qualsiasi altra informazione da conservare su un cliente, come un giro di consegne o una zona di vendita, aggiungere un [campo personalizzato](/customize/custom-fields/).

Un cliente nuovo non deve nulla. Se un cliente aveva già un debito quando si è iniziato a usare Manager, inserire le sue fatture non pagate: vedere [Saldi iniziali](/accountants/starting-balances/).

## Rimuovere un cliente

Un cliente si può eliminare solo finché nulla fa riferimento a lui: `Edit`, poi `Delete`. Una volta che il cliente ha fatture o altre transazioni, Manager rifiuta ed elenca ciò che vi fa riferimento. In questo caso spuntare `Inactive`. Togliere la spunta se il cliente ritorna.

## Leggere l'elenco

Usare `Edit columns` per scegliere le colonne. Le più utili:

| Colonna | Significato |
|---|---|
| `Accounts receivable` | Quanto deve il cliente in questo momento, nella sua valuta. Fare clic per vedere le transazioni che compongono l'importo |
| `Status` | `Paid` quando il saldo è zero, `Unpaid` quando il cliente è in debito, `Overpaid` quando si è in debito verso il cliente |
| `Available credit` | `Credit limit` meno `Accounts receivable`. Vuoto se non è impostato alcun limite |
| `Uninvoiced` | Tempo fatturabile e spese fatturabili del cliente non ancora fatturati. Fare clic per fatturarli |
| `Qty to deliver` | Merce fatturata al cliente ma non ancora consegnata |
| `Qty to invoice` | Merce consegnata al cliente ma non ancora fatturata |
| `Withholding tax receivable` | Imposta trattenuta dal cliente sui pagamenti, per la quale si attende una certificazione |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Quanti documenti di ciascun tipo ha il cliente. Fare clic su un numero per vederli |

Il totale della colonna `Accounts receivable` corrisponde alla voce `Accounts receivable` dello stato patrimoniale.

## Un cliente con un saldo a credito

`Overpaid` e un valore negativo in `Accounts receivable` significano che si è in debito verso il cliente. Succede quando:

- il cliente ha versato un acconto prima della fattura,
- ha pagato due volte o ha pagato troppo, oppure
- è stata emessa una nota di credito dopo che aveva già pagato.

Il credito viene assorbito automaticamente dalla sua fattura successiva. Per restituire invece il denaro, vedere [Note di credito e rimborsi](/sales/credit-notes/).

## Estratti conto

Un estratto conto è un riepilogo che si invia a un cliente per ricordargli quanto deve. Ne esistono due tipi, entrambi in `Reports`:

| Rendiconto | Mostra | Quando usarlo |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Ogni fattura non pagata, con la scadenza e l'importo ancora dovuto | Per sollecitare il pagamento |
| `Customer Statements (Transactions)` | Ogni fattura, nota di credito e pagamento di un periodo, con il saldo progressivo | Quando un cliente vuole confrontare le proprie registrazioni con quelle dell'azienda |

Fare clic sul rendiconto, poi su `New Report`, scegliere il cliente e le date, quindi `Create`. Dall'estratto conto si può scegliere `Print`, creare un `PDF` o inviarlo con `Email`.

Un estratto conto non ha alcun effetto sulla contabilità. In un estratto conto delle transazioni, le fatture sono in dare (il cliente deve di più) e i pagamenti sono in avere (il cliente deve di meno).

::: note Le vendite in contanti non compaiono negli estratti conto
Un estratto conto mostra ciò che è passato per il saldo `Accounts receivable` del cliente. Una vendita registrata soltanto come incasso su un conto di ricavo non ha mai toccato quel saldo, quindi non compare, anche se il cliente è stato scelto in `Paid by`.
:::

## Chi deve pagare, e con quanto ritardo

`Reports` → `Aged Receivables` elenca le fatture non pagate in base al ritardo. Conviene guardarlo ogni settimana. Vedere [Tutti i rendiconti](/reports/all-reports/).

## Portale del cliente

Nelle edizioni server e cloud si può permettere a un cliente di consultare online i propri documenti.

### Crearne uno

Andare in `Settings` → `Customer Portals`, fare clic su `New Customer Portal`, scegliere il cliente e spuntare ciò che può vedere: preventivi, ordini di vendita, fatture di vendita, note di credito, documenti di trasporto.

### Dare l'accesso al cliente

Non ci sono nome utente né password. Il portale è un indirizzo web che contiene un lungo identificativo casuale, e chiunque abbia l'indirizzo può aprirlo.

1. In `Settings` → `Customer Portals`, fare clic su `View` accanto al portale.
2. Il campo `Customer Portal` mostra un collegamento, `Go to Customer Portal`. Copiare l'indirizzo del collegamento.
3. Inviare l'indirizzo al cliente.

### Che cosa vede il cliente

- Una pagina `Summary` con il nome, l'indirizzo di fatturazione, l'indirizzo di spedizione e l'email registrati nella sua anagrafica.
- Un elenco per ogni tipo di documento spuntato. L'elenco delle fatture mostra per ciascuna il totale, l'importo ancora dovuto e se è pagata.
- Ogni documento può essere aperto e stampato.

Il portale è di sola lettura. Il cliente non può modificare nulla e non può vedere incassi, estratti conto o rendiconti. Legge i dati in tempo reale, quindi una fattura nuova o modificata compare alla consultazione successiva.

### Cose da sapere

- Il browser del cliente deve poter raggiungere la propria installazione di Manager. Con l'edizione cloud è sempre così. Con l'edizione server il server deve essere raggiungibile da internet. Con l'edizione desktop il collegamento si apre solo sul proprio computer.
- Per cambiare ciò che il cliente vede, modificare il portale e spuntare o deselezionare i tipi di documento.
- Per chiudere il portale, modificarlo e fare clic su `Delete`. L'indirizzo smette subito di funzionare.

::: warning Trattare il collegamento come una chiave
Chiunque entri in possesso dell'indirizzo vede gli stessi documenti, con i prezzi praticati. Non può essere indovinato, ma può essere inoltrato. Spuntare solo i tipi di documento che servono al cliente ed eliminare il portale se l'indirizzo finisce nelle mani sbagliate.
:::

## Un fornitore che è anche cliente

Va creato una volta in ciascuna scheda. Dalla schermata `View` di un cliente, `Copy to` → `New Supplier` copia i dati dall'altra parte. I due saldi restano separati. Per compensare l'uno con l'altro, vedere [Pagare i fornitori](/purchases/paying-suppliers/).
