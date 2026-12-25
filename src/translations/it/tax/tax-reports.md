---
title: "Rendiconti fiscali e versamento delle imposte"
description: "Ottenere i dati per la dichiarazione fiscale, verificarli e registrare il versamento all'autorità fiscale."
navTitle: "Rendiconti fiscali"
sourceHash: "b35b156167b0"
---
Alla fine di ogni periodo d'imposta servono due cose: i dati da riportare nella dichiarazione e la registrazione del versamento o del rimborso.

## I rendiconti

Si trovano nella scheda `Reports`, sotto l'intestazione `Tax Codes`, una volta creato un codice di tassazione.

| Rendiconto | Che cosa mostra | A che cosa serve |
|---|---|---|
| `Tax Summary` | Per ogni codice di tassazione: imposta riscossa sulle vendite, imposta pagata sugli acquisti e importo netto | I dati principali per la dichiarazione |
| `Tax Audit` | Per ogni codice di tassazione: vendite e acquisti netti e la relativa imposta, con il dettaglio fino a ogni singola transazione | Verificare i dati e rispondere alle domande che li riguardano |
| `Tax Totals` | Per ogni codice di tassazione e componente: totale prima dell'imposta, imposta, totale comprensivo d'imposta | Dichiarazioni che chiedono il volume d'affari imponibile |
| `Tax Transactions` | Ogni riga con imposta del periodo | Un elenco completo, da controllare o da esportare |
| `Tax Reconciliation` | I conti delle imposte: saldo d'apertura, imposta generata dai codici di tassazione, versamenti e rimborsi, saldo finale | Dimostrare che lo stato patrimoniale concorda con le dichiarazioni |
| `Taxable Sales per Customer` | Vendite imponibili raggruppate per cliente | Dichiarazioni che elencano i clienti |
| `Taxable Purchases per Supplier` | Acquisti imponibili raggruppati per fornitore | Dichiarazioni che elencano i fornitori |

## Creare un rendiconto

1. Fare clic sul nome del rendiconto, poi su `New Report`.
2. Inserire il periodo in `From` e `To`.
3. Scegliere un valore per `Accounting method`:
   - `Accrual basis`: l'imposta conta alla data della fattura.
   - `Cash basis`: l'imposta conta quando la fattura viene pagata, in proporzione a quanto è stato pagato.
4. Fare clic su `Create`.

I rendiconti vengono salvati. Nel periodo successivo, aprire il rendiconto del periodo precedente, fare clic su `Clone` e cambiare le date.

## Controlli prima della presentazione

1. **Azzerare il conto `Suspense`** e classificare tutte le transazioni bancarie importate. Ciò che non è classificato non ha un codice di tassazione.
2. **Aprire `Tax Audit`** e scorrere le transazioni di ogni codice. Cercare acquisti con un codice destinato alle vendite e importi elevati o insoliti.
3. **Cercare i codici mancanti.** Fare clic sul saldo di un conto di ricavo in `Summary` e controllare che ogni riga che dovrebbe avere un'imposta la abbia.
4. **Riconciliare.** In `Tax Reconciliation` il saldo finale di `Tax payable` deve corrispondere all'importo che si sta per versare, più quanto eventualmente non versato nei periodi precedenti.

## Registrare il versamento

Quando si paga l'autorità fiscale:

1. `Payments` → `New Payment`.
2. `Paid from`: il proprio conto bancario. `Payee`: `Other`, l'autorità fiscale.
3. Riga: `Account` `Tax payable`. Importo: quanto è stato versato. **Nessun codice di tassazione.**

| Conto | Dare | Avere |
|---|--:|--:|
| Imposte Dovute | 1,850.00 | |
| Disponibilità Liquide in Cassa | | 1,850.00 |

Un rimborso dall'autorità fiscale è, allo stesso modo, un incasso su `Tax payable`.

Dopo il versamento, `Tax payable` deve mostrare solo l'imposta maturata dopo la fine del periodo per cui si è pagato.

## Arrotondamenti e rettifiche

Le dichiarazioni sono spesso arrotondate all'unità. Se si versano 1,850 e la contabilità riporta 1,850.37, lo 0.37 resta in `Tax payable`. Azzerarlo con una piccola scrittura contabile su un conto di costo o di ricavo.

Sanzioni e interessi addebitati dall'autorità fiscale non sono imposta: registrarli su un conto di costo, non su `Tax payable`.

## Bloccare il periodo

Dopo la presentazione, impostare la [data di chiusura](/accountants/lock-date/) sull'ultimo giorno del periodo, in modo che i dati dichiarati non possano cambiare.

## Dichiarazioni specifiche per Paese

Le dichiarazioni di alcuni Paesi hanno caselle che non corrispondono una a una ai codici di tassazione. Controllare `Extensions` nella barra superiore per il proprio Paese: diverse estensioni forniscono un prospetto di lavoro o una dichiarazione nel formato ufficiale. Vedere [Estensioni](/customize/extensions/).
