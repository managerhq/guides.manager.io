---
title: "Trasferimenti tra conti"
description: "Come spostare denaro tra i propri conti bancari e in contanti senza che sembri un ricavo o un costo."
sourceHash: "5e8de1d3eefe"
---
Spostare denaro da un conto dell'azienda a un altro non rende l'azienda né più ricca né più povera. Non deve comparire come ricavo in un conto e come costo nell'altro. Manager ha un documento apposito: il trasferimento tra conti.

Trasferimenti tipici:

- Versare in banca il contante della cassa
- Reintegrare la piccola cassa
- Spostare denaro su un conto di risparmio
- Saldare una carta di credito
- Spostare fondi tra un conto in valuta estera e il conto principale

## Registrare un trasferimento

Attivare `Inter Account Transfers` con `Customize`. Aprire la scheda e fare clic su `New Inter Account Transfer`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | Il giorno in cui il denaro è stato spostato |
| `Reference` | Facoltativo |
| `Description` | Facoltativo |
| `Paid from` | Il conto da cui è uscito il denaro |
| `Amount` | Quanto |
| `Received in` | Il conto in cui è entrato il denaro |

Se uno dei due conti può avere transazioni in sospeso, ciascun lato ha il proprio campo `Cleared`, perché il denaro può uscire da una banca il lunedì e arrivare all'altra il mercoledì.

Fare clic su `Create`. Un conto scende e l'altro sale dello stesso importo.

Un trasferimento non compare nelle schede `Receipts` o `Payments`. Lo si vede nella scheda `Inter Account Transfers` e tra le transazioni di ciascuno dei due conti.

Registrare un trasferimento non sposta denaro. Resta comunque da eseguire il trasferimento in banca, o da portare materialmente il contante.

## Trasferimenti tra valute

Se i due conti sono in valute diverse, accanto a `Received in` compare un secondo campo `Amount`. Inserire ciò che è uscito dal primo conto e ciò che è arrivato nel secondo. Il tasso di cambio applicato dalla banca risulta implicitamente dai due importi.

Se entrambi i conti sono in valute estere, diverse tra loro, compare anche un campo `Exchange rate`, così Manager può valorizzare il trasferimento nella valuta di riferimento. Vedere [Transazioni in valuta estera](/currencies/transactions/).

## Trasferimenti ed estratti conto importati

Quando si importano gli estratti conto di entrambi i conti, un trasferimento compare due volte: come pagamento nell'estratto conto di un conto e come incasso in quello dell'altro. Se uno venisse categorizzato come costo e l'altro come ricavo, sarebbero sbagliati entrambi.

Categorizzare entrambi sul conto `Inter Account Transfers` e, in ciascuno, scegliere l'altro conto bancario:

| Riga importata | Conto | Poi scegliere |
|---|---|---|
| Pagamento di 2,000 dal conto principale | `Inter Account Transfers` | Conto di risparmio |
| Incasso di 2,000 sul conto di risparmio | `Inter Account Transfers` | Conto principale |

I due si annullano a vicenda. `Inter Account Transfers` è un conto transitorio: il denaro vi passa attraverso e alla fine il saldo deve essere zero.

Se si importano gli estratti conto di uno solo dei due conti, registrare invece il trasferimento a mano come trasferimento tra conti e saltare la riga importata, altrimenti l'altro conto non riceverà mai la propria parte.

::: warning Un saldo in Trasferimenti tra conti
Se `Inter Account Transfers` mostra un saldo nella scheda `Summary`, manca un lato di un trasferimento: un pagamento è stato categorizzato lì e l'incasso corrispondente no, oppure gli importi sono diversi. Fare clic sul saldo per vedere le transazioni e trovare quella senza corrispondenza.
:::

Una [regola bancaria](/banking/bank-rules/) può farlo automaticamente. Per esempio: la descrizione contiene `TRANSFER TO SAVINGS`, conto `Inter Account Transfers`.
