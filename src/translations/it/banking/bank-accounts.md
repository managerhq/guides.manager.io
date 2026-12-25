---
title: "Conti bancari e in contanti"
description: "Come aggiungere conti bancari, casse e carte di credito e capire i saldi che Manager mostra per ciascuno."
sourceHash: "cf1b30d7cb99"
---
In Manager un conto bancario o in contanti è qualsiasi luogo in cui l'azienda tiene denaro: un conto corrente, un conto di risparmio, una cassa, la piccola cassa, un servizio di pagamento come PayPal o una carta di credito. Manager li tratta tutti allo stesso modo.

Attivare la scheda `Bank and Cash Accounts` con `Customize`, se non è già stato fatto.

## Aggiungere un conto

1. Aprire `Bank and Cash Accounts` e fare clic su `New Bank or Cash Account`.
2. Compilare il modulo e fare clic su `Create`.

| Campo | Che cosa inserire |
|---|---|
| `Name` | Il nome dato al conto, per esempio «Conto aziendale ANZ» o «Cassa del negozio» |
| `Code` | Codice breve, facoltativo |
| `Currency` | Compare solo se sono presenti valute estere. Lasciare vuoto per la valuta di riferimento |
| `Division` | Compare solo se si usano le divisioni |
| `Control account` | Compare solo se sono stati creati conti di controllo personalizzati per i conti bancari. Serve a mostrare una carta di credito come passività: vedere [Conti di controllo](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Spuntare per registrare l'IBAN |
| `Can have pending transactions` | Spuntare per i conti in cui un pagamento può essere registrato prima che la banca lo contabilizzi. Spiegato più sotto |
| `Credit limit` | Spuntare per registrare un fido o il limite della carta |
| `Inactive` | Nasconde dagli elenchi un conto chiuso |

Un conto nuovo ha saldo zero. Per inserire il denaro che contiene già, andare in `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Vedere [Saldi iniziali](/accountants/starting-balances/).

::: note Aggiungere solo i conti che appartengono all'azienda
Non aggiungere un conto bancario personale o una carta personale usati solo ogni tanto per l'azienda. Registrare invece ciò che è stato acquistato come [nota spese](/purchases/expense-claims/).
:::

L'aggiunta del primo conto crea due conti nel piano dei conti: `Cash & cash equivalents`, che nello stato patrimoniale somma tutti i conti bancari e in contanti, e `Inter Account Transfers`, spiegato in [Trasferimenti tra conti](/banking/transfers/).

## Denaro in entrata, denaro in uscita

Tre schede registrano i movimenti di un conto bancario o in contanti:

| Scheda | Che cosa registra |
|---|---|
| `Receipts` | Denaro ricevuto |
| `Payments` | Denaro pagato |
| `Inter Account Transfers` | Denaro spostato da un conto dell'azienda a un altro |

Vedere [Incassi e pagamenti](/banking/receipts-and-payments/).

## Le colonne

| Colonna | Significato |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Transazioni importate a cui manca ancora un conto. Fare clic sul numero per sistemarle |
| `Cleared balance` | Il totale delle transazioni che la banca ha contabilizzato. Deve corrispondere all'estratto conto |
| `Pending deposits` | Denaro registrato come ricevuto che la banca non ha ancora contabilizzato |
| `Pending withdrawals` | Pagamenti registrati che la banca non ha ancora contabilizzato |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Ciò che il conto conterrà quando tutto sarà andato a buon fine. È il saldo che risulta in contabilità |
| `Last Bank Reconciliation` | La data dell'ultima riconciliazione del conto |

Con `Edit columns` si sceglie quali colonne mostrare.

## In sospeso e contabilizzate

Alcune transazioni richiedono tempo. Si emette un assegno il 28 e il fornitore lo versa il 4. Si incassano pagamenti con carta il venerdì e il denaro arriva sul conto il lunedì.

Se nel conto è spuntata l'opzione `Can have pending transactions`, ogni incasso, pagamento e trasferimento che lo riguarda ha un campo `Cleared`:

| Scelta | Significato |
|---|---|
| `On the same date` | La banca l'ha contabilizzata nella data della transazione |
| `On a later date` | Inserire la data in cui è comparsa sull'estratto conto. Lasciare la data vuota finché si è ancora in attesa: la transazione risulta allora `Pending` |

In contabilità la transazione conta dalla propria data. Per il confronto con l'estratto conto conta dalla data di contabilizzazione in banca. È questa differenza a far funzionare la [riconciliazione bancaria](/banking/reconciliation/).

Per una cassa, lasciare `Can have pending transactions` non spuntata. Il contante non è mai in sospeso. Si può lasciare non spuntata anche per un conto bancario alimentato soltanto importando gli estratti conto: le transazioni importate sono sempre contabilizzate nella propria data.

### Quando una transazione in sospeso viene contabilizzata

Nella scheda `Bank and Cash Accounts`, fare clic sulla cifra sotto `Pending deposits` o `Pending withdrawals` del conto. Manager elenca le transazioni ancora in attesa. Fare clic su `Edit` in corrispondenza di quella che è arrivata in banca e inserire la data dell'estratto conto.

## Conti in contanti

Creare un conto in contanti per ogni luogo in cui si tiene denaro contante: «Cassa del negozio», «Piccola cassa». Registrare le vendite in contanti come incassi nella cassa, e il versamento dell'incasso in banca come trasferimento tra conti dalla cassa al conto bancario.

Contare regolarmente il contante e confrontarlo con il saldo in Manager. Se non coincidono, registrare un pagamento (ammanco di cassa) o un incasso (eccedenza di cassa) su un conto come «Differenze di cassa».

## Carte di credito

Una carta di credito che appartiene all'azienda è un conto bancario con saldo negativo. Gli acquisti sono pagamenti dalla carta, quindi il saldo scende. I rimborsi e il pagamento dell'estratto conto della carta lo fanno risalire.

1. Aggiungere la carta come conto bancario. Spuntare `Credit limit` per registrare il limite della carta.
2. Registrare ogni acquisto come pagamento dalla carta.
3. Registrare il pagamento dell'estratto conto della carta come trasferimento tra conti dal conto bancario alla carta.

Se sulla carta c'era già un debito quando si è iniziato a usare Manager, inserire il saldo iniziale come importo negativo.

La carta può essere mostrata nello stato patrimoniale in due modi. Entrambi sono corretti.

| Dove compare la carta | Come | Utile per |
|---|---|---|
| Dentro `Cash & cash equivalents`, in diminuzione | Non fare nulla. È l'impostazione predefinita | Vedere a colpo d'occhio quanto denaro resta una volta pagata la carta |
| Come passività | Creare tra le passività un conto di controllo personalizzato per i conti bancari, chiamato per esempio «Carte di credito», e sceglierlo in `Control account` nella carta. Vedere [Conti di controllo](/accountants/control-accounts/) | Vedere separatamente ciò che si possiede e ciò che si deve. Preferibile se la carta non viene saldata ogni mese |

Nella scheda `Bank and Cash Accounts` il saldo della carta è negativo in entrambi i casi. Tra le passività nella scheda `Summary` lo stesso saldo è mostrato come importo dovuto positivo.

## Importare gli estratti conto invece di digitare

Se la banca permette di scaricare gli estratti conto, è possibile importarli e categorizzarne le righe, invece di inserire a mano ogni incasso e pagamento. Vedere [Importare gli estratti conto](/banking/import-bank-statements/).
