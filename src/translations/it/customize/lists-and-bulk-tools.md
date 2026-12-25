---
title: "Elenchi e strumenti per operazioni in blocco"
description: "Scegliere le colonne, impostare i valori predefiniti dei nuovi record, esportare in un foglio di calcolo e creare, modificare o eliminare molti record in una volta."
sourceHash: "38eaa623057d"
---
Quattro piccoli pulsanti in basso a destra in ogni elenco svolgono molto lavoro: `Edit columns`, `Form Defaults`, `Batch Operations` e `Copy to clipboard`.

## Modificare le colonne

Ogni elenco può mostrare molte più colonne di quelle visibili all'inizio.

1. Fare clic su `Edit columns`.
2. Selezionare le colonne da mostrare. Trascinarle per cambiarne l'ordine.
3. Fare clic su `Update`.

I campi personalizzati sono proposti come colonne. Lo è anche la colonna `Timestamp`, che mostra quando ogni record è stato modificato l'ultima volta.

La scelta viene salvata per quella scheda.

## Ricerca

La casella `Search` nasconde le righe che non contengono ciò che si digita. Cerca nel testo di tutte le colonne mostrate: nomi, riferimenti, descrizioni, importi. Una riga sotto l'elenco indica quante righe sono nascoste, con un collegamento per annullare la ricerca.

Come avviene il confronto:

- Digitare più parole per restringere il risultato. Una riga deve contenerle tutte, in qualsiasi ordine: «bob ware» e «ware bob» trovano entrambe «Bob's Hardware».
- Vengono trovate anche parti di parole, e maiuscole e minuscole non fanno differenza.
- Numeri e date sono confrontati come testo. «55» trova la fattura 55, e anche un saldo di 1,550.00.
- Le virgolette non hanno un significato speciale. Vanno omesse.
- La ricerca avviene sull'intero elenco, non solo sulla pagina in cui ci si trova.
- La ricerca avviene solo nelle colonne mostrate. Per cercare in base a un altro dato, aggiungere prima la relativa colonna con `Edit columns`.
- I totali di colonna in fondo diventano il totale delle righe trovate.

::: example
Un cliente chiede informazioni su un acquisto fatto all'inizio del 2015. In `Sales Invoices`, cercare insieme il suo nome e «2015» per vedere solo quelle fatture.
:::

## Ordinamento

Fare clic sull'intestazione di una colonna per ordinare l'elenco in base a quella colonna. Fare di nuovo clic per invertire l'ordine.

Ordinamento e ricerca funzionano insieme: si può ordinare prima e cercare poi, o viceversa, ed entrambi restano attivi. `Copy to clipboard` e le operazioni in blocco usano l'elenco così come è stato ristretto.

## Scorrere i record

Quando si apre un record con `View` da un elenco, le frecce in alto a destra nella schermata di visualizzazione portano al primo record, al precedente, al successivo e all'ultimo di quell'elenco, senza dovervi tornare. Tra le frecce si vede la posizione corrente, per esempio 5 / 51.

Le frecce seguono l'elenco così com'era quando lo si è lasciato, compresi la ricerca e l'ordinamento. Cercare un cliente in `Sales Invoices`, aprire la prima fattura e scorrere soltanto le fatture di quel cliente.

Per filtri più precisi, usare una [query avanzata](/reports/custom-reports/).

## Valori predefiniti del modulo

`Form Defaults` stabilisce i valori con cui parte un nuovo record di quella scheda. Fare clic sul pulsante, compilare il modulo come dovrà presentarsi un nuovo record e fare clic su `Update`. `Reset` cancella i valori predefiniti.

I valori predefiniti più utili:

| Scheda | Valore predefinito |
|---|---|
| `Sales Invoices` | `Automatic reference` selezionato; i termini abituali in `Due date`; un piè di pagina con le coordinate per il pagamento; `Also acts as delivery note` se non si usano i documenti di trasporto |
| `Purchase Invoices` | `Also acts as goods receipt` se non si usano le ricevute di beni |
| `Sales Quotes` | `Automatic reference`; i giorni in `Valid for` |
| `Receipts`, `Payments` | Il conto bancario principale |
| Qualsiasi documento | Un `Custom theme`; valori per i campi personalizzati |

I valori predefiniti riguardano solo i nuovi record. Per modificare quelli esistenti, usare `Batch Update`.

Cose da sapere:

- `Form Defaults` è presente sia negli elenchi di record sia in quelli di documenti: `Customers`, `Suppliers`, `Inventory Items` e così via.
- Una data non può essere un valore predefinito. I nuovi record partono con la data odierna.
- `Clone` e `Copy to` riportano il contenuto del documento originale, che prende quindi il posto dei valori predefiniti.

