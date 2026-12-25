---
title: "Backup e ripristino"
description: "Creare una copia di un'azienda da ripristinare dopo un errore, un guasto del computer o un furto. Con quale frequenza, dove conservarla e come recuperarla."
sourceHash: "2274e2bbb696"
---
Un backup è una copia di una sola azienda in un unico file. Permette di recuperare la contabilità dopo un guasto del disco, il furto di un portatile o un errore che non si può annullare. Senza backup si rischia di perdere tutto.

Nelle edizioni desktop e server, **i backup sono responsabilità dell'utente**. Nessuno li fa al suo posto.

## Creare un backup

1. Aprire l'azienda.
2. Fare clic su `Backup` in alto a destra.
3. Scegliere le opzioni:

| Opzione | Che cosa fa |
|---|---|
| `Timestamp` | Aggiunge la data di oggi al nome del file, per esempio `Northwind (2026-03-31).manager`. Conviene spuntarla, così i backup non si sovrascrivono a vicenda |
| `Attachments` | Include i file allegati ai record. Il backup diventa allora un file `.tar` che contiene l'azienda e i suoi allegati |

4. Salvare il file.

Un backup contiene una sola azienda. Chi gestisce più aziende deve fare il backup di ciascuna.

::: warning Gli allegati sono separati
Il file `.manager` contiene tutti i dati contabili: transazioni, impostazioni, cronologia e registro delle email inviate. **Non** contiene i file allegati, come le fatture scansionate. Se si usano gli allegati, spuntare `Attachments`, altrimenti non saranno nel backup.
:::

## Dove conservare i backup

Un backup sullo stesso disco dell'originale protegge dagli errori, ma non dalla perdita del computer. Conservare delle copie altrove:

- su un disco esterno da scollegare subito dopo,
- in un servizio di archiviazione cloud,
- su un altro computer.

Conservarne più di uno. Se qualcosa è andato storto tre settimane fa e ci si accorge solo oggi, il backup di ieri ha lo stesso problema.

## Con quale frequenza

Il criterio è semplice: fare il backup abbastanza spesso da essere disposti, e in grado, di inserire di nuovo tutto ciò che è stato registrato dopo l'ultimo backup.

| Attività | Backup |
|---|---|
| Uso quotidiano | Ogni giorno in cui si inseriscono dati, o almeno una volta alla settimana |
| Prima di un'operazione in blocco o di un'importazione bancaria | Ogni volta |
| Prima di aggiornare Manager | Ogni volta |
| Dopo la chiusura di un mese o di un anno | Conservare quel backup per sempre |

Un'abitudine semplice: spuntare `Timestamp` e fare il backup alla fine di ogni giornata di lavoro in una cartella sincronizzata dal proprio servizio di archiviazione cloud.

## Ripristinare un backup

Ripristinare significa importare il backup come azienda.

1. Andare alla schermata `Businesses`.
2. Fare clic su `Add Business` → `Import Business`.
3. Scegliere il file di backup: un file `.manager`, oppure un file `.tar` se include gli allegati.
4. Fare clic su `Import Business`.

L'importazione **non sovrascrive mai** un'azienda esistente. Se esiste già un'azienda con lo stesso nome, quella importata viene aggiunta con un numero dopo il nome, per esempio «Northwind(1)». Verificare che sia quella desiderata, poi rimuovere la vecchia e rinominare la nuova.

L'azienda importata prende il nome dal file. Un backup creato con `Timestamp` arriva quindi con la data nel nome, per esempio «Northwind (2026-03-31)», e questo indica di quale copia si tratta. Per togliere la data, rinominare il file prima di importarlo, oppure usare `Rename` in seguito. Il nome stampato sui documenti non cambia: è il campo `Business Name` in `Settings` → `Business Details`.

Aprire l'azienda importata e controllare `Summary` prima di farvi affidamento. Poi assicurarsi che sia in uso una sola copia. Due aziende con nomi quasi uguali sono un invito a registrare nella copia sbagliata.

Provare un ripristino almeno una volta, prima di averne bisogno.

Un backup creato con una versione più recente di Manager non può essere aperto da una versione precedente. Aggiornare prima Manager.

## Annullare senza un backup

Per un singolo errore il backup può anche non servire:

- **Modificare o eliminare** la transazione sbagliata. I rendiconti si correggono da soli.
- **La cronologia**, in alto a destra nell'azienda, elenca ogni modifica con chi l'ha fatta e quando, e mostra com'era un record prima. Vedere [Cronologia, aggiornamenti e manutenzione](/admin/history-and-updates/).
- **Un'azienda rimossa** non viene eliminata. Finisce in un cestino, dal quale si può ripristinare.

## Rimuovere un'azienda

Nella schermata `Businesses` fare clic su `Remove Business`, scegliere l'azienda e confermare. L'azienda viene spostata nel cestino.

Fare clic sull'icona del cestino per vedere le aziende rimosse. Da lì si può usare `Restore Business`. L'eliminazione definitiva è possibile solo quando un'azienda è rimasta nel cestino per più di 30 giorni.

## L'edizione cloud

Nell'edizione cloud è il servizio a conservare i backup. Resta comunque possibile scaricare i propri con `Backup`, ed è prudente farlo a ogni chiusura d'esercizio.

## Desktop: una copia automatica fuori sede

L'edizione desktop conserva tutte le aziende in un'unica cartella dati. Spostando questa cartella all'interno di una cartella sincronizzata da un servizio di archiviazione cloud, ogni modifica viene copiata automaticamente fuori dal computer: vedere [Spostare un'azienda](/admin/moving-data/). È un utile complemento, non un sostituto dei backup datati, perché anche un errore viene sincronizzato.
