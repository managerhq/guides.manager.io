---
title: "Utili e perdite su cambi"
description: "Da dove viene la cifra in Utile (perdita) su cambi, la differenza tra realizzato e non realizzato e come verificarla."
sourceHash: "4ab156596423"
---
Se si detengono saldi in valuta estera, il conto economico ha una riga chiamata `Foreign exchange gains (losses)`. Non vi si registra mai nulla direttamente. Questa pagina spiega come Manager arriva a quella cifra.

## Il calcolo

Ogni volta che viene prodotto un rendiconto a una certa data, Manager esegue queste operazioni per ogni conto bancario, cliente, fornitore, dipendente e conto speciale in valuta estera:

1. Somma il saldo in **valuta estera** fino alla data del rendiconto.
2. Somma il valore a cui quel saldo è registrato nella **valuta di riferimento**, usando il tasso con cui è stata inserita ogni transazione.
3. Converte il saldo in valuta estera al **tasso di chiusura**: l'ultimo tasso di cambio con data uguale o anteriore a quella del rendiconto.
4. La differenza tra il punto 3 e il punto 2 è l'utile o la perdita.

Lo stato patrimoniale mostra il saldo al valore del tasso di chiusura. L'utile o la perdita va in `Foreign exchange gains (losses)`.

Per un periodo, il conto economico mostra la **variazione** di quella cifra tra il giorno precedente l'inizio del periodo e il giorno in cui termina.

::: example
Un conto bancario in euro contiene 5,000 EUR. Gli euro sono arrivati quando il tasso era 1.08, quindi in contabilità sono iscritti a 5,400 USD.

| Data del rendiconto | Tasso di chiusura | Valore nello stato patrimoniale | Utile (perdita) a oggi |
|---|--:|--:|--:|
| 31 marzo | 1.10 | 5,500 | 100 |
| 30 aprile | 1.07 | 5,350 | (50) |

Il conto economico di aprile mostra una perdita di 150: il passaggio da +100 a −50.
:::

## Realizzato e non realizzato

| | Significato |
|---|---|
| **Non realizzato** | Il saldo è ancora aperto. L'utile esiste solo sulla carta e cambierà con il prossimo tasso |
| **Realizzato** | Il saldo è stato regolato o convertito. L'utile è definitivo |

Il conto economico **non** separa le due componenti. `Foreign exchange gains (losses)` è il totale.

Per vedere la parte realizzata, usare `Reports` → `Realized Currency Gains and Losses`. Elenca i regolamenti con i relativi valori di `Acquisition cost`, `Settlement amount` e `Realized Gain`. La parte non realizzata è la cifra del conto economico meno il totale di questo rendiconto.

::: accountant
Il rendiconto degli utili e perdite realizzati raggruppa tutti i saldi **per valuta**, non per conto, e valorizza ogni riduzione dell'insieme al tasso medio dell'insieme stesso. Un trasferimento tra due conti nella stessa valuta estera non è quindi un realizzo. Se la normativa fiscale richiede un metodo diverso, come il FIFO (primo entrato, primo uscito) per fattura, il calcolo va fatto fuori da Manager.
:::

## Il tasso che conta di più: il tasso di chiusura

Il valore nello stato patrimoniale di ogni saldo in valuta estera dipende dall'ultimo tasso di cambio con data uguale o anteriore a quella del rendiconto. Se l'ultimo tasso dell'euro è di gennaio e si produce uno stato patrimoniale di giugno, gli euro sono valutati al tasso di gennaio.

Prima di produrre i rendiconti di fine periodo, inserire il tasso alla data di fine periodo. Vedere [Configurare le valute](/currencies/setup/).

Se non esiste alcun tasso, Manager ripiega sul tasso di cambio iniziale e, se manca anche quello, su 1.

## Perché la cifra cambia anche se non si modifica nulla

Perché viene ricalcolata ogni volta. L'aggiunta di un nuovo tasso di cambio modifica il tasso di chiusura di ogni rendiconto con data uguale o successiva. È voluto: è così che i saldi restano al valore corrente.

I rendiconti di un periodo passato non cambiano, a meno che non si aggiunga o si modifichi un tasso con data compresa in quel periodo o anteriore, o non si modifichino transazioni del periodo. Per impedirlo, usare la [data di chiusura](/accountants/lock-date/).

## Verificare un saldo

1. In `Summary`, fare clic sul conto di controllo, per esempio `Accounts receivable`.
2. Fare clic sul saldo del cliente estero.
3. L'elenco delle transazioni mostra ogni importo nella valuta del cliente e nella valuta di riferimento, e la rivalutazione come riga a sé.

Un saldo in valuta estera pari a zero con un saldo nella valuta di riferimento diverso da zero è normale: quell'importo nella valuta di riferimento è l'utile o la perdita realizzati sulle transazioni regolate.

## Problemi comuni

| Sintomo | Causa probabile |
|---|---|
| Un utile o una perdita enormi | Nessun tasso di cambio per la valuta (quindi è stato usato 1), un tasso inserito al contrario, o un documento salvato con un tasso sbagliato |
| Una fattura pagata per intero mostra ancora un piccolo saldo | Nell'incasso mancava l'importo in valuta, quindi è stato usato il tasso della tabella. Modificare l'incasso e inserire l'importo in valuta estera |
| Il saldo di un conto bancario estero in Manager è diverso da quello della banca | Fare il confronto nella valuta **estera**. Il valore nella valuta di riferimento non corrisponderà mai a nulla di ciò che mostra la banca |
| Compaiono utili su un conto che si riteneva nella valuta di riferimento | Il suo campo `Currency` è impostato. Controllare l'anagrafica |

## Occorre mai registrare una scrittura di rivalutazione?

No. E non registrarne una «per sicurezza»: Manager applicherebbe comunque la propria rivalutazione e l'utile verrebbe conteggiato due volte.
