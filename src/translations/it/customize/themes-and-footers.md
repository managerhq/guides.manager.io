---
title: "Temi e piè di pagina"
description: "Cambiare l'aspetto delle fatture e degli altri documenti e aggiungere in fondo un testo, come le coordinate bancarie e le condizioni."
sourceHash: "6bffc3093548"
---
Tre elementi determinano l'aspetto di un documento stampato:

| Che cosa | Determina | Impegno |
|---|---|---|
| Dettagli dell'azienda | Nome, indirizzo e logo in alto | Un minuto |
| Piè di pagina | Il testo in fondo: coordinate per il pagamento, condizioni, note | Pochi minuti |
| Temi | L'intera impaginazione | Maggiore. Richiede di conoscere l'HTML, o un aiuto |

Alla maggior parte delle aziende bastano i primi due.

## Dettagli dell'azienda

`Settings` → `Business Details`. Inserire nome e indirizzo e aggiungere il logo in `Image`. Compaiono su ogni documento.

## Piè di pagina

Un piè di pagina è un blocco di testo stampato in fondo a un documento. Piè di pagina tipici:

- Coordinate del conto bancario per il pagamento
- Termini di pagamento e condizioni per gli interessi di mora
- Una nota di ringraziamento
- Diciture di legge che il proprio Paese richiede sulle fatture

### Creare un piè di pagina

1. Andare in `Settings` → `Footers`.
2. Scegliere il tipo di documento: fatture di vendita, preventivi di vendita, ordini d'acquisto, buste paga e così via. Ogni tipo ha il proprio elenco.
3. Fare clic su `New Footer`.
4. Inserire in `Name` un nome a uso interno e compilare `Content`.

`Content` può essere testo semplice o HTML. Il modulo elenca i campi unione che si possono inserire: segnaposto che, al momento della stampa, vengono sostituiti con i valori del documento.

Il testo semplice mantiene gli a capo. L'HTML permette di controllare l'aspetto:

| Si vuole | Contenuto |
|---|---|
| Condizioni in caratteri piccoli e grigi | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Un riquadro vuoto per la firma | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Usare un piè di pagina per il testo che è uguale su ogni documento, come le coordinate bancarie e le condizioni. Usare un [campo personalizzato](/customize/custom-fields/) per ciò che cambia da un documento all'altro. Il testo formattato va messo in un piè di pagina, non in una descrizione o in un campo personalizzato di testo: questi vengono stampati così come sono scritti, quindi l'HTML vi comparirebbe come codice.

### Usare un piè di pagina

Su un documento, sceglierlo nel campo `Footers`. Se ne può scegliere più di uno: vengono stampati uno dopo l'altro.


Per avere un piè di pagina su ogni nuovo documento di quel tipo, impostarlo in `Form Defaults` nella scheda: aprire `Sales Invoices`, fare clic su `Form Defaults`, scegliere il piè di pagina, fare clic su `Update`.

### Immagini nei piè di pagina

Per includere un'immagine, come una firma o un codice QR per il pagamento, questa deve essere incorporata nell'HTML del piè di pagina come tag `<img>` in Base64.

## Titoli

Ogni tipo di documento ha una casella di controllo `Custom title`. Selezionarla per sostituire l'intestazione predefinita: «Fattura fiscale» al posto di «Fattura», «Pro forma» per un preventivo.

## Temi

Un tema sostituisce l'impaginazione standard dei documenti con una grafica propria.

### Procurarsi un tema già pronto

Aprire `Extensions` nella barra superiore e cercare l'estensione dei temi. Offre modelli grafici che si possono installare senza scrivere nulla. Vedere [Estensioni](/customize/extensions/).

### Creare il proprio

1. Andare in `Settings` → `Themes` e fare clic su `New Theme`.
2. Assegnargli un nome in `Name`.
3. `Template` contiene il progetto grafico. Un nuovo tema parte da uno scheletro funzionante.

Un tema è una pagina HTML completa, con i propri stili e il proprio script. Quando un documento viene mostrato, la pagina ne carica i dati e li impagina. I commenti dello scheletro descrivono i dati e suggeriscono di consegnare lo scheletro a un assistente di intelligenza artificiale insieme a una descrizione della grafica desiderata: un modo pratico per ottenere un tema senza imparare l'HTML.

I temi delle versioni precedenti, scritti nel linguaggio di template Liquid (riconoscibili da tag come `{{ business.name }}`), funzionano ancora, ma i nuovi temi dovrebbero usare il formato attuale.

### Applicare un tema

- Su un solo documento: selezionare `Custom theme` e sceglierlo.
- Su ogni nuovo documento di un tipo: impostarlo in `Form Defaults` in quella scheda.

Un tema non ha una propria anteprima. Tenere aperto in una seconda scheda del browser un documento che usa il tema e aggiornarlo dopo ogni modifica.

## Che cosa compare sul documento

Molti elementi di un documento stampato dipendono da caselle di controllo presenti sul documento stesso, non dal tema:

| Casella di controllo | Effetto |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Mostra queste colonne |
| `Show tax amount column` | Mostra l'imposta per riga |
| `Show item images` | Mostra l'immagine dell'articolo su ogni riga |
| `Hide` → `Due date`, `Balance due` | Omette questi dati |
| `Total amount in base currency` | Aggiunge un totale nella propria valuta sulle fatture in valuta estera |
| `Hide item name on printed documents` (sull'articolo) | Stampa solo il codice dell'articolo |

Impostare in `Form Defaults` quelle che si vogliono sempre.

I formati di data e numero derivano da `Settings` → `Date & Number Format`.
