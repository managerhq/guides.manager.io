---
title: "Incassi e pagamenti"
description: "Come registrare il denaro in entrata e in uscita. Tutti i campi dei moduli, con i casi più comuni svolti passo per passo."
sourceHash: "1afc8d0c0824"
---
Un **incasso** registra il denaro che entra in un conto bancario o in contanti. Un **pagamento** registra il denaro che ne esce. Insieme coprono la maggior parte di ciò che una piccola azienda registra.

I due moduli sono speculari, quindi questa guida descrive l'incasso e segnala dove il pagamento è diverso.

## Registrare un incasso

Aprire `Receipts` e fare clic su `New Receipt`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | Il giorno in cui il denaro è stato ricevuto |
| `Reference` | Facoltativo: un numero di ricevuta, o il riferimento dell'estratto conto |
| `Paid by` | Chi ha pagato: `Customer`, `Supplier` o `Other`. Con `Other` si può digitare un nome qualsiasi |
| `Received in` | Il conto bancario o in contanti in cui è entrato il denaro |
| `Cleared` | Solo per i conti che possono avere transazioni in sospeso. Vedere [Conti bancari e in contanti](/banking/bank-accounts/) |
| `Description` | Descrizione sintetica dell'intero incasso, facoltativa |

Poi le righe. Ogni riga indica a che cosa si riferiva una parte del denaro.

| Colonna | Che cosa inserire |
|---|---|
| `Item` | Facoltativo. Un articolo di inventario o non inventariato. Compila il resto della riga |
| `Account` | A che cosa si riferiva il denaro |
| `Description` | Dettaglio facoltativo |
| `Qty`, `Unit price` | Compaiono se si attivano queste colonne. Altrimenti c'è un'unica colonna `Amount` |
| `Tax Code` | Compare quando esistono codici di tassazione |
| `Project`, `Division` | Compaiono se vengono usati e se il conto li ammette |

Fare clic su `Add line` per suddividere un incasso tra più conti. Al termine, fare clic su `Create`.

In un **pagamento**, `Paid by` diventa `Payee` e `Received in` diventa `Paid from`. Tutto il resto è uguale.

## Scegliere il conto

Il conto risponde alla domanda «a che cosa si riferiva questo denaro?».

| Situazione | Conto da scegliere |
|---|---|
| Una vendita in contanti | Il conto di ricavo delle vendite, oppure scegliere l'articolo di inventario |
| Un cliente che paga una fattura | `Accounts receivable`, poi il cliente, poi la fattura |
| Il pagamento della fattura di un fornitore | `Accounts payable`, poi il fornitore, poi la fattura |
| Il pagamento di una bolletta mai inserita come fattura | Il conto di costo: affitto, elettricità, carburante |
| Il titolare che versa o preleva denaro | `Capital Accounts`, poi il titolare |
| Il pagamento dello stipendio di un dipendente | `Employee clearing account`, poi il dipendente |
| L'acquisto di attrezzature | `Fixed assets, at cost`, poi il bene |
| Il versamento delle imposte allo Stato | `Tax payable` |
| Un prestito ricevuto o rimborsato | Il conto del prestito |
| Interessi bancari ricevuti, commissioni bancarie pagate | Un conto di ricavo, un conto di costo |

In caso di dubbio sul fatto stesso che qualcosa sia un ricavo o un costo, leggere [Né ricavo né costo](/concepts/not-income-not-expense/).

Se `Account` viene lasciato vuoto, l'importo va in `Suspense` finché non si torna a sceglierne uno.

## Le imposte su incassi e pagamenti

Gli importi di incassi e pagamenti sono considerati **comprensivi** di imposta, salvo diversa indicazione. Se sono stati ricevuti 110 e il codice di tassazione è del 10%, inserire 110: Manager calcola che 100 sono ricavo e 10 sono imposta.

Spuntare `Amounts are tax exclusive` se gli importi digitati sono al netto dell'imposta.

È l'opposto delle fatture, in cui gli importi sono al netto dell'imposta a meno che non si spunti `Amounts are tax inclusive`. Vedere [Imposte sulle transazioni](/tax/tax-on-transactions/).

## Opzioni sotto le righe

| Opzione | Che cosa fa |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Aggiunge queste colonne alle righe |
| `Amounts are tax exclusive` | L'imposta viene aggiunta agli importi |
| `Fixed total` | Si inserisce il totale effettivamente movimentato in banca. Se la somma delle righe è diversa, la differenza va in `Suspense`. Utile quando si conosce il totale ma non si è ancora stabilita la suddivisione |
| `Custom title` | Cambia l'intestazione del documento stampato |
| `Footers` | Aggiunge un testo in fondo al documento stampato |

## Esempi svolti

### Una vendita in contanti

Un cliente acquista merce per 55.00, imposta del 10% compresa, e paga in contanti.

