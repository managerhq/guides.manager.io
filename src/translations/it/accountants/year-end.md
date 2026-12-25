---
title: "Fine dell'esercizio e utili non distribuiti"
navTitle: "Fine dell'esercizio"
description: "Manager non ha scritture di chiusura. Come funzionano gli utili non distribuiti, che cosa fare alla fine di un esercizio e una lista di controllo."
sourceHash: "44fa56712d7b"
---
In molti sistemi contabili si «chiude l'esercizio»: una procedura trasferisce l'utile dell'anno negli utili non distribuiti e azzera i conti di ricavo e di costo. Manager non ha una procedura del genere, perché non ne ha bisogno.

## Come funziona

Ogni importo registrato su un conto di ricavo o di costo viene conteggiato, nello stesso momento, anche nel conto `Retained earnings` dello stato patrimoniale.

Quindi:

- **Lo stato patrimoniale comprende sempre l'utile maturato fino a quel momento.** A qualsiasi data, il conto `Retained earnings` contiene tutti gli utili e le perdite registrati fino a quella data, più quanto registrato direttamente sul conto `Retained earnings`.
- **Il conto economico somma semplicemente un intervallo di date.** Dal 1º gennaio al 31 dicembre mostra quell'anno. Un nuovo anno parte da zero perché si chiedono date diverse.

::: owner
Si pensi a un'automobile. Il contachilometri totale mostra tutti i chilometri percorsi da sempre: sono gli utili non distribuiti. Il contachilometri parziale mostra i chilometri percorsi da quando si è deciso di iniziare a contare: è il conto economico. Iniziare un nuovo anno equivale a premere il pulsante del contachilometri parziale. Al contachilometri totale non succede nulla.
:::

Nella scheda `Summary`, la riga `Net profit (loss)` a destra è già compresa nel conto `Retained earnings` a sinistra.

## Che cosa significa «passare al nuovo esercizio» in Manager

Una cosa sola: cambiare le date che si guardano.

1. Nella scheda `Summary` fare clic su `Edit`.
2. Spuntare `Show balances for specified period`.
3. Impostare `From` sul primo giorno del nuovo esercizio.
4. Fare clic su `Update`.

Per i rendiconti, creare un nuovo rendiconto, oppure clonare quello dell'anno precedente e cambiarne le date.

## Vedere l'utile dell'anno separato da quello degli anni precedenti

Lo stato patrimoniale mostra un unico importo per il conto `Retained earnings`. Per vedere come è composto, usare `Reports` → `Statement of Changes in Equity`. Per gli utili non distribuiti mostra il saldo all'inizio del periodo, l'utile o la perdita del periodo, gli altri movimenti e il saldo alla fine.

## Trasferire l'utile ai titolari

Che cosa accade all'utile dipende dal tipo di azienda. Nulla di tutto ciò è automatico.

| Azienda | Che cosa accade di solito | Come |
|---|---|---|
| Ditta individuale | L'utile appartiene al titolare. Molti lo lasciano nel conto `Retained earnings`; alcuni lo trasferiscono al conto capitale del titolare | Scrittura contabile: dare `Retained earnings`, avere `Capital Accounts` → titolare |
| Società di persone | L'utile è ripartito tra i soci secondo gli accordi | Scrittura contabile: dare `Retained earnings`, avere il conto capitale di ciascun socio |
| Società di capitali | L'utile resta nel conto `Retained earnings` finché non viene deliberato un dividendo | Scrittura contabile: dare `Retained earnings`, avere un conto «Dividendi da pagare» |

Esempi svolti si trovano in [Scritture contabili](/accountants/journal-entries/).

## Un'impostazione più semplice per le ditte individuali

Chi è l'unico titolare ha diritto a tutto l'utile e a tutto ciò che si trova nel conto `Retained earnings`. Può quindi fare del tutto a meno dei conti capitale e dei trasferimenti di fine esercizio.

1. Andare in `Settings` → `Chart of Accounts`, fare clic su `Edit` accanto a `Retained earnings` e rinominarlo, ad esempio in «Patrimonio del titolare».
2. Quando si versa denaro nell'azienda, registrare l'incasso su quel conto. Quando si preleva denaro, registrare il pagamento su quel conto.
3. Dare a quelle righe una descrizione sempre uguale, come «Prelievi» e «Apporti».

Lo stato patrimoniale ha così un'unica riga di patrimonio netto. Per vedere quanto è stato prelevato nell'anno, creare per l'anno un rendiconto `Statement of Changes in Equity`: i movimenti del conto sono totalizzati per descrizione, quindi tutte le righe con descrizione «Prelievi» compaiono come un unico importo accanto all'utile dell'anno.

Questa impostazione è adatta solo a un'azienda con un unico titolare. Con più soci o azionisti occorre conoscere la quota di ciascuno, ed è a questo che servono i [conti capitale](/assets/capital-accounts/).

## Lista di controllo di fine esercizio

| Passaggio | Guida |
|---|---|
| Riconciliare ogni conto bancario con il suo estratto conto alla data di fine esercizio | [Riconciliazione bancaria](/banking/reconciliation/) |
| Azzerare il conto `Suspense` e le transazioni bancarie non categorizzate | [Il conto Sospeso](/accountants/suspense/) |
| Esaminare `Aged Receivables`. Stralciare i crediti che non verranno incassati | [Clienti](/sales/customers/) |
| Esaminare `Aged Payables`. Controllare che non vi siano fatture dei fornitori non ancora inserite | [Fornitori](/purchases/suppliers/) |
| Fare l'inventario fisico. Stornare gli ammanchi. Eseguire `Inventory Cost Correction` | [Valorizzazione dell'inventario](/inventory/costing/) |
| Inserire l'ammortamento dell'anno | [Immobilizzazioni e ammortamento](/assets/fixed-assets/) |
| Inserire ratei e risconti | [Scritture contabili](/accountants/journal-entries/) |
| Inserire i tassi di cambio alla data di fine esercizio, se si hanno valute estere | [Configurare le valute](/currencies/setup/) |
| Confrontare il conto `Tax payable` con le dichiarazioni fiscali | [Rendiconti fiscali](/tax/tax-reports/) |
| Produrre il conto economico, lo stato patrimoniale e il bilancio di verifica | [Prospetti di bilancio](/reports/financial-statements/) |
| Fare un backup e conservarlo | [Backup e ripristino](/admin/backup/) |
| Impostare la data di chiusura sulla data di fine esercizio | [Data di chiusura](/accountants/lock-date/) |
| Spostare il periodo della scheda `Summary` sul nuovo anno | Vedere sopra |
