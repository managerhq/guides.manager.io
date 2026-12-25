---
title: "Regole bancarie"
description: "Come insegnare a Manager a categorizzare da solo le transazioni bancarie importate, in base alle parole contenute nella loro descrizione."
sourceHash: "aab639849be3"
---
Una regola bancaria dice: «quando una transazione importata ha questo aspetto, categorizzala così». Dopo qualche mese passato a creare regole, la maggior parte di ogni importazione si categorizza da sola.

Le regole si applicano solo alle transazioni importate e non categorizzate. Non modificano mai le transazioni inserite a mano o già categorizzate.

## Creare una regola

Il modo più semplice è partire dall'elenco delle transazioni non categorizzate: accanto a una transazione a cui non corrisponde alcuna regola, usare il pulsante per creare una regola. Manager compila la descrizione automaticamente.

In alternativa, andare in `Settings` → `Bank Rules`. Ci sono due elenchi: `Receipt Rules` per il denaro in entrata e `Payment Rules` per il denaro in uscita. Fare clic su `New Receipt Rule` o su `New Payment Rule`.

### Le condizioni

Perché la regola corrisponda, tutte le condizioni devono essere vere.

| Condizione | Significato |
|---|---|
| `If bank account is:` | La regola vale solo per questo conto. Lasciare vuoto per qualsiasi conto |
| `... and amount is` | `Any amount`, `Exactly`, `More than` o `Less than` una certa cifra |
| `... and description contains` | Una o più parole o frasi. La descrizione della transazione deve contenerle tutte. Maiuscole e minuscole non contano |

Una regola richiede almeno una parola della descrizione. Una regola che non ne ha non corrisponde mai.

### Il risultato

| Campo | Significato |
|---|---|
| `Paid by` o `Payee` | Il cliente, il fornitore o un altro nome da indicare nella transazione |
| Righe | Una o più righe, ciascuna con un valore in `Account` o `Item` e, facoltativamente, `Description`, `Tax Code` e `Division` |

Per suddividere una transazione, aggiungere più di una riga. Ogni riga prende un valore in `Exact amount` oppure in `Percentage`. Le percentuali si applicano a ciò che resta dopo aver tolto gli importi esatti.

## Esempi

**Affitto al proprietario dei locali**

- La descrizione contiene: `ACME PROPERTY`
- Riga: conto `Rent`

**Commissioni bancarie, sempre di piccolo importo**

- La descrizione contiene: `FEE`
- L'importo è: `Less than` 50
- Riga: conto `Bank charges`

**Una bolletta telefonica per il 30% privata**

- La descrizione contiene: `TELCO MOBILE`
- Riga 1: conto `Telephone`, `Percentage` 70
- Riga 2: conto `Capital Accounts` → titolare → prelievi, `Percentage` 30

**Un cliente abituale che paga con bonifico**

- La descrizione contiene: `BLUE HARBOUR CAFE`
- Pagato da: cliente Blue Harbour Café
- Riga: conto `Accounts receivable` → Blue Harbour Café

Manager applica poi il denaro alla fattura non pagata più vecchia di quel cliente. Vedere [Incassare i pagamenti](/sales/getting-paid/).

## Quando corrisponde più di una regola

Manager usa la più specifica: la regola le cui parole della descrizione sono complessivamente più lunghe. Quindi una regola per `FUEL STATION MAIN ST` prevale su una regola per `FUEL`.

## Applicare le regole

1. In `Bank and Cash Accounts`, fare clic sul numero sotto `Uncategorized Receipts` o `Uncategorized Payments`.
2. Le righe a cui corrisponde una regola mostrano il conto suggerito.
3. Se un suggerimento è sbagliato perché è sbagliata la regola, fare clic su `Edit Bank Rule` nella riga e correggere la regola.
4. Spuntare le righe con cui si è d'accordo, oppure spuntarle tutte.
5. Fare clic su `Batch Update`.

Le transazioni categorizzate a mano con `Edit` escono subito dall'elenco, quindi ciò che si spunta è di norma solo ciò che le regole hanno riconosciuto.

## Consigli per regole efficaci

- **Usare il testo più breve che sia univoco.** Le descrizioni bancarie contengono spesso date e numeri di riferimento che cambiano. Cercare `NETFLIX`, non `NETFLIX.COM 0412 REF 88213`.
- **Usare la condizione sull'importo per distinguere** due cose dello stesso beneficiario, come un abbonamento mensile e uno annuale.
- **Inserire il nome nella regola.** Le transazioni importate arrivano senza cliente né fornitore. Una regola è il modo più semplice per compilare `Paid by` o `Payee`.
- **Lasciare fuori i casi isolati.** Una transazione che non si ripeterà si categorizza più in fretta con `Edit` che con una regola che non servirà una seconda volta.
- **Controllare i suggerimenti prima di applicarli.** Una regola che riconosce `SHELL` riconoscerà anche «SHELLEY CONSULTING».
- **Fare pulizia.** Contrassegnare come inattive le regole dei fornitori con cui non si lavora più.
