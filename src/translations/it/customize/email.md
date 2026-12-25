---
title: "Email"
description: "Inviare fatture, estratti conto e buste paga direttamente da Manager. Configurazione del server di posta e scrittura dei modelli."
sourceHash: "ade6c2793dca"
---
Una volta configurata la posta elettronica, su documenti e rendiconti compare il pulsante `Email`. Facendo clic su di esso si apre un messaggio con il documento allegato in formato PDF, pronto per l'invio.

## Configurazione

Andare in `Settings` → `Email Settings` → `SMTP server`.

Scegliere un valore per `Protocol`:

### SMTP

Si usa il server di posta in uscita del proprio fornitore di posta elettronica. I messaggi partono dal proprio indirizzo.

| Campo | Che cosa inserire |
|---|---|
| Server | Il server di posta in uscita del fornitore, per esempio `smtp.gmail.com` |
| `Port` | 465, 587 o 25, secondo le indicazioni del fornitore |
| `Username` | Di solito l'indirizzo email completo |
| `Password` | La password della casella di posta, oppure una password per le app |
| `Email address` | Solo se il nome utente non è un indirizzo email |

Le pagine di assistenza del fornitore di posta riportano questi dati alla voce «Impostazioni SMTP».

Opzioni:

- `Send a copy of every email to this address`: permette di conservare una copia nella propria casella di posta.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: solo per un server di posta proprio con un certificato autofirmato. Lasciare l'opzione deselezionata per Gmail, Outlook e gli altri fornitori.

Il fornitore può limitare il numero di messaggi che si possono inviare in un giorno. Se si inviano molti messaggi, o si vogliono tenere le fatture separate dalla posta personale, usare per Manager una casella dedicata o un servizio di inoltro della posta.

::: warning Gmail, Yahoo, Outlook e accesso in due passaggi
I fornitori che usano la verifica in due passaggi non accettano qui la password normale. Creare una **password per le app** nelle impostazioni di sicurezza dell'account di posta e usare quella.
:::

### HTTP

Invia tramite un servizio di inoltro via web anziché tramite il proprio server di posta. Inserire l'indirizzo del servizio e un indirizzo `Reply-to`, in modo che le risposte arrivino al mittente. Manager mette a disposizione un servizio pubblico gratuito all'indirizzo `email.manager.io`. È utile quando la rete blocca il protocollo SMTP, o quando non si vuole configurare una casella di posta.

### Prova

Usare `Test email settings` prima di fare clic su `Update`. Se la prova non riesce, di solito il messaggio ne indica il motivo: password errata, porta errata oppure accesso rifiutato dal fornitore.

## Inviare un documento

1. Aprire il documento o il rendiconto con `View`.
2. Fare clic su `Email`.
3. Il campo `To` viene compilato con il contenuto del campo `Email` del cliente, del fornitore o del dipendente. Per inviare a più persone, separare gli indirizzi con virgole o punti e virgola.
4. Controllare il campo `Subject` e il messaggio. Entrambi si possono modificare solo per questa email.
5. Fare clic su `Send`.

Il documento viene allegato in formato PDF. Accanto al messaggio è mostrata un'anteprima del PDF, così si vede esattamente che cosa riceverà il destinatario.

Il messaggio viene inviato come testo formattato. Gli a capo vengono mantenuti e funziona la sintassi Markdown più semplice: `**bold**` viene inviato in grassetto.

### Inviare anche i file di supporto

I file allegati al record possono essere inviati con la stessa email. Vanno prima allegati, nella schermata di visualizzazione del documento: vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/). La schermata dell'email elenca poi ogni file con una casella di controllo, accanto al PDF. Selezionare quelli da includere.

::: example
Si invia per email un preventivo di vendita per un impianto di illuminazione. Il disegno e le condizioni contrattuali sono allegati al preventivo, quindi si selezionano entrambi e il cliente riceve tre file: il preventivo, il disegno e le condizioni.
:::

## Modelli

Per non dover scrivere ogni volta lo stesso messaggio, impostare un oggetto e un messaggio predefiniti per ogni tipo di documento.

Andare in `Settings` → `Email Settings` → `Email Templates`. C'è un modello per preventivi di vendita, ordini e fatture, note di credito, documenti di trasporto, estratti conto dei clienti, preventivi d'acquisto, ordini e fatture, note di addebito, incassi, pagamenti e buste paga. Ciascuno compare nell'elenco una volta attivata la relativa scheda.

Ogni modello ha i campi `Subject` e `Message body`. Entrambi si possono comunque modificare su ogni email prima dell'invio.

Quando l'email viene creata, viene sostituito un solo segnaposto: `{{reference}}`, il numero di riferimento del documento. Va scritto esattamente così, senza spazi all'interno delle parentesi graffe. Funziona nell'oggetto e nel messaggio.

::: example Un modello per le fatture di vendita
**Oggetto:** Fattura {{reference}} di Northwind Traders

**Messaggio:**
Gentile cliente,

in allegato trova la Sua fattura. Le coordinate per il pagamento sono riportate in fondo alla fattura.

Grazie per aver scelto la nostra azienda.
:::

Non esistono segnaposto per il nome del cliente o per l'importo. Mantenere una formulazione generica, oppure aggiungere il nome a mano prima dell'invio.

Tutto ciò che non ha un modello, come un rendiconto finanziario, parte con il proprio titolo come oggetto e con un messaggio vuoto.

## Il registro delle email inviate

Ogni messaggio inviato viene registrato. Aprire `Emails` in alto a destra nell'azienda per vedere che cosa è stato inviato, a chi e quando. Se più utenti inviano email, un elenco a discesa filtra l'elenco per utente. `View` mostra il messaggio così come è stato inviato. Le email inviate non possono essere modificate.

Il registro indica che Manager ha consegnato il messaggio al server di posta. Non dice se il destinatario lo ha aperto.

## Inviarne molte in una volta

Per le fatture non esiste un pulsante per l'invio in blocco a tutti. Per inviare gli estratti conto a tutti i clienti, aprire ogni estratto conto e inviarlo. Per la stampa in blocco, `Batch View` mostra molti documenti in un'unica pagina: vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).

## Se le email non arrivano

| Sintomo | Che cosa controllare |
|---|---|
| La prova non riesce per un errore di accesso | Nome utente, password, password per le app |
| La prova non riesce per un errore di connessione | Nome del server e porta. La rete o il fornitore di accesso a Internet possono bloccare la porta: provare la 587 |
| Inviata, ma i clienti non la ricevono | La loro cartella della posta indesiderata. L'invio da un indirizzo del proprio dominio tramite il proprio fornitore assicura il recapito migliore |
| Manca il pulsante `Email` | Le impostazioni email non sono ancora state salvate |
