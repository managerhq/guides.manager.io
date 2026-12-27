---
title: "Manager per commercialisti e contabili"
description: "Che cosa cambia in Manager per chi conosce già la partita doppia, e perché è costruito così. Il libro mastro, i conti di controllo, la fine dell'esercizio e altro ancora."
sourceHash: "aa8c8382c328"
---
Per chi ha già usato altri programmi di contabilità, gran parte di Manager risulterà familiare. Alcune cose funzionano in modo diverso, ciascuna per un motivo. Questa pagina spiega quali sono e che cosa se ne ricava, dice chiaramente dove il progetto lascia del lavoro all'utente e rimanda agli approfondimenti.

## Il libro mastro è derivato, non memorizzato

Manager memorizza documenti: incassi, pagamenti, fatture, buste paga, scritture contabili. Non memorizza le registrazioni del libro mastro. Il libro mastro viene generato dai documenti ogni volta che serve un dato, quindi il libro mastro e i documenti non possono mai essere in disaccordo.

Che cosa se ne ricava:

- **Un documento salvato è nel libro mastro.** Non c'è alcuna fase di contabilizzazione, alcun lotto e alcuno stato «non contabilizzato» da tenere d'occhio.
- **Un errore si corregge là dove è stato commesso.** Correggendo una vecchia fattura, il conto associato a un articolo di inventario, il conto di controllo di un cliente o la percentuale di un codice di tassazione, ogni transazione interessata risulta corretta alla sua data originale. Non ci sono storni e nuove registrazioni da spiegare in seguito.
- **La traccia di controllo è completa senza scritture di storno.** La schermata `History` registra ogni creazione, modifica ed eliminazione con i valori precedenti e successivi.
- **È l'utente a decidere quando un periodo è definitivo.** Impostare la [data di chiusura](/accountants/lock-date/) una volta che i dati di un periodo sono stati comunicati, e nulla che cada in quella data o prima può più cambiare.

## La fine dell'esercizio non richiede alcuna scrittura di chiusura

I conti del conto economico non vengono mai chiusi a patrimonio netto, perché non ce n'è bisogno. Ogni registrazione su un conto del conto economico viene conteggiata, nello stesso momento, nel conto `Retained earnings` dello stato patrimoniale. Uno stato patrimoniale a qualsiasi data mostra quindi gli utili non distribuiti comprensivi del risultato fino a quella data, e quadra sempre.

Un conto economico somma i conti di ricavo e di costo tra due date qualsiasi, quindi un nuovo esercizio parte da zero perché si scelgono nuove date. Non c'è alcuna procedura di chiusura da eseguire e nulla da riaprire se occorre correggere un dato di un esercizio precedente. Qualsiasi periodo si presenta allo stesso modo: un esercizio, un anno solare o gli ultimi dodici mesi. Vedere [Fine dell'esercizio](/accountants/year-end/).

## I partitari sono conti di controllo, in automatico

