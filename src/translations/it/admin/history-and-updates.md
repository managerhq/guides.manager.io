---
title: "Cronologia, aggiornamenti e manutenzione"
navTitle: "Cronologia e aggiornamenti"
description: "Vedere chi ha modificato che cosa e quando, tenere Manager aggiornato e capire i numeri di versione."
sourceHash: "0a3f02673854"
---
## Cronologia

Manager registra ogni modifica fatta in un'azienda: ogni record creato, modificato o eliminato.

Aprire l'azienda e fare clic su `History` in alto a destra. Serve l'accesso completo all'azienda.

| Colonna | Mostra |
|---|---|
| `Timestamp` | Quando |
| `User` | Chi. Nell'edizione desktop c'è un solo utente |
| `Description` | Quale record |
| `Action` | Creazione, aggiornamento o eliminazione |

Filtrare per utente, per tipo di record o per azione. Fare clic su `View` in una riga per vedere i valori del record prima e dopo, con i vecchi valori barrati.

Per vedere la cronologia di un solo record, aprire il record con `View` e fare clic sul piccolo pulsante `History` in fondo alla schermata. Risponde alla domanda «quando è stata creata questa fattura, e chi l'ha modificata da allora?» senza bisogno di cercare.

L'invio di un'email non è una modifica alla contabilità, quindi non compare in `History`. Le email inviate hanno un elenco a parte: vedere più avanti.

A che cosa serve:

- **Qualcosa è cambiato e non si sa perché.** Trovare il record in `History` e vedere chi lo ha modificato e com'era prima.
- **Qualcosa è stato eliminato.** `History` mostra che cosa conteneva, così lo si può inserire di nuovo.
- **Una modifica va annullata.** Il pulsante `Undo` in fondo a una pagina della cronologia riporta ai valori precedenti le modifiche mostrate in quella pagina. Se una sola azione ha modificato più record, vengono ripristinati tutti insieme. Un annullamento non può a sua volta essere annullato, quindi leggere prima ciò che la pagina elenca.
- **Revisione.** Un titolare o un commercialista può scorrere ciò che è stato inserito dall'ultima volta che ha controllato.

::: warning Prima di annullare
- `Undo` non è limitato all'ultima modifica. Si può annullare qualsiasi voce dell'elenco, in qualsiasi ordine.
- Funziona solo se il record è ancora come quella modifica lo ha lasciato. Se nel frattempo il record è stato modificato di nuovo, non succede nulla: annullare prima la modifica successiva, oppure correggere il record a mano.
- Una voce annullata scompare da `History`.
- I record rimandano l'uno all'altro. Annullare la creazione di un bene immobilizzato, per esempio, ha effetto sulla fattura d'acquisto con cui è stato comprato. Quando altri record dipendono da quello che si sta ripristinando, fare prima un [backup](/admin/backup/).
:::

La cronologia fa parte del file dell'azienda, quindi viaggia insieme ai backup.

## Email e allegati

Accanto a `History`:

- `Emails` elenca tutte le email inviate dall'azienda, con il relativo stato.
- `Attachments` elenca tutti i file allegati a qualsiasi record, non appena ne esiste almeno uno.

## Aggiornare Manager

Manager viene migliorato di continuo e le nuove versioni escono spesso. Non è necessario installarle tutte. Aggiornare quando una versione contiene qualcosa che interessa, oppure ogni mese o due per restare al passo.

### Numeri di versione

Un numero di versione è composto da una data e da un numero di build: `26.5.15.3605` è la versione rilasciata il 15 maggio 2026. L'elenco delle versioni, con le novità di ciascuna, si trova su [www.manager.io/releases](https://www.manager.io/releases/).

La versione in uso è indicata in grigio in fondo a ogni schermata. Nell'edizione desktop si trova anche in `Help` → `About`. Indicarla quando si chiede assistenza.

### Edizione desktop

1. Fare un [backup](/admin/backup/) di ogni azienda.
2. Scaricare la versione corrente da [www.manager.io/download](https://www.manager.io/download/).
3. Installarla sopra quella vecchia. Non disinstallare nulla prima. Su macOS, trascinare il nuovo Manager in Applicazioni e lasciare che sostituisca la vecchia copia.

L'installazione non tocca i dati. Ogni azienda viene aggiornata automaticamente la prima volta che la si apre.

### Edizione server

Vedere [Edizione server](/admin/server-edition/).

### Edizione cloud

Usa sempre l'ultima versione. Non c'è nulla da fare.

::: warning Non si può tornare indietro
Dopo che una versione più recente ha aperto un'azienda, una versione precedente non la apre più. Questo conta quando sono coinvolti due computer: se il commercialista aggiorna e rimanda indietro l'azienda, bisogna aggiornare a propria volta prima di poterla importare. L'edizione cloud è sempre all'ultima versione, quindi aggiornare l'edizione desktop prima di importare un backup proveniente dal cloud.

Se mai fosse necessario tornare a una versione precedente, l'unico modo è ripristinare un backup fatto prima dell'aggiornamento.
:::

## Lingua e aspetto

- Il selettore della lingua nella barra superiore cambia la lingua delle schermate di Manager per chi lo usa. Non cambia i dati né ciò che viene stampato con parole proprie. Manager è disponibile in una settantina di lingue.
- Il selettore della modalità scura è lì accanto.

### Che cosa traduce, e che cosa non traduce, un cambio di lingua

Manager traduce le proprie parole: nomi delle schede, etichette dei campi, pulsanti, titoli dei rendiconti e nomi dei conti predefiniti. Non traduce nulla di ciò che è stato digitato dall'utente: i conti e i gruppi creati, i nomi degli articoli, le descrizioni, i nomi dei campi personalizzati, i piè di pagina.

Le etichette predefinite sui documenti stampati seguono la lingua in cui si sta lavorando in quel momento. Per produrre una fattura in francese per un cliente, passare al francese, aprire la fattura e stamparla o inviarla per email, poi tornare alla lingua di partenza.

Se si lavora in due lingue:

- Dare ai propri conti un nome in entrambe, per esempio «Donaciones | Donations». I conti predefiniti vengono tradotti automaticamente.
- Scrivere descrizioni, condizioni di pagamento e piè di pagina nella lingua di chi leggerà il documento.
- Passare da una lingua all'altra e controllare i documenti in ciascuna prima di inviarli.

Con arabo, dhivehi, ebraico, curdo, pashto, persiano o urdu, l'intera schermata, e i documenti, vanno da destra a sinistra.

## Recuperare spazio su disco

Nella schermata `Businesses`, ogni azienda mostra la dimensione del proprio file. Fare clic sulla dimensione per arrivare a `Vacuum`, che ricostruisce il file e libera lo spazio lasciato dai record eliminati. Serve di rado.

## Data di chiusura

Per impedire che i periodi conclusi vengano modificati, vedere [Data di chiusura](/accountants/lock-date/).
