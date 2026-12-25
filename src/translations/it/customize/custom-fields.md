---
title: "Campi personalizzati"
description: "Aggiungere ai moduli campi propri: un numero d'ordine sulle fatture, un identificativo fiscale sui clienti, un numero di serie sulle righe."
sourceHash: "5227818c96b7"
---
I moduli di Manager contengono i campi di cui ha bisogno ogni azienda. I campi personalizzati permettono di aggiungere quelli che servono solo alla propria.

Esempi:

- Un «Numero d'ordine» sulle fatture di vendita
- Un «Identificativo fiscale» su clienti e fornitori
- Un elenco a discesa «Venditore» sulle fatture di vendita, per analizzare le vendite per persona
- Un «Numero di serie» su ogni riga di una fattura
- Una data «Scadenza della garanzia» sulle immobilizzazioni
- Una foto del prodotto sugli articoli di inventario

## Creare un campo personalizzato

Andare in `Settings` → `Custom Fields`. I campi sono organizzati per tipo:

| Tipo | Contiene | Esempio |
|---|---|---|
| `Text Custom Fields` | Una sola riga, un paragrafo oppure una scelta da un elenco a discesa | Numero d'ordine, note, venditore |
| `Number Custom Fields` | Un numero | Peso, ore |
| `Date Custom Fields` | Una data | Scadenza della garanzia |
| `Checkbox Custom Fields` | Sì o no | «Contratto firmato ricevuto» |
| `Multiple Value Custom Fields` | Più scelte da un elenco | Etichette |
| `Image Custom Fields` | Un'immagine | Foto del prodotto, firma |

Aprire il tipo desiderato e fare clic su `New Custom Field`.

| Impostazione | Che cosa fa |
|---|---|
| `Name` | L'etichetta del campo nel modulo |
| `Placement` | I moduli in cui compare il campo. Uno stesso campo può essere inserito in più moduli: un campo «Identificativo fiscale» sia sui clienti sia sui fornitori |
| `Position` | Un numero. I campi con i numeri più bassi vengono per primi |
| `Description` | Testo di aiuto mostrato sotto il campo |
| `Show custom field on printed documents` | Stampa il campo sul documento |
| `Show at the top of printed documents` | Lo stampa nella parte alta del documento anziché in fondo |
| `Exclude from copying or cloning` | Il valore non viene riportato quando un documento viene clonato o copiato in un altro tipo di documento |
| `Inactive` | Nasconde il campo senza perdere i valori già inseriti |

Per i campi di testo si sceglie inoltre il tipo (riga singola, paragrafo, elenco a discesa) e, per un elenco a discesa, le opzioni, una per riga.

## Dove si possono inserire i campi

Nei dettagli dell'azienda; su conti bancari, clienti, fornitori, dipendenti, articoli di inventario, articoli non inventariati, immobilizzazioni materiali e immateriali, conti capitale e conti speciali, codici di tassazione e cartelle; e su quasi ogni tipo di documento.

Per preventivi di vendita, ordini, fatture, note di credito, documenti di trasporto, note di addebito, ricevute di beni e trasferimenti di inventario, un campo può essere inserito sul documento nel suo insieme oppure su **ogni riga**.

## Che cosa si può fare con un campo personalizzato

| Uso | Come |
|---|---|
| Mostrarlo come colonna in un elenco | `Edit columns` nella scheda |
| Cercare in base al suo valore | La casella `Search` cerca anche al suo interno |
| Filtrare e totalizzare in base al suo valore | Una [query avanzata](/reports/custom-reports/) |
| Stamparlo sui documenti | `Show custom field on printed documents`, oppure inserirlo in un [piè di pagina o in un tema](/customize/themes-and-footers/) |
| Assegnargli un valore predefinito | `Form Defaults` nella scheda |
| Analizzare le vendite in base al suo valore | `Reports` → `Sales Invoice Totals by Custom Field` |
| Compilarlo per molti record in una volta | `Batch Update`: vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/) |

## I campi personalizzati dei clienti passano ai loro documenti

Un campo del cliente, come il suo identificativo fiscale, può essere stampato sulle sue fatture tramite un piè di pagina o un tema, così basta inserirlo una volta sola.

## Campi numerici sulle righe

Un campo personalizzato numerico inserito sulle righe mostra un totale in fondo alla colonna sul documento stampato. Selezionare `Hide total amount` sul campo se un totale non ha senso, come per un campo «Larghezza».

## Campo personalizzato, progetto, divisione o conto?

| Si vuole | Usare |
|---|---|
| Registrare informazioni aggiuntive ed eventualmente usarle come filtro | Un campo personalizzato |
| Vedere l'utile di una commessa | Un [progetto](/accountants/divisions-and-projects/) |
| Vedere il conto economico e lo stato patrimoniale di una filiale | Una [divisione](/accountants/divisions-and-projects/) |
| Vedere un totale nei prospetti di bilancio | Un conto |

## Aziende meno recenti

Le aziende create molto tempo fa possono avere i propri campi in `Settings` → `Obsolete Features` → `Classic Custom Fields`. I nuovi campi vanno creati in `Custom Fields`.
