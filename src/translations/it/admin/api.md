---
title: "L'API e i token di accesso"
navTitle: "L'API"
description: "Consentire ad altri programmi di leggere e scrivere i dati di Manager. Che cosa può fare l'API, come accede un programma e dove si trova la documentazione di riferimento."
sourceHash: "71ce3c43e84a"
---
Manager ha un'interfaccia di programmazione, un'API, che consente ad altri programmi di lavorare con i dati: un negozio online che crea fatture, uno script che importa transazioni, uno strumento di reportistica che legge i saldi.

L'API serve solo a chi, in prima persona o tramite uno sviluppatore incaricato, vuole collegare Manager a qualcos'altro. È utile soprattutto con le edizioni server e cloud, che gli altri programmi possono raggiungere attraverso la rete.

## Che cosa può fare

Quasi tutto ciò che si può fare con i moduli:

- **Leggere** elenchi e singoli record: clienti, fatture, incassi, articoli di inventario, impostazioni.
- **Crearli, aggiornarli ed eliminarli.**
- **Leggere i rendiconti** e le viste.
- **Caricare allegati.**

Un programma che ha effettuato l'accesso come utente può fare ciò che a quell'utente è consentito: un utente che non può eliminare incassi a video non può eliminarli nemmeno attraverso l'API.

La data di chiusura è diversa. Viene controllata dai moduli a video, non dall'API, quindi un programma può comunque scrivere in un periodo chiuso. Se è importante, occorre incorporare questo controllo nel proprio programma.

## Come sono fatte le richieste

Le richieste sono normali richieste HTTPS che inviano e ricevono JSON. I record sono identificati da una chiave, e i campi che rimandano ad altri record, come il cliente di una fattura, contengono la chiave di quel record.

In sintesi:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Accesso.** Nelle edizioni server e cloud, inviare con ogni richiesta il nome utente e la password di un utente di Manager, tramite l'autenticazione HTTP Basic. Creare un utente per il programma e dargli solo l'accesso di cui ha bisogno. L'edizione desktop non ha utenti e non richiede alcun accesso con credenziali.
- **Scelta dell'azienda.** Indicare il nome dell'azienda nel parametro di query ``business`` o nell'intestazione ``Manager-Business``. ``GET /api4/businesses`` elenca le aziende e non richiede di indicarne una.

Se le richieste arrivano più velocemente di quanto il server accetti, il server risponde con lo stato 429 e chiede di riprovare dopo un secondo.

## La documentazione di riferimento

Ogni operazione ha la propria specifica, che elenca i campi di ogni record, nel formato OpenAPI che la maggior parte degli strumenti per sviluppatori è in grado di leggere. Le specifiche sono pubblicate su [www.manager.io](https://www.manager.io/extend/).

La propria installazione fornisce le stesse specifiche per la versione in uso, all'indirizzo ``/openapi/<operation>.json``. Per i percorsi e i nomi esatti dei campi, consultare queste specifiche: sono generate dal software stesso e sono sempre aggiornate.

## Token di accesso

Un token di accesso è un modo più vecchio con cui un programma può accedere: un segreto che appartiene a una sola azienda e sostituisce nome utente e password. L'API attuale, all'indirizzo ``/api4``, non accetta token di accesso. Per i nuovi sviluppi usare nome utente e password.

Se si ha un programma che usa già un token:

1. Aprire l'azienda e andare in `Settings` → `Access Tokens`.
2. Fare clic su `New Access Token` e assegnare un nome che ne indichi lo scopo, per esempio «Negozio web».
3. Aprire il token. La schermata mostra l'indirizzo a cui inviare le richieste e il segreto. Il segreto viene mostrato una sola volta: copiarlo subito e conservarlo in un luogo sicuro.

Assegnare a ogni programma un token proprio, così da poterne revocare uno senza effetti sugli altri. Per revocare l'accesso, eliminare il token.

::: warning Trattare un token come una password
Chiunque conosca il segreto può leggere e modificare la contabilità. Non inviarlo per email, non inserirlo in una pagina web e non salvarlo in un repository di codice. Lo stesso vale per la password di un utente creato per un programma.
:::

## Consigli per gli sviluppatori

- **Sviluppare su una copia.** Importare un backup come seconda azienda e far puntare il programma a quella durante lo sviluppo.
- **Guardare prima un record reale.** Crearne uno a video, leggerlo attraverso l'API e usare il risultato come modello per ciò che si invia.
- **Nomi e codici.** Compilare il campo `Code` di clienti, articoli e conti se serve un identificativo proprio e stabile con cui ritrovarli.
- **Non registrare scritture contabili.** Creare documenti: una fattura di vendita, un incasso. Manager ne ricava la contabilità, esattamente come per i documenti inseriti a mano. Vedere [Che cosa registra ogni transazione](/reference/postings/).
- **Importazioni in blocco senza codice.** Se si tratta di un'importazione una tantum, può bastare `Batch Create` a partire da un foglio di calcolo: vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).

## Le estensioni usano la stessa API

Un'[estensione](/customize/extensions/) è una pagina web mostrata all'interno di Manager che chiama l'API ``/api4`` con l'identità dell'utente che ha effettuato l'accesso. Se l'obiettivo è uno strumento per chi usa Manager, e non un collegamento con un altro sistema, conviene scrivere un'estensione.

## Queste guide sono disponibili per gli agenti IA

Ogni guida di questo sito è pubblicata anche in semplice Markdown, con un indice in [/llms.txt](/llms.txt) e tutto il contenuto in un unico file in [/llms-full.txt](/llms-full.txt). Un assistente IA che aiuta a usare Manager, o che scrive un'integrazione, può leggere questi file.
