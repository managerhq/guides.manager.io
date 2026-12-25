---
title: "Imposte sulle transazioni"
description: "Applicare un codice di tassazione a una riga, importi comprensivi e al netto dell'imposta, e dove la casella di controllo cambia da un documento all'altro."
sourceHash: "faf4d62d41a2"
---
Quando esiste almeno un [codice di tassazione](/tax/tax-codes/), sulle righe delle transazioni compare la colonna `Tax Code`. Scegliendo un codice su una riga, Manager calcola l'imposta per quella riga.

## Imposta compresa o esclusa

Un prezzo può essere indicato **prima** dell'imposta («100 più imposta») oppure **comprensivo** d'imposta («110 imposta compresa»). Occorre dire a Manager quale dei due tipi di importo si sta digitando.

<div data-widget="tax"></div>

Il calcolo, per un importo di 110 al 10%:

| Si digita | Significato | Imposta | Netto | Totale |
|---|---|--:|--:|--:|
| 110, imposta esclusa | 110 prima dell'imposta | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, imposta compresa | 110 comprensivo d'imposta | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

L'imposta è calcolata e arrotondata su ogni riga.

## La casella di controllo cambia da un documento all'altro

È un punto che trae spesso in inganno.

| Documento | Gli importi sono considerati | Per cambiare, selezionare |
|---|---|---|
| Preventivi di vendita, ordini e fatture; note di credito | Imposta **esclusa** | `Amounts are tax inclusive` |
| Preventivi d'acquisto, ordini e fatture; note di addebito | Imposta **esclusa** | `Amounts are tax inclusive` |
| Note spese | Imposta **esclusa** | `Amounts are tax inclusive` |
| Incassi e pagamenti | Imposta **compresa** | `Amounts are tax exclusive` |
| Scritture contabili | Imposta **compresa**, sempre | – |

Il motivo: una fattura si costruisce di solito a partire dai prezzi prima dell'imposta. Un incasso o un pagamento parte dall'importo effettivamente movimentato in banca, che comprende l'imposta.

Se si lavora sempre nello stesso modo, impostare la casella di controllo in `Form Defaults` per quella scheda.

::: warning I prezzi degli articoli non vengono convertiti
Un prezzo di vendita o d'acquisto salvato su un articolo di inventario o non inventariato viene inserito così com'è. Selezionare o deselezionare la casella di controllo non lo ricalcola. Decidere se i prezzi degli articoli comprendono l'imposta e impostare la casella di conseguenza.
:::

## Che cosa viene registrato

L'importo netto va al conto indicato sulla riga. L'imposta va al conto del codice di tassazione, di norma `Tax payable`.

Una vendita di 100 più imposta al 10%:

| Conto | Dare | Avere |
|---|--:|--:|
| Crediti vs. Clienti | 110.00 | |
| Vendite | | 100.00 |
| Imposte Dovute | | 10.00 |

Un acquisto di 100 più imposta al 10%:

| Conto | Dare | Avere |
|---|--:|--:|
| Riparazioni | 100.00 | |
| Imposte Dovute | 10.00 | |
| Debiti vs. Fornitori | | 110.00 |

Dopo entrambe le operazioni, `Tax payable` è a zero: sono stati riscossi 10 e pagati 10.

## Righe su cui non usare un codice di tassazione

- **Pagamento di una fattura.** Una riga di incasso o di pagamento su `Accounts receivable` o `Accounts payable` non ha codice di tassazione. L'imposta è già stata trattata sulla fattura.
- **Denaro che non è una vendita né un acquisto:** trasferimenti, prestiti, denaro del titolare, retribuzioni.
- **Versamento all'autorità fiscale.** È un pagamento su `Tax payable` senza codice di tassazione.
- **Acquisti per i quali l'imposta non è detraibile.** Inserire l'importo intero senza codice di tassazione, così l'imposta diventa parte del costo.

## Spese in parte private

Quando una parte di un acquisto è destinata all'uso privato del titolare, di solito l'imposta su quella parte non è detraibile. Suddividere l'acquisto in due righe: la quota aziendale con il codice di tassazione, e la quota privata, imposta compresa, senza codice di tassazione e addebitata al titolare.

::: example Carburante per 110, compresa imposta al 10%, per metà a uso privato
Inserito su un pagamento, dove gli importi comprendono l'imposta:

| Riga | Conto | Importo | Codice di tassazione |
|---|---|--:|---|
| Quota aziendale | Spese per autoveicoli | 55.00 | GST 10% |
| Quota privata | Il conto capitale del titolare, come prelievi | 55.00 | Nessuno |

| Conto | Dare | Avere |
|---|--:|--:|
| Spese per autoveicoli | 50.00 | |
| Imposte Dovute | 5.00 | |
| Conti capitale (titolare) | 55.00 | |
| Disponibilità Liquide in Cassa | | 110.00 |

Dei 10 di imposta ne vengono detratti solo 5, e i rendiconti fiscali mostrano un acquisto di 50.
:::

La stessa suddivisione vale per una fattura d'acquisto o per una nota spese. Chiedere al proprio commercialista quale quota è ammessa.

## Imposte sulle scritture contabili

Se una riga di una scrittura contabile deve comparire nei rendiconti fiscali, assegnarle un codice di tassazione. L'importo è considerato comprensivo d'imposta e Manager scorpora l'imposta. Usare `For tax purposes, this is` per indicare se vale come vendita o come acquisto.

## Aliquote diverse su un solo documento

Ogni riga ha il proprio codice di tassazione, quindi una stessa fattura può riunire righe ad aliquota ordinaria, ridotta e zero.

## La colonna dell'imposta sui documenti stampati

Selezionare `Show tax amount column` su un documento per stampare l'imposta di ogni riga. I totali per ogni codice di tassazione sono stampati in fondo.

## Imposta secondo il principio di cassa

Se l'imposta si dichiara al momento dell'incasso e non a quello della fatturazione, tutto si inserisce comunque nello stesso modo. Scegliere `Cash basis` come `Accounting method` nei rendiconti fiscali. Vedere [Rendiconti fiscali](/tax/tax-reports/).
