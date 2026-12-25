---
title: "Transazioni in valuta estera"
description: "Fatture, incassi, pagamenti e trasferimenti che coinvolgono una valuta estera, compreso il pagamento di una fattura estera da un conto bancario nella valuta di riferimento."
sourceHash: "0b6732fe6993"
---
Inserire una transazione in valuta estera è come inserirne una qualsiasi, con uno o due campi in più. Quali campi compaiono dipende dalle valute degli elementi coinvolti.

## Stessa valuta su entrambi i lati

Un cliente in euro paga sul conto bancario in euro. Un fornitore in euro viene pagato da quel conto.

Il documento è in euro. In alto compare un campo `Exchange rate`.

- Se lo si lascia vuoto, Manager inserisce il tasso più recente della tabella `Exchange Rates` con data uguale o anteriore a quella del documento.
- Oppure digitare il tasso effettivo.

Il tasso viene salvato nel documento e resta con esso. Modificare la tabella in seguito non altera i documenti già salvati.

Lo stesso vale per le fatture: una fattura di vendita a un cliente in euro è in euro e ha un campo `Exchange rate`.

## Valute diverse: il campo dell'importo in valuta

Spesso i due lati sono in valute diverse. Un cliente in euro paga e il denaro arriva sul conto bancario in dollari sotto forma di dollari.

Quando il conto di una riga appartiene a un soggetto la cui valuta è diversa da quella del documento, in quella riga compare un campo aggiuntivo, etichettato con il codice dell'altra valuta. Qui viene chiamato **importo in valuta**.

Si inseriscono quindi entrambi gli importi, che sono esattamente le informazioni presenti sull'estratto conto e sulla fattura:

| Campo | Che cosa inserire |
|---|---|
| L'importo della riga | Ciò che si è mosso sul conto bancario, nella valuta del conto bancario |
| L'importo in valuta | Ciò che quel movimento regola, nella valuta del cliente o del fornitore |

Il tasso di cambio risulta implicitamente dai due importi. Non occorre mai calcolarlo.

Il campo compare nelle righe su `Accounts receivable`, `Accounts payable`, `Employee clearing account`, sui conti speciali e sui conti bancari.

### Esempio: una fattura in euro pagata su un conto in dollari

È stata emessa a un cliente in euro una fattura di 1,000 EUR. La banca accredita 1,150 USD.

Nell'incasso:

- `Received in`: il conto bancario in USD.
- Riga: `Accounts receivable` → il cliente → la fattura.
- Importo: 1,150.00.
- Importo in valuta (EUR): 1,000.00.

La fattura è pagata per intero, in euro. Il conto bancario è aumentato di 1,150 dollari.

### Esempio: pagare un fornitore in euro da un conto in dollari

La fattura del fornitore è di 2,000 EUR. La banca addebita 2,240 USD.

Nel pagamento:

- `Paid from`: il conto bancario in USD.
- Riga: `Accounts payable` → il fornitore → la fattura.
- Importo: 2,240.00.
- Importo in valuta (EUR): 2,000.00.

### Esempio: un cliente nella valuta di riferimento paga su un conto in valuta estera

Un cliente in dollari paga 500 USD della propria fattura sul conto in euro, su cui vengono accreditati 455 EUR.

- `Received in`: il conto bancario in EUR. Importo: 455.00.
- Importo in valuta (USD): 500.00.

### Se l'importo in valuta viene lasciato vuoto

Manager converte usando la tabella `Exchange Rates` alla data del documento. Il risultato corrisponderà raramente alla fattura in modo esatto, lasciandovi un piccolo saldo. Inserire l'importo in valuta ogni volta che lo si conosce.

## Trasferimenti tra i propri conti

In un [trasferimento tra conti](/banking/transfers/) tra conti in valute diverse, accanto a `Received in` compare un secondo campo `Amount`. Inserire ciò che è uscito da un conto e ciò che è arrivato nell'altro.

| Conti | Che cosa si inserisce |
|---|---|
| Valuta di riferimento ↔ valuta estera | Entrambi gli importi. Il tasso è implicito |
| Valuta estera ↔ un'altra valuta estera | Entrambi gli importi, più un valore in `Exchange rate` per la valuta del conto di uscita, così il trasferimento può essere valorizzato nella valuta di riferimento |

## Commissioni bancarie e margine della banca

Il tasso della banca è di solito peggiore di quello di mercato, e la banca può addebitare una commissione. Registrare ciò che è realmente accaduto: l'importo effettivamente arrivato sul conto o uscito dal conto. Il margine della banca finisce in `Foreign exchange gains (losses)` senza alcun lavoro aggiuntivo. Una commissione indicata a parte sull'estratto conto è un pagamento separato, o una seconda riga dello stesso pagamento, su un conto di spese bancarie.

## Scritture contabili e note spese

Questi due documenti hanno un proprio campo `Currency`. Scegliendo una valuta estera, tutti gli importi del documento sono in quella valuta, convertiti al tasso indicato in `Exchange rate` nel documento.

## Inventario e immobilizzazioni acquistati in valuta estera

L'inventario e le immobilizzazioni sono sempre iscritti nella valuta di riferimento. Una fattura d'acquisto in valuta estera viene convertita al proprio tasso di cambio, e quel valore nella valuta di riferimento diventa il costo dell'articolo. Non viene rivalutato in seguito. Assicurarsi che il tasso di cambio di una fattura di questo tipo sia corretto, perché determina il costo.

## Stampare una fattura estera con il totale nella valuta di riferimento

In una fattura di vendita a un cliente estero, spuntare `Total amount in base currency` per stampare il totale anche nella propria valuta. Alcune autorità fiscali lo richiedono.
