---
title: "Ritenuta d'acconto"
description: "Quando i clienti devono trattenere una parte di quanto devono e versarla allo Stato, o quando occorre fare lo stesso con i fornitori."
sourceHash: "342a3184fd9f"
---
In alcuni Paesi chi paga una fattura deve trattenerne una percentuale e versarla all'autorità fiscale per conto del fornitore. Il fornitore incassa meno denaro e riceve una certificazione per far valere l'imposta come credito.

È una cosa diversa dall'imposta sulle vendite, dall'IVA o dalla GST, che si gestiscono con i [codici di tassazione](/tax/tax-codes/). Se nel proprio Paese la ritenuta d'acconto non esiste, saltare questa pagina.

È diversa anche dall'imposta trattenuta sulla retribuzione dei dipendenti, che è una trattenuta sulla [busta paga](/payroll/payslips/).

Manager gestisce entrambe le direzioni.

| Direzione | Chi trattiene | Impostazione |
|---|---|---|
| A credito | I clienti trattengono da quanto pagano all'azienda | `Withholding tax receivable` |
| A debito | L'azienda trattiene da quanto paga ai fornitori | `Withholding tax payable` |

## Attivazione

Andare in `Settings` → `Withholding tax` e selezionare una delle due opzioni o entrambe. Ciascuna aggiunge il proprio conto dello stato patrimoniale e una casella di controllo `Withholding tax` sulle fatture.

La ritenuta d'acconto si registra solo sulle fatture. Un incasso o un pagamento non ha questa casella di controllo, quindi una vendita soggetta a ritenuta va inserita come fattura di vendita, anche se viene pagata subito.

## Quando sono i clienti a trattenere

### Sulla fattura

Su una fattura di vendita selezionare `Withholding tax` e inserire un valore percentuale in `Rate`, oppure un valore in `Amount`.

Il valore in `Rate` si applica al totale della fattura, comprese l'eventuale imposta sulle vendite, IVA o GST. Se la regola è diversa, per esempio una percentuale dell'importo prima dell'imposta, o aliquote diverse per righe diverse, calcolare la cifra in proprio e inserirla in `Amount`.

Il totale della fattura non cambia. La parte trattenuta viene tolta da quanto il cliente deve e spostata in un saldo separato, anch'esso per cliente: `Withholding tax receivable`.

::: example
Fattura di 1,000. Il cliente deve trattenere il 10%.

| Conto | Dare | Avere |
|---|--:|--:|
| Crediti vs. Clienti (cliente) | 900.00 | |
| Imposta ritenuta a ricevere (cliente) | 100.00 | |
| Vendite | | 1,000.00 |

Il cliente paga 900 e la fattura risulta interamente saldata.
:::

La scheda `Customers` ha una colonna `Withholding tax receivable`, che mostra quanto ogni cliente ha trattenuto e non ha ancora certificato.

Una [nota di credito](/sales/credit-notes/) ha la stessa casella di controllo `Withholding tax`. Usarla quando si storna una fattura su cui è stata trattenuta un'imposta, in modo che si riduca anche l'importo trattenuto.

### Quando arriva la certificazione

Il cliente consegna una certificazione che attesta il versamento dei 100 all'autorità fiscale.

Il modo più rapido parte dalla scheda `Customers`: fare clic sull'importo del cliente nella colonna `Withholding tax receivable`, poi su `New Receipt`. Il cliente è già compilato. Inserire `Date`, `Amount` e una `Description`, come il numero della certificazione.

In alternativa, attivare la scheda `Withholding Tax Receipts` con `Customize` e fare clic su `New Withholding Tax Receipt`. La scheda elenca tutte le certificazioni registrate.

| Conto | Dare | Avere |
|---|--:|--:|
| Ritenuta d'acconto | 100.00 | |
| Imposta ritenuta a ricevere (cliente) | | 100.00 |

`Withholding tax` è un'attività: imposta già versata per conto dell'azienda, che si può portare in diminuzione delle proprie imposte da pagare. Il conto compare dopo aver registrato la prima ricevuta di ritenuta d'acconto.

### Quando il credito viene usato nella dichiarazione fiscale

Il credito si fa valere nella dichiarazione fiscale, non in Manager. In seguito, azzerare l'importo fatto valere con una [scrittura contabile](/accountants/journal-entries/) che registra in avere `Withholding tax`. Che cosa registrare in dare dipende da quale imposta è stata pagata:

| L'imposta è | Dare |
|---|---|
| Un'imposta dell'azienda, come l'imposta sul reddito delle società | Il conto di costo per imposte o il conto di debito tributario che essa riduce |
| L'imposta personale sul reddito del titolare, come per una ditta individuale o una società di persone | Il conto capitale del titolare, come prelievi |

| Conto | Dare | Avere |
|---|--:|--:|
| Imposte sul reddito | 100.00 | |
| Ritenuta d'acconto | | 100.00 |

Il commercialista saprà indicare quale dei due casi si applica.

## Quando è l'azienda a trattenere dai fornitori

### Sulla fattura d'acquisto

Inserire la fattura d'acquisto per il suo costo intero, con i conti e i codici di tassazione abituali. Selezionare poi `Withholding tax` e inserire l'aliquota o l'importo. La ritenuta non è un costo dell'azienda: il costo resta all'importo intero e diminuisce soltanto quanto è dovuto al fornitore.

::: example
Fattura di un fornitore di 2,000. Occorre trattenere il 5%.

| Conto | Dare | Avere |
|---|--:|--:|
| Consulenze | 2,000.00 | |
| Debiti vs. Fornitori (fornitore) | | 1,900.00 |
| Ritenuta d'acconto da pagare (fornitore) | | 100.00 |

Al fornitore si pagano 1,900.
:::

La scheda `Suppliers` ha una colonna `Withholding tax payable`.

### Versamento all'autorità fiscale

Nella scheda `Suppliers`, fare clic sull'importo del fornitore nella colonna `Withholding tax payable`, poi su `New Payment`. Il pagamento si apre con una riga per `Withholding tax payable`, in cui il fornitore e l'importo dovuto sono già compilati. Scegliere il conto bancario e salvare.

Si può partire anche da `Payments`: sulla riga scegliere il conto `Withholding tax payable`, poi il fornitore.

| Conto | Dare | Avere |
|---|--:|--:|
| Ritenuta d'acconto da pagare (fornitore) | 100.00 | |
| Disponibilità Liquide in Cassa | | 100.00 |

Questo non modifica quanto è dovuto al fornitore. I restanti 1,900 gli vanno pagati come di consueto.

Se occorre consegnare ai fornitori una certificazione, o elencarli in una dichiarazione, la schermata che si apre da ogni importo della colonna `Withholding tax payable` elenca tutti gli importi trattenuti e versati per quel fornitore.

## Aspetti da verificare nel proprio Paese

Le aliquote, i pagamenti soggetti a ritenuta, l'applicazione della percentuale prima o dopo l'imposta sulle vendite e l'aspetto delle certificazioni dipendono tutti dal Paese. Rivolgersi al proprio commercialista o all'autorità fiscale, e inserire un valore in `Amount` anziché in `Rate` quando il calcolo non è una semplice percentuale della fattura.