### Numeri di riferimento

Il campo `Reference` di un documento accetta qualsiasi testo: un numero proprio, il numero di un assegno, il numero della fattura del fornitore. Se invece si seleziona `Automatic reference`, Manager inserisce il numero quando si fa clic su `Create`.

Il numero automatico è superiore di uno al numero più alto già usato su quel tipo di documento. Per trovare il più alto, Manager considera solo le cifre di ogni riferimento esistente e ignora lettere e punteggiatura.

::: warning Prefissi e numeri automatici non vanno d'accordo
Se l'ultima fattura è stata digitata come «INV2018-45», Manager la legge come 201845 e il numero automatico successivo è 201846. Usare numeri semplici su ogni tipo di documento numerato automaticamente.
:::

Ogni tipo di documento ha la propria sequenza. Si possono numerare automaticamente le fatture di vendita e continuare a digitare i numeri dei fornitori sulle fatture d'acquisto.

Per far partire una sequenza da un numero determinato, digitare quel numero sul primo documento e selezionare `Automatic reference` dal secondo in poi.

## Copia negli appunti

`Copy to clipboard` copia l'elenco così come è mostrato, con le colonne, la ricerca e l'ordinamento scelti, per poterlo incollare in un foglio di calcolo. È così che si esporta da Manager. Funziona su ogni elenco e su ogni rendiconto.

## Operazioni in blocco

L'elenco a discesa `Batch Operations` offre:

| Operazione | Che cosa fa |
|---|---|
| `Batch Create` | Crea molti record a partire dalle righe di un foglio di calcolo |
| `Batch Update` | Modifica molti record esistenti a partire dalle righe di un foglio di calcolo |
| `Batch Recode` | Imposta un campo sullo stesso valore in molti record. Per spostare su un altro conto le righe di incassi e pagamenti, vedere `Find & recode` in [Incassi e pagamenti](/banking/receipts-and-payments/) |
| `Batch Delete` | Elimina i record selezionati |
| `Batch View` | Mostra molti documenti in un'unica pagina, per la stampa |

::: warning Prima fare un backup
Le operazioni in blocco modificano molti dati in una volta e non esiste un annullamento unico. Fare un [backup](/admin/backup/) prima di un'operazione in blocco di grandi dimensioni.
:::

### Creazione in blocco

Serve a importare clienti, fornitori, articoli di inventario, fatture di apertura o qualsiasi altro dato disponibile in un foglio di calcolo.

1. Nella scheda, scegliere `Batch Operations` → `Batch Create`.
2. Fare clic su `Copy to clipboard`. Vengono copiate le **intestazioni di colonna** che Manager si aspetta.
3. Incollare in un foglio di calcolo. Si ottiene un'intestazione per ogni campo.
4. Compilare una riga per ogni record. Lasciare vuote le colonne che non servono.
5. Selezionare le intestazioni e le righe compilate, copiarle e incollarle nella casella in Manager.
6. Fare clic su `Next`. Manager mostra ciò che ha interpretato.
7. Controllare, poi fare clic su `Batch Create`.

Suggerimenti:

- Dove una colonna fa riferimento a un altro record, come il cliente di una fattura, si può digitare il **nome o il codice** del record.
- In caso di dubbi su che cosa si aspetta una colonna, creare a mano un record con tutti i campi compilati, poi aprire `Batch Update` e copiarlo. Quella riga fa da modello.
- Mantenere la riga delle intestazioni esattamente come l'ha fornita Manager.
- Provare prima con tre righe.
- Date e numeri devono essere nel formato impostato in `Settings` → `Date & Number Format`.

### Aggiornamento in blocco

Lo stesso percorso di andata e ritorno, partendo dai dati esistenti.

1. Scegliere `Batch Update`. Se interessano solo alcuni record, restringere prima l'elenco con `Search` o con una query avanzata.
2. `Copy to clipboard` copia i record con tutti i loro campi, compresa una colonna chiave che identifica ciascun record.
3. Incollare in un foglio di calcolo e modificare ciò che serve. **Non modificare né eliminare la colonna chiave** e mantenere tutte le altre colonne, anche quelle che non vengono modificate. Si possono eliminare le righe che non si vogliono modificare.
4. Copiare di nuovo tutto in Manager, `Next`, controllare, `Batch Update`.

Usi tipici: nuovi prezzi di vendita per tutti gli articoli; un conto di controllo per molti clienti; selezionare `Also acts as delivery note` su tutte le fatture passate.

