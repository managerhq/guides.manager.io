---
title: "Domande e problemi frequenti"
navTitle: "Domande frequenti"
description: "Risposte brevi alle domande più comuni, ciascuna con un collegamento alla guida completa."
sourceHash: "2faf14128f93"
---
## Per iniziare

**L'edizione desktop è davvero gratuita?** Sì. Ha tutte le funzioni, senza limiti di tempo e senza registrazione. Vedere [Che cos'è Manager?](/start/what-is-manager/).

**Dove si trovano i dati?** In un file per ogni azienda, nella cartella `Manager.io` all'interno della cartella Documenti. Vedere [Spostare un'azienda](/admin/moving-data/).

**Dov'è il pulsante Salva?** Per l'azienda non esiste. Ogni modulo viene salvato quando si fa clic su `Create` o su `Update`.

**Si vedono solo quattro schede.** Fare clic su `Customize`, sotto le schede, e spuntare quelle che servono. Vedere [Scegliere le schede](/start/tabs/).

**Non si trova un campo citato in una guida.** I campi compaiono quando possono essere usati. `Tax Code` richiede che esista un codice di tassazione; `Currency` richiede una valuta estera; `Division` richiede una divisione; `Control account` richiede un conto di controllo personalizzato. Altri si attivano con una casella di controllo nel modulo.

**Due persone possono usare l'edizione desktop contemporaneamente?** No. Occorre l'edizione server o l'edizione cloud. Vedere [Utenti e permessi](/admin/users-and-permissions/).

## La scheda Sommario

**C'è un conto chiamato Sospeso.** Qualcosa è incompleto. Fare clic sul saldo e correggere ogni transazione. Vedere [Il conto Sospeso](/accountants/suspense/).

