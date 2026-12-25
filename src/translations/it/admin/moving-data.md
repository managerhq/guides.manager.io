---
title: "Spostare un'azienda e dove si trovano i dati"
navTitle: "Spostare un'azienda"
description: "Dove Manager conserva i dati, come spostare un'azienda su un altro computer o in un'altra edizione e come condividerla con il commercialista."
sourceHash: "5a6219c20207"
---
## Dove si trovano i dati

Ogni azienda è un unico file con estensione `.manager`, che porta il nome dell'azienda. Tutte le edizioni usano lo stesso formato.

Nelle edizioni desktop e server i file si trovano in una **cartella dati**. Per impostazione predefinita è una cartella chiamata `Manager.io` all'interno della cartella Documenti.

| Nella cartella dati | Contiene |
|---|---|
| ``Businesses`` | Un file `.manager` per ogni azienda |
| ``Blobs``, ``Packs`` | Il contenuto degli allegati |
| ``Trash`` | Le aziende rimosse |
| ``Users`` | Gli account utente (edizione server) |

La schermata `Businesses` elenca i file `.manager` che trova nella cartella ``Businesses`` ogni volta che viene aperta. Nulla della contabilità è conservato nel programma stesso.

Le installazioni provenienti da versioni precedenti possono conservare i dati nella cartella dei dati delle applicazioni del sistema. Manager continua a usare quella cartella se vi trova le aziende.

### Cambiare la cartella dati (desktop)

Usare il menu: `File` → `Change Data Folder...`. Scegliere la cartella e riavviare Manager. `File` → `Reset Data Folder` ripristina quella predefinita.

Cambiare la cartella non sposta i file. Occorre copiare personalmente il contenuto della vecchia cartella in quella nuova, con Manager chiuso.

Motivi per cambiarla: mettere i dati su un altro disco, oppure in una cartella sincronizzata da un servizio di archiviazione cloud.

::: warning Un computer alla volta
Sincronizzare la cartella dati fornisce una copia altrove. Non rende Manager multiutente. Non aprire mai la stessa azienda su due computer contemporaneamente: si otterrebbero copie in conflitto. Se più persone devono lavorare nello stesso momento, usare l'edizione server o cloud.
:::

## Spostare un'azienda su un altro computer

1. Sul vecchio computer: aprire l'azienda, fare clic su `Backup`, spuntare `Attachments` se si usano gli allegati e salvare il file.
2. Portare il file sul nuovo computer.
3. Sul nuovo computer: installare Manager, poi `Add Business` → `Import Business`, e scegliere il file.

Funziona tra Windows, macOS e Linux.

Sul nuovo computer Manager deve essere della stessa versione o di una più recente. Nel dubbio, installarvi prima l'ultima versione.

## Spostare tra edizioni

Gli stessi due passaggi spostano un'azienda tra le edizioni desktop, server e cloud, in qualsiasi direzione:

1. `Backup` dove l'azienda si trova ora.
2. `Add Business` → `Import Business` dove deve andare.

| Da → a | Note |
|---|---|
| Desktop → Cloud o Server | In seguito aggiungere gli utenti del proprio gruppo di lavoro. Smettere di usare la copia desktop, o rimuoverla, perché nessuno inserisca dati nel posto sbagliato |
| Cloud o Server → Desktop | Gli account utente non fanno parte del file di un'azienda, e l'edizione desktop non prevede accessi con credenziali |
| Server → Cloud, o da un server → a un altro | Gli account utente non vengono trasferiti: crearli di nuovo. I permessi impostati per ogni nome utente sono memorizzati nell'azienda, quindi tornano validi non appena l'azienda viene assegnata a un utente con lo stesso nome utente |

## Lavorare con il commercialista

| Situazione | Come fare |
|---|---|
| Entrambi usano l'edizione desktop | Inviare un backup. Il commercialista lo importa, lavora e rimanda un backup, da importare a propria volta. **In quel periodo solo uno dei due può inserire dati**, perché le due copie non si possono unire |
| Si usa l'edizione cloud o server | Aggiungere il commercialista come utente. Entrambi lavorano nella stessa azienda, volendo anche nello stesso momento |
| Il commercialista deve solo consultare | Inviare un backup. Lo importa per esaminarlo e invia un elenco delle modifiche da fare |

Per trovare un commercialista che conosca Manager, consultare l'elenco su [www.manager.io](https://www.manager.io/accountants/).

## Copiare un'azienda

Per provare qualcosa di rischioso, o per avviare una nuova azienda con la stessa configurazione di una esistente:

1. Fare un backup.
2. Importarlo. Arriva come seconda azienda, con un numero dopo il nome.
3. Rinominarla: aprirla e fare clic su `Rename` accanto al nome in alto.

In `Extensions` c'è anche uno strumento per copiare la configurazione, senza le transazioni, da un'azienda a un'altra.

## Rinominare un'azienda

Aprirla e fare clic su `Rename` accanto al nome. Viene rinominato anche il file su disco.

Questo cambia solo il nome nell'elenco `Businesses`. Il nome stampato su fatture e rendiconti è il campo `Business Name` in `Settings` → `Business Details`, ed è lì che si modifica. Nessuna delle due modifiche tocca i dati contabili o i backup fatti in precedenza.

## Un file che non si apre

| Messaggio | Significato | Che cosa fare |
|---|---|---|
| È richiesta una versione più recente | Il file è stato salvato l'ultima volta da un Manager più recente di quello in uso | Aggiornare Manager |
| Il database è corrotto | Il file è danneggiato, di solito per un problema del disco o per una sincronizzazione interrotta | Ripristinare l'ultimo backup. Il messaggio spiega anche una procedura di recupero per utenti esperti |
