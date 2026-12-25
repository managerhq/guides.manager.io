---
title: "Investimenti"
description: "Registrare le azioni e gli altri titoli detenuti dall'azienda e mostrarli al valore di mercato."
sourceHash: "7a347889c95d"
---
La scheda `Investments` è destinata ai titoli posseduti dall'azienda: azioni, quote di fondi, obbligazioni. Manager tiene traccia della quantità di ciascuno e li mostra nello stato patrimoniale al valore di mercato.

Non è destinata ai depositi vincolati o ai conti di risparmio, che sono [conti bancari](/banking/bank-accounts/), né alle attrezzature dell'azienda, che sono [immobilizzazioni](/assets/fixed-assets/).

## Configurazione

1. Attivare `Investments` con `Customize`.
2. Fare clic su `New Investment`. Compilare il campo `Name` e, facoltativamente, il campo `Code`, per esempio con il simbolo del titolo (ticker).

Compaiono due conti: `Investments` (attività) e `Investment gains (losses)` (ricavi).

## Acquistare

Registrare un pagamento.

1. Attivare la colonna della quantità: selezionare `Column` → `Qty`.
2. Sulla riga scegliere il conto `Investments` e poi l'investimento.
3. Inserire nel campo `Qty` la quantità acquistata, e il prezzo.

## Vendere

Registrare un incasso allo stesso modo: il conto `Investments`, l'investimento, nel campo `Qty` la quantità venduta, e il prezzo. Inserire la quantità come numero positivo. Un pagamento aggiunge unità alla posizione e un incasso le toglie.

## Commissioni di intermediazione e altre spese

Una commissione su una vendita riduce il denaro incassato. Aggiungerla all'incasso come seconda riga, su un conto di costo come «Commissioni di intermediazione», con importo **negativo**.

::: example
Si vendono 10 azioni a 75.00 e l'intermediario trattiene 15.00. L'incasso ha una riga di 10 azioni a 75.00 su `Investments` e una riga di −15.00 su «Commissioni di intermediazione». Il totale, 735.00, è ciò che arriva sul conto bancario.
:::

Una commissione su un acquisto è una seconda riga, positiva, del pagamento. Se vada su un conto di costo oppure sia aggiunta al costo dell'investimento, registrandola su `Investments` → l'investimento, dipende dalle norme fiscali e contabili applicabili. Chiedere al proprio commercialista.

## Prezzi di mercato

Andare in `Settings` → `Investment Market Prices` e fare clic su `New Investment Market Price`. Compilare i campi `Date` e `Investment` e inserire il prezzo unitario. Se il prezzo è quotato in una valuta estera, scegliere la valuta.

Aggiungere un prezzo ogni volta che si vuole aggiornare la valutazione: per esempio a ogni fine mese o a fine esercizio.

## Come sono valutati gli investimenti

Lo stato patrimoniale mostra ogni investimento a **quantità × l'ultimo prezzo di mercato** con data uguale o anteriore a quella del rendiconto.

La differenza tra questo valore e quanto è stato pagato va nella voce `Investment gains (losses)` del conto economico. Come per le valute estere, Manager la calcola ogni volta che viene generato un rendiconto. Non si registra mai una rivalutazione.

La scheda `Investments` mostra per ciascun investimento `Qty`, `Market price` e `Market value`.

::: example
Si acquistano 100 azioni a 20.00: costo 2,000. A fine esercizio il prezzo di mercato è 23.00.

- Stato patrimoniale: `Investments` 2,300.
- Conto economico: `Investment gains (losses)` 300.

L'anno successivo si vendono tutte le 100 azioni a 22.00 e si incassano 2,200. Quell'anno mostra una perdita di 100. Nei due anni l'utile è di 200, che è quanto si è effettivamente guadagnato.
:::

`Reports` → `Realized investment gains (losses)` mostra la parte degli utili derivante da vendite effettive.

Finché per un investimento non esiste un prezzo di mercato con data uguale o anteriore a quella del rendiconto, l'investimento è iscritto a quanto è stato pagato.

## Dividendi e interessi

Registrare un incasso su un conto di ricavo come «Dividendi attivi». Non modifica la quantità né il valore dell'investimento.
