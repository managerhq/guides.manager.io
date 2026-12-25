---
title: "Orientarsi nel programma"
description: "Le parti della schermata e i pulsanti che funzionano allo stesso modo in ogni scheda."
sourceHash: "026399421cb0"
---
Manager ha lo stesso aspetto in ogni schermata. Capito come funziona una scheda, si conoscono tutte.

## La schermata Aziende

È la prima schermata. Elenca le aziende. Per aprirne una, fare clic sul nome.

Nella parte superiore:

| Voce | A che cosa serve |
|---|---|
| `Businesses` | Torna all'elenco delle aziende |
| `Users` | Le persone che possono accedere (edizioni server e cloud) |
| `Extensions` | Componenti aggiuntivi, comprese le configurazioni fiscali dei singoli Paesi |
| `Support` | Dove ottenere aiuto |

Nella barra superiore ci sono anche un selettore della lingua e un interruttore per la modalità scura. Nelle edizioni server e cloud mostra il nome dell'utente e `Logout`.

## All'interno di un'azienda

| Parte della schermata | Che cosa contiene |
|---|---|
| In alto a sinistra | Il nome dell'azienda, con `Rename` |
| In alto a destra | `Backup`, `History`, `Emails` e, quando ce ne sono, `Attachments` |
| Lato sinistro | Le schede. Il numero accanto a una scheda indica quante registrazioni contiene |
| Sotto le schede | `Customize`, che attiva e disattiva le schede |
| Lato destro | La scheda in cui si sta lavorando |
| In fondo a ogni schermata | La versione di Manager in uso, in grigio |

Sulla riga sopra la scheda in cui si sta lavorando ci sono due piccole icone:

| Icona | Che cosa fa |
|---|---|
| Tre barre | Riduce a icone le schede sulla sinistra, per lasciare più spazio su uno schermo piccolo. Passando il puntatore su un'icona si vede il nome della scheda. Un altro clic sulle barre fa ricomparire i nomi |
| Maschera | Sfoca le cifre in `Summary` e negli elenchi, per quando qualcuno può vedere lo schermo: un cliente al banco, un visitatore alla scrivania. Un avviso riporta `Obscure mode is on. Financial figures are concealed.` Passando il puntatore su una cifra si legge solo quella. Moduli, visualizzazioni e rendiconti non vengono sfocati |

Entrambe le scelte vengono ricordate dal browser, non memorizzate nell'azienda.

## Una scheda è un elenco

Facendo clic su una scheda, per esempio `Customers`, si ottiene un elenco. Tutti gli elenchi funzionano allo stesso modo.

| Comando | Dove | Che cosa fa |
|---|---|---|
| `New Customer`, `New Receipt`, … | In alto a destra, in blu | Apre un modulo vuoto per aggiungere una registrazione |
| `Search` | In alto a destra | Nasconde le righe che non contengono il testo digitato |
| `Edit` | All'inizio di ogni riga | Apre il modulo per modificare la registrazione |
| `View` | All'inizio di ogni riga | Mostra il documento finito, pronto per la stampa o per l'invio via email |
| Intestazioni di colonna | In cima all'elenco | Un clic ordina l'elenco |
| Cifre in blu | All'interno dell'elenco | Un clic mostra da che cosa sono composte |
| `Edit columns` | In basso a destra | Sceglie quali colonne mostra l'elenco e in quale ordine |
| `Form Defaults` | In basso a destra | Imposta i valori con cui devono partire le nuove registrazioni |
| `Batch Operations` | In basso a destra | Crea, modifica o elimina molte registrazioni in una volta |
| `Copy to clipboard` | In basso a destra | Copia l'elenco per incollarlo in un foglio di calcolo |

Gli ultimi quattro sono descritti in [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).

## Un modulo crea o modifica una registrazione

I moduli hanno i campi disposti dall'alto verso il basso e i pulsanti in fondo.

| Pulsante | Che cosa fa |
|---|---|
| `Create` | Salva una nuova registrazione |
| `Create & add another` | La salva e apre un modulo vuoto per la successiva |
| `Update` | Salva le modifiche a una registrazione esistente |
| `Delete` | Rimuove la registrazione. Prima Manager chiede `Are you sure?` |

Cose da sapere sui moduli:

- **Le caselle di controllo fanno comparire altri campi.** Molte funzioni facoltative sono una casella di controllo. Selezionandola compaiono i campi di quella funzione. Se non si trova un campo descritto in una guida, cercare una casella di controllo con quel nome.
- **I campi compaiono solo quando possono essere usati.** `Tax Code` compare solo dopo aver creato un codice di tassazione. `Currency` compare solo dopo aver aggiunto una valuta estera. `Division` compare solo dopo aver creato una divisione.
- **Righe.** Documenti come le fatture hanno delle righe. Per aggiungerne un'altra, fare clic su `Add line`.
- **Non si può eliminare ciò che è in uso.** Se si prova a eliminare un cliente che ha delle fatture, Manager rifiuta ed elenca le fatture.

## Una visualizzazione mostra il documento finito

Facendo clic su `View` in una riga si vede il documento come lo vedrebbe il cliente. I pulsanti nella parte superiore:

| Pulsante | Che cosa fa |
|---|---|
| `Edit` | Torna al modulo |
| `Clone` | Avvia un nuovo documento dello stesso tipo con lo stesso contenuto |
| `Copy to` | Avvia un documento di un altro tipo a partire da questo. Per esempio, un preventivo di vendita diventa un ordine di vendita e poi una fattura di vendita |
| `Print` | Lo stampa |
| `PDF` | Lo scarica come file PDF |
| `Email` | Lo invia via email come PDF. Compare dopo aver configurato l'[email](/customize/email/) |

Manager mantiene il documento semplice quanto i dati inseriti. Una colonna che nessuna riga usa viene omessa: una fattura le cui righe non hanno `Qty` viene stampata senza le colonne della quantità e del prezzo unitario.

A qualsiasi registrazione si possono allegare file, per esempio la scansione della fattura di un fornitore, dalla sua schermata di visualizzazione. Il piccolo pulsante `History` in fondo a una visualizzazione elenca tutte le modifiche apportate a quella registrazione. Vedere [Cronologia](/admin/history-and-updates/).

## I numeri blu sono collegamenti

In Manager si può fare clic su quasi tutti i totali. Nella scheda `Summary`, un clic su un saldo mostra le transazioni che lo compongono. Nella scheda `Customers`, un clic sulla cifra `Accounts receivable` di un cliente ne mostra le fatture e i pagamenti. Questo modo di scendere nel dettaglio è il più rapido per rispondere alla domanda «da dove viene questo numero?».

## Impostazioni

La scheda `Settings` è un insieme di riquadri in ordine alfabetico. Quelli già in uso sono in alto. Quelli non ancora usati sono attenuati, sotto una linea. Alcuni riquadri compaiono solo dopo aver attivato la scheda a cui appartengono: `Inventory Kits`, per esempio, richiede la scheda `Inventory Items`. L'elenco completo è in [Tutte le impostazioni](/reference/settings/).

## Ottenere aiuto

- Cercare in queste guide con la casella in cima a questa pagina.
- Chiedere sul [forum](https://forum.manager.io).
