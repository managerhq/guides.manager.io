---
title: "Immobilizzazioni e ammortamento"
description: "Registrare attrezzature, veicoli e fabbricati, ripartirne il costo sugli anni di utilizzo e gestirne la vendita o la rottamazione."
sourceHash: "60f9b8881bfa"
---
Un'immobilizzazione è un bene che l'azienda acquista per usarlo per diversi anni: un veicolo, un macchinario, un computer, dei mobili, un fabbricato. Il suo costo non è un costo dell'anno in cui lo si acquista. Viene ripartito sulla sua vita utile. La parte imputata a ogni anno si chiama **ammortamento**.

::: owner
Si acquista un furgone per 20,000 e si prevede di usarlo per cinque anni. Se tutti i 20,000 gravassero sull'utile di quest'anno, quest'anno sembrerebbe pessimo e i quattro successivi troppo buoni, anche se il furgone ha lavorato allo stesso modo in ciascuno. L'ammortamento imputa una quota a ogni anno.
:::

## I tre conti

| Conto | Tipo | Contiene |
|---|---|---|
| `Fixed assets, at cost` | Attività | Quanto è stato pagato per i beni |
| `Fixed assets, accumulated depreciation` | Attività (negativa) | Tutto l'ammortamento imputato finora |
| `Fixed assets - depreciation` | Costo | L'ammortamento imputato nel periodo |

**Valore contabile** = costo − ammortamento accumulato. È il valore al quale il bene è iscritto nello stato patrimoniale.

## 1. Creare il bene

Attivare `Fixed Assets` con `Customize`. Fare clic su `New Fixed Asset`.

| Campo | Che cosa inserire |
|---|---|
| `Item code` | Facoltativo: un numero del bene |
| `Item name` | Per esempio «Furgone per le consegne, ABC-123» |
| `Description` | Facoltativo: numero di serie, ubicazione |
| `Depreciation rate` | Percentuale annua. È usata dal foglio di lavoro dell'ammortamento |
| `Division` | Se si usano le divisioni |
| Conti di controllo | Se ne sono stati creati di personalizzati, per il costo e per l'ammortamento accumulato |
| `Custom depreciation expense account` | Per imputare l'ammortamento di questo bene a un altro conto di costo |

Non esiste un campo per il costo. Il costo deriva dalla transazione con cui il bene è stato acquistato.

## 2. Registrare l'acquisto

Nel pagamento o nella fattura d'acquisto relativi al bene:

1. Sulla riga, scegliere il conto `Fixed assets, at cost`.
2. Scegliere il bene nel campo `Fixed asset` che compare.
3. Inserire l'importo.

| Conto | Dare | Avere |
|---|--:|--:|
| Beni strumentali, a costo (Furgone per le consegne) | 20,000.00 | |
| Disponibilità Liquide in Cassa | | 20,000.00 |

Il valore `Acquisition cost` del bene è ora visibile nella scheda `Fixed Assets`.

La creazione del bene non registra nulla nei conti. Finché non si inserisce l'acquisto, il bene resta nella scheda `Fixed Assets` senza costo. Il documento da usare dipende da come è stato pagato:

