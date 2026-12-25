---
title: "Conti speciali"
description: "Uno strumento flessibile per finanziamenti, depositi, ritenute a garanzia e qualsiasi altra cosa per cui servono molti saldi separati."
sourceHash: "d98f10bb54f2"
---
A volte servono molti conti dello stesso tipo, ciascuno con il proprio saldo, che non sono né clienti, né fornitori, né dipendenti, né conti bancari. Creare per ognuno un conto separato nel piano dei conti appesantirebbe lo stato patrimoniale. I conti speciali risolvono il problema.

Un conto speciale funziona come un cliente o un fornitore: ha un proprio saldo, e tutti i conti speciali di uno stesso tipo confluiscono in un'unica voce dello stato patrimoniale.

## A che cosa servono

| Uso | Ogni conto speciale è | Conto di controllo sotto |
|---|---|---|
| Finanziamenti ricevuti | Un finanziamento | Passivo |
| Finanziamenti concessi | Un debitore | Attivo |
| Depositi cauzionali ricevuti da clienti o inquilini | Un cliente o un inquilino | Passivo |
| Depositi versati | Un locatore o un fornitore | Attivo |
| Ritenute a garanzia sui contratti | Un contratto | Attivo o passivo |
| Denaro detenuto in via fiduciaria per i clienti | Un cliente | Passivo |
| Conti finanziamento di amministratori o soci | Una persona | Passivo o attivo |
| Carte regalo e credito del negozio | Una carta o un cliente | Passivo |

I conti speciali sono esclusivamente conti dello stato patrimoniale. Non possono essere usati per ricavi o costi.

## Configurazione

1. Attivare `Special Accounts` con `Customize`.
2. Decidere dove collocarli nello stato patrimoniale. Per impostazione predefinita ogni conto speciale confluisce in un'unica voce chiamata `Special Accounts` nell'attivo. Per il passivo, o per separare tipi diversi, creare conti di controllo personalizzati: `Settings` → `Control Accounts`, per i conti speciali, `New Control Account`, con un nome come «Finanziamenti passivi» e il gruppo corretto dello stato patrimoniale. Vedere [Conti di controllo](/accountants/control-accounts/).
3. Fare clic su `New Special Account`.

| Campo | Che cosa inserire |
|---|---|
| `Name` | Per esempio «Finanziamento attrezzature, First Bank» |
| `Code` | Facoltativo |
| `Currency` | Se il saldo è tenuto in una valuta estera |
| `Tax Code` | Un codice di tassazione predefinito per le transazioni sul conto, se prevista |
| `Division` | Se si usano le divisioni |
| `Control account` | Il conto di controllo in cui confluisce |

## Utilizzo

Su qualsiasi riga di incasso, pagamento, fattura o scrittura contabile, scegliere il conto di controllo (per esempio «Finanziamenti passivi») e poi il conto speciale.

::: example Un finanziamento
1. Conto di controllo «Finanziamenti passivi» nel passivo. Al suo interno, il conto speciale «Finanziamento attrezzature, First Bank».
2. Arriva il finanziamento: incasso di 30,000 su «Finanziamenti passivi» → «Finanziamento attrezzature, First Bank».
3. Ogni mese si rimborsano 900, di cui 200 di interessi: pagamento con due righe, 700 sul conto speciale e 200 su un conto «Interessi passivi».

La scheda `Special Accounts` mostra il saldo ancora dovuto.
:::

::: example Il deposito cauzionale di un cliente
1. Conto di controllo «Depositi cauzionali dei clienti» nel passivo. Un conto speciale per ogni cliente.
2. Deposito ricevuto: incasso sul conto speciale.
3. Deposito restituito: pagamento sul conto speciale.
:::

::: example Denaro detenuto in via fiduciaria
Un'amministratrice di immobili riscuote gli affitti per conto dei proprietari degli edifici di cui si occupa. Crea un conto di controllo «Fondi fiduciari da versare» nel passivo e un conto speciale per ogni immobile. Gli affitti incassati vanno sul conto speciale dell'immobile. Il denaro versato al proprietario, o speso per l'immobile, ne esce. Lo stato patrimoniale mostra un'unica voce, qualunque sia il numero di immobili amministrati, e la scheda `Special Accounts` mostra quanto è detenuto per ciascuno.
:::

::: example Credito del negozio
1. Conto di controllo «Credito del negozio» nel passivo. Un conto speciale per ogni carta regalo o cliente.
2. Viene venduta una carta regalo da 400: incasso sul conto speciale.
3. Il cliente compra qualcosa per 500 e usa la carta: un incasso con due righe, 500 sul conto delle vendite e −400 sul conto speciale. Il cliente paga i restanti 100.

Il conto speciale è tornato a zero, quindi lo stesso credito non può essere usato due volte. Il saldo di un cliente si può consultare nella scheda `Special Accounts` anche se il cliente dimentica la carta.
:::

Quando un conto speciale non serve più, come nel caso di un finanziamento rimborsato, modificarlo e selezionare `Inactive`. Non può essere eliminato finché vi fanno riferimento delle transazioni.

## Conto speciale o qualcos'altro?

| Che cosa serve | Usare |
|---|---|
| Uno o due finanziamenti | Basta un semplice conto del passivo nel piano dei conti |
| Molti saldi dello stesso tipo | Conti speciali |
| Un saldo per ogni titolare | [Conti capitale](/assets/capital-accounts/) |
| Un saldo per ogni cliente per beni e servizi | [Clienti](/sales/customers/) |
| Un pagamento anticipato di un cliente a fronte di una fattura | Il conto del cliente stesso: vedere [Incassare i pagamenti](/sales/getting-paid/) |
