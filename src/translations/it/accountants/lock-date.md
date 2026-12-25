---
title: "Data di chiusura"
description: "Impedire che le transazioni di un periodo concluso vengano aggiunte, modificate o eliminate."
sourceHash: "39a4e0c0ca23"
---
Poiché Manager elabora i rendiconti a partire dai documenti, modificare un vecchio documento modifica i vecchi rendiconti. È utile finché un periodo è aperto e pericoloso una volta che i suoi dati sono stati comunicati. La data di chiusura protegge i periodi conclusi.

## Impostarla

1. Andare in `Settings` → `Lock Date`.
2. Spuntare `Lock accounting periods`.
3. Inserire in `Until` l'ultimo giorno del periodo da proteggere.
4. Fare clic su `Update`.

Finché è impostata una data di chiusura, nella parte superiore dell'azienda compare un lucchetto. Passandovi sopra con il puntatore si vede la data. Facendovi clic si va direttamente al modulo `Lock Date`.

## Che cosa blocca

Le transazioni con data **uguale o anteriore** alla data di chiusura non possono essere:

- create,
- eliminate, oppure
- modificate in un modo che cambierebbe i conti.

In una transazione bloccata si può ancora correggere ciò che non incide sugli importi, come una descrizione.

Blocca inoltre:

- i tassi di cambio e i costi unitari dell'inventario con data nel periodo bloccato,
- l'uso di `Batch Delete` sulle transazioni bloccate,
- le righe di estratto conto bancario importate con data uguale o anteriore alla data di chiusura, che vengono saltate.

`Inventory Cost Correction` ricalcola soltanto le date successive alla data di chiusura.

## Quando spostarla

| Quando | Impostare la data di chiusura su |
|---|---|
| È stata presentata una dichiarazione fiscale per un periodo | L'ultimo giorno di quel periodo |
| Il commercialista ha terminato il bilancio dell'anno | La data di fine esercizio |
| Un mese è stato completato e verificato | L'ultimo giorno di quel mese, se si vuole un controllo mese per mese |

## Modificare un periodo bloccato

Se è necessario correggere qualcosa in un periodo bloccato:

1. Andare in `Settings` → `Lock Date` e spostare la data all'indietro, oppure togliere la spunta dalla casella.
2. Apportare la modifica.
3. Impostare di nuovo la data di chiusura.

Mentre il blocco è disattivato il lucchetto viene mostrato aperto, per ricordare di riattivarlo.

La data di chiusura è una protezione contro gli errori accidentali, non una barriera di sicurezza: chiunque possa aprire l'impostazione `Lock Date` può modificarla. Nelle edizioni server e cloud, concedere questo permesso solo a chi deve averla. Vedere [Utenti e permessi](/admin/users-and-permissions/).

::: warning Riflettere prima di sbloccare
Se i dati del periodo sono già stati trasmessi a un'autorità fiscale, a una banca o ai soci, una modifica fa sì che la contabilità non corrisponda più a quanto comunicato. Spesso è meglio effettuare la correzione nel periodo corrente e annotarne il motivo.
:::
