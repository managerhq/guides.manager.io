---
title: "Codici di tassazione"
description: "Configurare l'imposta sulle vendite, l'IVA o la GST. Aliquote, imposte composte, inversione contabile e il conto in cui si accumula l'imposta."
sourceHash: "c373a0837853"
---
Se si addebita un'imposta sulle vendite, l'IVA o la GST, o si può detrarre l'imposta sugli acquisti, lo si comunica a Manager con i codici di tassazione. Un codice di tassazione è un'aliquota con un nome, che si applica a una riga di una transazione. Sulle righe, Manager chiama questo campo «Aliquota Fiscale». Manager calcola quindi l'imposta e tiene aggiornato il totale dovuto all'autorità fiscale.

Se non si è registrati per alcuna imposta di questo tipo, saltare questa sezione. Senza codici di tassazione, i campi relativi alle imposte non compaiono.

::: tip Verificare prima se esiste una configurazione già pronta
Aprire `Extensions` nella barra superiore. Per molti Paesi esiste un pacchetto che crea i codici di tassazione corretti e, a volte, i rendiconti per la dichiarazione fiscale. Vedere [Estensioni](/customize/extensions/).
:::

## Come funziona l'imposta in contabilità

L'imposta addebitata ai clienti non è un ricavo dell'azienda: viene riscossa per conto dello Stato. L'imposta pagata ai fornitori, se è detraibile, non è un costo dell'azienda. Entrambe confluiscono in un unico conto dello stato patrimoniale, `Tax payable`:

- L'imposta sulle vendite aumenta il debito.
- L'imposta sugli acquisti lo riduce.
- Il saldo è l'importo da versare all'autorità fiscale, oppure quello che questa deve rimborsare.

## Creare un codice di tassazione

Andare in `Settings` → `Tax Codes` e fare clic su `New Tax Code`.

| Campo | Che cosa inserire |
|---|---|
| `Name` | Ciò che si vedrà al momento della scelta, per esempio «GST 10%» o «IVA 20% ordinaria» |
| `Label` | Facoltativo. Ciò che viene stampato sui documenti al posto del nome |
| Aliquota d'imposta | `Zero (0%)`, `Pass-through (100%)` oppure `Custom %` |
| `Rate` | Per `Custom %`: la percentuale |
| `Account` | Dove va l'imposta. Lasciare `Tax payable`, a meno che non servano conti separati |
| `Reverse charged` | Vedere più avanti |
| `Custom sales invoice title`, `Custom credit note title` | Se, per esempio, le fatture che usano questo codice devono essere intitolate «Fattura fiscale» |
| `Inactive` | Nasconde un codice che non si usa più |

### Quali codici servono?

Crearne uno per ogni trattamento che la dichiarazione fiscale chiede di indicare separatamente. Un insieme tipico:

| Codice | Aliquota | Per |
|---|---|---|
| Aliquota ordinaria | L'aliquota del proprio Paese | La maggior parte delle vendite e degli acquisti |
| Aliquota ridotta | Un'aliquota più bassa | Beni e servizi tassati con aliquota ridotta |
| Aliquota zero | `Zero (0%)` | Operazioni imponibili allo 0%, come le esportazioni. Vanno comunque dichiarate |
| Esente | `Zero (0%)` | Operazioni esenti, se la dichiarazione ne chiede il totale |

Un codice ad aliquota zero non calcola alcuna imposta, ma la transazione compare nei rendiconti fiscali. Una riga senza alcun codice di tassazione resta fuori dai rendiconti fiscali. È questa la differenza tra «imponibile allo 0%» e «estraneo all'imposta».

## Più aliquote in un solo codice

In alcuni luoghi sulla stessa vendita si applicano due imposte, per esempio una federale e una statale. Scegliere `Custom %`, poi `Multiple rates`, e aggiungere una riga per ogni componente con i relativi `Name`, `Rate` e `Account`. Le aliquote si sommano e i rendiconti mostrano ogni componente.

Ogni componente è calcolata separatamente sull'importo della riga. Se un'imposta si applica sopra un'altra, inserire per quella componente l'aliquota effettiva.

Se le componenti vengono versate ad autorità diverse, o in date diverse, assegnare a ogni componente un proprio conto di passività. `Summary` mostra allora quanto è dovuto a ciascuna autorità, e ognuna si paga con un pagamento sul rispettivo conto.

::: example Imposta statale, di contea e sui trasporti
Una vendita è tassata al 4% dallo Stato, all'1.5% dalla contea e allo 0.75% da un distretto dei trasporti. Un solo codice, «Imposta sulle vendite 6.25%», ha tre componenti, registrate in «Imposta statale sulle vendite da versare», «Imposta di contea sulle vendite da versare» e «Imposta sui trasporti da versare».

