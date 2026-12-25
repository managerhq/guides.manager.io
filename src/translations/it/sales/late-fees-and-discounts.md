---
title: "Interessi di mora e sconti per pagamento anticipato"
description: "Addebitare un importo ai clienti che pagano in ritardo e premiare quelli che pagano in anticipo."
sourceHash: "6f0ed76f5a3a"
---
## Interessi di mora

Gli interessi di mora sono un addebito aggiuntivo su una fattura scaduta. In Manager ogni addebito è un piccolo documento a sé, che si aggiunge a quanto deve il cliente per quella fattura.

### Impostarli

1. Attivare la scheda `Late Payment Fees` con `Customize`.
2. Su ogni fattura che deve maturare interessi, spuntare `Late payment fees` e inserire la percentuale mensile. Per averli su ogni nuova fattura, impostarli in `Form Defaults` per le fatture di vendita.

### Addebitare gli interessi

Manager non aggiunge interessi di nascosto. Calcola quali sono maturati e chiede conferma.

1. Aprire la scheda `Late Payment Fees`. Se ci sono interessi maturati, Manager mostra un avviso con il numero di quelli in sospeso.
2. Aprire l'elenco di quelli in sospeso. Ogni riga è una fattura scaduta con l'addebito calcolato da Manager.
3. Spuntare quelli da addebitare e fare clic su `New Late Payment Fee`.

Come viene calcolato l'addebito:

- Il primo addebito matura il giorno successivo alla scadenza della fattura.
- Ogni addebito successivo matura un mese dopo il precedente.
- L'importo è quello ancora dovuto sulla fattura in quel momento, moltiplicato per la percentuale mensile.

::: example Gli interessi si capitalizzano
Una fattura di 100.00 prevede l'1.5% al mese. Il giorno dopo la scadenza Manager propone un addebito di 1.50 e l'importo dovuto diventa 101.50. Un mese dopo la fattura non è ancora pagata, quindi l'addebito successivo è l'1.5% di 101.50, cioè 1.52. Ogni addebito è calcolato su quanto è dovuto, compresi gli addebiti precedenti.
:::

Dettagli utili da conoscere:

- **Un addebito per fattura alla volta.** Se una fattura è in ritardo di diversi mesi, l'elenco di quelli in sospeso mostra solo il suo prossimo addebito. Una volta creato, l'elenco mostra quello seguente. Ripetere finché non resta nulla in sospeso. È necessario perché ogni addebito dipende da quello precedente.
- **Mesi corti.** «Un mese dopo» segue il calendario. A un addebito datato 31 ottobre segue il 30 novembre, poi il 30 dicembre.
- **Il conteggio parte dall'ultimo addebito sulla fattura**, compreso uno inserito a mano. Un addebito manuale con la data di oggi sposta il successivo addebito automatico a un mese da oggi.
- **Una fattura pagata non matura più nulla.** Gli interessi si fermano quando l'importo dovuto arriva a zero.
- Una fattura contrassegnata come `Closed invoice` non genera più interessi.

::: tip Accordarsi per un importo inferiore
Se si concorda un addebito più basso pur di far pagare una vecchia fattura, eliminare gli addebiti già registrati nella scheda `Late Payment Fees`, inserire a mano l'importo concordato come unico addebito e togliere la spunta da `Late payment fees` sulla fattura, così non ne vengono proposti altri.
:::

Un addebito si può anche inserire a mano: `New Late Payment Fee`, poi `Date`, `Customer`, `Sales Invoice` e `Amount`.

### Che cosa fa

| Conto | Dare | Avere |
|---|--:|--:|
| Crediti vs. Clienti (il cliente, su quella fattura) | 15.00 | |
| Interessi di mora (ricavi) | | 15.00 |

L'importo dovuto sulla fattura aumenta dell'addebito. Il conto di ricavo `Late payment fees` viene aggiunto al piano dei conti da Manager. Si può rinominarlo o spostarlo in un altro gruppo in `Settings` → `Chart of Accounts`.

## Sconti per pagamento anticipato

Uno sconto per pagamento anticipato è un'offerta: chi paga entro un certo numero di giorni paga di meno.

### Offrirlo

Sulla fattura, spuntare `Early payment discount`. Inserire lo sconto come percentuale o come importo, e il numero di giorni in `If paid within`.

L'offerta viene stampata sulla fattura. In contabilità per ora non cambia nulla, perché non si sa se il cliente ne approfitterà.

I giorni si contano dalla data di emissione della fattura. La percentuale si calcola sul totale della fattura, imposta compresa.

Non è la stessa cosa della colonna `Discount` sulle righe. Uno sconto di riga abbassa il prezzo per tutti, subito. Uno sconto per pagamento anticipato è condizionato e riguarda l'intera fattura.

### Quando il cliente ne approfitta

Il cliente paga in tempo l'importo ridotto. Registrare l'incasso per quanto effettivamente ricevuto.

Sulla fattura resta ora un piccolo importo dovuto: lo sconto. Manager rileva che la fattura è stata pagata entro il periodo dello sconto e la elenca come sconto in sospeso nella scheda `Credit Notes`. Aprire l'elenco di quelli in sospeso, spuntare la fattura e fare clic su `New Credit Note`. La nota di credito azzera l'importo residuo e riduce i ricavi dello sconto.

Per averne diritto, il cliente deve aver pagato tutto tranne lo sconto entro il termine. Un pagamento parziale inferiore non dà diritto allo sconto.

::: example
Una fattura di 300.00 più il 10% di imposta ha un totale di 330.00 e offre il 5% se pagata entro 10 giorni. Lo sconto è 16.50.

Il cliente paga 313.50 l'ottavo giorno. Si registra un incasso di 313.50 a fronte della fattura, che lascia 16.50 ancora dovuti. Manager elenca la fattura come sconto in sospeso. `New Credit Note` crea questa registrazione:

| Conto | Dare | Avere |
|---|--:|--:|
| Vendite | 15.00 | |
| Imposte Dovute | 1.50 | |
| Crediti vs. Clienti (il cliente, su quella fattura) | | 16.50 |

La fattura ha ora lo stato `Paid in full`.
:::

La nota di credito porta la data del giorno in cui viene creata. Usa gli stessi conti e gli stessi codici di tassazione delle righe della fattura e ripartisce lo sconto fra di esse in proporzione, così diminuiscono sia i ricavi sia l'imposta.

::: warning L'imposta sullo sconto
Nella maggior parte dei paesi uno sconto per pagamento anticipato riduce l'imponibile, ed è ciò che fa la nota di credito. In alcuni l'imposta resta dovuta sul prezzo pieno. In questo caso modificare la nota di credito e togliere il codice di tassazione dalle sue righe, così l'intero sconto va a ridurre i ricavi. Chiedere al proprio commercialista quale regola si applica.
:::

### Quando il cliente paga in ritardo

Deve l'intero importo. Se ha comunque pagato l'importo ridotto, la fattura resta in parte non pagata. Sollecitare la differenza oppure emettere a mano una nota di credito per quell'importo.