`Batch Update` non può aggiungere record, perché una riga nuova non ha una chiave. Per questi usare `Batch Create`.

### Ricodifica in blocco

Imposta un campo su un unico valore in tutti i record selezionati. Uso tipico: spostare le transazioni da un conto a un altro quando si uniscono due conti.

### Eliminazione in blocco

Selezionare i record e confermare. I record protetti dalla [data di chiusura](/accountants/lock-date/) e quelli da cui dipendono altri record non possono essere eliminati.

Usi tipici: rimuovere un estratto conto bancario importato due volte o nel conto sbagliato, ed eliminare i record di esempio. Usare prima `Search`, in modo che siano elencate solo le righe che si intende eliminare.

### Visualizzazione in blocco

Mostra i documenti selezionati uno dopo l'altro in un'unica pagina. Stampare la pagina per stamparli tutti: le fatture di un mese, le buste paga di un ciclo di paghe, i documenti di trasporto della giornata. Per ottenere un unico PDF dell'insieme, stampare e scegliere la stampante «Salva come PDF» del computer.

::: example
Un cliente ha smesso di pagare. In `Sales Invoices`, cercare il suo nome, scegliere `Batch View`, selezionare le fatture scadute e stampare una serie di copie da inviare con il sollecito.
:::

## Clona e Copia a

Nella schermata di visualizzazione di un documento:

- `Clone` avvia un nuovo documento dello stesso tipo con lo stesso contenuto.
- `Copy to` avvia da esso un documento di un altro tipo: da preventivo a ordine, da ordine a fattura, da fattura a nota di credito, da fattura a incasso, da qualsiasi documento a una transazione ricorrente.

Nessuno dei due salva nulla finché non si fa clic su `Create`, quindi il nuovo documento può essere prima modificato.

Un clone copia tutto tranne il riferimento. Il riferimento parte vuoto, oppure come `Automatic reference` se questo è il valore predefinito del modulo, quindi un clone non ripete mai il numero dell'originale. Controllare la data prima di salvare.

`Copy to` elenca solo i tipi di documento la cui scheda è attivata. Quando gli articoli vengono copiati da un documento di vendita a un documento d'acquisto, o viceversa, controllare prezzi e conti sul nuovo documento.

Anche i rendiconti hanno `Clone`. Copia le impostazioni del rendiconto, non i suoi dati: clonare il rendiconto del periodo precedente e cambiare le date.

## Calcoli nei campi numerici

I campi numerici dei moduli, come `Qty`, `Unit price` e `Amount`, accettano un calcolo al posto di un numero. Digitare `3*12.5`, `1200/12` oppure `(40+25)*2` e Manager usa il risultato. Usare `+`, `-`, `*`, `/` e le parentesi, senza il segno di uguale.

I totali del modulo si aggiornano durante la digitazione. Se il calcolo è incompleto o non valido, il campo viene segnalato come errato finché non lo si corregge. Viene salvato solo il risultato: quando in seguito si modifica il record si vede il numero, non il calcolo.

## Allegati

Nella schermata di visualizzazione di un documento, e di record come clienti, fornitori e articoli di inventario, si possono allegare file: la scansione di una fattura d'acquisto, un contratto firmato, la foto di una ricevuta.

- Per aggiungerne uno, fare clic su `New Attachment` in fondo alla schermata di visualizzazione e scegliere il file, oppure trascinare il file su quell'area.
- Fare clic sul nome di un allegato per aprirlo. Rimuoverlo dal record non tocca il file originale sul computer.
- `Attachments` in alto a destra nell'azienda elenca tutti i file allegati con il record a cui appartengono. Usare `Edit` in quell'elenco per rinominarne uno.
- Quando si invia un documento per [email](/customize/email/), si possono inviare anche i suoi allegati.

I file allegati sono archiviati separatamente dal resto dei dati dell'azienda. Selezionare `Attachments` quando si fa un [backup](/admin/backup/), altrimenti restano esclusi.

## Cartelle

Alcuni file non appartengono a una singola transazione: la dichiarazione dei redditi dell'anno, un contratto di locazione, una polizza assicurativa. Una cartella è un posto a cui allegarli.

Attivare la scheda `Folders` con `Customize`, fare clic su `New Folder` e inserire una `Description`, come «Documenti fiscali 2025». Aprire poi la cartella con `View` e allegare i file come su qualsiasi altro record.

Una cartella non ha alcun effetto sulla contabilità. Per registrare più informazioni su ogni cartella, aggiungere un [campo personalizzato](/customize/custom-fields/) inserito sulle cartelle e mostrarlo come colonna.
