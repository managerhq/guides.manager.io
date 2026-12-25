---
title: "L'API e i token di accesso"
navTitle: "L'API"
description: "Consentire ad altri programmi di leggere e scrivere i dati di Manager. Che cosa può fare l'API, come ottenere un token di accesso e dove si trova la documentazione di riferimento."
sourceHash: "c3dd9efe36f1"
---
Manager ha un'interfaccia di programmazione, un'API, che consente ad altri programmi di lavorare con i dati: un negozio online che crea fatture, uno script che importa transazioni, uno strumento di reportistica che legge i saldi.

L'API serve solo a chi, in prima persona o tramite uno sviluppatore incaricato, vuole collegare Manager a qualcos'altro. È utile soprattutto con le edizioni server e cloud, che gli altri programmi possono raggiungere attraverso la rete.

## Che cosa può fare

Quasi tutto ciò che si può fare con i moduli:

- **Leggere** elenchi e singoli record: clienti, fatture, incassi, articoli di inventario, impostazioni.
- **Crearli, aggiornarli ed eliminarli.**
- **Leggere i rendiconti** e le viste.
- **Caricare allegati.**

Segue le stesse regole delle schermate. Rispetta la data di chiusura e i permessi degli utenti, e un record che verrebbe rifiutato a video viene rifiutato anche attraverso l'API.

## Token di accesso

Un programma si identifica con un token di accesso: un segreto che sostituisce nome utente e password.

1. Aprire l'azienda e andare in `Settings` → `Access Tokens`.
2. Fare clic su `New Access Token` e assegnare un nome che ne indichi lo scopo, per esempio «Negozio web».
3. Aprire il token. La schermata mostra l'indirizzo a cui inviare le richieste e il segreto. Il segreto viene mostrato una sola volta: copiarlo subito e conservarlo in un luogo sicuro.

Assegnare a ogni programma un token proprio, così da poterne revocare uno senza effetti sugli altri. Per revocare l'accesso, eliminare il token.

::: warning Trattare un token come una password
Chiunque conosca il segreto può leggere e modificare la contabilità. Non inviarlo per email, non inserirlo in una pagina web e non salvarlo in un repository di codice.
:::

## La documentazione di riferimento

Nella schermata `Access Tokens`, il pulsante `API` apre la documentazione di riferimento della propria installazione. Elenca tutte le operazioni, con i campi di ogni record, nel formato OpenAPI che la maggior parte degli strumenti per sviluppatori è in grado di leggere.

Le specifiche sono pubblicate anche su [www.manager.io](https://www.manager.io/extend/).

## Come sono fatte le richieste

Le richieste sono normali richieste HTTPS che inviano e ricevono JSON. Il segreto del token di accesso viene inviato con ogni richiesta nell'intestazione `X-API-KEY`. I record sono identificati da una chiave, e i campi che rimandano ad altri record, come il cliente di una fattura, contengono la chiave di quel record.

In sintesi:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Per i percorsi e i nomi esatti dei campi della propria versione, consultare la documentazione di riferimento: è generata dal software stesso ed è sempre aggiornata.

Se le richieste arrivano più velocemente di quanto il server accetti, il server risponde con lo stato 429 e chiede di riprovare dopo un secondo.

## Consigli per gli sviluppatori

- **Sviluppare su una copia.** Importare un backup come seconda azienda e far puntare il programma a quella durante lo sviluppo.
- **Guardare prima un record reale.** Crearne uno a video, leggerlo attraverso l'API e usare il risultato come modello per ciò che si invia.
- **Nomi e codici.** Compilare il campo `Code` di clienti, articoli e conti se serve un identificativo proprio e stabile con cui ritrovarli.
- **Non registrare scritture contabili.** Creare documenti: una fattura di vendita, un incasso. Manager ne ricava la contabilità, esattamente come per i documenti inseriti a mano. Vedere [Che cosa registra ogni transazione](/reference/postings/).
- **Importazioni in blocco senza codice.** Se si tratta di un'importazione una tantum, può bastare `Batch Create` a partire da un foglio di calcolo: vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).

## Le estensioni usano la stessa API

Un'[estensione](/customize/extensions/) è una pagina web mostrata all'interno di Manager che chiama questa API con l'identità dell'utente che ha effettuato l'accesso. Se l'obiettivo è uno strumento per chi usa Manager, e non un collegamento con un altro sistema, conviene scrivere un'estensione.

## Queste guide sono disponibili per gli agenti IA

Ogni guida di questo sito è pubblicata anche in semplice Markdown, con un indice in [/llms.txt](/llms.txt) e tutto il contenuto in un unico file in [/llms-full.txt](/llms-full.txt). Un assistente IA che aiuta a usare Manager, o che scrive un'integrazione, può leggere questi file.
