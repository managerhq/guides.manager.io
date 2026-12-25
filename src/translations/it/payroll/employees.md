---
title: "Dipendenti"
description: "Aggiungere le persone che si retribuiscono e capire il saldo che Manager tiene per ciascuna."
sourceHash: "8b2e4ff1237c"
---
La scheda `Employees` contiene le persone a libro paga. Per ciascuna Manager tiene un saldo progressivo: quanto l'azienda le deve, o quanto essa deve all'azienda.

Attivare la scheda `Employees` con `Customize`.

## Serve questa scheda?

::: note Chi è considerato un dipendente
Lo stabilisce la legge locale. Una persona pagata regolarmente può comunque essere un socio o un titolare di ditta individuale, il cui compenso è costituito da [prelievi](/assets/capital-accounts/), oppure un collaboratore esterno, che è un [fornitore](/purchases/suppliers/). Inserire una persona come dipendente quando ciò che le si paga è una retribuzione.
:::

Se un servizio paghe o il proprio commercialista calcola le retribuzioni e tiene i dati di ogni persona, le schede `Employees` e `Payslips` possono non servire affatto. In tal caso registrare ogni elaborazione delle paghe con pochi importi complessivi, ricavati dai dati forniti dal servizio: le retribuzioni pagate, e le imposte e gli altri importi versati. È la scelta più semplice dove le norme sulle paghe sono complesse o cambiano spesso.

Usare le schede quando si vuole che Manager produca le buste paga e tenga un saldo per ogni persona.

## Aggiungere un dipendente

Aprire la scheda `Employees`, fare clic su `New Employee`, compilare il modulo e fare clic su `Create`.

| Campo | A che cosa serve |
|---|---|
| `Name` | Stampato sulle buste paga |
| `Code` | Facoltativo: un numero di matricola |
| `Address` | Stampato sulle buste paga |
| `Email` | Usato quando si inviano le buste paga per email |
| `Currency` | Se il dipendente è pagato in una valuta estera |
| `Division` | Se si usano le divisioni |
| `Control account` | Se sono stati creati conti di controllo personalizzati per i dipendenti |
| `Inactive` | Nasconde chi ha lasciato l'azienda. La cronologia resta. Deselezionare la casella se la persona ritorna |

Se nel giorno in cui si è iniziato a usare Manager si dovevano retribuzioni a un dipendente, o il dipendente doveva denaro all'azienda, inserire l'importo in `Settings` → `Starting Balances` → `Employees`. Vedere [Saldi iniziali](/accountants/starting-balances/).

## Il saldo del dipendente

Il saldo di ogni dipendente si trova in un conto chiamato `Employee clearing account`, che compare nello stato patrimoniale tra le passività.

| Che cosa succede | Effetto sul saldo |
|---|---|
| Si emette una busta paga | Aumenta dello stipendio netto: l'azienda è in debito con il dipendente |
| Si paga la retribuzione | Diminuisce |
| Il dipendente chiede il rimborso di spese che ha sostenuto | Aumenta |
| Gli si concede un anticipo | Diminuisce, eventualmente sotto zero: il dipendente è in debito con l'azienda |

L'elenco mostra il saldo e uno stato:

| `Status` | Significato |
|---|---|
| `Paid` | Il saldo è zero |
| `Unpaid` | L'azienda è in debito con il dipendente |
| `Paid in advance` | Il dipendente è in debito con l'azienda, oppure è stato pagato prima dell'emissione di una busta paga |

Fare clic su un saldo per vedere le buste paga e i pagamenti da cui deriva.

Il pulsante `Amount to pay` elenca tutti i dipendenti a cui si deve denaro, il che è comodo nel giorno di paga.

## La procedura abituale

1. **Creare una busta paga** per ogni dipendente per il periodo di paga. In questo modo si registrano il costo del lavoro e quanto si deve. Vedere [Buste paga](/payroll/payslips/).
2. **Pagare** ogni dipendente. Registrare un pagamento con il conto `Employee clearing account` e il dipendente nella riga.
3. **Versare all'autorità fiscale** e ai fondi pensione gli importi trattenuti.

## Anticipi e prestiti al personale

Per concedere un anticipo, registrare un pagamento su `Employee clearing account` → il dipendente. Il suo stato diventa `Paid in advance`. La busta paga successiva lo riduce.

Per un prestito più lungo, rimborsato in molti mesi, può essere preferibile un conto di controllo personalizzato separato per i dipendenti, chiamato ad esempio «Prestiti al personale», in modo che i prestiti non si mescolino con le retribuzioni dovute. Vedere [Conti di controllo](/accountants/control-accounts/).

Un altro modo è tenere il prestito fuori dal saldo del dipendente e trattenere i rimborsi dalla retribuzione:

1. Creare nel piano dei conti un conto dell'attivo, ad esempio «Prestiti al personale».
2. Quando si eroga il prestito, registrare un pagamento su quel conto.
3. Creare un [elemento della busta paga](/payroll/payslips/) di tipo deduzione, ad esempio «Rimborso prestito», con «Prestiti al personale» come conto.
4. Aggiungere la deduzione a ogni busta paga finché il prestito non è rimborsato.

Ogni busta paga riduce così il prestito e lo stipendio netto del dipendente dello stesso importo. Un conto semplice contiene un unico totale per tutto il personale, quindi questa soluzione è adatta a un'azienda con pochi prestiti da seguire.

## Rendiconti

| Rendiconto | Mostra |
|---|---|
| `Employee Summary` | I totali delle buste paga di ogni dipendente in un periodo |
| `Employee Statements (Transactions)` | Tutte le buste paga e tutti i pagamenti di un dipendente |
| `Payslip Summary` | I totali di ogni elemento della busta paga in un periodo |
| `Payslip Totals per Item and Employee` | Lo stesso, suddiviso per dipendente |
