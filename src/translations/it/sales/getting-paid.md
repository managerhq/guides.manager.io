---
title: "Incassare i pagamenti"
description: "Registrare il pagamento di un cliente a fronte di una fattura. Pagamenti parziali, un pagamento per più fatture, acconti, e come Manager abbina i pagamenti da solo."
sourceHash: "1d26f8855b38"
---
Quando un cliente paga una fattura, si registra un incasso. L'incasso va su `Accounts receivable`, non su un conto di vendita: la vendita è già stata conteggiata all'emissione della fattura. Registrarla di nuovo come vendita significherebbe contarla due volte.

## Il modo rapido

1. Aprire la fattura con `View`.
2. Fare clic su `Copy to` → `New Receipt`.
3. Manager compila il cliente, il conto, la fattura e l'importo ancora dovuto. Impostare `Date`, scegliere il conto in `Received in` e cambiare l'importo se si tratta di un pagamento parziale.
4. Fare clic su `Create`.

## Il modo lungo

In un nuovo incasso:

1. `Paid by`: `Customer`, e scegliere il cliente.
2. Sulla riga, `Account`: `Accounts receivable`.
3. Compaiono altri due campi. `Customer`: scegliere il cliente. `Invoice`: scegliere la fattura, oppure lasciare `Automatic`.
4. Inserire l'importo.

## Che cosa fa in contabilità

| Conto | Dare | Avere |
|---|--:|--:|
| Disponibilità Liquide in Cassa (il conto bancario) | 1,100.00 | |
| Crediti vs. Clienti (il cliente) | | 1,100.00 |

L'utile non cambia.

## Pagamenti parziali

Inserire l'importo effettivamente ricevuto. La fattura resta `Coming due` o `Overdue`, con un valore inferiore in `Balance due`. Registrare il pagamento successivo nello stesso modo.

## Un pagamento per più fatture

Si può:

- aggiungere una riga per ogni fattura, ciascuna con `Accounts receivable`, il cliente, la fattura e l'importo relativo a quella fattura; oppure
- usare una sola riga, lasciare `Invoice` su `Automatic` e lasciare che sia Manager a ripartire il denaro.

Da un rendiconto `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` crea un incasso con una riga per ogni fattura non pagata.

## Abbinamento automatico

Quando a un cliente viene accreditato del denaro senza indicare una fattura, Manager lo applica automaticamente:

1. Prende le fatture non pagate del cliente in ordine di **scadenza**, dalla più vicina. Le fatture con la stessa scadenza seguono l'ordine del riferimento.
2. Salda la prima, poi riporta ciò che resta alla successiva.
3. Ciò che avanza quando tutte le fatture sono pagate resta sul conto del cliente come credito e viene usato dalla sua fattura successiva.

Indicando una fattura sulla riga, questa regola non vale più per quell'importo.

Provare. Il cliente qui sotto ha tre fatture non pagate. Inserire un importo ricevuto e osservare dove va a finire. Poi usare il pulsante «+ Aggiungi» in alto per indicare una fattura sulla riga dell'incasso.

<div data-widget="allocation"></div>

Lo stesso abbinamento vale per le note di credito senza fattura selezionata e, sul lato acquisti, per i pagamenti ai fornitori.

::: tip Quando indicare la fattura
Lasciare l'abbinamento automatico quando il cliente paga semplicemente ciò che deve, a partire dal debito più vecchio. Indicare la fattura quando il cliente comunica quale sta pagando, soprattutto se ne contesta una più vecchia.
:::

## Acconti e pagamenti anticipati

Un cliente paga prima che sia stata emessa la fattura.

1. Registrare l'incasso su `Accounts receivable` → il cliente. Non c'è alcuna fattura da scegliere.
2. Il campo `Status` del cliente diventa `Overpaid` e il suo saldo è negativo: gli si deve della merce oppure la restituzione del denaro.
3. Quando si emette la fattura, l'acconto le viene applicato automaticamente.

Fino a quel momento il denaro non è un ricavo. È sul conto bancario, ma è dovuto al cliente.

A che cosa fare attenzione:

- **Non scegliere nulla in `Item`** sulla riga dell'acconto, anche se l'acconto riguarda della merce. Un articolo registrerebbe una vendita. La vendita viene registrata più tardi, dalla fattura.
- **Imposta.** Di solito un acconto non ha alcuna `Tax Code`, perché non è ancora stato fornito nulla. Alcune autorità fiscali tassano invece gli acconti al momento dell'incasso. Verificare la regola applicabile nel proprio paese.
- **L'acconto è pagato da qualcun altro.** Impostare `Paid by` su `Other` e digitare il nome di chi paga. Sulla riga `Accounts receivable` si può allora scegliere qualsiasi cliente.
- **L'acconto viene usato solo da una fattura.** Se in seguito la vendita viene registrata come semplice incasso su un conto di ricavo, l'acconto resta intatto sul conto del cliente. Emettere una fattura per la vendita e registrare a fronte di essa un incasso per la parte non coperta dall'acconto.
- **Il cliente ha fatture più vecchie non pagate.** Un acconto registrato in questo modo viene applicato prima a quelle, a partire dalla scadenza più vecchia, e questo potrebbe non corrispondere agli accordi. Per evitarlo, tenere l'acconto fuori da `Accounts receivable` come descritto qui di seguito.

### Tenere separato un acconto

Se un acconto non deve essere assorbito da altre fatture, o se si vuole che gli acconti compaiano come voce a sé nello stato patrimoniale, tenerlo in un [conto speciale](/assets/special-accounts/).