Le vendite consegnate fuori dalla contea non sono soggette all'imposta di contea. Per queste, creare un secondo codice, «Imposta sulle vendite 4.75%», con le sole componenti statale e dei trasporti, registrate negli stessi due conti.
:::

Creare un codice per ogni combinazione di componenti che può verificarsi. Quando cambia l'aliquota di una componente, creare nuovi codici con la nuova aliquota e mantenere gli stessi conti.

## Pass-through (100%)

Con `Pass-through (100%)` l'intero importo della riga è imposta. Si usa quando si paga la sola imposta, senza un importo netto, come per l'IVA all'importazione versata alla dogana o a uno spedizioniere.

## Inversione contabile

Con l'inversione contabile si acquista qualcosa senza che venga addebitata l'imposta e la si deve contabilizzare in proprio, come se si fosse al tempo stesso venditore e acquirente. È frequente per i servizi acquistati all'estero.

Selezionare `Reverse charged` su un codice `Custom %`. Manager calcola allora l'imposta e la registra due volte, una come imposta dovuta e una come imposta detraibile. Le due registrazioni si compensano in `Tax payable`, l'importo da pagare al fornitore non cambia ed entrambi i valori compaiono nei rendiconti fiscali.

::: example Software acquistato all'estero per 1,000, con inversione contabile al 5%
| Conto | Dare | Avere |
|---|--:|--:|
| Spese informatiche | 1,000.00 | |
| Imposte Dovute | 50.00 | |
| Imposte Dovute | | 50.00 |
| Debiti vs. Fornitori | | 1,000.00 |

Al fornitore si pagano 1,000. I 50 sono dichiarati, per questo codice, sia come imposta sulle vendite sia come imposta sugli acquisti.
:::

Un codice ad aliquota zero lascerebbe lo stesso saldo, ma le dichiarazioni fiscali di solito richiedono entrambi i valori. A questo serve un codice con inversione contabile.

## Regimi forfettari

In un regime forfettario si addebita ai clienti l'aliquota ordinaria, ma si versa all'autorità fiscale una percentuale inferiore e non si detrae l'imposta sugli acquisti. La differenza resta all'azienda come ricavo.

Configurarlo come codice `Multiple rates` con due componenti:

| Componente | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| L'imposta che vede il cliente | Per esempio «GST» | 10 | Il proprio conto delle imposte |
| La parte che resta all'azienda | Lasciare vuoto | -3 | Lo stesso conto delle imposte |

Al cliente viene addebitato il 10%. Nel conto delle imposte resta solo il 7%. L'altro 3% si aggiunge al conto di ricavo della riga.

::: example Una vendita di 100 con questo codice
| Conto | Dare | Avere |
|---|--:|--:|
| Crediti vs. Clienti | 110.00 | |
| Vendite | | 103.00 |
| Imposte Dovute | | 7.00 |
:::

Entrambe le componenti sono calcolate sull'importo al netto dell'imposta. Se il regime esprime la percentuale come quota del totale comprensivo d'imposta, occorre prima convertirla. In un regime di questo tipo, non usare codici di tassazione sugli acquisti: inserirli con l'imposta compresa nel costo.

## Conti delle imposte separati

Per impostazione predefinita ogni codice registra in `Tax payable`. Se servono saldi separati, per esempio per due imposte diverse versate a due autorità, creare conti di passività nel [piano dei conti](/accountants/chart-of-accounts/) e sceglierli in `Account` sul codice di tassazione.

## Fare in modo che i codici di tassazione si compilino da soli

Raramente si vuole scegliere a mano un codice di tassazione su ogni riga.

| Impostare il valore predefinito su | Dove | Effetto |
|---|---|---|
| Un conto | `Settings` → `Chart of Accounts` → il conto → `Autofill` → `Tax Code` | Scegliendo il conto su una riga, il codice viene compilato |
| Un articolo di inventario o non inventariato | L'articolo → `Autofill` → `Tax Code` | Scegliendo l'articolo, il codice viene compilato |

## Modificare un'aliquota

Quando lo Stato modifica un'aliquota, **creare un nuovo codice di tassazione** per la nuova aliquota e contrassegnare quello vecchio come `Inactive`. Non modificare l'aliquota sul codice esistente: verrebbe ricalcolata l'imposta su tutte le transazioni passate che lo hanno usato.

Un codice inattivo non viene più proposto quando si sceglie un codice di tassazione su una riga. Le transazioni passate lo conservano, e si può deselezionare `Inactive` se il codice torna in uso. Un codice già usato non può essere eliminato. Rinominare il vecchio codice, per esempio in «GST 10% (fino al 2025)», rende più leggibili i vecchi rendiconti.

## Passi successivi

- [Imposte sulle transazioni](/tax/tax-on-transactions/): importi comprensivi e al netto dell'imposta.
- [Rendiconti fiscali](/tax/tax-reports/): i dati per la dichiarazione e il versamento dell'imposta.
