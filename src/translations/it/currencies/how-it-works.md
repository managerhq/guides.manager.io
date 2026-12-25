---
title: "Come funziona la gestione multivaluta"
description: "I concetti alla base delle valute estere in Manager, con una fattura in euro su cui fare esperimenti."
sourceHash: "e65e509fb28f"
---
Chi opera sempre e soltanto in una valuta può saltare questa sezione. Chi ha un conto bancario in un'altra valuta, o clienti o fornitori che fatturano e pagano in un'altra valuta, prosegua nella lettura.

## Tre concetti

### 1. Una sola valuta di riferimento

La contabilità è tenuta in una sola valuta, la **valuta di riferimento**. Tutti i rendiconti sono in questa valuta. Ogni importo in un'altra valuta viene convertito nella valuta di riferimento ai fini contabili.

### 2. Saldi che vivono in una valuta estera

Alcune cose hanno un saldo che è realmente in un'altra valuta: un conto bancario in euro contiene euro, e un cliente a cui si fattura in euro deve euro. Manager conserva affiancati l'**importo in valuta estera** e il suo **valore nella valuta di riferimento**.

Possono essere in valuta estera:

- i conti bancari e in contanti
- i clienti
- i fornitori
- i dipendenti
- i conti speciali

Tutto il resto è sempre nella valuta di riferimento: i conti di ricavo e di costo, l'inventario, le immobilizzazioni, i conti capitale e gli altri conti dello stato patrimoniale.

### 3. I tassi di cambio variano, quindi variano i valori

Un euro di credito vale ogni giorno un numero diverso di dollari. Quindi:

- Quando avviene una transazione, questa viene convertita al **tasso di quel giorno** e il suo valore nella valuta di riferimento resta fissato.
- Quando si consulta un rendiconto, ogni saldo in valuta estera ancora aperto è mostrato all'**ultimo tasso con data uguale o anteriore a quella del rendiconto**.
- La differenza è un **utile o una perdita su cambi**.

Manager esegue questa rivalutazione da solo, ogni volta che si apre un rendiconto. Non va mai registrata a mano.

## Provare

La contabilità è in dollari statunitensi. Si fattura a un cliente 1,000 euro. L'esempio parte con due tassi di cambio: quello del giorno della fattura e quello del giorno del pagamento. Provare a spostarli.

Usare poi il pulsante «+ Aggiungi» in alto nell'esempio per aggiungere un rendiconto di fine mese tra le due date e, dopo, una fattura che resta non pagata.

<div data-widget="currency"></div>

Cose da provare:

- Impostare i due tassi uguali. Nessun utile e nessuna perdita.
- Alzare il tasso del pagamento. Gli euro si trasformano in più dollari di quelli registrati come vendite: un utile.
- Dopo aver aggiunto il rendiconto di fine mese, alzare il tasso di fine gennaio. Il credito vale più dollari: a gennaio compare un utile, anche se non è stato pagato nulla. È un utile **non realizzato**.
- Cambiare di nuovo il tasso del pagamento. Quando il cliente paga, l'utile è fissato da ciò che è effettivamente arrivato. È un utile **realizzato**.
- Dopo aver aggiunto la fattura non pagata, togliere la spunta da `The customer pays in February`. Il credito resta aperto e continua a essere rivalutato.

## Lo stesso esempio in cifre

| Data | Evento | Tasso (1 EUR =) | In contabilità |
|---|---|--:|---|
| 10 gen | Fattura di 1,000 EUR | 1.10 USD | Credito e vendite per 1,100 USD |
| 31 gen | Fine mese | 1.12 USD | Credito mostrato a 1,120 USD. Utile di gennaio: 20 |
| 15 feb | Il cliente paga; la banca converte in 1,150 USD | 1.15 USD | Banca in aumento di 1,150 USD. Credito estinto. Utile di febbraio: 30 |

Utile totale: 50, cioè 1,150 ricevuti meno 1,100 registrati come vendite.

## Chi stabilisce la valuta di un documento

Nella maggior parte dei documenti la valuta non si sceglie. Dipende dal soggetto o dall'elemento a cui il documento si riferisce.

| Documento | La sua valuta è quella |
|---|---|
| Preventivo, ordine e fattura di vendita; nota di credito | Del cliente |
| Preventivo, ordine e fattura d'acquisto; nota di addebito | Del fornitore |
| Incasso, pagamento | Del conto bancario o in contanti |
| Busta paga | Del dipendente |
| Scrittura contabile, nota spese | La si sceglie nel modulo |

Quindi, per fatturare a qualcuno in euro, occorre impostarlo come cliente in euro.

## Dove vanno gli utili e le perdite

In un unico conto del conto economico: `Foreign exchange gains (losses)`. Manager lo aggiunge quando viene creata la prima valuta estera.

## Che cosa occorre fare

1. Impostare la valuta di riferimento e aggiungere le valute estere. Vedere [Configurare le valute](/currencies/setup/).
2. Inserire regolarmente i tassi di cambio: almeno a ogni fine mese e a fine anno.
3. Indicare la valuta nei conti bancari, nei clienti e nei fornitori.
4. Inserire le transazioni come di consueto. Vedere [Transazioni in valuta estera](/currencies/transactions/).

Come interpretare le cifre di utili e perdite è spiegato in [Utili e perdite su cambi](/currencies/gains-and-losses/).