**L'utile sembra decisamente troppo alto.** Controllare, nell'ordine: il periodo del Sommario copre più di un anno ([La scheda Sommario](/reports/summary/)); prestiti o denaro del titolare registrati come ricavi ([Né ricavo né costo](/concepts/not-income-not-expense/)); pagamenti dei clienti registrati come vendite in aggiunta alla fattura ([Incassare i pagamenti](/sales/getting-paid/)); articoli di inventario senza costo unitario ([Valorizzazione dell'inventario](/inventory/costing/)).

**L'utile sembra decisamente troppo basso.** Attrezzature o scorte registrate come costo; pagamenti ai fornitori registrati come costi in aggiunta alla fattura d'acquisto; pagamenti degli stipendi registrati come costo in aggiunta alla busta paga.

**Il saldo bancario è corretto, ma l'utile non corrisponde a quanto c'è in banca.** Sono due cose diverse. Vedere [L'utile non è la cassa](/concepts/profit-vs-cash/).

**Come si inizia un nuovo esercizio?** Cambiando la data in `From` nella scheda `Summary`. Non serve altro. Vedere [Fine dell'esercizio](/accountants/year-end/).

**Gli utili non distribuiti cambiano ogni giorno.** Comprendono l'utile maturato fino a oggi. Manager funziona così. Vedere [Fine dell'esercizio](/accountants/year-end/).

**C'è un saldo in Trasferimenti tra conti.** Manca uno dei due lati di un trasferimento. Vedere [Trasferimenti tra conti](/banking/transfers/).

## Banca

**Il saldo in Manager non corrisponde a quello della banca.** Con l'estratto conto va confrontato `Cleared balance`, non `Actual balance`; poi si esegue la riconciliazione. Vedere [Riconciliazione bancaria](/banking/reconciliation/).

**Un estratto conto è stato importato due volte.** Le righe con la stessa data e lo stesso importo di transazioni liquidate già esistenti vengono saltate, quindi di solito non si creano duplicati. Vedere [Importare gli estratti conto](/banking/import-bank-statements/).

**Come si registra una carta di credito?** Come un conto bancario assegnato a un conto di controllo tra le passività. Vedere [Conti bancari e in contanti](/banking/bank-accounts/).

**Come si registra un prestito?** Il denaro ricevuto va su un conto di passività, non tra i ricavi. Vedere [Conti speciali](/assets/special-accounts/).

## Vendite e acquisti

**Una fattura risulta ancora non pagata dopo la registrazione del pagamento.** Probabilmente l'incasso è stato registrato su un conto di ricavo. Va registrato su `Accounts receivable` → il cliente. Vedere [Incassare i pagamenti](/sales/getting-paid/).

**Un cliente ha pagato in anticipo.** Registrare l'incasso su `Accounts receivable` → il cliente. Viene applicato alla sua prossima fattura. Vedere [Incassare i pagamenti](/sales/getting-paid/).

**Come si rimborsa un cliente?** Per una vendita fatturata: una nota di credito, poi un pagamento su `Accounts receivable`. Per una vendita per contanti registrata come incasso: un incasso negativo. Vedere [Note di credito e rimborsi](/sales/credit-notes/).

**Come si ottiene la numerazione automatica delle fatture?** Spuntando `Automatic reference` e impostandola in `Form Defaults`, in modo che sia sempre attiva. Vedere [Fatture di vendita](/sales/sales-invoices/).

**Il numero automatico delle fatture è saltato a una cifra enorme.** Una fattura precedente ha un riferimento che contiene lettere o segni di punteggiatura, per esempio «INV2018-45». Manager legge solo le cifre, quindi lo conta come 201845. Sostituire quel riferimento con un numero semplice. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).

**Come si riportano le coordinate bancarie sulle fatture?** Con un piè di pagina. Vedere [Temi e piè di pagina](/customize/themes-and-footers/).

**Si possono inviare altri file insieme a una fattura spedita per email?** Sì. Prima vanno allegati alla fattura, poi spuntati nella schermata dell'email. Vedere [Email](/customize/email/).

**Si può vedere se il cliente ha aperto l'email?** No. `Emails` mostra che cosa è stato inviato, a chi e quando.

**Si può inserire il nome del cliente in un modello di email?** No. L'unico segnaposto è `{{reference}}`, il numero del documento. Vedere [Email](/customize/email/).

**Come si stralcia un credito inesigibile?** Vedere [Scritture contabili](/accountants/journal-entries/).

**Come si registra uno sconto?** Nella fattura, attivando la colonna dello sconto. Dopo la fatturazione, emettendo una nota di credito.

## Inventario

**La quantità fisicamente presente non cambia mai.** Spuntare `Also acts as delivery note` nelle fatture di vendita e `Also acts as goods receipt` nelle fatture d'acquisto, oppure usare documenti di trasporto e ricevute di beni. Vedere [Le quantità che Manager tiene sotto controllo](/inventory/quantities/).

**Il costo del venduto è zero.** Eseguire `Inventory Cost Correction`. Vedere [Valorizzazione dell'inventario](/inventory/costing/).

**C'è un saldo in Liquidazione negativa dell'inventario.** Vedere [Problemi di inventario](/inventory/troubleshooting/).

**Che differenza c'è tra quantità fisicamente presente e quantità posseduta?** La prima è ciò che si trova materialmente presso l'azienda. La seconda è ciò che le appartiene. Vedere [Le quantità che Manager tiene sotto controllo](/inventory/quantities/).

## Imposte

**L'imposta viene aggiunta anche se i prezzi la comprendono già.** Spuntare `Amounts are tax inclusive` nella fattura. Vedere [Imposte sulle transazioni](/tax/tax-on-transactions/).

**Come si registra il versamento delle imposte?** Con un pagamento su `Tax payable`, senza codice di tassazione. Vedere [Rendiconti fiscali](/tax/tax-reports/).

**La percentuale dell'imposta è cambiata.** Creare un nuovo codice di tassazione. Non modificare quello vecchio. Vedere [Codici di tassazione](/tax/tax-codes/).

**Una parte di un costo è personale.** Suddividerlo in due righe: la quota aziendale con il codice di tassazione, la quota personale senza, imputata al titolare. Vedere [Imposte sulle transazioni](/tax/tax-on-transactions/).

**Si acquista dall'estero e l'imposta va contabilizzata in proprio.** Usare un codice di tassazione con la casella `Reverse charged` spuntata. Vedere [Codici di tassazione](/tax/tax-codes/).

**Un cliente ha pagato meno perché ha trattenuto l'imposta.** Registrare la ritenuta nella fattura di vendita, non nell'incasso. Vedere [Ritenuta d'acconto](/tax/withholding-tax/).

## Paghe

**Il Conto di giro Dipendenti continua a crescere.** Probabilmente i pagamenti degli stipendi finiscono su un conto di costo. Vanno registrati su `Employee clearing account` → il dipendente. Vedere [Buste paga](/payroll/payslips/).

**Manager calcola le imposte sulle retribuzioni?** No. Gli importi si inseriscono a mano. Vedere [Buste paga](/payroll/payslips/).

## Valute

**Un saldo in valuta estera mostra un utile o una perdita enorme.** Manca un tasso di cambio, oppure è stato inserito al contrario. Vedere [Utili e perdite su cambi](/currencies/gains-and-losses/).

**Come si fattura in un'altra valuta?** Impostando `Currency` nel cliente. Vedere [Configurare le valute](/currencies/setup/).

## Dati

**Come si fa un backup?** Con `Backup`, in alto a destra nell'azienda. Vedere [Backup e ripristino](/admin/backup/).

**Qualcosa è stato eliminato per errore.** Guardare in `History`. Vedere [Cronologia e aggiornamenti](/admin/history-and-updates/).

**Come si invia la contabilità al commercialista?** Con un file di backup, oppure aggiungendolo come utente. Vedere [Spostare un'azienda](/admin/moving-data/).

**Si possono importare dati da un foglio di calcolo?** Sì, con `Batch Create`. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).

**Si può esportare in un foglio di calcolo?** Sì: con `Copy to clipboard` in qualsiasi elenco o rendiconto.

**Si può digitare un calcolo in un campo importo?** Sì. Digitando `1200/12` oppure `(40+25)*2`, Manager usa il risultato. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).

**La ricerca non trova nulla, ma la registrazione c'è.** La ricerca guarda solo nelle colonne mostrate. Aggiungere la colonna con `Edit columns`. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).


**Manager dice che è richiesta una versione più recente.** Il file è stato salvato da una versione più recente. Aggiornare il programma. Vedere [Cronologia e aggiornamenti](/admin/history-and-updates/).

## Ancora in difficoltà?

Cercare in queste guide con la casella in cima alla pagina, oppure chiedere sul [forum](https://forum.manager.io).
