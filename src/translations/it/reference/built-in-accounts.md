---
title: "Conti predefiniti"
description: "Riferimento: ogni conto che Manager crea da sé, dove si trova, che cosa lo fa comparire e a che cosa serve."
sourceHash: "1efad2ad0ded"
---
Manager aggiunge conti al [piano dei conti](/accountants/chart-of-accounts/) man mano che si iniziano a usare le varie funzioni. Si possono rinominare, dotare di un codice e spostare in un altro gruppo. Non si possono eliminare finché la funzione che li richiede è in uso. Scompaiono quando non lo è più.

## Stato patrimoniale: attività

| Conto | Compare quando | Contiene |
|---|---|---|
| `Cash & cash equivalents` | Si aggiunge un conto bancario o in contanti | Il totale di tutti i conti bancari e in contanti |
| `Accounts receivable` | Si aggiunge un cliente | Quanto i clienti devono all'azienda |
| `Inventory on hand` | Si aggiunge un articolo di inventario | Il costo delle scorte di proprietà |
| `Negative inventory clearing` | Si aggiunge un articolo di inventario | Il costo attribuito agli articoli la cui quantità posseduta è zero o negativa. Di norma è vuoto |
| `Fixed assets, at cost` | Si aggiunge un'immobilizzazione materiale | Quanto è stato pagato per le immobilizzazioni materiali |
| `Fixed assets, accumulated depreciation` | Si aggiunge un'immobilizzazione materiale | L'ammortamento imputato fino a oggi (un importo negativo) |
| `Intangible assets, at cost` | Si aggiunge un'immobilizzazione immateriale | Quanto è stato pagato per le immobilizzazioni immateriali |
| `Intangible assets, accumulated amortization` | Si aggiunge un'immobilizzazione immateriale | L'ammortamento imputato fino a oggi |
| `Investments` | Si aggiunge un investimento | Gli investimenti al valore di mercato |
| `Special Accounts` | Si aggiunge un conto speciale | Il totale dei conti speciali assegnati al conto di controllo predefinito |
| `Billable time` | Si registra tempo fatturabile | Il lavoro svolto e non ancora fatturato |
| `Billable expenses` | Si attivano le spese fatturabili | I costi da riaddebitare ai clienti |
| `Withholding tax receivable` | Lo si attiva in `Settings` → `Withholding tax` | L'imposta trattenuta dai clienti, in attesa delle certificazioni |
| `Withholding tax` | Si registra una ricevuta di ritenuta d'acconto | La ritenuta d'acconto certificata che si può far valere |

## Stato patrimoniale: passività

| Conto | Compare quando | Contiene |
|---|---|---|
| `Accounts payable` | Si aggiunge un fornitore | Quanto l'azienda deve ai fornitori |
| `Tax payable` | Si aggiunge un codice di tassazione con una percentuale, sul conto predefinito | L'imposta incassata meno l'imposta pagata: quanto è dovuto all'autorità fiscale |
| `Employee clearing account` | Si aggiunge un dipendente | Quanto l'azienda deve ai dipendenti, o quanto i dipendenti devono all'azienda |
| `Expense claims` | Si aggiunge un pagatore di note spese | Quanto l'azienda deve alle persone che hanno pagato costi aziendali |
| `Withholding tax payable` | Lo si attiva in `Settings` → `Withholding tax` | L'imposta trattenuta ai fornitori e dovuta all'autorità fiscale |
| `Interdivisional loan` | Si aggiunge una divisione | Quanto le divisioni si devono a vicenda. Per l'azienda nel suo insieme il saldo è zero |

## Stato patrimoniale: patrimonio netto

| Conto | Compare quando | Contiene |
|---|---|---|
| `Retained earnings` | Sempre | Tutti gli utili e le perdite fino a oggi, più le contropartite dei saldi iniziali e le registrazioni dirette |
| `Capital Accounts` | Si aggiunge un conto capitale | Le quote dei titolari |
| `Inter Account Transfers` | Si aggiunge un conto bancario o in contanti | Un conto transitorio per i trasferimenti registrati come pagamenti e incassi separati. Dovrebbe essere a zero |
| `Suspense` | Sempre, ma è visibile solo quando ha un saldo | Gli importi che Manager non è riuscito a collocare. Dovrebbe essere a zero |

## Conto economico: ricavi

| Conto | Compare quando | Contiene |
|---|---|---|
| `Inventory - sales` | Si aggiunge un articolo di inventario | Le vendite di articoli di inventario |
| `Billable time - invoiced` | Si registra tempo fatturabile | Il tempo fatturato |
| `Billable time - movement` | Si registra tempo fatturabile | Il tempo registrato meno il tempo fatturato o stralciato |
| `Billable expenses - invoiced` | Si attivano le spese fatturabili | Le spese riaddebitate |
| `Late payment fees` | Si registrano interessi di mora | Gli interessi di mora addebitati ai clienti |
| `Investment gains (losses)` | Si aggiunge un investimento | La variazione del valore di mercato degli investimenti |

## Conto economico: costi

| Conto | Compare quando | Contiene |
|---|---|---|
| `Inventory - cost` | Si aggiunge un articolo di inventario | Il costo degli articoli di inventario venduti |
| Svalutazioni dell'inventario | Si registra una svalutazione dell'inventario | Il costo delle scorte stralciate |
| `Billable expenses - cost` | Si attivano le spese fatturabili | Il costo delle spese riaddebitate |
| `Fixed assets - depreciation` | Si aggiunge un'immobilizzazione materiale | L'ammortamento del periodo |
| `Fixed assets - loss on disposal` | Si dismette un'immobilizzazione materiale | Il valore contabile dei beni dismessi, meno il ricavato |
| `Intangible assets - amortization` | Si aggiunge un'immobilizzazione immateriale | L'ammortamento del periodo |
| `Intangible assets - loss on disposal` | Si dismette un'immobilizzazione immateriale | Il valore contabile delle immobilizzazioni immateriali dismesse, meno il ricavato |
| `Foreign exchange gains (losses)` | Si aggiunge una valuta estera | Gli utili e le perdite su cambi, realizzati e non realizzati |
| `Rounding expense` | Si usa `Rounding` in una fattura di vendita | Le differenze di arrotondamento |

## I conti di controllo e le loro versioni personalizzate

Molti dei conti dello stato patrimoniale elencati sopra sono conti di controllo: una sola riga che riunisce il totale di un partitario. Se ne possono creare altri, di ogni tipo, in `Settings` → `Control Accounts`, per poi assegnarvi le registrazioni. Quando nulla usa più quello predefinito, questo scompare. Vedere [Conti di controllo](/accountants/control-accounts/).

## I conti creati dall'utente

Tutto il resto: i conti di vendita per i servizi, ogni costo ordinario, i prestiti, il capitale sociale, ratei e risconti. Vedere [Piano dei conti](/accountants/chart-of-accounts/).
