---
title: "Note spese"
description: "Registrare i costi aziendali che qualcuno ha pagato con il proprio denaro e rimborsarli."
sourceHash: "c3de8b983313"
---
Un dipendente compra la carta per la stampante con la propria carta. Il titolare paga un pranzo di lavoro in contanti, di tasca propria. L'azienda non ha pagato, quindi non c'è alcun pagamento da registrare, ma c'è un costo, e ora l'azienda è in debito con quella persona.

Una nota spese registra entrambe le cose.

Va usata anche per un costo aziendale addebitato su una carta di credito personale. Non configurare la carta personale come conto bancario.

Le note spese funzionano anche per le indennità: una tariffa al chilometro per l'uso dell'auto privata, oppure un'indennità giornaliera per i pasti. Nessun negozio è stato pagato, ma l'azienda ha un costo ed è in debito con la persona. Descrivere l'indennità nel campo `Payee` o `Description`, per esempio «Indennità chilometrica», e inserire sulla riga la quantità e la tariffa.

Attivare `Expense Claims` con `Customize`.

## Chi può essere il pagatore

| Pagatore | Si configura in | L'azienda è poi in debito tramite |
|---|---|---|
| Un dipendente | Scheda `Employees` | `Employee clearing account` |
| Un titolare | Scheda `Capital Accounts` | Il suo conto capitale |
| Chiunque altro | `Settings` → `Expense Claim Payers` | `Expense claims` |

Una stessa persona può essere configurata in più di uno di questi modi. Un socio può essere aggiunto anche come pagatore di note spese, per tenere le spese di tutti i giorni fuori dal suo conto capitale. In tal caso compare due volte nell'elenco `Paid by`: dare quindi alle due voci nomi che si possano distinguere.

## Inserire una nota spese

Aprire `Expense Claims` e fare clic su `New Expense Claim`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | La data riportata sulla ricevuta |
| `Reference` | Facoltativo |
| `Paid by` | La persona che ha pagato |
| `Payee` | Il negozio o il fornitore a cui è andato il denaro |
| `Description` | Facoltativo |
| Righe | `Account` (il costo), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Selezionare se gli importi sulla ricevuta comprendono l'imposta, come avviene di solito |

Dopo il salvataggio, allegare una foto della ricevuta.

Se il costo sarà riaddebitato a un cliente, scegliere come conto `Billable expenses` e poi il cliente. Vedere [Tempo fatturabile e spese fatturabili](/sales/billable-time/).

## Che cosa fa

Una nota spese di un dipendente per 66.00 di cancelleria, compreso il 10% di imposta:

| Conto | Dare | Avere |
|---|--:|--:|
| Cancelleria | 60.00 | |
| Imposte Dovute | 6.00 | |
| Conto di giro Dipendenti (il dipendente) | | 66.00 |

## Rimborsare la persona

Registrare un pagamento sullo stesso conto che la nota spese ha movimentato in avere:

| Il pagatore era | Riga del pagamento |
|---|---|
| Un dipendente | `Employee clearing account` → il dipendente. Oppure aggiungere l'importo al prossimo pagamento della sua retribuzione: la nota spese è già compresa nel suo saldo |
| Un titolare | Spesso nulla. La nota spese ha aumentato quanto l'azienda deve al titolare, come un conferimento. Se invece la si rimborsa: `Capital Accounts` → il titolare |
| Un pagatore di note spese | `Expense claims` → il pagatore |

Un amministratore o un imprenditore individuale configurato come pagatore di note spese può non volere indietro il denaro. In tal caso chiudere la nota spese con una [scrittura contabile](/accountants/journal-entries/): in dare `Expense claims` → il pagatore, in avere il conto finanziamento dell'amministratore o il conto di patrimonio netto del titolare.

## Nota spese o pagamento?

| Chi ha pagato | Usare |
|---|---|
| L'azienda, dal proprio conto bancario, con la propria carta o dalla cassa | Un pagamento |
| Una persona, con il proprio denaro | Una nota spese |
| Un fornitore, a credito | Una fattura d'acquisto |

`Reports` → `Expense Claims Summary` mostra le note spese, i rimborsi e il saldo dovuto per ciascun pagatore di note spese. Non comprende le note spese dei dipendenti, che si trovano nel saldo di ciascun dipendente nella scheda `Employees`, né quelle dei titolari, che si trovano nei loro conti capitale. Se si vogliono le note spese di tutti in un unico rendiconto, configurare tutti come pagatori di note spese.
