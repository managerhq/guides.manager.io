---
title: "Pagare i fornitori"
description: "Registrare il pagamento delle fatture dei fornitori, i pagamenti parziali, i pagamenti anticipati e le compensazioni."
sourceHash: "f6985db32757"
---
Quando si paga la fattura di un fornitore, si registra un pagamento sul conto `Accounts payable`. Il costo è stato rilevato quando è stata inserita la fattura d'acquisto, quindi il pagamento non deve andare di nuovo su un conto di costo.

## Il modo rapido

1. Aprire la fattura d'acquisto con `View`.
2. Fare clic su `Copy to` → `New Payment`.
3. Manager compila il fornitore, il conto, la fattura e il saldo dovuto. Impostare il campo `Date` e scegliere il conto nel campo `Paid from`.
4. Fare clic su `Create`.

## Il modo lungo

In un nuovo pagamento:

1. `Payee`: `Supplier`, e scegliere il fornitore.
2. Sulla riga, `Account`: `Accounts payable`. Poi scegliere il fornitore nel campo `Supplier` e la fattura nel campo `Invoice`, oppure lasciare quest'ultimo su `Automatic`.
3. Inserire l'importo.

## Che cosa fa

| Conto | Dare | Avere |
|---|--:|--:|
| Debiti vs. Fornitori (il fornitore) | 550.00 | |
| Disponibilità Liquide in Cassa (il conto bancario) | | 550.00 |

## Più fatture in un solo pagamento

Aggiungere una riga per ogni fattura, oppure usare una sola riga con il campo `Invoice` su `Automatic`. L'abbinamento automatico funziona come per i clienti: il denaro va alle fatture non pagate del fornitore in ordine di scadenza. Vedere [Incassare i pagamenti](/sales/getting-paid/) per la regola e per un esempio da provare.

Per pagare tutto quanto si deve a un fornitore, indicando ogni fattura: aprire `Reports` → `Supplier Statements (Unpaid Invoices)`, visualizzare l'estratto conto del fornitore e fare clic su `Copy to` → `New Payment`. Il pagamento ha una riga per ogni fattura non pagata. Eliminare le righe che non si pagano, scegliere il conto nel campo `Paid from` e fare clic su `Create`.

## Pagamenti parziali

Inserire quanto è stato pagato. Per il resto, la fattura mantiene un importo alla voce `Balance due`.

## Pagare in anticipo

Alcuni fornitori vogliono un acconto prima di consegnare.

1. Registrare un pagamento su `Accounts payable` → il fornitore, senza fattura.
2. Lo stato del fornitore diventa `Overpaid`: deve all'azienda la merce oppure il denaro.
3. Quando la sua fattura arriva e viene inserita, l'acconto le viene applicato automaticamente.

Sull'acconto:

- Non scegliere nulla nel campo `Item`, anche se l'acconto riguarda merce di magazzino. Non è ancora stato acquistato nulla. La merce viene registrata dalla fattura d'acquisto.
- Lasciare vuoto il campo `Tax Code`, a meno che la normativa fiscale applicabile consideri imponibile l'acconto stesso. In caso di dubbio, chiedere al proprio commercialista.

Lo stesso trattamento si adatta alla caparra per un albergo, a un pagamento anticipato a una società di servizi o al deposito cauzionale versato da un inquilino al locatore, purché il fornitore emetta poi una fattura. L'acconto viene consumato soltanto da una fattura d'acquisto. Un semplice pagamento su un conto di costo lo lascia dov'è.

## Sconti per pagamento anticipato

Un fornitore offre il 5% di sconto a chi paga entro 10 giorni. Lo si accetta. Lo sconto è una riduzione del prezzo e bisogna comunicarlo a Manager, altrimenti la fattura resta non pagata per il 5%.

Una fattura di 300.00 più il 10% di imposta ammonta a 330.00. Si paga 313.50. Lo sconto è di 16.50.

**Con una nota di addebito.** Inserire una [nota di addebito](/purchases/debit-notes/) per il fornitore, scegliendo la fattura nel campo `Purchase Invoice`:

- Riga: lo stesso conto di costo della fattura, oppure un conto apposito come «Sconti ottenuti» se si vuole vedere quanto si risparmia. `Unit price` 16.50, lo stesso valore nel campo `Tax Code` e l'opzione `Amounts are tax inclusive` selezionata.

Il saldo della fattura scende a 313.50. Pagare quell'importo.

| Conto | Dare | Avere |
|---|--:|--:|
| Debiti vs. Fornitori (il fornitore) | 16.50 | |
| Il conto di costo | | 15.00 |
| Imposte Dovute | | 1.50 |

**Senza nota di addebito.** Mettere lo sconto sul pagamento stesso, come seconda riga con importo negativo:

| Riga | Conto | Aliquota Fiscale | Importo |
|---|---|---|--:|
| 1 | `Accounts payable` → il fornitore → la fattura | | 330.00 |
| 2 | Il conto di costo | 10% | −16.50 |

Il pagamento ammonta a 313.50, la fattura risulta pagata per intero e le registrazioni sono le stesse.

Se la fattura aveva righe con aliquote d'imposta diverse, usare una riga di sconto per ogni aliquota.

::: warning Lo sconto riduce l'imposta?
Nella maggior parte dei paesi uno sconto per pagamento anticipato abbassa il prezzo, quindi abbassa anche l'imposta che si può detrarre, come sopra. In alcuni no. In tal caso non indicare alcun codice di tassazione sulla riga dello sconto. Verificare la regola locale.
:::

## Un fornitore concede un credito

Se il fornitore riduce quanto gli si deve, inserire una [nota di addebito](/purchases/debit-notes/). Se restituisce denaro, registrare un incasso dal fornitore su `Accounts payable`.

## Compensazione con il saldo di un cliente

Quando la stessa controparte è sia cliente sia fornitore e si concorda di compensare i due saldi, usare una scrittura contabile:

| Conto | Dare | Avere |
|---|--:|--:|
| Debiti vs. Fornitori → il fornitore | 300.00 | |
| Crediti vs. Clienti → il cliente | | 300.00 |

## Pianificare che cosa pagare

`Reports` → `Aged Payables` mostra le fatture non pagate in base all'anzianità. Nella scheda `Purchase Invoices`, ordinare per `Due date` o per `Days overdue`.

## Pagamenti che arrivano con un'importazione bancaria

Se si paga dall'home banking e si importa l'estratto conto, il pagamento arriva non categorizzato. Categorizzarlo su `Accounts payable` → il fornitore. Per i fornitori pagati regolarmente può farlo una [regola bancaria](/banking/bank-rules/).
