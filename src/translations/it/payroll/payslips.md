---
title: "Buste paga"
description: "Configurare gli elementi della busta paga, creare una busta paga, pagare il dipendente e versare quanto è stato trattenuto. Con un esempio pratico."
sourceHash: "594e5123bd7a"
---
Una busta paga indica quanto un dipendente ha guadagnato in un periodo di paga, quanto è stato trattenuto e quanto riceve. Nella contabilità registra il costo del lavoro e quanto si deve al dipendente, all'autorità fiscale e ad altri soggetti.

Una busta paga non muove denaro. Il pagamento del dipendente è un passaggio separato.

::: note Manager non calcola le imposte
Manager non conosce le tabelle dell'imposta sul reddito né le aliquote previdenziali dei singoli Paesi. Le deduzioni vanno calcolate per conto proprio, o con uno strumento di calcolo dell'autorità fiscale, e poi se ne inseriscono gli importi. Controllare la voce `Extensions` nella barra superiore: per alcuni Paesi esiste un componente aggiuntivo per le paghe.
:::

## 1. Configurare gli elementi della busta paga

Gli elementi della busta paga sono i mattoni di base: i tipi di guadagni, deduzioni e contributi che compaiono sulle buste paga. Si configurano una volta sola in `Settings` → `Payslip Items`.

| Tipo | Che cos'è | Esempi | Si sceglie |
|---|---|---|---|
| Guadagni | Ciò che il dipendente guadagna | Stipendio, paga oraria, straordinari, premio, provvigione | Un conto di spesa, ad esempio «Salari» |
| Deduzioni | Trattenute dalla retribuzione del dipendente | Imposta sul reddito trattenuta, contributo previdenziale a carico del dipendente, rimborso di un prestito | Di solito un conto del passivo, ad esempio «Debiti per ritenute fiscali» |
| Contributi | Pagati dall'azienda in aggiunta alla retribuzione del dipendente | Contributo previdenziale a carico del datore di lavoro, oneri sociali a carico del datore di lavoro | Un conto di spesa e un conto del passivo |

Creare prima i conti nel [piano dei conti](/accountants/chart-of-accounts/). Quelli tipici:

- Spese: «Salari e stipendi», «Contributi previdenziali a carico del datore di lavoro»
- Passivo: «Debiti per ritenute fiscali», «Debiti per contributi previdenziali»

Un elemento senza conto invia i propri importi al conto `Suspense`.

Alcune considerazioni utili per decidere elementi e conti:

- **Gli elementi sono ciò che vede il dipendente. I conti sono ciò che vede l'azienda.** Più elementi possono condividere un conto. «Retribuzione ordinaria», «Ferie retribuite» e «Straordinari» possono andare tutti in «Salari e stipendi», oppure ciascuno in un conto proprio se si vuole tenerli distinti nel conto economico. Verificare se l'autorità fiscale richiede che alcuni tipi di retribuzione siano dichiarati separatamente.
- **Scegliere il conto di una deduzione chiedendosi a chi va il denaro.** Le imposte vanno all'autorità fiscale e le quote sindacali al sindacato, quindi si tratta di conti del passivo. Una deduzione che resta all'azienda stessa, come il rimborso di un prestito al personale, va nel conto dell'attivo che contiene il prestito. Vedere [Anticipi e prestiti al personale](/payroll/employees/#advances-and-loans-to-staff).
- **Un contributo è al tempo stesso un costo e un debito.** Lo si paga in aggiunta alla retribuzione del dipendente, quindi è una spesa. Non è ancora stato versato, quindi è anche una passività. Per questo un elemento di tipo contributo ha due conti. I contributi previdenziali del datore di lavoro e del dipendente possono condividere un solo conto del passivo, perché vanno entrambi allo stesso fondo.
- **Elementi vecchi.** Selezionare la casella `Inactive` su un elemento che non si usa più. Resta nelle buste paga passate.

## 2. Creare una busta paga

