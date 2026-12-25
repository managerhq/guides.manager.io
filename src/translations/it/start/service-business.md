---
title: "Configurare un'attività di servizi individuale"
navTitle: "Un'attività di servizi individuale"
description: "Una configurazione per liberi professionisti, consulenti, artigiani e altri lavoratori autonomi che vendono il proprio tempo. Quali schede attivare, quali conti creare e che cosa tralasciare."
sourceHash: "dbb04d141310"
---
Questa configurazione è adatta a chi lavora in proprio e vende servizi: un commercialista, un avvocato, un consulente, un idraulico, un falegname, un tecnico riparatore, un grafico, uno sviluppatore. Non si tiene merce in magazzino, non si hanno dipendenti, di solito si paga al momento dell'acquisto e non ci sono soci.

L'obiettivo è fare preventivi, fatturare, registrare tempo e costi di ogni lavoro, applicare le imposte se dovute e vedere quanto si è guadagnato. Tutto ciò che segue richiede circa mezz'ora.

## 1. Creare l'azienda

Crearla e inserire i propri dati e il logo: vedere [Installare e creare un'azienda](/start/install/).

## 2. Attivare le schede

Fare clic su `Customize` e selezionare le seguenti.

| Scheda | Perché |
|---|---|
| `Bank and Cash Accounts` | Ogni azienda ha bisogno di almeno un luogo in cui si trova il denaro, fosse anche la propria tasca |
| `Receipts`, `Payments` | Denaro in entrata e denaro in uscita |
| `Customers`, `Sales Invoices` | Per fatturare ai clienti e vedere chi deve ancora pagare |
| `Capital Accounts` | Per registrare il denaro versato nell'azienda e quello prelevato |

Aggiungere le seguenti solo se servono.

| Scheda o impostazione | Aggiungerla se |
|---|---|
| `Sales Quotes` | I clienti si aspettano un preventivo, una stima o una proposta prima dell'inizio del lavoro |
| `Billable Time` | Si fattura a ore. Vedere [Tempo fatturabile e spese fatturabili](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Si pagano materiali o altri costi per conto di un cliente e poi glieli si riaddebita |
| `Expense Claims` | Si pagano spesso costi aziendali con denaro personale. Vedere [Note spese](/purchases/expense-claims/) |
| `Inter Account Transfers` | Si ha più di un conto bancario o in contanti e si sposta denaro dall'uno all'altro |
| `Fixed Assets` | Si possiedono attrezzature, utensili o un veicolo da ammortizzare. Vedere [Immobilizzazioni e ammortamento](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Si acquista a credito e le fatture dei fornitori si pagano in un secondo momento |

In caso di dubbio su una scheda, lasciarla disattivata. La si potrà aggiungere il giorno in cui servirà.

## 3. Aggiungere il conto bancario

Aggiungere ogni conto usato dall'azienda: vedere [Conti bancari e in contanti](/banking/bank-accounts/). Una carta di credito aziendale e una piccola cassa si aggiungono allo stesso modo.

## 4. Creare i conti

Andare in `Settings` → `Chart of Accounts` e creare i conti di ricavo e di costo necessari. L'elenco deve restare breve.

| Tipo | Esempi |
|---|---|
| Ricavi | «Onorari», oppure «Lavori a ore» e «Lavori a prezzo fisso» se li si vuole vedere separati. «Altri ricavi» per le voci occasionali |
| Costi | «Affitti», «Telefono e Internet», «Viaggi», «Utensili e attrezzature», «Assicurazioni», «Compensi a professionisti», «Spese bancarie» |

::: tip Seguire la dichiarazione dei redditi
Guardare le categorie di costo della dichiarazione dei redditi che si presenta come lavoratore autonomo e dare ai conti di costo gli stessi nomi. A fine anno le cifre vi si riportano direttamente.
:::

I conti di cui le schede hanno bisogno vengono aggiunti da Manager al primo utilizzo della scheda: `Accounts receivable` con la prima fattura, `Billable time` con la prima registrazione di tempo. Si possono rinominare, ma non eliminare finché sono in uso. Per un titolare unico, `Retained earnings` indica semplicemente l'utile lasciato nell'azienda. Lo si può rinominare, per esempio in «Patrimonio del titolare». Vedere [Piano dei conti](/accountants/chart-of-accounts/).

## 5. Aggiungere sé stessi come titolare

Aprire `Capital Accounts` e aggiungere un conto capitale a proprio nome. Il denaro versato è un incasso su quel conto. Il denaro prelevato per sé è un pagamento su quel conto. Nessuno dei due è un ricavo o un costo. Vedere [Conti capitale](/assets/capital-accounts/).

## 6. Le imposte, se si applicano

Se sui propri servizi si deve applicare un'imposta sulle vendite, l'IVA o la GST, creare i codici di tassazione in `Settings` → `Tax Codes` prima della prima fattura: vedere [Codici di tassazione](/tax/tax-codes/). Controllare prima `Extensions` nella barra superiore, nel caso esista una configurazione per il proprio Paese. Se i servizi non sono soggetti a imposta, saltare questo passaggio: i campi delle imposte non compariranno.

## 7. Dare alle fatture l'aspetto giusto

- Impostare la numerazione automatica delle fatture e i termini di pagamento abituali con `Form Defaults` nella scheda `Sales Invoices`.
- Inserire le coordinate bancarie e le istruzioni di pagamento in un piè di pagina: vedere [Temi e piè di pagina](/customize/themes-and-footers/).
- Configurare l'[email](/customize/email/) per poter inviare le fatture da Manager.

## Il lavoro di ogni giorno

| Che cosa succede | Che cosa si registra |
|---|---|
| Un cliente chiede un prezzo | Un preventivo di vendita. Quando lo accetta, usare `Copy to` per creare la fattura |
| Si lavora a ore | Tempo fatturabile, man mano. Lo si fattura quando si emette la fattura al cliente |
| Si conclude un lavoro | Una fattura di vendita |
| Il cliente paga | Un incasso collegato alla fattura. Vedere [Incassare i pagamenti](/sales/getting-paid/) |
| Si acquista qualcosa per l'azienda dal conto aziendale | Un pagamento, sul conto di costo |
| Si acquista qualcosa per l'azienda con denaro proprio | Una nota spese con sé stessi nel campo `Paid by` |
| Si acquistano materiali per il lavoro di un cliente | Un pagamento sul conto `Billable expenses`, con il cliente selezionato |
| Si preleva denaro per sé | Un pagamento sul proprio conto capitale |

## Mantenere le cose semplici

- Se ogni cliente paga subito e nessuno ha bisogno di una fattura, si possono tralasciare `Customers` e `Sales Invoices` e registrare ogni vendita come incasso.
- Se si inizia a metà anno, o si proviene da un altro software, inserire la situazione di apertura: vedere [Configurare l'azienda reale](/start/setup-checklist/).
- In caso di dubbio su come si comporterà qualcosa, provarlo prima in un'[azienda di prova](/start/practice-business/).
