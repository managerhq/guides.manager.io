---
title: "Note di addebito"
description: "Registrare una riduzione di quanto si deve a un fornitore per resi, importi addebitati in eccesso e abbuoni."
sourceHash: "c7f8e7cf32bd"
---
Una nota di addebito è, dal lato degli acquisti, il corrispettivo di una nota di credito. Riduce quanto si deve a un fornitore e riduce il costo o le scorte che erano stati registrati.

I fornitori di solito chiamano «nota di credito» il documento che inviano, perché dal loro punto di vista lo è. In Manager lo si inserisce come nota di addebito.

Va usata quando:

- si restituisce merce al fornitore,
- il fornitore ha addebitato troppo e corregge l'errore, oppure
- il fornitore concede un abbuono dopo la fatturazione.

Attivare `Debit Notes` con `Customize`.

## Creare una nota di addebito

Dalla fattura d'acquisto: `Copy to` → `New Debit Note`. Eliminare le righe non interessate e correggere le altre.

Oppure fare clic su `New Debit Note`.

| Campo | Che cosa inserire |
|---|---|
| `Issue date` | La data riportata sulla nota di credito del fornitore |
| `Reference` | Il numero del documento del fornitore |
| `Supplier` | Chi l'ha emessa |
| `Purchase Invoice` | La fattura a cui si riferisce, oppure lasciare `Automatic` |
| Righe | Gli stessi articoli o conti della fattura, con le quantità e i prezzi da stornare |
| `Also acts as goods receipt` | Per gli articoli d'inventario restituiti: la merce esce dal magazzino con questa nota di addebito |

Inserire numeri positivi.

Se si usano le ricevute di beni e la merce restituita era stata ricevuta con una di esse, si può invece lasciare deselezionata l'opzione `Also acts as goods receipt` e registrare l'uscita della merce con una ricevuta di beni con quantità negativa.

La nota di addebito serve per la propria contabilità. Di norma non viene inviata al fornitore.

## Che cosa fa

Una nota di addebito di 100 più il 10% di imposta:

| Conto | Dare | Avere |
|---|--:|--:|
| Debiti vs. Fornitori (il fornitore) | 110.00 | |
| Il conto di costo, oppure Inventario | | 100.00 |
| Imposte Dovute | | 10.00 |

- Se la fattura non è stata pagata, il suo saldo diminuisce.
- Se era già stata pagata, è il fornitore a essere in debito. Il suo stato diventa `Overpaid`. Il credito viene utilizzato dalla sua fattura successiva.

Se nel campo `Purchase Invoice` è stata scelta una fattura già pagata, il credito resta su quella fattura ed è la fattura stessa a mostrare lo stato `Overpaid`. Lasciare il campo su `Automatic` se si vuole che il credito vada alla fattura successiva. Vedere [Fatture d'acquisto](/purchases/purchase-invoices/).

::: note Se l'acquisto non era una fattura
Una nota di addebito riduce il conto `Accounts payable`. Se l'acquisto è stato fatto con un semplice pagamento, nulla è passato per `Accounts payable`, quindi non va usata. Quando il denaro torna indietro, registrare un incasso sullo stesso conto di costo o sullo stesso articolo dell'acquisto.
:::

## Farsi restituire il denaro

Se il fornitore rimborsa il denaro invece di lasciare un credito:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, e scegliere il fornitore.
3. Riga: `Accounts payable` → il fornitore. Importo: la somma rimborsata.
