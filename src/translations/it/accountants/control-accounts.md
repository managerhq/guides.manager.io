---
title: "Conti di controllo"
description: "Le righe dello stato patrimoniale che totalizzano clienti, fornitori, conti bancari e altri partitari, e come suddividerle."
sourceHash: "9ddcd3f29660"
---
Un conto di controllo è una riga dello stato patrimoniale che rappresenta molti saldi individuali.

::: owner
Il conto `Accounts receivable` dello stato patrimoniale dice che i clienti devono in totale 12,400. Non dice chi. Lo dice la scheda `Customers`: ogni cliente ha il proprio saldo e la somma dei saldi è 12,400. La riga dello stato patrimoniale è il conto di controllo. L'elenco dei clienti che le sta dietro si chiama partitario.
:::

## I conti di controllo creati da Manager

| Partitario (scheda) | Conto di controllo predefinito | Dove si trova |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Attivo |
| `Customers` | `Accounts receivable` | Attivo |
| `Suppliers` | `Accounts payable` | Passivo |
| `Inventory Items` | `Inventory on hand` | Attivo |
| `Fixed Assets` | `Fixed assets, at cost` e `Fixed assets, accumulated depreciation` | Attivo |
| `Intangible Assets` | `Intangible assets, at cost` e `Intangible assets, accumulated amortization` | Attivo |
| `Investments` | `Investments` | Attivo |
| `Employees` | `Employee clearing account` | Passivo |
| `Capital Accounts` | `Capital Accounts` | Patrimonio netto |
| `Special Accounts` | `Special Accounts` | Attivo |

Ciascuno compare quando si aggiunge il primo record nella relativa scheda.

## Usare un conto di controllo in una transazione

Quando si sceglie un conto di controllo su una riga, Manager chiede a quale sottoconto ci si riferisce:

- `Accounts receivable` richiede il campo `Customer` e, facoltativamente, `Invoice`.
- `Accounts payable` richiede il campo `Supplier` e, facoltativamente, `Invoice`.
- `Fixed assets, at cost` richiede il campo `Fixed asset`.
- `Capital Accounts` richiede il conto capitale.
- `Employee clearing account` richiede il campo `Employee`.

Se il sottoconto viene lasciato vuoto, Manager non può sapere di chi sia il saldo da modificare e registra l'importo nel conto `Suspense`.

## Perché può servirne più di uno

L'impostazione predefinita dà una sola riga per partitario. A volte non basta:

| Situazione | Conti di controllo personalizzati da creare |
|---|---|
| Una carta di credito è un debito, non un'attività | Un conto di controllo «Carte di credito» tra le passività, per i conti bancari |
| Si vuole ogni banca esposta su una riga propria | Un conto di controllo per banca |
| Finanziamenti concessi a parti correlate e ricevuti da esse, tenuti come conti speciali | «Finanziamenti attivi» tra le attività e «Finanziamenti passivi» tra le passività |
| Veicoli e macchinari esposti separatamente | «Veicoli, al costo», «Macchinari, al costo» e i corrispondenti conti del fondo ammortamento |
| Materie prime e prodotti finiti esposti separatamente | Due conti di controllo per l'inventario |
| Crediti commerciali e crediti diversi | Due conti di controllo per i clienti |
| Retribuzioni da pagare e prestiti al personale | Due conti di controllo per i dipendenti |

## Creare un conto di controllo personalizzato

1. Andare in `Settings` → `Control Accounts`.
2. Scegliere il tipo di partitario a cui è destinato.
3. Fare clic su `New Control Account`.
4. Compilare il campo `Name`, facoltativamente il campo `Code`, e scegliere in `Group` il gruppo dello stato patrimoniale a cui appartiene. Fare clic su `Create`.

## Assegnargli i record

Quando per un partitario esiste almeno un conto di controllo personalizzato, ogni record di quel partitario ha nel proprio modulo un campo `Control account`.

1. Aprire il record con `Edit`: il conto bancario, il cliente, l'immobilizzazione e così via.
2. Scegliere il conto di controllo nel campo `Control account`.
3. Fare clic su `Update`.

Se il campo resta vuoto, il record rimane sul conto di controllo predefinito. Le immobilizzazioni hanno due campi, uno per il costo e uno per il fondo ammortamento.

Tutte le transazioni del record, passate e future, si spostano subito sul nuovo conto di controllo. Se nessun record usa più il conto di controllo predefinito, questo scompare dal piano dei conti. Resta comunque quello predefinito: un nuovo record con il campo `Control account` vuoto lo fa ricomparire.

::: example Immobilizzazioni per categoria
Un'azienda vuole terreni e fabbricati, automezzi e mobili su righe separate, ciascuna con il proprio fondo ammortamento.

1. In `Settings` → `Control Accounts`, creare tre conti di controllo per le immobilizzazioni al costo: «Terreni e fabbricati», «Automezzi» e «Mobili».
2. Crearne altri tre per il fondo ammortamento: «Terreni e fabbricati, fondo ammortamento» e lo stesso per gli altri due.
3. Mettere tutti e sei nello stesso gruppo dello stato patrimoniale, così ogni riga di costo sta accanto alla sua riga di ammortamento.
4. Modificare ogni immobilizzazione nella scheda `Fixed Assets` e scegliere i suoi due conti di controllo.
:::

::: example Una carta di credito
1. `Settings` → `Control Accounts`, tipo conti bancari, `New Control Account`, nome «Carte di credito», gruppo `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nome «Visa aziendale», `Control account` «Carte di credito».
3. Registrare gli acquisti con la carta come pagamenti da «Visa aziendale». Registrare il saldo della carta come trasferimento tra conti dal conto bancario a «Visa aziendale».

Il saldo della carta compare ora tra le passività.
:::

## Quando non serve più

Aprire il conto di controllo con `Edit` e spuntare `Inactive`. Viene nascosto dagli elenchi di selezione e conserva il proprio storico. Si possono rendere inattivi solo i conti di controllo creati dall'utente, non quelli predefiniti.
