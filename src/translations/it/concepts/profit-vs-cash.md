---
title: "L'utile non è la cassa"
description: "Perché un'azienda in utile può restare senza denaro, che cosa significano principio di competenza e principio di cassa, e come Manager permette di vedere entrambi."
sourceHash: "eaab2c916b02"
---
Chi ha appena avviato un'azienda guarda spesso il saldo bancario per giudicare come sta andando. Per questo scopo è il numero sbagliato. Un'azienda può essere in utile e a corto di liquidità, oppure in perdita con un saldo bancario in buona salute.

## Perché i due valori sono diversi

Quattro cose muovono la cassa senza toccare l'utile, oppure l'utile senza toccare la cassa:

| Fatto | Cassa | Utile |
|---|---|---|
| Si fattura a un cliente che paga il mese successivo | Ancora nessuna variazione | Sale subito |
| Un fornitore emette una fattura che si paga il mese successivo | Ancora nessuna variazione | Scende subito |
| Si acquistano attrezzature o merci | Scende subito | Ancora nessuna variazione (diventa un costo più tardi, come ammortamento o quando la merce viene venduta) |
| Si riceve un prestito, si rimborsa un prestito, oppure il titolare versa o preleva denaro | Cambia | Non cambia mai |

## Due modi di contare

Il **principio di competenza** conta i ricavi quando vengono realizzati (la data della fattura) e i costi quando vengono sostenuti (la data della fattura del fornitore). È così che i contabili misurano l'andamento, ed è così che Manager tiene la contabilità.

Il **principio di cassa** conta i ricavi quando il denaro arriva e i costi quando il denaro esce. Alcune autorità fiscali consentono alle piccole aziende di dichiarare in questo modo.

L'esempio qui sotto è la stessa azienda contata in entrambi i modi. Parte con una sola fattura: cambiare il mese in cui viene emessa e il mese in cui viene pagata. Poi usare il pulsante «+ Aggiungi» nella parte superiore per aggiungere i pagamenti parziali e, dopo ancora, una fattura di un fornitore e l'affitto.

<div data-widget="cash-accrual"></div>

## Lo stesso esempio in una tabella

A un cliente viene emessa una fattura di 4,000 a gennaio; ne paga metà a febbraio e il resto a marzo. Una fattura di un fornitore di 1,500 è datata gennaio e viene pagata a febbraio. L'affitto è di 500 al mese.

| Mese | Competenza: ricavi | Competenza: costi | Competenza: utile | Cassa: ricavi | Cassa: costi | Cassa: utile |
|---|--:|--:|--:|--:|--:|--:|
| Gennaio | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Febbraio | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Marzo | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Aprile | 0 | 500 | (500) | 0 | 500 | (500) |
| **Totale** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

I totali coincidono. Cambia soltanto la distribuzione nel tempo.

## In Manager si sceglie per ogni rendiconto

A Manager non si dice mai «questa azienda segue il principio di cassa». Le fatture si inseriscono sempre alla data in cui sono state emesse e gli incassi alla data in cui il denaro è arrivato. Poi, in ogni rendiconto, si sceglie un valore per `Accounting method`: `Accrual basis` oppure `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` e i rendiconti fiscali hanno tutti questa opzione.
- La scheda `Summary` ha una casella di controllo, `Show balances on cash basis`, nel modulo che si apre con `Edit`.

Con il principio di cassa Manager conta ogni fattura in proporzione a quanto ne è stato pagato. Una fattura pagata a metà mostra metà del suo ricavo e metà della sua imposta. Le fatture non pagate escono da `Accounts receivable` e da `Accounts payable`.

::: tip Quale usare?
Per gestire l'azienda usare il principio di competenza: dice se si sta davvero guadagnando. Usare il principio di cassa solo dove lo richiedono le norme fiscali. In caso di dubbio su quale si applichi, chiedere al commercialista o all'autorità fiscale.
:::

## Tenere d'occhio la cassa

Per vedere dove è finito il denaro, usare questi strumenti:

- La scheda `Bank and Cash Accounts` mostra il saldo di ogni conto.
- Il rendiconto `Cash Flow Statement` spiega la variazione della cassa in un periodo, suddivisa in attività operative, di investimento e di finanziamento.
- Il rendiconto `Aged Receivables` mostra chi deve denaro all'azienda e da quanto tempo. Le fatture non incassate sono utile che non si può ancora spendere.

Maggiori dettagli in [Prospetti di bilancio](/reports/financial-statements/).
