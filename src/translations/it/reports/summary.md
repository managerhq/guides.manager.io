---
title: "La scheda Sommario"
description: "Come leggere la prima schermata di ogni azienda, impostare il periodo che copre e usarla per individuare i problemi."
sourceHash: "8e867a6b164a"
---
`Summary` è la prima scheda di ogni azienda. Mostra affiancati i due prospetti di bilancio principali, sempre aggiornati:

| A sinistra: `Balance Sheet` | A destra: `Profit and Loss Statement` |
|---|---|
| Che cosa l'azienda possiede e che cosa deve | Quanto ha guadagnato e quanto ha speso |
| `Assets`, `Liabilities`, `Equity` | Ricavi, costi, `Net profit (loss)` |
| Una situazione a una certa data | Un totale relativo a un periodo |

I conti e il loro ordine derivano dal [piano dei conti](/accountants/chart-of-accounts/).

## Come leggerla

Si parte da cinque numeri.

| Voce da guardare | Che cosa indica |
|---|---|
| `Net profit (loss)` | Se nel periodo l'azienda ha guadagnato o perso denaro |
| `Cash & cash equivalents` | Quanto denaro è disponibile |
| `Accounts receivable` | Quanto devono i clienti all'azienda |
| `Accounts payable` | Quanto l'azienda deve ai fornitori |
| Totale di `Equity` | Che cosa resterebbe ai titolari se tutto fosse venduto e ogni debito pagato al valore contabile |

Due controlli per verificare che la contabilità sia in ordine:

- Attivo = Passivo + Patrimonio netto. In Manager questo è sempre vero.
- Non c'è nessuna riga `Suspense`. Se c'è, qualcosa è rimasto incompleto: vedere [Il conto Sospeso](/accountants/suspense/).

Se questi termini sono nuovi, leggere [La contabilità in dieci minuti](/concepts/the-big-picture/).

## Ogni numero è un collegamento

Facendo clic su un saldo qualsiasi si vede da che cosa è composto.

- `Accounts receivable` → l'elenco dei clienti con un saldo → le fatture e i pagamenti di un cliente → il documento.
- Un conto di costo → ogni transazione registrata su quel conto.
- `Retained earnings` → le registrazioni di ricavi e costi che lo compongono.

Il pulsante `Transactions` elenca ogni registrazione dell'azienda.

## Impostare il periodo

Una nuova azienda mostra tutto ciò che è stato inserito fino a quel momento. Per il primo anno va bene. In seguito, però, il lato del conto economico mostrerebbe tutti gli anni sommati, quindi occorre impostare un periodo.

1. Nella scheda `Summary` fare clic su `Edit`, accanto al titolo.
2. Spuntare `Show balances for specified period`.
3. Inserire in `From` il primo giorno dell'esercizio in corso.
4. Lasciare `To` sulla data di oggi oppure scegliere una data. Con la data di oggi la schermata è sempre aggiornata e le transazioni con data futura restano escluse finché non arriva il loro giorno.
5. Fare clic su `Update`.

Lo stato patrimoniale viene quindi mostrato alla data indicata in `To`, mentre il conto economico copre il periodo compreso tra le date indicate in `From` e `To`.

All'inizio di ogni esercizio basta tornare qui e spostare in avanti la data in `From`. Per iniziare un nuovo anno in Manager non serve altro: vedere [Fine dell'esercizio](/accountants/year-end/).

::: tip Si proviene da un altro sistema?
Se sono state inserite vecchie fatture non pagate con data anteriore alla data di inizio, impostare subito il periodo. Altrimenti i ricavi di quelle vecchie fatture rientrano nell'utile mostrato.
:::

## Altre opzioni del modulo di modifica

| Opzione | Che cosa fa |
|---|---|
| `Show balances on cash basis` | Esclude le fatture non pagate, così ricavi e costi contano nel momento in cui vengono pagati. Vale solo per la visualizzazione. Vedere [L'utile non è la cassa](/concepts/profit-vs-cash/) |
| `Show account codes` | Mostra il codice di ogni conto accanto al nome |
| `Exclude zero balances` | Nasconde i conti che non contengono nulla |
| `Groups to collapse` | Mostra ciascuno dei gruppi scelti su una sola riga, per una schermata più corta |

## Utili non distribuiti e utile netto

La voce `Retained earnings` a sinistra comprende già la voce `Net profit (loss)` mostrata a destra. L'utile appartiene ai titolari, quindi fa parte del patrimonio netto dal momento stesso in cui viene realizzato. In Manager non esiste un passaggio che lo «trasferisca» a fine anno.

## Il Sommario non è un rendiconto da inviare

È una schermata di lavoro. Per un prospetto da stampare, inviare per email o consegnare a una banca, usare la scheda `Reports`: vedere [Prospetti di bilancio](/reports/financial-statements/).

## Nascondere le cifre

Due piccole icone nella parte alta dell'area di lavoro tornano utili quando qualcuno guarda da dietro le spalle o si condivide lo schermo: una comprime l'elenco delle schede, l'altra nasconde le cifre contabili.
