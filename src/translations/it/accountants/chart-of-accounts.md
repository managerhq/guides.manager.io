---
title: "Piano dei conti"
description: "Come costruire l'elenco dei conti. Gruppi, subtotali, i conti che Manager aggiunge da sé e come la struttura determina i rendiconti."
sourceHash: "ec0c81c82ef0"
---
Il piano dei conti è l'elenco dei conti in cui vengono classificate le transazioni. In Manager è anche la struttura della scheda `Summary`, dello stato patrimoniale e del conto economico: l'ordine impostato qui è l'ordine in cui vengono mostrati.

Si apre da `Settings` → `Chart of Accounts`.

## Due lati

La schermata ha due riquadri.

| Riquadro | Contiene | Pulsanti |
|---|---|---|
| `Balance Sheet` | Tre intestazioni fisse: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | I gruppi e i conti di ricavo e di costo dell'azienda | `New Group`, `New Account`, `New Total` |

Ogni riga ha un pulsante `Edit` e le frecce per spostarla in alto o in basso.

Non c'è alcun «tipo di conto» da scegliere. Un conto è un'attività perché lo si è messo sotto `Assets`. È un costo perché lo si è messo in un gruppo di costi.

Le intestazioni `Assets` e `Liabilities` non si possono rinominare. `Equity` sì: fare clic su `Edit` accanto all'intestazione per chiamarla, ad esempio, «Fondo sociale» per un circolo o «Fondi accumulati» per un ente benefico.

## Pianificare prima di costruire

Il piano dei conti decide che cosa i rendiconti potranno dire, quindi conviene dedicargli qualche minuto prima di inserire le transazioni.

- **Partire dai moduli da presentare.** Se la dichiarazione dei redditi chiede separatamente le spese per gli automezzi e quelle di viaggio, creare due conti distinti. È molto più facile registrare su conti che corrispondono al modulo che suddividere un conto unico alla scadenza.
- **Pensare a che cosa si vorrà confrontare.** Creare un conto per ogni dato che si vuole vedere mese su mese o anno su anno. Non raccogliere dettagli che non verranno mai usati.
- **Creare conti che durino.** Un conto che contiene transazioni non può essere eliminato. «Eventi» è un buon conto. «Cena di beneficenza 2026» non lo è: sarà ancora nei prospetti dopo anni. Per i lavori occasionali usare un [progetto](/accountants/divisions-and-projects/), e non creare mai un conto per ogni cliente.
- **Annotare che cosa va dove.** Una riga per conto, che dica quali transazioni vi appartengono, aiuta chi terrà la contabilità in seguito.

::: tip Fare una prova in un'azienda di test
Creare una seconda azienda, costruirvi il piano dei conti e inserire qualche transazione tipica. Guardare la scheda `Summary` e i rendiconti. Buttare via un'azienda di prova è più facile che riorganizzare una contabilità vera.
:::

## Aggiungere un conto di ricavo o di costo

1. Sul lato `Profit and Loss Statement` fare clic su `New Account`.
2. Compilare il modulo e fare clic su `Create`.

| Campo | A che cosa serve |
|---|---|
| `Name` | Come si chiama il conto a video e nei rendiconti |
| `Code` | Facoltativo. Se si usano i codici, negli elenchi il conto appare come «Codice - Nome» |
| `Group` | Il gruppo in cui si trova. Un conto senza gruppo è mostrato sotto `Uncategorized` |
| `Cash Flow Statement` | Se i movimenti rientrano nelle attività operative, di investimento o di finanziamento |
| `Autofill` → `Line description` | Testo inserito in una riga quando si sceglie questo conto |
| `Autofill` → `Tax Code` | Codice di tassazione inserito in una riga quando si sceglie questo conto. Compare quando esiste almeno un codice di tassazione |
| `Inactive` | Nasconde il conto dagli elenchi senza toccarne lo storico |

::: tip Iniziare con pochi conti
Creare un conto quando si vorrebbe vederne il totale in un rendiconto. «Spese automezzi» è utile. Un conto distinto per ogni veicolo lo è di rado: per questo usare [progetti o divisioni](/accountants/divisions-and-projects/) oppure un campo personalizzato.
:::

## Gruppi e totali sul lato del conto economico

I gruppi riuniscono i conti sotto un'intestazione con un subtotale. Quando si crea un gruppo si indica se è un `Income group`, un `Expense group` oppure un `Subgroup of` rispetto a un altro gruppo.

`New Total` aggiunge una riga di totale progressivo tra i gruppi. È così che si ottiene un conto economico a più livelli:

| Riga | Tipo |
|---|---|
| Vendite | Gruppo di reddito |
| Costo delle vendite | Gruppo di spese |
| **Utile lordo** | Totale |
| Costi operativi | Gruppo di spese |
| **Risultato operativo** | Totale |
| Altri ricavi | Gruppo di reddito |
| Oneri finanziari | Gruppo di spese |
| **Utile Netto (Perdita)** | Il totale finale, sempre presente. Si può rinominare |

