---
title: "Scritture contabili"
description: "Quando usare una scrittura contabile e quando no, come compilare il modulo e le rettifiche più comuni con esempi svolti."
sourceHash: "f523927e0799"
---
La scrittura contabile è l'unico punto di Manager in cui dare e avere si inseriscono a mano. Serve per le rettifiche che nessun altro documento copre.

## Quando usarla e quando no

Usare la scheda specifica ogni volta che esiste. Offre numerazione, stati, estratti conto e rendiconti che una scrittura contabile non dà.

| Non usare una scrittura contabile per | Usare invece |
|---|---|
| Denaro incassato o pagato | `Receipts`, `Payments` |
| Spostare denaro tra i propri conti | `Inter Account Transfers` |
| Vendite e acquisti a credito | `Sales Invoices`, `Purchase Invoices` |
| Retribuzioni | `Payslips` |
| Ammortamento | `Depreciation Entries` |
| Perdite di magazzino | `Inventory Write-offs` |
| Saldi iniziali | `Settings` → `Starting Balances` |

Usare una scrittura contabile per:

- Ratei e risconti a fine periodo
- Correggere un importo finito nel conto sbagliato, quando non si può modificare l'originale
- Attribuire l'utile ai conti capitale dei soci
- Deliberare un dividendo
- Registrare gli interessi aggiunti a un finanziamento
- Stralciare un credito inesigibile
- Riclassificare tra conti dello stato patrimoniale

## Compilare il modulo

Aprire `Journal Entries` e fare clic su `New Journal Entry`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | La data a cui si riferisce la rettifica |
| `Reference` | Un numero. Spuntare `Automatic reference` perché sia Manager a numerare le scritture |
| `Narration` | Perché viene fatta la scrittura. Scriverlo pensando a chi la leggerà tra due anni |
| `Currency` | Solo se la scrittura è in valuta estera |

Ogni riga ha:

