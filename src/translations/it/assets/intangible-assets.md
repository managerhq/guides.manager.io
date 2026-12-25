---
title: "Immobilizzazioni immateriali e ammortamento"
description: "Software, licenze, brevetti e avviamento. La stessa idea delle immobilizzazioni materiali, per ciò che non si può toccare."
navTitle: "Immobilizzazioni immateriali"
sourceHash: "d767ff305c8a"
---
Un'immobilizzazione immateriale è qualcosa di valore che non ha forma fisica e dura più di un anno: software acquistato, una licenza, un brevetto, un marchio, un diritto di affiliazione in franchising, l'avviamento derivante dall'acquisto di un'azienda.

Come per un'immobilizzazione materiale, il suo costo viene ripartito sulla vita utile. Anche per le immobilizzazioni immateriali questa ripartizione si chiama **ammortamento**. Tutto il resto funziona allo stesso modo.

| Immobilizzazioni materiali | Immobilizzazioni immateriali |
|---|---|
| Scheda `Fixed Assets` | Scheda `Intangible Assets` |
| Scheda `Depreciation Entries` | Scheda `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## I passaggi

1. Attivare `Intangible Assets` e `Amortization Entries` con `Customize`.
2. Creare il bene: `New Intangible Asset`, compilando i campi `Item name` e `Amortization rate`.
3. Registrare l'acquisto con un pagamento o una fattura d'acquisto. Sulla riga scegliere `Intangible assets, at cost` e poi il bene.
4. Alla fine di ogni periodo, registrare l'ammortamento con `New Amortization Entry`, oppure lasciare che lo calcoli `Reports` → `Amortization Calculation Worksheet` e fare clic su `New Amortization Entry` nel rendiconto.
5. Quando il bene viene venduto o non ha più alcun valore, modificarlo, selezionare `Disposed intangible asset` e inserire la data. Se è stato venduto, registrare prima l'incasso su `Intangible assets, at cost` → il bene, esattamente come per un'immobilizzazione materiale.

Per i dettagli di ogni passaggio, leggere [Immobilizzazioni e ammortamento](/assets/fixed-assets/) e sostituire i nomi servendosi della tabella qui sopra.

Se il bene era già posseduto prima di iniziare a usare Manager, inserirne il costo e l'ammortamento maturato fino a quel momento in `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Un bene che non deriva da un acquisto
Non tutte le immobilizzazioni immateriali vengono acquistate con un'unica transazione. Una parte del prezzo di un'azienda acquistata può essere avviamento o un portafoglio clienti. Costi di sviluppo inizialmente rilevati come costi possono in seguito dover essere iscritti come attività, per esempio un brevetto. In questi casi una [scrittura contabile](/accountants/journal-entries/) sposta l'importo: in dare `Intangible assets, at cost` → il bene, in avere il conto in cui il costo si trova ora. Sono i principi contabili applicabili a stabilire quando ciò è consentito.
:::

## Che cosa rientra

| Di solito un'immobilizzazione immateriale | Di solito un costo |
|---|---|
| Software acquistato a titolo definitivo con licenza pluriennale | Abbonamenti mensili a software |
| Un brevetto o un marchio per il cui acquisto si è pagato | Tasse di rinnovo |
| Un diritto di franchising o di licenza che copre più anni | Canoni di licenza annuali |
| Avviamento pagato acquistando un'azienda | Pubblicità, formazione |

Le norme contabili e fiscali sulle immobilizzazioni immateriali variano. Chiedere al proprio commercialista quali costi vi rientrano.
