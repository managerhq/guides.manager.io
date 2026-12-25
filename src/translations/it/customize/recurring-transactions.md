---
title: "Transazioni ricorrenti"
description: "Impostare fatture, fatture d'acquisto, buste paga e scritture contabili che si ripetono, e crearle a ogni periodo con pochi clic."
sourceHash: "1a0ba54e5fab"
---
Alcune transazioni sono uguali ogni mese: l'affitto, la fattura per un compenso fisso, uno stipendio, la rata di un prestito. Una transazione ricorrente è un modello con una pianificazione. Quando una transazione arriva a scadenza, Manager lo ricorda e crea il documento.

## Che cosa può essere ricorrente

Preventivi di vendita, ordini di vendita, fatture di vendita, ordini d'acquisto, fatture d'acquisto, incassi, pagamenti, trasferimenti tra conti, buste paga e scritture contabili. Ciascun tipo è disponibile una volta attivata la relativa scheda.

## Crearne una

**Da un documento esistente** (il modo più semplice): aprire il documento con `View`, fare clic su `Copy to` e scegliere `New Recurring Sales Invoice` o la voce equivalente. Manager copia il contenuto; resta da aggiungere la pianificazione.

**Da zero:** andare in `Settings` → `Recurring Transactions`, scegliere il tipo e fare clic sul pulsante `New Recurring …`.

### La pianificazione

| Campo | Significato |
|---|---|
| Prossima data di emissione | La data che dovrà avere il prossimo documento |
| `Every` | La frequenza: un numero di mesi, settimane o giorni. Per una cadenza annuale, usare 12 mesi |
| Giorno del mese | Per le pianificazioni mensili: lo stesso giorno di ogni mese, oppure l'ultimo giorno |
| Termine | `Until further notice`, oppure a una data |

Il resto del modulo è uguale a quello del documento ordinario: cliente o fornitore, righe, importi, codici di tassazione. Le fatture di vendita ricorrenti hanno anche i termini di pagamento in giorni.

## Come vengono create

Le transazioni ricorrenti **non vengono create in modo silenzioso**. Manager attende una conferma, così nulla viene registrato in contabilità o inviato a un cliente all'insaputa dell'utente.

1. Quando arriva la prossima data di un modello, accanto alla scheda corrispondente compare un contatore e la scheda mostra un avviso che segnala transazioni ricorrenti in sospeso.
2. Fare clic sull'avviso per vedere l'elenco delle transazioni in sospeso.
3. Selezionare quelle da creare e fare clic su `Batch Create`.

Ogni documento:

- porta la data prevista dalla pianificazione,
- riceve il numero di riferimento automatico successivo e
- da quel momento è un documento ordinario. Modificarlo non cambia il modello.

La prossima data del modello avanza quindi di un intervallo.

::: tip Recuperare gli arretrati
Se Manager non viene aperto per tre mesi, un modello mensile è in arretrato di tre periodi. Ogni `Batch Create` crea un solo periodo, quindi ripetere l'operazione finché non resta nulla in sospeso.
:::

## Modificare o interrompere

Andare in `Settings` → `Recurring Transactions`, aprire il modello e modificarlo. Le modifiche valgono per i documenti creati da quel momento in poi. Per interromperlo, impostare una data di fine o eliminare il modello. I documenti già creati non vengono toccati.

Per saltare un periodo, per esempio quando un cliente sospende un abbonamento per un mese, modificare il modello e spostare la prossima data di emissione alla data successiva per la quale si desidera un documento.

Per modificare un solo documento, prima crearlo e poi modificare il documento.

## Importi che variano un po'

Se l'importo cambia ogni volta, come per la bolletta dell'elettricità, una transazione ricorrente fa comunque risparmiare lavoro: crearla dall'elenco delle transazioni in sospeso, poi modificare l'importo sul documento.

## Idee

| Ricorrente | Per |
|---|---|
| Fattura di vendita | Affitti addebitati agli inquilini, compensi fissi, abbonamenti, contratti di manutenzione |
| Fattura d'acquisto | Affitti, leasing, rate dell'assicurazione, abbonamenti software |
| Pagamento | Rate di prestiti, ordini permanenti di pagamento |
| Busta paga | Personale con stipendio fisso |
| Scrittura contabile | Imputare mese per mese un risconto attivo, un rateo mensile |
| Trasferimento tra conti | Un trasferimento regolare a un conto di risparmio o di accantonamento per le imposte |