| Colonna | Che cosa inserire |
|---|---|
| `Account` | Il conto. I conti di controllo richiedono il cliente, il fornitore, il dipendente, l'immobilizzazione e così via |
| `Description` | Dettaglio facoltativo per la riga |
| `Debit` o `Credit` | L'importo, da un lato solo |
| `Tax Code` | Solo se la riga deve comparire nei rendiconti fiscali. Vedere [Righe con un codice di tassazione](#lines-with-a-tax-code) |
| `Project`, `Division` | Se vengono usati e il conto li ammette |

Fare clic su `Add line` per altre righe. Una scrittura ne richiede almeno due.

**Il dare deve essere uguale all'avere.** Durante la compilazione Manager mostra la differenza come `Out of balance`. Nell'elenco, una colonna `Status` indica `Balanced` oppure `Unbalanced`. L'eventuale differenza di una scrittura sbilanciata viene registrata nel conto `Suspense`, così che la contabilità nel suo insieme continui a quadrare.

Opzioni sotto le righe:

- `Column` → `Item`, `Description`, `Qty`: colonne aggiuntive, per le scritture che movimentano articoli di inventario, come il [carico delle merci ritrovate](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: se le righe con un codice di tassazione valgono come vendite o come acquisti nei rendiconti fiscali.
- `Cash transaction for cash flow statement purposes`: da spuntare se la scrittura rappresenta un movimento di cassa.

### Righe con un codice di tassazione

In una scrittura contabile, un importo con un codice di tassazione è sempre l'importo **comprensivo** di imposta. Manager lo scompone: la parte netta va al conto della riga e la parte di imposta va al conto dell'imposta, dallo stesso lato. Le righe senza codice di tassazione vengono registrate per intero.

Quando una riga ha un codice di tassazione, compare `For tax purposes, this is`. Scegliere `sale or sale adjustment` oppure `purchase or purchase adjustment`, in modo che l'imposta finisca dal lato giusto dei rendiconti fiscali.

::: example Spostare un costo con imposta in un'immobilizzazione
Un portapacchi per un nuovo autocarro è costato 100.00 compresa l'imposta del 10% ed è stato registrato come spesa per automezzi, con l'imposta portata in detrazione. Il commercialista decide che tutti i 100.00, imposta compresa, rientrano nel costo dell'autocarro e che l'imposta non è detraibile.

| Conto | Aliquota Fiscale | Dare | Avere |
|---|---|--:|--:|
| Beni strumentali, a costo → l'autocarro | | 100.00 | |
| Spese automezzi | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Il costo dell'autocarro aumenta di 100.00. La spesa per automezzi diminuisce di 90.91, cioè di quanto vi era stato registrato in origine, e i 9.09 di imposta detratta vengono stornati.
:::

## Esempi svolti

Gli importi sono esempi. I nomi dei conti diversi da quelli predefiniti di Manager indicano conti da creare.

### Rilevare un costo di competenza

L'energia elettrica consumata a dicembre, 400, verrà fatturata a gennaio.

| Conto | Dare | Avere |
|---|--:|--:|
| Elettricità | 400.00 | |
| Ratei passivi | | 400.00 |

Con data 31 dicembre. Quando a gennaio arriva la bolletta, inserire la fattura d'acquisto sul conto «Ratei passivi» anziché su `Electricity`.

### Registrare un risconto

Il 1º ottobre sono stati pagati 1,200 per un anno di assicurazione e il pagamento è stato registrato sul conto «Risconti attivi». Al 31 dicembre sono trascorsi tre mesi.

| Conto | Dare | Avere |
|---|--:|--:|
| Assicurazioni | 300.00 | |
| Risconti attivi | | 300.00 |

### Stralciare un credito inesigibile

Un cliente non pagherà mai la fattura 1042 di 950.

| Conto | Dare | Avere |
|---|--:|--:|
| Perdite su crediti | 950.00 | |
| Crediti vs. Clienti → il cliente → fattura 1042 | | 950.00 |

La fattura risulta quindi pagata. Il ricavo resta dove era stato registrato in origine, quindi i dati di vendita mostrano ancora la vendita, e il costo in «Perdite su crediti» lo compensa.

Lo stralcio riguarda il denaro che non si riesce a incassare. Resi di merce, riduzioni di prezzo e rimborsi in garanzia sono [note di credito](/sales/credit-notes/), non perdite su crediti.

**Se la fattura comprendeva un'imposta**, la scrittura dipende dalle norme fiscali applicabili. Chiedere al commercialista quale caso ricorre. Si prenda una fattura di 350.00 più imposta del 10%, 385.00 in tutto.

*L'imposta resta dovuta anche se la fattura non è mai stata incassata.* Stralciare tutti i 385.00 senza codice di tassazione. I 35.00 di imposta entrano a far parte della perdita.

| Conto | Dare | Avere |
|---|--:|--:|
| Perdite su crediti | 385.00 | |
| Crediti vs. Clienti → il cliente → la fattura | | 385.00 |

*L'imposta può essere recuperata.* Inserire gli stessi importi, mettere il codice di tassazione della fattura sulla riga «Perdite su crediti» e impostare `For tax purposes, this is` su `sale or sale adjustment`. Manager registra 350.00 su «Perdite su crediti» e toglie 35.00 dal conto `Tax payable`.

| Conto | Aliquota Fiscale | Dare | Avere |
|---|---|--:|--:|
| Perdite su crediti | 10% | 385.00 | |
| Crediti vs. Clienti → il cliente → la fattura | | | 385.00 |

**Se alla fine il cliente paga**, non eliminare lo stralcio. Fare la scrittura opposta nel giorno in cui se ne ha notizia: dare `Accounts receivable` per il cliente e la fattura, avere «Perdite su crediti», con lo stesso codice di tassazione se ne era stato usato uno. La fattura torna a essere non pagata e l'incasso si registra su di essa nel modo consueto.

### Compensare ciò che un cliente deve con ciò che gli è dovuto

Un'azienda è allo stesso tempo cliente e fornitore. Deve 1,000 per una fattura di vendita e le sono dovuti 200 per una fattura d'acquisto. Le parti concordano di compensare l'una con l'altra.

| Conto | Dare | Avere |
|---|--:|--:|
| Debiti vs. Fornitori → il fornitore → la fattura d'acquisto | 200.00 | |
| Crediti vs. Clienti → il cliente → la fattura di vendita | | 200.00 |

L'importo è il minore dei due saldi. La fattura d'acquisto risulta pagata e sulla fattura di vendita restano 800 da incassare.

Se sono coinvolte più fatture, lasciare `Invoice` su `Automatic` in entrambe le righe. Manager applica l'importo partendo dalle fatture con la scadenza più vicina.

Una scrittura contabile è una registrazione interna, senza nulla da inviare alla controparte, quindi concordare la compensazione con essa per iscritto. Se si preferisce uno scambio di documenti, emettere una [nota di credito](/sales/credit-notes/) alla controparte in quanto cliente e inserire una [nota di addebito](/purchases/debit-notes/) per la stessa in quanto fornitore, ciascuna per l'importo da compensare.

### Aggiungere gli interessi a un finanziamento

La banca ha aggiunto 85 di interessi al saldo del finanziamento.

| Conto | Dare | Avere |
|---|--:|--:|
| Interessi passivi | 85.00 | |
| Finanziamento bancario | | 85.00 |

### Ripartire l'utile tra i soci

L'utile dell'anno, 60,000, viene diviso in parti uguali tra due soci.

| Conto | Dare | Avere |
|---|--:|--:|
| Utili non distribuiti | 60,000.00 | |
| Conto Capitale → Socio A → Quota di utile | | 30,000.00 |
| Conto Capitale → Socio B → Quota di utile | | 30,000.00 |

Vedere [Conti capitale](/assets/capital-accounts/).

### Deliberare un dividendo

| Conto | Dare | Avere |
|---|--:|--:|
| Utili non distribuiti | 10,000.00 | |
| Dividendi da pagare | | 10,000.00 |

Il successivo versamento è un pagamento sul conto «Dividendi da pagare».

## Scritture contabili ricorrenti

Per una scrittura da fare ogni mese, come lo storno di una quota di risconto, impostare una scrittura contabile ricorrente in `Settings` → `Recurring Transactions`. Vedere [Transazioni ricorrenti](/customize/recurring-transactions/).

## Stornare una scrittura

Manager non ha un pulsante «storna». Per stornare un rateo nel periodo successivo, aprire la scrittura con `View`, fare clic su `Clone`, cambiare la data e scambiare gli importi in dare e in avere.
