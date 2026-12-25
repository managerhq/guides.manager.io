---
title: "Le prime transazioni"
description: "Un percorso guidato di mezz'ora. Aggiungere un conto bancario, registrare un pagamento e un incasso, fatturare a un cliente, incassare e leggere il risultato nella scheda Sommario."
sourceHash: "a1d2e2c4a81c"
---
Questo percorso guidato accompagna un'azienda nuova e vuota attraverso le transazioni che la maggior parte delle aziende compie ogni settimana. Volendo si può usare un'azienda di prova: crearne una chiamata «Esercitazione» dalla schermata `Businesses` e rimuoverla alla fine. Vedere [Fare pratica in un'azienda di prova](/start/practice-business/).

## 1. Attivare le schede

Fare clic su `Customize` e selezionare `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` e `Sales Invoices`. Fare clic su `Update`.

## 2. Aggiungere un conto bancario

1. Aprire `Bank and Cash Accounts` e fare clic su `New Bank or Cash Account`.
2. In `Name` digitare il nome con cui si chiama il conto, per esempio «Conto corrente aziendale».
3. Fare clic su `Create`.

Il conto parte da zero. Se il conto reale contiene già del denaro, lo si comunica a Manager in `Settings` → `Starting Balances`. Vedere [Saldi iniziali](/accountants/starting-balances/). Per questo percorso lasciarlo a zero.

Guardare ora la scheda `Summary`. Sotto `Assets` è comparsa una nuova riga: `Cash & cash equivalents`. Quel conto è stato aggiunto da Manager.

## 3. Registrare il denaro versato dal titolare

Da un conto vuoto non si può spendere, perciò si registra per prima cosa il denaro del titolare.

1. Attivare la scheda `Capital Accounts` con `Customize`, aprirla, fare clic su `New Capital Account`, inserire il nome del titolare e fare clic su `Create`.
2. Aprire `Receipts` e fare clic su `New Receipt`.
3. Impostare il campo `Date`. Scegliere il conto bancario in `Received in`.
4. Nella prima riga scegliere `Capital Accounts` nel campo `Account`, poi scegliere il titolare.
5. Inserire 5,000 come importo. Fare clic su `Create`.

In `Summary` la voce `Cash & cash equivalents` è 5,000.00, e lo stesso vale per `Capital Accounts` sotto `Equity`. L'utile è ancora zero: il denaro del titolare non è un ricavo.

## 4. Creare un conto di costo e pagare una fattura

Manager non contiene un elenco predefinito di conti di ricavo e di costo. Si creano quelli che servono all'azienda.

1. Andare in `Settings` → `Chart of Accounts`.
2. Sul lato `Profit and Loss Statement` fare clic su `New Account`.
3. Chiamarlo «Affitti» e fare clic su `Create`. Ripetere per «Vendite» e «Cancelleria».

Ora pagare l'affitto:

1. Aprire `Payments` e fare clic su `New Payment`.
2. Impostare il campo `Date` e scegliere il conto bancario in `Paid from`.
3. In `Payee` scegliere `Other` e digitare il nome del locatore.
4. Nella riga scegliere `Rent` nel campo `Account` e inserire 800.
5. Fare clic su `Create`.

Ora `Summary` mostra `Rent` 800.00 tra i costi, una perdita netta di 800.00 e 4,200.00 in banca.

## 5. Fatturare a un cliente

1. Aprire `Customers`, fare clic su `New Customer`, inserire un nome e fare clic su `Create`.
2. Aprire `Sales Invoices` e fare clic su `New Sales Invoice`.
3. Impostare il campo `Issue date` e scegliere un valore per `Customer`.
4. Nella riga digitare un testo in `Description`, scegliere `Sales` nel campo `Account`, inserire 1 in `Qty` e 1,500 in `Unit price`.
5. Fare clic su `Create`.

Ora si vede la fattura come la vedrà il cliente. Per inviarla usare `Print`, `PDF` o `Email`.

Controllare `Summary`: `Accounts receivable` è 1,500.00 e `Sales` è 1,500.00. C'è un utile di 700.00 e il saldo bancario non è cambiato. La vendita conta dalla data della fattura, che sia stata incassata o no.

Nell'elenco `Sales Invoices` la fattura mostra 1,500.00 nella colonna `Balance due`.

## 6. Incassare

1. Aprire la fattura con `View`.
2. Fare clic su `Copy to`, poi su `New Receipt`.
3. Manager compila il cliente, il conto `Accounts receivable`, la fattura e l'importo ancora dovuto. Scegliere il conto bancario in `Received in` e impostare il campo `Date`.
4. Fare clic su `Create`.

Lo stato della fattura è ora `Paid in full`. In `Summary`, `Accounts receivable` è tornato a zero e in banca ci sono 5,700.00. L'utile è ancora 700.00, perché l'incasso ha soltanto trasformato un'attività (un credito verso il cliente) in un'altra (denaro).

## 7. Leggere il risultato

La scheda `Summary` dovrebbe mostrare:

| Stato Patrimoniale | | Conto Economico | |
|---|--:|---|--:|
| Disponibilità Liquide in Cassa | 5,700.00 | Vendite | 1,500.00 |
| Conto Capitale | 5,000.00 | Affitti | 800.00 |
| Utili non distribuiti | 700.00 | Utile Netto (Perdita) | 700.00 |

`Retained earnings` è il nome che Manager dà all'utile trattenuto dall'azienda. È sempre uguale a tutto l'utile realizzato fino a quel momento, e così lo stato patrimoniale quadra: 5,700 di attività, 5,000 dal titolare più 700 guadagnati.

Fare clic su una qualsiasi delle cifre. Ognuna apre le transazioni da cui deriva.

## Che cosa si è imparato

- Il denaro in entrata è un **incasso**. Il denaro in uscita è un **pagamento**. Ognuno richiede un conto bancario o in contanti e un conto che indichi a che cosa si riferiva.
- Una **fattura di vendita** registra un ricavo nel giorno in cui si fattura, e un debito del cliente. Un **incasso** registrato su `Accounts receivable` estingue il debito.
- Alcuni conti sono creati da Manager. I conti di ricavo e di costo sono creati dall'utente.
- `Summary` mostra sempre la situazione aggiornata. Non c'è nulla da contabilizzare né da chiudere.

## Come proseguire

- [Configurare l'azienda reale](/start/setup-checklist/)
- [Conti bancari e in contanti](/banking/bank-accounts/)
- [Fatture di vendita](/sales/sales-invoices/)
- [La contabilità in dieci minuti](/concepts/the-big-picture/), per chi ha trovato nuovi i termini usati qui sopra
