---
title: "Fornitori"
description: "Aggiungere le aziende da cui si acquista a credito e tenere traccia di quanto si deve a ciascuna."
sourceHash: "d66bb6988759"
---
In Manager un fornitore è qualcuno che invia fatture da pagare in seguito. Non serve un'anagrafica fornitore per ciò che si paga sul momento: registrare un [pagamento](/banking/receipts-and-payments/) e digitare il nome.

Attivare la scheda `Suppliers` con `Customize`.

## Aggiungere un fornitore

Aprire `Suppliers`, fare clic su `New Supplier`, compilare il modulo e fare clic su `Create`.

| Campo | Che cosa fa |
|---|---|
| `Name` | Il nome del fornitore |
| `Code` | Facoltativo. Lo si può digitare al posto del nome |
| `Credit limit` | Il debito massimo che il fornitore concede. Manager mostra quanto ne resta |
| `Currency` | Compare se sono in uso valute estere. Ordini, fatture e note di addebito del fornitore sono allora in quella valuta |
| `Address` | Stampato sugli ordini d'acquisto |
| `Email` | Usato quando si invia un ordine d'acquisto per email |
| `Division` | Compare se si usano le divisioni |
| `Control account` | Compare se sono stati creati conti di controllo personalizzati per i fornitori |
| `Inactive` | Nasconde il fornitore dagli elenchi |

Un fornitore con transazioni non può essere eliminato, perché le transazioni perderebbero il loro fornitore. Selezionare invece `Inactive`. I fornitori inattivi restano in fondo all'elenco `Suppliers`, in grigio, dove li si può modificare e deselezionare di nuovo l'opzione.

Il campo `Code` non serve soltanto a inserire i dati più in fretta: permette di distinguere due fornitori con lo stesso nome, oppure due uffici ordini di una stessa società configurati come fornitori separati. Per registrare qualsiasi altra informazione su un fornitore, come una persona di riferimento, aggiungere un [campo personalizzato](/customize/custom-fields/).

## Leggere l'elenco

| Colonna | Significato |
|---|---|
| `Accounts payable` | Quanto si deve ora al fornitore, nella sua valuta. Fare clic per vedere le transazioni |
| `Status` | `Paid` quando il saldo è zero, `Unpaid` quando gli si deve qualcosa, `Overpaid` quando è lui a dovere qualcosa |
| `Available credit` | `Credit limit` meno `Accounts payable` |
| `Qty to receive` | Merce che il fornitore ha fatturato e che non è ancora arrivata |
| `Qty awaiting invoice` | Merce che è arrivata ma che il fornitore non ha fatturato |
| `Withholding tax payable` | Imposta trattenuta sui pagamenti al fornitore e ancora da versare all'erario |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Quanti ce ne sono di ciascun tipo. Fare clic per vederli |

Il totale della colonna `Accounts payable` è la voce `Accounts payable` dello stato patrimoniale.

## Estratti conto e scadenziario

| Rendiconto | Mostra |
|---|---|
| `Aged Payables` | Le fatture dei fornitori non pagate, in base al ritardo. Serve per pianificare i pagamenti |
| `Supplier Summary` | Saldo d'apertura, fatturato, pagato e saldo finale di ciascun fornitore in un periodo |
| `Supplier Statements (Unpaid Invoices)` | Le fatture non pagate di un fornitore |
| `Supplier Statements (Transactions)` | Tutti i movimenti con un fornitore in un periodo, da confrontare con l'estratto conto che ha inviato |

Gli estratti conto dei fornitori sono per uso interno. Raramente vengono inviati al fornitore.

In `Supplier Statements (Transactions)`, dare e avere sono visti dal punto di vista di quanto si deve: una fattura va in avere, perché aumenta il debito, e un pagamento va in dare.

In un estratto conto compare soltanto ciò che è passato per `Accounts payable`. Una fattura pagata con un semplice pagamento su un conto di costo non vi compare, anche se il fornitore è stato scelto nel campo `Payee`.

## Quando i fornitori non servono affatto

Se ogni fattura viene pagata appena arriva, si può fare a meno di `Suppliers` e di `Purchase Invoices` e registrare ogni fattura come pagamento su un conto di costo. Si perde la possibilità di vedere quanto si deve, perché non si resta mai in debito a lungo.

Si possono combinare i due modi: fatture per i fornitori che concedono credito, semplici pagamenti per il negozio, le utenze e tutto ciò che si compra con la carta. Tenere presente che un semplice pagamento non consuma un acconto o un credito che si ha presso un fornitore e non entra nello storico di quel fornitore. Per questo, inserire una fattura d'acquisto e pagarla.

Usare fornitori e fatture d'acquisto quando:

- le fatture vengono pagate qualche tempo dopo averle ricevute,
- si vuole che i costi siano rilevati nel mese a cui appartengono, non nel mese in cui si paga,
- si acquista merce di magazzino a credito, oppure
- serve un elenco di quanto si deve.
