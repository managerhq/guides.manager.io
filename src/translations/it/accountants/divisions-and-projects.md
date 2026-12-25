---
title: "Divisioni e progetti"
description: "Due modi per vedere l'utile di una parte dell'azienda. Le divisioni per le parti permanenti, come le filiali; i progetti per i lavori che hanno un inizio e una fine."
sourceHash: "bb71ad9292a0"
---
Un'unica contabilità può comunque rispondere a domande come «come sta andando la filiale di Sydney?» oppure «abbiamo guadagnato con la ristrutturazione Smith?». Manager offre due strumenti per questo.

| | Divisioni | Progetti |
|---|---|---|
| Per | Parti permanenti dell'azienda: filiali, reparti, fondi, linee di prodotto | Lavori con un inizio e una fine: un appalto edile, un evento, un incarico per un cliente |
| Segue | Ricavi, costi e anche attività e passività | Solo ricavi e costi |
| Si configura in | `Settings` → `Divisions` | La scheda `Projects` |
| Fornisce | Un conto economico e uno stato patrimoniale per divisione, affiancati | Un dato di utile per progetto |

Si possono usare entrambi contemporaneamente.

## Divisioni

### Crearle

`Settings` → `Divisions` → `New Division`. Compilare il campo `Name` e, facoltativamente, il campo `Code`.

Quando una divisione chiude, modificarla e spuntare `Inactive`. Non viene più proposta nelle nuove transazioni e resta nei rendiconti dei periodi precedenti.

### Contrassegnare le transazioni

Quando esiste una divisione, compare un campo `Division` in due tipi di posizione.

**Sulle righe delle transazioni**, quando il conto della riga è un conto di ricavo o di costo, un conto dello stato patrimoniale creato dall'utente o il conto `Retained earnings`. Si sceglie la divisione per quella riga.

**Sui record**, per ciò che appartiene per intero a una sola divisione. La divisione si imposta una volta sul record e tutte le sue transazioni la seguono:

- conti bancari e in contanti
- clienti e fornitori
- dipendenti
- immobilizzazioni materiali e immateriali
- articoli di inventario
- conti capitale e conti speciali
- pagatori delle note spese

Un record senza divisione appartiene all'azienda nel suo complesso. Il suo saldo compare nei prospetti dell'intera azienda e non nella colonna di alcuna divisione.

Per ripartire un costo tra più divisioni, inserirlo su più righe, una per divisione, ciascuna con la propria parte dell'importo.

::: tip Aggiungere le divisioni a un'azienda esistente
Non occorre ricominciare da capo. Creare le divisioni, poi modificare ogni conto bancario, cliente, fornitore, immobilizzazione e altro record e sceglierne la divisione. Le transazioni precedenti seguono.
:::

### Quando le divisioni hanno rapporti tra loro

Se il conto bancario di una divisione paga un costo di un'altra divisione, la prima ha prestato denaro alla seconda. Manager mantiene in pareggio ogni divisione registrando la differenza in un conto chiamato `Interdivisional loan`. Compare nello stato patrimoniale di una divisione e si azzera a livello dell'intera azienda.

### Rendiconti per divisione

In `Profit and Loss Statement`, `Balance Sheet` e `Trial Balance`, ogni colonna può essere impostata su una divisione. Aggiungere una colonna per divisione per confrontarle fianco a fianco, e lasciare vuoto il campo `Division` in un'ulteriore colonna per mostrare l'intera azienda. Vedere [Prospetti di bilancio](/reports/financial-statements/).

La colonna di una divisione contiene solo ciò che è contrassegnato con quella divisione. I ricavi e i costi non contrassegnati compaiono soltanto nella colonna dell'intera azienda, quindi la somma delle colonne delle divisioni può non coincidere con essa.

`Reports` → `Division Exception Report` trova ciò che ci si è dimenticati di contrassegnare. Per un dato periodo elenca i conti di ricavo e di costo che hanno importi senza divisione. Fare clic su un importo per vedere le transazioni e aprire ciascuna con `Edit` per aggiungere la divisione. Il rendiconto può dire soltanto che una divisione manca, non che quella scelta sia giusta.

## Progetti

### Crearli

Attivare la scheda `Projects` con `Customize`. Fare clic su `New Project` e compilare il campo `Name`.

### Contrassegnare le transazioni

Un campo `Project` compare sulle righe di incassi, pagamenti, fatture di vendita e d'acquisto, note di credito e di addebito, scritture contabili, note spese, buste paga, svalutazioni dell'inventario e ordini d'acquisto. Viene proposto quando la riga è un ricavo o un costo. Le righe che spostano soltanto denaro tra conti dello stato patrimoniale, come il pagamento di una fattura, non vengono contrassegnate. Il ricavo o il costo è già stato contrassegnato sulla fattura, e contrassegnare anche il pagamento lo conteggerebbe due volte.

Non aggiungere conti al piano dei conti per un progetto. I progetti finiscono, mentre i conti restano nei prospetti per sempre.

### Leggere la scheda Progetti

| Colonna | Significato |
|---|---|
| `Income` | Ricavi contrassegnati con il progetto |
| `Expenses` | Costi contrassegnati con il progetto |
| `Profit` | Ricavi meno costi. Fare clic per ottenere un prospetto dell'utile del progetto |
| `Purchase Orders` | Ordini d'acquisto del progetto non ancora fatturati: costi per i quali ci si è già impegnati |
| `Revised profit` | Utile meno tali impegni |

Quando un progetto è concluso, spuntare `Inactive` sul progetto. Scompare dagli elenchi e conserva il proprio storico.

## Quale usare?

- Se un giorno se ne potrebbe volere uno **stato patrimoniale**, o se esisterà finché esiste l'azienda: una divisione.
- Se ha una fine e interessa solo sapere se ha reso: un progetto.
- Se si vuole soltanto etichettare qualcosa, ad esempio quale venditore ha concluso una vendita, usare invece un [campo personalizzato](/customize/custom-fields/).