## Aggiungere un conto dello stato patrimoniale

Fare clic su `New Account` sul lato `Balance Sheet`. I campi sono gli stessi. Usare conti patrimoniali propri per ciò per cui Manager non ha una funzione dedicata, come un finanziamento, i risconti attivi, i ratei passivi o una cauzione versata.

Usare `New Group` per creare intestazioni come «Attivo circolante» e «Attivo immobilizzato». I gruppi possono stare dentro altri gruppi.

Prima di creare un conto dello stato patrimoniale, verificare che Manager non abbia già una funzione apposita:

| Per | Usare questo al posto di un conto semplice |
|---|---|
| Conti bancari, cassa, carte di credito | La scheda `Bank and Cash Accounts` |
| Somme dovute dai clienti | `Customers` e `Sales Invoices` |
| Somme dovute ai fornitori | `Suppliers` e `Purchase Invoices` |
| Attrezzature e veicoli | `Fixed Assets` |
| Merci in magazzino | `Inventory Items` |
| Apporti e prelievi dei titolari | `Capital Accounts` |
| Molti finanziamenti o depositi dello stesso tipo | `Special Accounts` |
| Retribuzioni dovute al personale | `Employees` e `Payslips` |

Ognuna di queste funzioni tiene un saldo per ogni conto bancario, cliente, immobilizzazione o persona, cosa che un conto semplice non può fare.

::: warning Non creare un proprio conto «Crediti vs. Clienti»
Se si crea un conto semplice con quel nome, Manager non può collegare le fatture di vendita ai clienti, calcolare l'anzianità dei crediti né applicare un acconto o un pagamento in eccesso a una fattura. Lo stesso vale per un conto «Debiti vs. Fornitori» fatto in casa. Basta aggiungere un cliente o un fornitore e compare il conto vero.
:::

## I conti che Manager aggiunge da sé

Quando si inizia a usare una funzione, i conti di cui ha bisogno compaiono nel piano dei conti. È possibile rinominarli, assegnare loro un codice e spostarli in un altro gruppo. Non è possibile eliminarli finché la funzione è in uso. Un conto predefinito rinominato mostra comunque in questa schermata il nome originale, barrato, accanto a quello nuovo, così si capisce sempre di che conto si tratta. Esempi:

| Conto | Compare quando |
|---|---|
| `Retained earnings` | Sempre |
| `Cash & cash equivalents` | Si aggiunge un conto bancario o in contanti |
| `Accounts receivable` | Si aggiunge un cliente |
| `Accounts payable` | Si aggiunge un fornitore |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Si aggiunge un articolo di inventario |
| `Tax payable` | Si aggiunge un codice di tassazione con una percentuale |
| `Employee clearing account` | Si aggiunge un dipendente |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Si aggiunge un'immobilizzazione |
| `Capital Accounts` | Si aggiunge un conto capitale |
| `Foreign exchange gains (losses)` | Si aggiunge una valuta estera |

L'elenco completo è in [Conti predefiniti](/reference/built-in-accounts/).

::: tip Sistemare in anticipo i conti predefiniti
Un conto predefinito compare solo quando la sua funzione ha un record. Per collocarlo, rinominarlo e dargli un codice prima di iniziare, aggiungere subito un record: un conto bancario, un cliente, un'immobilizzazione. Il conto compare e lo si può sistemare.
:::

## Mettere in ordine

Usare le frecce di ogni riga per spostare conti e gruppi. L'ordine impostato qui è quello della scheda `Summary` e dei prospetti di bilancio. La prassi comune è ordinare le attività dalla più alla meno liquida (banca, crediti, magazzino, immobilizzazioni) e le passività dalla scadenza più vicina a quella più lontana.

## Modificare il piano dei conti in seguito

- **Rinominare o spostare** un conto è sicuro in qualsiasi momento. I rendiconti dei periodi precedenti usano il nuovo nome e la nuova posizione, perché il libro mastro viene ricalcolato ogni volta.
- **Unire** due conti: non esiste un pulsante per l'unione. Usare `Batch Recode` nelle schede che contengono le transazioni, oppure una ricerca con ricodifica, per spostare le transazioni da un conto all'altro, poi eliminare quello rimasto vuoto. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).
- **Eliminare** un conto funziona solo quando nulla lo utilizza. Altrimenti contrassegnarlo come `Inactive`.

## Piani dei conti già pronti

Chi preferisce non partire da zero può guardare sotto `Extensions` nella barra superiore. C'è uno strumento per costruire il piano dei conti, e alcuni pacchetti nazionali ne includono uno. Vedere [Estensioni](/customize/extensions/).
