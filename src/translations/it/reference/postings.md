---
title: "Che cosa registra ogni transazione"
description: "Riferimento: il dare e l'avere che Manager ricava da ogni tipo di documento, compresi gli effetti su imposte, inventario e valuta estera."
sourceHash: "68c539744401"
---
Manager memorizza i documenti e da questi ricava il libro mastro. Questa pagina elenca che cosa registra ogni documento. Serve per prevedere l'effetto di un documento, per spiegare una cifra o quando si scrive software che crea documenti tramite l'[API](/admin/api/).

Convenzioni:

- **Dare** indica una registrazione in dare, **Avere** una registrazione in avere.
- Le registrazioni portano la data del documento, salvo diversa indicazione.
- «Il conto della riga» è il conto scelto nella riga, oppure il conto che deriva dall'articolo indicato nella riga.
- I conti di controllo vengono sempre movimentati insieme al relativo sottoconto: il cliente, il fornitore, il dipendente, il bene e così via.
- Gli importi vengono convertiti nella valuta di riferimento al tasso di cambio del documento.

## Documenti che non registrano nulla

Questi documenti registrano intenzioni o movimenti fisici. Non incidono mai sul saldo di un conto.

| Documento | Effetto |
|---|---|
| Preventivo di vendita, preventivo d'acquisto | Nessuno |
| Ordine di vendita | `Qty reserved` |
| Ordine d'acquisto | `Qty on order` |
| Documento di trasporto | `Qty on hand` diminuisce. `Qty to deliver` diminuisce, oppure `Qty to invoice` aumenta se la merce non è ancora fatturata |
| Ricevuta di beni | `Qty on hand` aumenta. `Qty to receive` diminuisce, oppure `Qty awaiting invoice` aumenta se la merce non è ancora fatturata |
| Trasferimento di inventario | `Qty on hand` si sposta da una posizione all'altra |

Vedere [Le quantità che Manager tiene sotto controllo](/inventory/quantities/).

## Banca e cassa

### Incasso

