---
title: "Pagamenti insoluti e stornati"
navTitle: "Pagamenti insoluti"
description: "Che cosa fare quando l'assegno di un cliente torna insoluto o la banca si riprende un versamento già registrato."
sourceHash: "15e4fd83a520"
---
È stato registrato un incasso da un cliente. Poi l'assegno torna insoluto, oppure la banca storna il versamento. Il cliente è ancora debitore, e la contabilità deve dirlo.

Quale delle tre soluzioni usare dipende da una sola domanda: **il denaro è mai comparso sull'estratto conto?**

| Che cosa è successo in banca | Che cosa fare in Manager |
|---|---|
| Ancora nulla. L'assegno verrà ripresentato | Lasciare l'incasso in sospeso |
| Nulla. L'assegno non vale niente e non è mai arrivato sull'estratto conto | Eliminare l'incasso |
| Il versamento è comparso sull'estratto conto e poi è stato ripreso | Registrare lo storno come pagamento |

## Lasciarlo in sospeso

Usare questa soluzione quando il problema è temporaneo e la banca accetterà di nuovo l'assegno.

Modificare l'incasso, impostare `Cleared` su `On a later date` e lasciare la data vuota. L'incasso risulta ora `Pending`. Quando l'assegno va finalmente a buon fine, inserire la data.

Funziona solo per un conto bancario in cui è spuntata l'opzione `Can have pending transactions`. Vedere [Conti bancari e in contanti](/banking/bank-accounts/).

## Eliminare l'incasso

Un assegno mai onorato equivale a nessun pagamento. Se non è mai comparso sull'estratto conto, eliminare l'incasso. La fattura torna a essere non pagata.

::: warning Non per una vendita in contanti
Se l'incasso era una vendita in contanti, senza una fattura di vendita alle spalle, l'incasso è l'unica registrazione della vendita e della merce eventualmente uscita. Eliminarlo significa eliminare la vendita. Occorre invece stornarlo, come descritto più sotto.
:::

## Registrare lo storno

Se la banca ha registrato il versamento e poi lo ha ripreso, l'estratto conto mostra due righe: denaro in entrata e denaro in uscita. In contabilità servono entrambe, altrimenti il conto non si potrà [riconciliare](/banking/reconciliation/).

Conservare l'incasso originale. Registrare un pagamento per il denaro uscito:

| Campo | Che cosa inserire |
|---|---|
| `Date` | La data in cui la banca ha stornato il versamento |
| `Paid from` | Il conto bancario |
| `Payee` | `Customer`, poi scegliere il cliente |
| `Account` | `Accounts receivable`, poi il cliente, poi la stessa fattura a cui era stato applicato l'incasso |
| Importo | L'importo dell'assegno |
| `Description` | Per esempio «Assegno 1234 tornato insoluto» |

| Conto | Dare | Avere |
|---|--:|--:|
| Crediti vs. Clienti (il cliente) | 550.00 | |
| Disponibilità Liquide in Cassa (il conto bancario) | | 550.00 |

La fattura è di nuovo non pagata e risulta scaduta se la data di scadenza è già passata.

Se si importano gli estratti conto, lo storno arriva da solo come pagamento non categorizzato. Categorizzarlo allo stesso modo.

### Se non c'era una fattura

Per una vendita in contanti non c'è una fattura da riaprire e forse nemmeno un'anagrafica del cliente. Creare il cliente, poi registrare il pagamento su `Accounts receivable` e sul cliente, senza fattura. La vendita e il movimento di magazzino restano com'erano, e il cliente è ora debitore di quella somma.

Quando il cliente paga regolarmente, registrare un incasso su `Accounts receivable` e sul cliente. Se non paga mai, stralciare il saldo come credito inesigibile: vedere [Scritture contabili](/accountants/journal-entries/#write-off-a-bad-debt).

## La commissione della banca

Una commissione addebitata dalla banca per l'assegno insoluto è un pagamento separato: `Payee` la banca, conto il conto di costo delle spese bancarie.

Se la commissione viene riaddebitata al cliente, emettere una fattura di vendita separata. Non aggiungerla allo storno.
