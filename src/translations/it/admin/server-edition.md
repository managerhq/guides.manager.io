---
title: "Edizione server"
description: "Eseguire Manager su un proprio computer perché tutto il gruppo di lavoro possa usarlo dal browser. Installazione, opzioni e manutenzione."
sourceHash: "6dc7d03bb100"
---
L'edizione server è Manager sotto forma di sito web privato su un computer che si controlla direttamente. Tutti i membri del gruppo di lavoro lo aprono in un browser web e lavorano nelle stesse aziende nello stesso momento.

Per chi preferisce non gestire un server in proprio, l'[edizione cloud](https://www.manager.cloud) è la stessa cosa, ospitata da un servizio.

## Che cosa serve

- Un computer che resti acceso finché le persone hanno bisogno di accedere: Windows, macOS o Linux.
- Un browser web sul dispositivo di ogni persona.

Non servono database né altro software.

## Installare e avviare

1. Scaricare l'edizione server per il proprio sistema da [www.manager.io](https://www.manager.io/server-edition/) ed estrarla.
2. Avviarla:
   - Windows: fare doppio clic su `ManagerServer.exe`.
   - macOS o Linux: eseguire `./ManagerServer` in un terminale.
3. Una finestra indica che il server è in esecuzione. Lasciarla aperta. Chiuderla arresta il server.
4. Sullo stesso computer, aprire un browser e andare a `http://localhost:5000`.

La prima volta il nome utente `administrator` è già compilato e si sceglie la relativa password.

## Far collegare gli altri

Le altre persone della rete aprono `http://` seguito dal nome o dall'indirizzo del computer server e da `:5000`, per esempio `http://office-pc:5000`.

- Consentire le connessioni in entrata su quella porta nel firewall del computer server.
- Creare un utente per ogni persona: vedere [Utenti e permessi](/admin/users-and-permissions/).

## Opzioni

Avviare il server con delle opzioni per cambiarne il funzionamento.

| Opzione | Che cosa fa | Esempio |
|---|---|---|
| `--urls` | Imposta l'indirizzo e la porta su cui restare in ascolto | `--urls http://*:8080` |
| `--path` | Imposta la cartella dati | `--path /srv/manager-data` |
| `--smtp` | Consente agli utenti di reimpostare tramite email le password dimenticate | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Esiste un'immagine per container.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

I dati si trovano in `/data` all'interno del container: tenerli su un volume, come sopra, perché sopravvivano agli aggiornamenti. All'interno del container il server è in ascolto sulla porta 8080.

## Accesso dall'esterno dell'ufficio

Manager non cifra la connessione da sé. Prima di renderlo raggiungibile da internet, metterlo dietro un reverse proxy che fornisca HTTPS, oppure raggiungerlo attraverso una VPN. Se questa frase non dice nulla, usare piuttosto l'edizione cloud: un errore in questo punto espone la contabilità.

Attivare inoltre l'autenticazione a più fattori per ogni utente.

## Dove si trovano i dati

Nella cartella dati, che il server indica all'avvio. Per impostazione predefinita è `Manager.io` all'interno della cartella Documenti dell'account che esegue il server. Per sapere che cosa contiene, vedere [Spostare un'azienda](/admin/moving-data/).

## Backup

Fare regolarmente il backup dell'**intera cartella dati**: aziende, allegati e utenti. Copiarla su un'altra macchina o in un servizio di archiviazione cloud. Il backup delle singole aziende si può fare anche dal browser con `Backup`. Vedere [Backup e ripristino](/admin/backup/).

## Aggiornare

1. Fare il backup della cartella dati.
2. Arrestare il server.
3. Sostituire i file del programma con la nuova versione. Con Docker, scaricare la nuova immagine e ricreare il container.
4. Avviare il server.

La cartella dati è separata dal programma e non viene toccata. Le aziende vengono aggiornate alla prima apertura. Dopo non si può tornare a una versione precedente, ed è per questo che prima si fa il backup.

## Password dell'amministratore dimenticata

1. Arrestare il server.
2. Nella cartella dati, aprire la cartella ``Users`` ed eliminare il file chiamato `administrator`.
3. Avviare il server. Viene chiesto di creare una nuova password dell'amministratore.

Il server mostra questa procedura a ogni avvio.

## Passare da desktop a server

Per ogni azienda: `Backup` sul desktop, poi `Add Business` → `Import Business` sul server. Vedere [Spostare un'azienda](/admin/moving-data/).