Clienti, fornitori, conti bancari, dipendenti, articoli di inventario, immobilizzazioni, investimenti, conti capitale e conti speciali sono partitari. Ciascuno confluisce in un conto di controllo che Manager crea quando viene aggiunto il primo record: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` e così via.

- Non è possibile registrare su un conto di controllo senza indicare il sottoconto. Una riga sul conto `Accounts receivable` richiede il cliente. Se il sottoconto manca, l'importo finisce nel conto `Suspense`.
- Il partitario concorda sempre con il suo conto di controllo, perché si tratta degli stessi dati.
- È possibile creare altri conti di controllo e assegnarvi singoli clienti, conti bancari o immobilizzazioni, ad esempio per esporre una carta di credito tra le passività. Vedere [Conti di controllo](/accountants/control-accounts/).

## Il piano dei conti lo progetta l'utente

Il piano dei conti non ha quasi alcuna struttura fissa. La struttura del conto economico si costruisce da sé con gruppi, gruppi annidati e subtotali, quindi un conto economico scalare con l'utile lordo, il risultato operativo e qualsiasi altro subtotale che si presenta è una questione di disposizione. Non esiste un campo «tipo» di conto: la natura di un conto dipende da dove lo si colloca, dal lato dello stato patrimoniale sotto `Assets`, `Liabilities` o `Equity`, oppure dal lato del conto economico in un gruppo di ricavi o di costi. Il tipo di un conto e la sua posizione nei prospetti non possono quindi essere in disaccordo.

Per lo stesso motivo non esiste un piano dei conti predefinito. Una nuova azienda parte con pochi conti soltanto, e i conti di controllo compaiono man mano che si usano le funzioni, quindi il piano contiene ciò che serve all'azienda anziché un elenco predefinito da sfoltire. Il prezzo è che l'impostazione iniziale è un lavoro da fare a mano. Vedere [Piano dei conti](/accountants/chart-of-accounts/).

I codici dei conti sono facoltativi.

## Le registrazioni incomplete vengono salvate e segnalate, non rifiutate

Manager salva un documento incompleto e lo segnala, anziché rifiutarsi di salvarlo. Una riga senza conto, una scrittura contabile che non quadra o un movimento bancario importato e non categorizzato registrano l'importo non spiegato nel conto `Suspense`. Il lavoro non va mai perso perché manca un dettaglio, la contabilità continua a quadrare e tutto ciò che richiede attenzione è in un unico posto. Il conto `Suspense` compare nella scheda `Summary` solo quando ha un saldo, quindi una contabilità in ordine non lo mostra. Vedere [Il conto Sospeso](/accountants/suspense/).

## Contabilità per competenza, principio di cassa a richiesta

La contabilità è sempre tenuta per competenza. Il principio di cassa è un'opzione dei rendiconti (`Accounting method`) disponibile nei prospetti di bilancio e nei rendiconti fiscali, calcolata al momento rilevando ogni fattura in proporzione all'importo pagato. Un'unica contabilità fornisce entrambe le viste. Vedere [L'utile non è la cassa](/concepts/profit-vs-cash/).

## I pagamenti vengono abbinati automaticamente, salvo diversa indicazione

Un incasso registrato sul conto `Accounts receivable` per un cliente, senza alcuna fattura selezionata, viene applicato alle fatture di quel cliente a partire da quella con la scadenza più vicina. Lo stesso vale per i fornitori. Per decidere diversamente, selezionare una fattura sulla riga. Vedere [Incassare i pagamenti](/sales/getting-paid/).

## La valuta estera è rivalutata nei rendiconti, mai con una scrittura

I saldi in valuta estera (conti bancari, clienti, fornitori, dipendenti, conti speciali) vengono rideterminati all'ultimo tasso di cambio disponibile alla data del rendiconto o anteriore, ogni volta che un rendiconto viene elaborato. La differenza va nel conto `Foreign exchange gains (losses)`. Uno stato patrimoniale a qualsiasi data è quindi già rivalutato: non c'è alcuna scrittura di rivalutazione di fine mese da registrare e nessuna da stornare il mese successivo.

Il conto economico mostra un unico importo per le differenze di cambio, realizzate e non realizzate insieme. Il totale si calcola rapidamente. La suddivisione no, perché richiede di scorrere ogni transazione in valuta estera del periodo, quindi viene calcolata solo su richiesta, in un rendiconto a parte. In questo modo i prospetti di bilancio restano veloci, e la suddivisione rimane un'analisi del totale, non una registrazione nella contabilità. Vedere [Utili e perdite su cambi](/currencies/gains-and-losses/).

## Inventario: permanente, e i costi cambiano solo quando lo si decide

L'inventario è permanente. Gli acquisti vanno in dare del conto `Inventory on hand`. Le vendite registrano il costo del venduto alla data della fattura usando un costo unitario con data. I costi unitari vengono aggiornati quando si esegue `Inventory Cost Correction`, che calcola un costo medio ponderato mobile dallo storico delle transazioni e mostra che cosa propone di modificare prima che venga salvato qualcosa.

È un passaggio voluto. Se i costi fossero ricalcolati automaticamente, un acquisto retrodatato modificherebbe in silenzio il costo del venduto dei mesi successivi, magari in periodi i cui dati sono già stati comunicati. Molti sistemi lo evitano non ricalcolando mai i costi dopo una registrazione retrodatata, il che non lascia alcun modo di rimediare a un errore reale. Manager consente di correggere retroattivamente, ma solo quando lo si decide e dopo aver visto le modifiche. Poiché i costi unitari sono dati memorizzati, inoltre, la contabilità non si sposta per il solo fatto che una nuova versione di Manager calcola il costo in modo diverso.

Che cosa richiede all'utente: eseguirla con regolarità, e prima di comunicare i dati. Fino a quel momento, le vendite di un articolo privo di costo unitario registrano un costo pari a zero. Vedere [Valorizzazione dell'inventario](/inventory/costing/).

Le quantità sono seguite in due dimensioni, la proprietà e l'ubicazione fisica, così che la merce fatturata ma non consegnata resti visibile, e così anche la merce consegnata ma non fatturata.

La proprietà segue la fattura, non il movimento della merce. Una fattura di vendita registra la vendita e il costo del venduto. Un documento di trasporto non registra nulla. La merce consegnata ma non fatturata resta quindi in `Inventory on hand` e per essa non viene ancora registrato alcun ricavo. Sul lato degli acquisti, la merce ricevuta ma non ancora fatturata dal fornitore non è in `Inventory on hand` e non viene registrato alcun debito.

È una semplificazione voluta. Un solo documento decide ogni registrazione, quindi un documento di trasporto o una ricevuta di beni possono essere inseriti, modificati o tralasciati senza spostare il saldo di alcun conto, e un'azienda che non li usa mai ha comunque una contabilità corretta.

Che cosa richiede all'utente: se una vendita deve essere rilevata quando la merce esce, datare la fattura a quel giorno. `Qty to invoice` e `Qty awaiting invoice` mostrano ciò che si è mosso senza fattura, così lo si può verificare prima di comunicare i dati. Vedere [Le quantità che Manager tiene sotto controllo](/inventory/quantities/).

## L'ammortamento si inserisce, non si pianifica

Manager non conserva un piano di ammortamento per ciascuna immobilizzazione e non registra l'ammortamento da solo. L'ammortamento di ogni periodo lo inserisce l'utente, quindi nella contabilità non arriva nulla che l'utente non abbia visto. Un rendiconto di lavoro calcola gli importi con il metodo a quote decrescenti e può creare la registrazione; per qualsiasi altro metodo si calcola l'importo e lo si inserisce. Con molte immobilizzazioni è più lavoro di un'elaborazione pianificata. Vedere [Immobilizzazioni e ammortamento](/assets/fixed-assets/).

## I saldi iniziali non hanno data

I saldi iniziali si inseriscono in `Settings` → `Starting Balances`. Si collocano prima di ogni transazione datata e ciascuno ha come contropartita il conto `Retained earnings`, quindi non c'è alcuna scrittura di apertura da far quadrare e li si può inserire una sezione alla volta, in qualsiasi ordine. Crediti e debiti si riportano come singole fatture non pagate. Vedere [Saldi iniziali](/accountants/starting-balances/).

## Lavorare con i clienti

- Un cliente che usa l'edizione desktop può inviare un file di backup. Lo si importa, si lavora e gli si rimanda un backup. Solo una delle due parti alla volta deve inserire dati.
- Con l'edizione server o cloud, il cliente aggiunge il professionista come utente. Vedere [Utenti e permessi](/admin/users-and-permissions/).
- Le modifiche in blocco si fanno copiando un elenco in un foglio di calcolo, modificandolo e incollandolo di nuovo. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).

## Riferimento rapido

| Che cosa si vuole fare | Dove andare |
|---|---|
| Vedere il bilancio di verifica | `Reports` → `Trial Balance` |
| Vedere il libro mastro di un conto | Fare clic sul suo saldo in `Summary`, oppure `Reports` → `General Ledger Transactions` |
| Registrare una rettifica | `Journal Entries` |
| Vedere che cosa registra un documento | [Che cosa registra ogni transazione](/reference/postings/) |
| Bloccare un periodo | `Settings` → `Lock Date` |
| Vedere chi ha modificato che cosa | `History`, in alto a destra all'interno dell'azienda |
