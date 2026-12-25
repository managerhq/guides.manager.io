---
title: "Conti capitale"
description: "Tenere traccia di quanto ciascun titolare ha versato nell'azienda, ha prelevato e ha guadagnato."
sourceHash: "7187821dab87"
---
Un conto capitale registra la quota di un titolare nell'azienda. Si usa per imprenditori individuali, soci e membri di aziende simili gestite dai titolari.

::: owner
Nella contabilità l'azienda e il suo titolare sono separati, anche se la legge li considera un tutt'uno. Quando il titolare versa denaro proprio sul conto bancario dell'azienda, l'azienda non lo ha guadagnato: lo deve al titolare. Quando il titolare preleva denaro per sé, l'azienda non lo ha speso: gli ha restituito una parte della sua quota. Il conto capitale è il luogo in cui si registrano entrambe le cose.
:::

## Configurazione

1. Attivare `Capital Accounts` con `Customize`.
2. Fare clic su `New Capital Account` e inserire il nome del titolare. Aggiungerne uno per ogni titolare.

Tutti i conti capitale confluiscono nella voce `Capital Accounts` del patrimonio netto nello stato patrimoniale. Il saldo di ciascuno si trova nella scheda `Capital Accounts`.

Quanti ne servono dipende dall'azienda: uno per un imprenditore individuale, uno per ogni socio di una società di persone, uno per ogni beneficiario di un trust, uno per ogni partecipante a un fondo.

La voce dello stato patrimoniale può essere rinominata, per esempio in «Capitale del titolare» per un imprenditore individuale. Modificare il conto in `Settings` → `Chart of Accounts`.

Quando un titolare esce dall'azienda, il suo conto capitale non può essere eliminato, perché vi fanno riferimento delle transazioni. Modificarlo e selezionare `Inactive`.

## Registrare le transazioni del titolare

| Che cosa è successo | Registrare | Riga |
|---|---|---|
| Il titolare versa denaro nell'azienda | Incasso | `Capital Accounts` → il titolare |
| Il titolare preleva denaro | Pagamento | `Capital Accounts` → il titolare |
| L'azienda paga una fattura privata del titolare | Pagamento | `Capital Accounts` → il titolare |
| Il titolare paga un costo aziendale di tasca propria | [Nota spese](/purchases/expense-claims/) con il titolare nel campo `Paid by` | Il conto di costo |
| Il titolare preleva merce di magazzino per sé | [Svalutazione dell'inventario](/inventory/locations-and-write-offs/) | Conto: `Capital Accounts` → il titolare |
| Un pagamento è in parte privato, come una bolletta telefonica | Pagamento con due righe | Il conto di costo per la parte aziendale, `Capital Accounts` → il titolare per il resto |

Nessuna di queste transazioni è un ricavo o un costo, quindi nessuna modifica l'utile.

## Sottoconti: vedere di che cosa è composto il saldo

Il saldo di un conto capitale è un'unica cifra. Per vedere come è composto, usare i sottoconti. Andare in `Settings` → `Capital subaccounts` e creare, per esempio:

- Fondi conferiti
- Prelievi
- Quota di utile

Gli stessi sottoconti valgono per tutti i conti capitale. Quando si registra su `Capital Accounts`, si scelgono allora il titolare e il sottoconto.

`Reports` → `Capital Accounts Summary` mostra per ciascun titolare il saldo d'apertura, i movimenti per sottoconto e il saldo finale.

## Utile

L'utile non viene aggiunto automaticamente ai conti capitale. Si accumula nel conto `Retained earnings`.

- **Imprenditore individuale:** lo si può lasciare lì. Il patrimonio netto è dato da `Capital Accounts` più `Retained earnings`, ed entrambi appartengono al titolare.
- **Società di persone:** a fine esercizio, ripartire l'utile tra i soci con una scrittura contabile. Così l'utile non si accumula anno dopo anno in `Retained earnings`, e si vede quanta parte appartiene ora a ciascun socio.

| Conto | Dare | Avere |
|---|--:|--:|
| Utili non distribuiti | 60,000.00 | |
| Conto capitale → Socio A → Quota di utile | | 36,000.00 |
| Conto capitale → Socio B → Quota di utile | | 24,000.00 |

Vedere [Fine dell'esercizio](/accountants/year-end/).

## Compenso del titolare

In molti paesi un imprenditore individuale o un socio non può essere dipendente della propria azienda, e il denaro che preleva è un prelievo, non una retribuzione. Registrarlo sul suo conto capitale. L'amministratore di una società che è a libro paga è un [dipendente](/payroll/employees/). Chiedere al proprio commercialista quale caso si applica.

## Società di capitali

Il patrimonio netto di una società di capitali è di solito costituito da capitale sociale e utili non distribuiti, non da conti capitale. Creare un conto «Capitale sociale» sotto `Equity` nel piano dei conti. Per il conto finanziamento di un amministratore o di un socio, usare un [conto speciale](/assets/special-accounts/) oppure un conto del passivo.