1. Creare un conto speciale per l'acconto del cliente, in un conto di controllo fra le passività, per esempio «Acconti ricevuti da clienti».
2. Registrare l'incasso su quel conto speciale invece che su `Accounts receivable`. Le fatture del cliente restano non pagate e il conto speciale mostra quanto si detiene.
3. Quando si fattura il lavoro, aggiungere alla fattura una riga per lo stesso conto speciale con l'acconto come importo negativo. Il totale della fattura è ciò che il cliente deve ancora pagare, e il conto speciale torna a zero.

::: example
Un cliente con due fatture non pagate versa 5,000 come acconto su un nuovo ordine. Registrati su `Accounts receivable`, i 5,000 salderebbero le due vecchie fatture. Registrati sul conto speciale, le vecchie fatture restano dovute. L'ordine viene poi fatturato per 12,000 con una seconda riga di −5,000 sul conto speciale, quindi la fattura chiede 7,000.
:::

Tutto questo è facoltativo. Per la maggior parte delle aziende il modo semplice descritto sopra è sufficiente.

## Pagamenti in eccesso

Se un cliente paga più di quanto deve, registrare ciò che è stato ricevuto. L'eccedenza resta come credito sul suo conto. La si può lasciare per la fattura successiva oppure [rimborsare](/sales/credit-notes/).

## Quando l'abbinamento sorprende

### Una nuova fattura è già in parte pagata

Si crea una fattura e il suo `Balance due` è subito inferiore al totale. Il cliente aveva un credito sul suo conto e Manager lo ha usato. Di solito è corretto: non si deve chiedere a un cliente denaro che si ha già in mano.

Se il credito non era previsto, scoprire da dove proviene:

1. Fare clic sul valore di `Balance due` della fattura. L'elenco mostra quale incasso o nota di credito è stato applicato.
2. Per il quadro completo, fare clic sulla cifra `Accounts receivable` del cliente nella scheda `Customers`, oppure creare per lui un rendiconto `Customer Statements (Transactions)`.

Le cause abituali:

| Causa | Rimedio |
|---|---|
| Il cliente ha davvero pagato troppo o in anticipo | Nessuno. È corretto |
| Un incasso è stato registrato sul cliente sbagliato | Modificare l'incasso e scegliere il cliente giusto |
| Un incasso o una nota di credito destinati a una fattura sono rimasti su `Automatic`, e quella fattura non era la più vecchia | Modificarlo e scegliere la fattura |

### Una fattura risulta `Overpaid`

Alla fattura è stato applicato più del suo totale, quindi il suo `Balance due` è negativo. Fare clic sul valore di `Balance due` per vedere tutto ciò che le è stato applicato, poi modificare la transazione sbagliata.

| Causa | Rimedio |
|---|---|
| Il cliente ha pagato più dell'importo della fattura | Modificare l'incasso e dividerlo in due righe: l'importo della fattura con la fattura selezionata, e il resto con `Invoice` lasciato su `Automatic`. Il resto va alle altre fatture non pagate del cliente oppure rimane come credito |
| Un incasso indica la fattura sbagliata | Modificare l'incasso e scegliere quella giusta |
| Una nota di credito indica una fattura che era già pagata | Il saldo del cliente è corretto. Per permettere al credito di passare ad altre fatture, modificare la nota di credito e svuotare `Sales Invoice` |
| In un incasso è stata indicata una fattura e il cliente ne intendeva un'altra | Vedere l'esempio |

::: example Indicare la fattura sbagliata
Un cliente ha due fatture non pagate: una più vecchia di 5,000 e una più recente di 150.

1. Paga 150 senza dire a che cosa si riferiscono. L'incasso viene registrato a fronte della fattura più vecchia, che ora mostra 4,850 ancora dovuti.
2. Paga 5,000 e dice che sono per la fattura più vecchia. L'incasso viene registrato così.

La fattura più vecchia risulta ora `Overpaid` di 150 e quella più recente mostra ancora 150 dovuti, benché il cliente non debba nulla. L'errore era il primo incasso. Modificarlo e svuotare il campo `Invoice`. Manager sposta i 150 sulla fattura che ne ha ancora bisogno, ed entrambe risultano `Paid in full`.
:::

Una fattura `Overpaid` non significa che il totale del cliente sia sbagliato. Il valore di `Accounts receivable` del cliente è lo stesso in entrambi i casi. Significa che il denaro è abbinato al documento sbagliato. Sistemare questi casi prima di inviare gli estratti conto.

## Pagamento con qualcosa di diverso dal denaro

| Situazione | Come registrarla |
|---|---|
| Il cliente ha reso della merce o è stata concordata una riduzione | Una [nota di credito](/sales/credit-notes/) |
| Il cliente ha trattenuto un'imposta dal pagamento | [Ritenuta d'acconto](/tax/withholding-tax/) |
| Si deve del denaro alla stessa controparte in quanto fornitore e ci si accorda per compensare | Una scrittura contabile: dare `Accounts payable` → fornitore, avere `Accounts receivable` → cliente |
| Il debito non verrà mai pagato | Stralciarlo: vedere [Scritture contabili](/accountants/journal-entries/) |
| La banca ha trattenuto una commissione dal pagamento | Due righe nell'incasso: `Accounts receivable` per l'intero importo della fattura, e una riga negativa su un conto di costo per le spese bancarie pari alla commissione |

## Pagamenti che arrivano con un'importazione bancaria

Quando si importa un estratto conto bancario, il pagamento di un cliente arriva come incasso non categorizzato. Categorizzarlo su `Accounts receivable` → il cliente. Una [regola bancaria](/banking/bank-rules/) può farlo per i clienti che pagano regolarmente.

## Verificare chi ha pagato

- Scheda `Sales Invoices`: ordinare per `Status` o `Days overdue`.
- Scheda `Customers`: la colonna `Accounts receivable`.
- `Reports` → `Aged Receivables`.