| Come è stato acquistato | Registrare |
|---|---|
| Pagato subito da un conto bancario o in contanti | Pagamento |
| A credito da un fornitore | [Fattura d'acquisto](/purchases/purchase-invoices/) |
| Qualcuno ha pagato di tasca propria | [Nota spese](/purchases/expense-claims/) |
| Con un finanziamento che ha pagato direttamente il venditore | [Scrittura contabile](/accountants/journal-entries/): in dare `Fixed assets, at cost` → il bene, in avere il conto del finanziamento |

::: note I rimborsi del finanziamento non fanno parte del bene
Quando un bene è pagato con un finanziamento, creare prima un conto del passivo per il finanziamento. I rimborsi vanno su quel conto, e gli interessi su un conto di costo. Non modificano il costo, l'ammortamento o il valore contabile del bene.
:::

I costi successivi che migliorano il bene, come un motore nuovo, si aggiungono allo stesso modo. Riparazioni e manutenzione sono costi ordinari.

Se il bene era già posseduto prima di iniziare a usare Manager, inserirne il costo e l'ammortamento maturato fino a quel momento in `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Registrare l'ammortamento

Manager non ammortizza automaticamente. L'ammortamento va inserito, di norma una volta all'anno o una volta al mese.

Attivare `Depreciation Entries`. Fare clic su `New Depreciation Entry`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | L'ultimo giorno del periodo |
| `Reference`, `Description` | Facoltativi |
| Righe | `Fixed asset` e `Amount` per ogni bene |

| Conto | Dare | Avere |
|---|--:|--:|
| Immobilizzazioni Materiali - svalutazione | 4,000.00 | |
| Immobilizzazioni Materiali, Fondi di Ammortamento (Furgone per le consegne) | | 4,000.00 |

Manager somma ciò che viene inserito. Nella scheda `Fixed Assets`, fare clic sulla cifra `Depreciation` di un bene per vedere tutte le registrazioni che lo riguardano.

::: example A quote costanti, mensile
Una macchina confezionatrice costa 10,500 e dovrebbe durare 10 anni, cioè 120 mesi. Ogni mese si inserisce 10,500 ÷ 120 = 87.50.
:::

### Lasciare il calcolo a Manager

`Reports` → `Depreciation Calculation Worksheet` calcola gli importi.

1. Fare clic su `New Report` e inserire il periodo.
2. Per ogni bene mostra l'ammortamento calcolato, l'ammortamento già inserito per il periodo e la differenza.
3. Fare clic su `New Depreciation Entry` nel rendiconto. Manager compila una registrazione di ammortamento con le differenze, datata all'ultimo giorno del periodo. Controllare le cifre, modificare quelle da correggere e fare clic su `Create`.

Il foglio di lavoro usa il metodo **a quote decrescenti**: in ogni periodo applica il valore `Depreciation rate` del bene al valore contabile iniziale, in proporzione al numero di giorni. I beni acquistati nel corso del periodo sono ammortizzati dal giorno dell'acquisto.

Due cose da sapere:

- **Procedere in ordine di data.** Il foglio di lavoro parte dal valore contabile di ciascun bene al primo giorno del periodo. Se l'ammortamento di un periodo precedente non è ancora stato inserito, quel valore contabile è troppo alto, e lo è anche il risultato. Inserire prima i periodi precedenti.
- **L'aliquota è riferita a 365 giorni.** L'ammortamento di un giorno è l'aliquota annua ÷ 365, quindi in un anno bisestile risulta leggermente più alto che in un anno normale.

### Due metodi a confronto

| Metodo | Quota di ogni anno | Andamento |
|---|---|---|
| A quote costanti | Costo × aliquota | Uguale ogni anno, fino a zero |
| A quote decrescenti | Valore contabile × aliquota | Più alta all'inizio, più bassa in seguito, mai del tutto zero |

<div data-widget="depreciation"></div>

Se si usa il metodo a quote costanti, o qualsiasi metodo prescritto dalla normativa fiscale applicabile, calcolare gli importi per conto proprio e digitarli nella registrazione di ammortamento. Il foglio di lavoro è una comodità, non un obbligo.

## Leggere la scheda Immobilizzazioni

| Colonna | Significato |
|---|---|
| `Acquisition cost` | Totale di quanto è stato pagato |
| `Depreciation` | Ammortamento accumulato |
| `Book value` | Costo meno ammortamento |
| `Status` | `Active` oppure `Disposed` |

`Reports` → `Fixed Asset Summary` mostra costo, ammortamento e valore contabile per un periodo: un registro dei beni ammortizzabili.

## 4. Vendere o rottamare un bene

Quando un bene viene venduto, rottamato, perso o ceduto gratuitamente, va tolto dallo stato patrimoniale. Altrimenti il costo e l'ammortamento accumulato continuano a crescere con beni che non si possiedono più.

Procedere in quest'ordine:

1. **Imputare l'ammortamento** fino alla data di dismissione, se la prassi adottata lo prevede.
2. **Se il bene è stato venduto, registrare prima la vendita.** Inserire un incasso (o una fattura di vendita, se l'acquirente paga in seguito) con data uguale o anteriore alla data di dismissione. Sulla riga scegliere il conto `Fixed assets, at cost` e poi il bene, e inserire il prezzo di vendita. Così si riduce il valore al quale il bene è iscritto in contabilità.
3. **Contrassegnarlo come dismesso.** Modificare il bene, selezionare `Disposed fixed asset`, inserire un valore nel campo `Date of disposal` e fare clic su `Update`.

Alla data di dismissione Manager elimina tutto ciò che resta per il bene in `Fixed assets, at cost` e in `Fixed assets, accumulated depreciation`, e porta la differenza nel conto di costo `Fixed assets - loss on disposal`. Per usare un altro conto, sceglierlo nel campo `Account` che compare accanto alla data.

Poiché il prezzo di vendita era già stato tolto dal bene, l'importo che arriva a `Fixed assets - loss on disposal` è il valore contabile meno il prezzo di vendita: la perdita sulla vendita. Se il bene è stato venduto a più del valore contabile, si tratta di un costo negativo, cioè di una plusvalenza. Se il bene è stato rottamato senza ricavarne nulla, è l'intero valore contabile.

::: example
Il furgone è costato 20,000 e ha 12,000 di ammortamento accumulato, quindi il suo valore contabile è 8,000. Lo si vende a 9,500.

L'incasso:

| Conto | Dare | Avere |
|---|--:|--:|
| Disponibilità Liquide in Cassa | 9,500.00 | |
| Beni strumentali, a costo (Furgone per le consegne) | | 9,500.00 |

La dismissione, eseguita da Manager:

| Conto | Dare | Avere |
|---|--:|--:|
| Immobilizzazioni Materiali, Fondi di Ammortamento (Furgone per le consegne) | 12,000.00 | |
| Beni strumentali, a costo (Furgone per le consegne) | | 10,500.00 |
| Immobilizzazioni Materiali - minusvalenza | | 1,500.00 |

Un importo di 1,500 in avere in un conto di costo: una plusvalenza di 1,500 sulla vendita.
:::

::: warning Registrare la vendita prima di selezionare la casella
Un bene dismesso non può più essere scelto in nuove transazioni, e nella dismissione rientrano soltanto gli importi con data uguale o anteriore alla data di dismissione. Se il bene è già stato dismesso, si può deselezionare la casella, inserire la vendita e selezionarla di nuovo, oppure registrare l'incasso direttamente su `Fixed assets - loss on disposal`. L'utile che ne risulta è lo stesso in entrambi i casi.
:::

`Reports` → `Fixed Asset Summary` mostra l'intera vicenda per un periodo. Per ogni bene, gli acquisti compaiono nella colonna `Acquisition cost`, una vendita registrata come sopra nella colonna `Consideration received`, e gli importi eliminati alla dismissione nella colonna `Profit (loss)`. Una vendita registrata direttamente su `Fixed assets - loss on disposal` non compare in questo rendiconto, perché non è stata registrata sul bene.

Un bene dismesso resta nella scheda `Fixed Assets` con lo stato `Disposed`, e il suo storico viene conservato.

## Dedurre l'intero costo nel primo anno

Alcune norme fiscali consentono di dedurre l'intero costo di un bene nell'anno in cui lo si acquista. Creare comunque il bene e registrare l'acquisto come sopra. Poi inserire una registrazione di ammortamento per l'intero costo. Il bene resta nel registro con un valore contabile pari a zero, che è ciò che si vuole: lo si possiede ancora, e se in seguito lo si vende il prezzo di vendita è una plusvalenza.

Se tali norme richiedono che il bene resti in uso per un certo numero di anni, tenerne traccia con dei [campi personalizzati](/customize/custom-fields/) sulle immobilizzazioni, per esempio la data di entrata in funzione, il metodo usato e la data in cui termina il periodo. Mostrati come colonne, trasformano la scheda `Fixed Assets` in un registro da consultare prima di dismettere qualsiasi bene.

## Beni di modico valore

La maggior parte delle aziende fissa una soglia al di sotto della quale un acquisto è semplicemente un costo, anche se dura per anni: una cucitrice, una sedia. La normativa fiscale applicabile può stabilire questa soglia.
