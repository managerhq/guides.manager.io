---
title: "La contabilità in dieci minuti"
navTitle: "La contabilità in dieci minuti"
description: "L'intera idea della tenuta dei conti in una pagina, per chi non l'ha mai studiata. Con un piccolo panificio da gestire in prima persona."
sourceHash: "d15c51860822"
---
Per usare Manager non occorre essere contabili. Occorre però avere un'idea di massima di che cosa significano i numeri sullo schermo, perché Manager li mostra fin dal primo giorno. Questa pagina fornisce quell'idea.

## A che cosa risponde la contabilità

Tenere la contabilità risponde a due domande:

1. **Qual è la situazione dell'azienda in questo momento?** Che cosa possiede, e chi vi vanta dei diritti?
2. **Come è andata in un dato periodo?** Ha guadagnato più di quanto ha consumato?

Ogni domanda ha il suo prospetto. Il primo è lo **stato patrimoniale**. Il secondo è il **conto economico**. In Manager sono entrambi nella prima schermata che si vede, la scheda `Summary`, uno accanto all'altro.

## Cinque tipi di conti

Tutto ciò che si registra viene ripartito in **conti**. Un conto non è altro che un mucchio con un nome, come «denaro in banca» o «affitto». Ogni conto appartiene a uno di cinque tipi:

| Tipo | Che cosa contiene | Esempi | Prospetto |
|---|---|---|---|
| **Attività** | Ciò che l'azienda possiede | Denaro in banca, somme dovute dai clienti, merci, attrezzature | Stato patrimoniale |
| **Passività** | Ciò che l'azienda deve ad altri | Fatture dei fornitori non pagate, prestiti, imposte riscosse per conto dello Stato | Stato patrimoniale |
| **Patrimonio netto** | Ciò che resta ai titolari | Denaro versato dai titolari, più l'utile trattenuto nell'azienda | Stato patrimoniale |
| **Ricavi** | Ciò che l'azienda ha guadagnato | Vendite, interessi attivi | Conto economico |
| **Costi** | Ciò che l'azienda ha consumato per guadagnarlo | Affitto, stipendi, il costo delle merci vendute | Conto economico |

## L'unica regola

Tutto ciò che l'azienda possiede è venuto da qualche parte. O qualcuno lo ha prestato, o lo hanno fornito i titolari, o l'azienda lo ha guadagnato. Perciò questo è sempre vero:

**Attività = Passività + Patrimonio netto**

Questa frase si chiama equazione contabile. È il motivo per cui uno stato patrimoniale «quadra». Non è qualcosa che si debba far tornare: se ogni fatto è registrato correttamente, non può essere falsa.

L'utile appartiene ai titolari, quindi **l'utile fa parte del patrimonio netto**. Quando l'azienda guadagna 100, le sue attività crescono di 100 e altrettanto cresce il patrimonio netto. È questo il legame tra i due prospetti.

## Ogni fatto tocca due conti

Poiché l'equazione deve restare vera, nulla può cambiare in un punto soltanto. Se in banca arriva del denaro, c'è sempre un motivo: un cliente ha pagato, è stato erogato un prestito, il titolare ha versato dei fondi. Registrare entrambi i lati di ogni fatto si chiama **partita doppia**.

I due lati hanno nomi curiosi, **dare** e **avere**. Per ora basta considerarli «lato sinistro» e «lato destro». La guida successiva, [Dare e avere](/concepts/debits-and-credits/), li spiega come si deve.

## Da provare: gestire un panificio

Fare clic sui fatti qui sotto, in qualsiasi ordine. Osservare due cose: la scrittura che viene registrata e le due barre, che restano sempre della stessa lunghezza.

L'esempio parte in piccolo, con cinque fatti. Quando è chiaro, usare il pulsante «+ Aggiungi» nella sua parte superiore per far comparire i due prospetti, poi la vendita a credito e i prestiti, poi il magazzino.

<div data-widget="ledger"></div>

Cose che vale la pena provare:

Nella versione semplice:

- Fare clic su `Owner puts in 10,000`. La cassa è 10,000 e non si è guadagnato nulla. **Il denaro che entra non è la stessa cosa di un ricavo.**
- Fare clic su `Buy an oven for 3,000`. Le barre non cambiano lunghezza. **Comprare qualcosa che dura non è un costo.** Si scambia un'attività con un'altra.
- Fare clic su `Sell 400 of bread for cash`, poi su `Pay 600 rent`. Un ricavo fa crescere il lato dei titolari, un costo lo fa diminuire.

Dopo aver aggiunto i due prospetti, ripetere quei clic e osservare in quale prospetto finisce ogni fatto.

Dopo aver aggiunto il credito e i prestiti:

- Fare clic su `Borrow 5,000 from the bank`. La cassa sale e l'utile no. Nemmeno un prestito ricevuto è un ricavo.
- Fare clic su `Invoice a café 1,200 for cakes`. L'utile sale anche se non è arrivato denaro. **Il ricavo si realizza quando si effettua la vendita, non quando si viene pagati.**
- Fare clic su `The café pays 1,200`. La cassa sale. L'utile non cambia.
- Fare clic su `Owner takes out 500`. La cassa scende. L'utile non cambia. **Il denaro che il titolare preleva non è un costo.**

Dopo aver aggiunto il magazzino:

- Fare clic su `Buy 800 of flour on credit`. Ancora nessun costo: la farina è un'attività sullo scaffale.
- Fare clic su `Invoice a café 1,200 for cakes`. Questa volta la vendita sposta anche 500 di ingredienti dallo scaffale a un costo, perciò l'utile sale di 700 e non di 1,200.

::: manager Come appare in Manager
Scritture come quelle qui sopra non si digitano mai. Si compila un incasso, un pagamento, una fattura di vendita o una fattura d'acquisto, e Manager crea la scrittura. `Cash & cash equivalents`, `Accounts receivable` e `Accounts payable` del panificio sono conti che Manager crea automaticamente. Vedere [Come Manager tiene la contabilità al posto dell'utente](/concepts/documents-not-journals/).
:::

## Lo stesso esempio in una tabella

Per chi preferisce leggere anziché fare clic, ecco un percorso attraverso il mese del panificio.

| Fatto | Attività | Passività | Patrimonio netto | Utile fino a quel momento |
|---|--:|--:|--:|--:|
| Il titolare versa 10,000 | 10,000 | 0 | 10,000 | 0 |
| Prestito di 5,000 dalla banca | 15,000 | 5,000 | 10,000 | 0 |
| Acquisto di un forno per 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Acquisto di 800 di farina a credito | 15,800 | 5,800 | 10,000 | 0 |
| Fattura di 1,200 a un bar (le torte sono costate 500) | 16,500 | 5,800 | 10,700 | 700 |
| Il bar paga 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Pagamento di 600 di affitto | 15,900 | 5,800 | 10,100 | 100 |

In ogni riga le attività sono uguali alle passività più il patrimonio netto.

## Che cosa ricordare

- Lo **stato patrimoniale** è una fotografia scattata a una certa data. Il **conto economico** è il film di un periodo.
- Attività = Passività + Patrimonio netto, sempre.
- L'utile è la crescita del patrimonio netto che l'azienda ha prodotto da sé.
- Cassa e utile sono cose diverse. [L'utile non è la cassa](/concepts/profit-vs-cash/) spiega perché.