Attivare la scheda `Payslips` con `Customize`. Fare clic su `New Payslip`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | La data di paga, o l'ultimo giorno del periodo di paga |
| `Reference` | Facoltativo |
| `Employee` | A chi è destinata |
| `Description` | Ad esempio «Retribuzione di marzo» |
| Righe di `Earnings` | `Item`, `Description` facoltativa, `Units` e tariffa (ad esempio ore × tariffa oraria; per uno stipendio, 1 × l'importo) |
| Righe di `Deductions` | `Item`, `Amount` |
| Righe di `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Stampa sulla busta paga i totali da inizio anno. Inserire la data da cui partono i totali |

Fare clic su `Create`. La busta paga mostra le voci `Gross pay`, `Deduction`, `Net pay` e `Contribution`.

- **Stipendio lordo** = totale dei guadagni
- **Stipendio netto** = stipendio lordo − deduzioni. È ciò che il dipendente riceve.
- **I contributi** non modificano lo stipendio netto.

## 3. Esempio pratico

Maria guadagna 3,000 al mese. Si trattengono 450 di imposta sul reddito e 150 per la sua pensione. In aggiunta, l'azienda versa 240 per la sua pensione.

| | Importo |
|---|--:|
| Guadagni: Stipendio | 3,000.00 |
| Deduzione: Imposta sul reddito | 450.00 |
| Deduzione: Pensione (dipendente) | 150.00 |
| **Stipendio netto** | **2,400.00** |
| Contributo: Pensione (datore di lavoro) | 240.00 |

Effetto della busta paga sui conti:

| Conto | Dare | Avere |
|---|--:|--:|
| Salari e stipendi | 3,000.00 | |
| Contributi previdenziali a carico del datore di lavoro | 240.00 | |
| Debiti per ritenute fiscali | | 450.00 |
| Debiti per contributi previdenziali | | 390.00 |
| Conto di giro Dipendenti (Maria) | | 2,400.00 |

Il costo del lavoro del mese è 3,240. Si devono 2,400 a Maria, 450 all'autorità fiscale e 390 al fondo pensione.

## 4. Pagare il dipendente

Il pagamento si può avviare in tre modi. Tutti portano alla stessa registrazione.

| Situazione | Che cosa fare |
|---|---|
| Una busta paga per un dipendente | Aprire la busta paga e fare clic su `Copy to` → `New Payment`. La riga viene compilata con il conto `Employee clearing account`, il dipendente e lo stipendio netto. Scegliere il conto bancario nel campo `Paid from` |
| Tutti insieme, nel giorno di paga | Nella scheda `Employees` aprire `Amount to pay` e fare clic su `New Payment`. Il pagamento ha una riga per ogni dipendente a cui si deve denaro, con l'importo dovuto. Nel campo `Payee` inserire qualcosa come «Paghe» |
| A mano | `Payments` → `New Payment`. `Paid from`: il proprio conto bancario. Riga: `Account` `Employee clearing account`, poi il dipendente. Importo: quanto si sta pagando |

Se a un dipendente si deve più di una busta paga, o anche delle note spese, pagare l'intero saldo in una sola riga. Fare clic sul saldo nella scheda `Employees` per vedere da che cosa è composto.

Registrare un pagamento non invia denaro. Occorre anche eseguire i bonifici, emettere gli assegni o preparare le buste con i contanti.

| Conto | Dare | Avere |
|---|--:|--:|
| Conto di giro Dipendenti (Maria) | 2,400.00 | |
| Disponibilità Liquide in Cassa | | 2,400.00 |

Il saldo di Maria è tornato a zero.

::: warning Non registrare come spesa le retribuzioni pagate
La spesa è già stata registrata dalla busta paga. Se anche il pagamento va in «Salari», il costo del lavoro raddoppia e il conto `Employee clearing account` continua a crescere. I pagamenti al personale vanno nel conto `Employee clearing account`.
:::

## 5. Versare le deduzioni

Quando si paga l'autorità fiscale, registrare un pagamento su «Debiti per ritenute fiscali». Quando si paga il fondo pensione, registrare un pagamento su «Debiti per contributi previdenziali». Dopo ogni pagamento questi conti devono tornare a zero.

## Buste paga che si ripetono

Per il personale stipendiato la cui busta paga è uguale ogni mese, impostare una busta paga ricorrente in `Settings` → `Recurring Transactions`. Vedere [Transazioni ricorrenti](/customize/recurring-transactions/).

## Inviare le buste paga

Dalla schermata di visualizzazione di una busta paga usare `Print`, `PDF` o `Email`. Per stampare in una volta tutte le buste paga di un periodo, usare `Batch View` nella scheda `Payslips`.

## Progetti e divisioni

Le righe dei guadagni possono riportare i campi `Project` e `Division`, in modo che il costo del lavoro possa essere imputato a una commessa o a un reparto.

## Domande frequenti

**A un dipendente è stato pagato un importo sbagliato.** Modificare la busta paga. Il suo saldo mostra la differenza, che si regola con il pagamento successivo.

**Ferie retribuite, indennità di malattia, indennità varie.** Creare un elemento di tipo guadagno per ogni voce che si vuole vedere separatamente sulle buste paga e nel rendiconto `Payslip Summary`.

**Benefit tassati ma non pagati in denaro.** Aggiungerli come elemento di tipo guadagno e togliere lo stesso importo con un elemento di tipo deduzione, in modo che lo stipendio netto resti invariato mentre i totali ai fini fiscali sono corretti.

**Collaboratori esterni.** Un collaboratore esterno che emette fattura è un fornitore, non un dipendente.
