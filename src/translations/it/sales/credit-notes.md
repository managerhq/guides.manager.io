---
title: "Note di credito e rimborsi"
description: "Ridurre quanto deve un cliente per resi, errori o sconti, e restituire denaro."
sourceHash: "d6652e82c708"
---
Una nota di credito è l'opposto di una fattura. Riduce quanto deve il cliente e riduce i ricavi dello stesso importo. Si usa quando:

- il cliente restituisce della merce,
- è stato addebitato troppo,
- si concorda uno sconto dopo la fatturazione, oppure
- una fattura non doveva essere emessa e il cliente l'ha già ricevuta.

Attivare `Credit Notes` con `Customize`.

## Creare una nota di credito

Il modo più rapido è partire dalla fattura: aprirla, `Copy to` → `New Credit Note`. Manager copia il cliente e le righe e collega la nota di credito alla fattura. Eliminare le righe che non vengono stornate e correggere quantità o prezzi.

Oppure fare clic su `New Credit Note` nella scheda `Credit Notes`.

| Campo | Che cosa inserire |
|---|---|
| `Issue date` | La data dell'accredito |
| `Reference` | Il numero della nota di credito |
| `Customer` | Il cliente a cui si accredita |
| `Sales Invoice` | La fattura a cui si riferisce. Lasciare `Automatic` perché Manager applichi il credito alle fatture più vecchie del cliente |
| Righe | Ciò che viene accreditato: lo stesso articolo o conto, la stessa quantità e lo stesso prezzo della fattura |
| `Amounts are tax inclusive` | Come sulla fattura |
| `Also acts as delivery note` | Per gli articoli di inventario resi: con questa nota di credito la merce rientra in magazzino |

Inserire quantità e importi come numeri positivi. Una nota di credito significa già «meno».

::: tip Una riduzione di prezzo senza reso
Se si concede una riduzione su un articolo di inventario e il cliente tiene la merce, lasciare vuoto `Qty` su quella riga e inserire l'importo della riduzione come `Unit price`. Senza quantità, la nota di credito riduce i ricavi e non tocca le giacenze.
:::

Se si usano i documenti di trasporto e non si spunta `Also acts as delivery note`, registrare il rientro della merce con un [documento di trasporto](/sales/delivery-notes/) con `Qty` negativa.

## Che cosa fa

Una nota di credito di 200 più il 10% di imposta:

| Conto | Dare | Avere |
|---|--:|--:|
| Vendite | 200.00 | |
| Imposte Dovute | 20.00 | |
| Crediti vs. Clienti (il cliente) | | 220.00 |

- Se la fattura non è pagata, l'importo ancora dovuto scende di 220.
- Se la fattura era già stata pagata, il cliente ha ora un credito di 220 sul suo conto. Il suo stato diventa `Overpaid`.

Per gli articoli di inventario, la merce resa rientra in `Inventory on hand` e il costo del venduto viene stornato.

## Restituire il denaro

Se il cliente ha un credito e vuole un rimborso invece di tenerlo per la volta successiva, registrare un pagamento:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, e scegliere il cliente.
3. Riga: `Account` `Accounts receivable`, poi il cliente. Importo: il rimborso.
4. `Create`.

Il saldo del cliente torna a zero. Inserire l'importo come numero positivo. Se il rimborso riguarda una sola fattura, sceglierla in `Invoice`; altrimenti lasciare `Automatic`.

::: warning Il pagamento sposta soltanto denaro
Un pagamento di rimborso su `Accounts receivable` non riduce i ricavi né l'imposta e non fa rientrare la merce in magazzino. A questo provvede la nota di credito. Se il cliente ha diritto a un rimborso per un reso o per un addebito eccessivo, emettere prima la nota di credito, poi pagare il credito che ne deriva.
:::

## Rimborsare una vendita in contanti

Una vendita registrata con un incasso e senza fattura non è mai passata per `Accounts receivable`, quindi una nota di credito non ha nulla da ridurre. Stornare la vendita nello stesso modo in cui è stata registrata: con un incasso, usando numeri negativi.

1. Aprire l'incasso originale e fare clic su `Clone`, oppure iniziare da `New Receipt`.
2. Tenere una riga per ogni cosa rimborsata, con lo stesso valore in `Item` o `Account` e la stessa `Tax Code` della vendita.
3. Rendere negativa la `Qty` per la merce che rientra. Se la colonna `Qty` non c'è, spuntare `Column` → `Qty`. Per una riduzione di prezzo senza reso, lasciare vuoto `Qty` e inserire l'importo come numero negativo.
4. `Create`. L'incasso ha un totale negativo: il denaro esce dal conto bancario, e ricavi e imposta diminuiscono.

::: warning Non rimborsare le vendite di articoli con un pagamento
In un pagamento, un articolo di inventario significa che lo si sta acquistando. Un rimborso inserito in quel modo è trattato come un acquisto: non storna la vendita né il suo costo, e modifica il costo medio dell'articolo. Un incasso con quantità negativa è trattato come una vendita al contrario. La merce rientra in `Inventory on hand` e il costo del venduto viene stornato.
:::

Se l'acquirente in contanti è registrato anche come cliente e preferisce un credito sul suo conto anziché la restituzione del denaro, si può emettere una nota di credito.

## Quale usare

| Situazione | Che cosa fare |
|---|---|
| La fattura contiene un errore e non è stata inviata | Modificare la fattura |
| La fattura è stata inviata e una parte va stornata | Nota di credito per quella parte |
| La fattura è stata inviata ed è del tutto sbagliata | Nota di credito per l'intero importo, poi una nuova fattura corretta |
| Si rimborsa una vendita in contanti senza fattura | Un incasso negativo. Vedere [Rimborsare una vendita in contanti](#refunding-a-cash-sale) |
| Il cliente ha pagato troppo per errore | Nessuna nota di credito. Il pagamento in eccesso è già un credito. Rimborsarlo con un pagamento oppure lasciarlo per la fattura successiva |
| Un cliente non pagherà mai | Nota di credito se le norme fiscali consentono di recuperare l'imposta; altrimenti una [scrittura contabile](/accountants/journal-entries/) di perdita su crediti |