- `Received in`: Cassa del negozio. `Paid by`: `Other`.
- Riga: `Account` Vendite, `Tax Code` 10%, importo 55.00.

Manager registra 50.00 di vendite e 5.00 di imposta dovuta.

Una vendita in contanti non deve per forza essere pagata con banconote e monete. È qualsiasi vendita in cui il cliente paga sul momento, per cui non serve una fattura. Un negozio con molte piccole vendite può inserire un solo incasso per l'intero ricavato della giornata, invece di uno per ogni vendita.

::: note Che cosa resta fuori da una vendita in contanti
Un incasso che va direttamente a un conto di ricavo o a un articolo non passa mai da `Accounts receivable`. Quindi non consuma un credito che il cliente vanta verso l'azienda e non compare nell'estratto conto del cliente, nemmeno se si sceglie il cliente in `Paid by`. Se serve l'una o l'altra cosa, emettere una fattura di vendita e registrare l'incasso a fronte di essa. Lo stesso vale per un acquisto da un fornitore fatto con un semplice pagamento.
:::

### Un cliente paga una fattura

Il modo rapido: aprire la fattura, fare clic su `Copy to` → `New Receipt`, scegliere il conto bancario, fare clic su `Create`. Vedere [Incassare i pagamenti](/sales/getting-paid/).

### Un solo pagamento per più cose

Si pagano 1,340 a una ferramenta: 900 di materiali per un lavoro, 240 di attrezzi e 200 di prodotti per la pulizia.

- Tre righe, ciascuna con il proprio conto e il proprio importo.

L'estratto conto mostra un unico prelievo di 1,340 e così fa Manager, mentre i costi sono suddivisi correttamente.

### Un rimborso da un fornitore

- `Paid by`: `Supplier`, poi scegliere il fornitore.
- Riga: lo stesso conto di costo a cui era andato l'acquisto originale. Il rimborso riduce quel costo.

Se l'acquisto originale era una fattura d'acquisto con una nota di addebito, usare invece `Accounts payable` e il fornitore. Vedere [Note di addebito](/purchases/debit-notes/).

### Un pagamento che torna insoluto

L'assegno di un cliente torna insoluto, oppure la banca si riprende un versamento. Vedere [Pagamenti insoluti e stornati](/banking/bounced-payments/).

## Gli elenchi

Gli elenchi `Receipts` e `Payments` mostrano la data, quando la transazione è stata contabilizzata dalla banca, il riferimento, chi ha pagato o è stato pagato, il conto bancario, la descrizione, i conti usati e l'importo. Usare `Search` per trovare una transazione in base all'importo, al nome o al riferimento.

I trasferimenti tra conti non sono in questi elenchi. Hanno una scheda propria. Tutti e tre i tipi compaiono insieme quando si fa clic sul saldo di un conto nella scheda `Bank and Cash Accounts`.

## Spostare molte righe su un altro conto

`Find & recode`, in fondo alle schede `Receipts` e `Payments`, cambia il conto o il codice di tassazione di molte righe in una volta.

1. Fare clic su `Find & recode`. Manager elenca le righe degli incassi (o dei pagamenti), una per riga, così una riga di una transazione suddivisa può essere modificata senza toccare le altre.
2. Digitare nella casella di ricerca per restringere l'elenco. La ricerca riguarda la data, il conto bancario, la descrizione, il conto e il codice di tassazione.
3. Spuntare le righe da modificare.
4. In fondo, scegliere il nuovo valore di `Account`, il nuovo codice di tassazione o entrambi. Ciò che viene lasciato vuoto resta com'è.
5. Fare clic su `Bulk Update`.

Le righe con un articolo non sono elencate, perché è l'articolo a determinarne il conto.

::: example Suddividere un conto di ricavo in tre
La titolare di un servizio di catering ha registrato tutte le vendite su un unico conto «Vendite». Ora vuole vedere separatamente i matrimoni e gli eventi privati. Rinomina «Vendite» in «Catering aziendale», aggiunge due conti di ricavo, trova gli incassi dei matrimoni in `Find & recode`, li spunta e li sposta su «Matrimoni». Poi fa lo stesso per gli eventi privati.
:::

È anche il rimedio rapido quando una [regola bancaria](/banking/bank-rules/) ha mandato le righe importate sul conto sbagliato, o quando a fine anno il commercialista decide che un intero gruppo di pagamenti va in un altro conto di costo.

## Incassi e pagamenti che non si digitano

- **Gli estratti conto importati** creano automaticamente incassi e pagamenti. Vedere [Importare gli estratti conto](/banking/import-bank-statements/).
- Gli incassi e i pagamenti **ricorrenti**, come l'affitto, si possono impostare una volta sola. Vedere [Transazioni ricorrenti](/customize/recurring-transactions/).
- **Copia a**, a partire da una fattura, compila l'incasso o il pagamento corrispondente.
