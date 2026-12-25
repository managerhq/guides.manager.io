---
title: "Configurare le valute"
description: "Come impostare la valuta di riferimento, aggiungere le valute estere e inserire i tassi di cambio."
sourceHash: "679d68fe80f9"
---
Le impostazioni delle valute si trovano in `Settings` → `Currencies`. Ci sono tre parti: `Base Currency`, `Foreign Currencies` ed `Exchange Rates`.

## Valuta di riferimento

È la valuta in cui sono tenuti la contabilità e i rendiconti. Di solito è la valuta del Paese in cui si opera e si pagano le imposte.

Aprire `Base Currency` e compilare:

| Campo | Esempio |
|---|---|
| `Code` | USD |
| `Name` | Dollaro statunitense |
| Simbolo prima dell'importo | $ |
| Simbolo dopo l'importo | (vuoto) |
| Posti decimali | 2 |

::: warning Impostarla una volta sola
Scegliere la valuta di riferimento prima di inserire transazioni e non cambiarla in seguito. Modificare più tardi il codice o i posti decimali non converte alcun importo.
:::

## Valute estere

Aprire `Foreign Currencies` e fare clic su `New Foreign Currency` per ogni valuta in cui si opera. I campi sono gli stessi della valuta di riferimento.

Contrassegnare una valuta come `Inactive` quando non la si usa più.

L'aggiunta della prima valuta estera crea il conto `Foreign exchange gains (losses)` e fa comparire i campi della valuta nei conti bancari, nei clienti, nei fornitori, nei dipendenti e nei conti speciali.

## Tassi di cambio

Aprire `Exchange Rates` e fare clic su `New Exchange Rate`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | La data a partire dalla quale vale il tasso |
| `Currency` | La valuta estera |
| `Exchange rate` | Quante unità della valuta di riferimento vale un'unità della valuta estera |

Nel modulo si legge, per esempio, `1 EUR = [ ] USD`. Se si dispone del tasso espresso al contrario, usare il pulsante accanto al campo per invertirlo, in modo che si legga `1 USD = [ ] EUR`.

### Come vengono usati i tassi

- Un tasso vale **dalla propria data fino al tasso successivo** inserito per quella valuta. Non serve un tasso per ogni giorno.
- Quando a un documento serve un tasso, Manager prende il più recente con data uguale o anteriore a quella del documento.
- Quando un rendiconto valuta un saldo in valuta estera, prende il più recente con data uguale o anteriore a quella del rendiconto.

### Con quale frequenza inserire i tassi

| Situazione | Inserire i tassi |
|---|---|
| Poche transazioni in valuta estera all'anno | Alla data di ogni transazione e a fine anno |
| Scambi regolari con l'estero | Almeno una volta al mese, a fine mese |
| Saldi bancari in valuta estera rilevanti per i risultati | Ogni volta che si producono rendiconti |

Inserire sempre un tasso per la **data di fine anno**, così lo stato patrimoniale valuta i saldi in valuta estera al tasso di chiusura.

::: warning Un tasso mancante vale 1
Se Manager non trova alcun tasso per una valuta, usa 1: un euro viene contato come un dollaro. Nessun avviso lo segnala. Se un saldo in valuta estera appare del tutto sbagliato, verificare che la valuta abbia dei tassi di cambio.
:::

### Recuperare i tassi

Andare in `Settings` → `Web Services` e abilitare il servizio dei tassi di cambio. Accanto ai campi del tasso di cambio compare allora un pulsante di aggiornamento, che recupera il tasso per quella data.

### Controllare i tassi nei documenti

Ogni documento conserva il tasso con cui è stato salvato. L'elenco `Exchange Rates` ha una colonna `Transactions` che mostra quante transazioni ricadono nel periodo di ciascun tasso. Fare clic su di essa per confrontare il tasso di ogni transazione con il tasso della tabella, e per aggiornarli in blocco se i tassi sono stati inseriti in ritardo.

## Indicare chi e che cosa è in valuta estera

In ciascuno di questi elementi, scegliere la valuta nel campo `Currency`:

- [Conti bancari e in contanti](/banking/bank-accounts/)
- [Clienti](/sales/customers/)
- [Fornitori](/purchases/suppliers/)
- [Dipendenti](/payroll/employees/)
- [Conti speciali](/assets/special-accounts/)

Lasciarlo vuoto per la valuta di riferimento.

::: warning Scegliere la valuta prima della prima transazione
Impostare la valuta di un cliente, di un fornitore o di un conto bancario al momento della creazione. Cambiarla in seguito reinterpreta ogni importo esistente di quell'anagrafica come se fosse nella nuova valuta.
:::

Un cliente a cui si fattura in due valute richiede due anagrafiche cliente, una per valuta.

## Saldi iniziali

Se si parte con saldi in valuta estera, inserire il tasso di ogni valuta in `Settings` → `Starting Balances` → `Exchange Rates`. Questo tasso converte i saldi iniziali in valuta estera ed è quello usato finché non se ne inserisce uno con una data. Vedere [Saldi iniziali](/accountants/starting-balances/).