| | Conto |
|---|---|
| Dare | Il conto bancario o in contanti (all'interno di `Cash & cash equivalents`), per il totale |
| Avere | Il conto della riga, per l'importo netto di ogni riga |
| Avere | Il conto del codice di tassazione (di norma `Tax payable`), per l'imposta di ogni riga |

Effetti aggiuntivi:

- Una riga con un articolo di inventario è una vendita per contanti: registra anche la coppia di movimenti del costo del venduto illustrata alla voce Fattura di vendita e riduce `Qty on hand` e `Qty owned`.
- Una riga senza conto viene registrata su `Suspense`.
- Con `Fixed total`, qualsiasi differenza tra il totale e le righe viene registrata su `Suspense`.

### Pagamento

| | Conto |
|---|---|
| Dare | Il conto della riga, per l'importo netto di ogni riga |
| Dare | Il conto del codice di tassazione, per l'imposta di ogni riga |
| Avere | Il conto bancario o in contanti, per il totale |

Una riga con un articolo di inventario addebita `Inventory on hand` e aumenta `Qty on hand` e `Qty owned`.

### Trasferimento tra conti

| | Conto |
|---|---|
| Dare | Il conto bancario che riceve il denaro |
| Avere | Il conto bancario da cui il denaro esce |

I due conti bancari vengono movimentati direttamente. Il conto `Inter Account Transfers` si usa solo quando un trasferimento è registrato come un pagamento e un incasso separati, entrambi imputati a quel conto: vedere [Trasferimenti tra conti](/banking/transfers/).

### Riconciliazione bancaria

Non registra nulla. Confronta il saldo di un estratto conto con le transazioni liquidate.

## Vendite

### Fattura di vendita

| | Conto |
|---|---|
| Dare | `Accounts receivable` (cliente, questa fattura), per il totale |
| Avere | Il conto della riga, per l'importo netto di ogni riga. Per un articolo di inventario: `Inventory - sales`, oppure il conto di ricavo personalizzato dell'articolo |
| Avere | Il conto del codice di tassazione, per l'imposta |

Per ogni riga con un articolo di inventario, in aggiunta:

| | Conto | Importo |
|---|---|---|
| Dare | `Inventory - cost`, oppure il conto di costo personalizzato dell'articolo | Quantità × costo unitario dell'articolo alla data della fattura |
| Avere | `Inventory on hand` | Lo stesso |

Opzioni:

| Opzione | Registrazione |
|---|---|
| `Rounding` | La differenza di arrotondamento su `Rounding expense` |
| `Withholding tax` | Dare `Withholding tax receivable` (cliente), Avere `Accounts receivable`, per l'importo trattenuto |

Quantità: `Qty owned` diminuisce. `Qty to deliver` aumenta, oppure `Qty on hand` diminuisce se è spuntata la casella `Also acts as delivery note`. Se la merce è stata consegnata prima della fattura, `Qty to invoice` diminuisce e `Qty to deliver` non cambia.

### Nota di credito

L'inverso di una fattura di vendita.

| | Conto |
|---|---|
| Dare | Il conto della riga, per il netto |
| Dare | Il conto del codice di tassazione, per l'imposta |
| Avere | `Accounts receivable` (cliente; la fattura scelta, oppure abbinata automaticamente) |

Per gli articoli di inventario: Dare `Inventory on hand`, Avere `Inventory - cost`, al costo unitario alla data della nota di credito.

### Interessi di mora

| | Conto |
|---|---|
| Dare | `Accounts receivable` (cliente, la fattura) |
| Avere | `Late payment fees` |

### Tempo fatturabile

| Quando | Dare | Avere |
|---|---|---|
| All'inserimento | `Billable time` (cliente) | `Billable time - movement` |
| Alla fatturazione, alla data della fattura | `Billable time - movement` | `Billable time` (cliente) |
| | (e la riga della fattura accredita `Billable time - invoiced`) | |
| Allo stralcio, alla data dello stralcio | `Billable time - movement` | `Billable time` (cliente) |

### Ricevuta di ritenuta d'acconto

| | Conto |
|---|---|
| Dare | `Withholding tax` |
| Avere | `Withholding tax receivable` (cliente) |

## Acquisti

### Fattura d'acquisto

| | Conto |
|---|---|
| Dare | Il conto della riga, per il netto. Per un articolo di inventario: `Inventory on hand` |
| Dare | Il conto del codice di tassazione, per l'imposta |
| Avere | `Accounts payable` (fornitore, questa fattura), per il totale |

Opzioni:

| Opzione | Registrazione |
|---|---|
| `Freight-in` | L'importo del trasporto viene aggiunto alle righe di inventario in proporzione al loro valore |
| `Withholding tax` | Dare `Accounts payable`, Avere `Withholding tax payable` (fornitore) |

Quantità: `Qty owned` aumenta. `Qty to receive` aumenta, oppure `Qty on hand` aumenta se è spuntata la casella `Also acts as goods receipt`. Se la merce è stata ricevuta prima della fattura, `Qty awaiting invoice` diminuisce e `Qty to receive` non cambia.

### Nota di addebito

L'inverso di una fattura d'acquisto: Dare `Accounts payable`; Avere il conto della riga oppure `Inventory on hand`; Avere l'imposta.

### Nota spese

| | Conto |
|---|---|
| Dare | Il conto della riga, per il netto |
| Dare | Il conto del codice di tassazione, per l'imposta |
| Avere | Dipende da `Paid by`: un dipendente → `Employee clearing account`; un conto capitale → `Capital Accounts`; un pagatore di note spese → `Expense claims` |

## Paghe

### Busta paga

| | Conto | Importo |
|---|---|---|
| Dare | Il conto di costo di ogni elemento di competenza | Competenze |
| Avere | Il conto di ogni elemento di trattenuta | Trattenute |
| Avere | `Employee clearing account` (dipendente) | Stipendio netto = competenze − trattenute |
| Dare | Il conto di costo di ogni elemento di contributo | Contributi |
| Avere | Il conto di passività di ogni elemento di contributo | Contributi |

## Immobilizzazioni

### Registrazione di ammortamento delle immobilizzazioni materiali

| | Conto |
|---|---|
| Dare | `Fixed assets - depreciation`, oppure il conto di costo personalizzato del bene |
| Avere | `Fixed assets, accumulated depreciation` (bene) |

### Registrazione di ammortamento delle immobilizzazioni immateriali

| | Conto |
|---|---|
| Dare | `Intangible assets - amortization` |
| Avere | `Intangible assets, accumulated amortization` (bene) |

### Dismissione di un'immobilizzazione materiale o immateriale

Non è un documento: deriva dall'aver spuntato la casella di dismissione nella scheda del bene. Alla data di dismissione:

| | Conto | Importo |
|---|---|---|
| Dare | Fondo ammortamento (bene) | Il fondo ammortamento |
| Dare | `Fixed assets - loss on disposal`, oppure il conto scelto | Il valore contabile |
| Avere | `Fixed assets, at cost` (bene) | Il costo |

Il ricavato della vendita, registrato sul conto del bene al costo con data pari o anteriore alla data di dismissione, riduce l'importo che va a minusvalenza da dismissione. Vedere [Immobilizzazioni e ammortamento](/assets/fixed-assets/).

## Inventario

### Svalutazione dell'inventario

| | Conto | Importo |
|---|---|---|
| Dare | Il conto di svalutazione scelto (predefinito: il conto di costo delle svalutazioni dell'inventario) | Quantità × costo unitario a quella data |
| Avere | `Inventory on hand` | Lo stesso |

### Ordine di produzione

| | Conto | Importo |
|---|---|---|
| Avere | `Inventory on hand`, per ogni materiale | Quantità × costo unitario |
| Avere | Ogni conto di costo non di inventario aggiunto | L'importo inserito |
| Dare | `Inventory on hand`, per il prodotto finito | Il totale delle righe precedenti |

### Costo unitario

Ogni «costo unitario» citato sopra è la voce dell'articolo in `Settings` → `Inventory Unit Costs` con la data più recente, pari o anteriore alla data della transazione. Se non c'è nessuna voce, il costo è zero. Vedere [Valorizzazione dell'inventario](/inventory/costing/).

## Scrittura contabile

Esattamente il dare e l'avere inseriti, più le righe di imposta dove si usa un codice di tassazione. Se la scrittura non quadra, la differenza viene registrata su `Suspense`.

## Saldi iniziali

Ogni saldo iniziale viene registrato sul proprio conto e ha come contropartita `Retained earnings`. I saldi iniziali precedono tutte le transazioni datate. Vedere [Saldi iniziali](/accountants/starting-balances/).

## Imposte

| Nella riga | Registrazione |
|---|---|
| Importo al netto dell'imposta | Il netto sul conto della riga; l'imposta viene aggiunta e registrata sul conto del codice di tassazione |
| Importo comprensivo dell'imposta | Imposta = importo ÷ (100 + aliquota) × aliquota, scorporata dall'importo; il resto sul conto della riga |
| Aliquota con `Reverse charged` | L'imposta viene registrata due volte, in dare e in avere, con saldo zero |
| Aliquota con `Pass-through (100%)` | L'intero importo della riga sul conto del codice di tassazione |
| Un codice di tassazione con più aliquote | Ogni componente sul proprio conto |

## Registrazioni che Manager aggiunge nei rendiconti

Non vengono memorizzate e non sono legate a un documento. Vengono calcolate ogni volta che si genera un rendiconto.

| Registrazione | Che cosa fa | Vedere |
|---|---|---|
| Utile a patrimonio netto | Ogni registrazione su un conto di ricavo o di costo viene conteggiata anche in `Retained earnings` nello stato patrimoniale | [Fine dell'esercizio](/accountants/year-end/) |
| Rivalutazione delle valute estere | Ricalcola ogni saldo in valuta estera all'ultimo tasso di cambio con data pari o anteriore a quella del rendiconto; la differenza va su `Foreign exchange gains (losses)` | [Utili e perdite su cambi](/currencies/gains-and-losses/) |
| Rivalutazione degli investimenti | Ricalcola ogni investimento come quantità × ultimo prezzo di mercato; la differenza va su `Investment gains (losses)` | [Investimenti](/assets/investments/) |
| Inventario negativo | Sposta il valore degli articoli con quantità posseduta pari a zero o negativa da `Inventory on hand` a `Negative inventory clearing` | [Problemi di inventario](/inventory/troubleshooting/) |
| Abbinamento automatico delle fatture | Applica alle fatture, in ordine di scadenza, gli incassi, i pagamenti e gli accrediti che non indicano una fattura | [Incassare i pagamenti](/sales/getting-paid/) |
| Principio di cassa | Quando un rendiconto usa `Cash basis`: elimina la quota non pagata di ricavi, costi e imposte di ogni fattura | [L'utile non è la cassa](/concepts/profit-vs-cash/) |
| Prestito interdivisionale | Fa quadrare ogni divisione quando una transazione riguarda più divisioni | [Divisioni e progetti](/accountants/divisions-and-projects/) |
