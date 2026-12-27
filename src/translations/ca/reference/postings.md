---
title: "Què comptabilitza cada transacció"
description: "Referència: els càrrecs i abonaments que Manager deriva de cada tipus de document, inclosos els efectes dels impostos, de l'inventari i de la moneda estrangera."
sourceHash: "68c539744401"
---
Manager desa documents i en deriva el llibre major. Aquesta pàgina detalla què comptabilitza cada document. Feu-la servir per preveure l'efecte d'un document, per explicar una xifra o quan escrigueu programes que creen documents a través de l'[API](/admin/api/).

Convencions:

- **D** és un dèbit (un càrrec al deure), **C** un crèdit (un abonament a l'haver).
- Els apunts porten la data del document, si no s'indica el contrari.
- «El compte de la línia» vol dir el compte triat a la línia, o el compte que es desprèn de l'article de la línia.
- Els comptes de control sempre es comptabilitzen juntament amb el seu subcompte: el client, el proveïdor, el treballador, l'actiu, etc.
- Els imports es converteixen a la moneda base al tipus de canvi del document.

## Documents que no comptabilitzen res

Registren intencions o moviments físics. No afecten mai el saldo de cap compte.

| Document | Efecte |
|---|---|
| Pressupost de venda, pressupost de compra | Cap |
| Comanda de venda | `Qty reserved` |
| Comanda de compra | `Qty on order` |
| Nota d'entrega | `Qty on hand` baixa. `Qty to deliver` baixa, o `Qty to invoice` puja si les mercaderies encara no s'han facturat |
| Rebut de mercaderies | `Qty on hand` puja. `Qty to receive` baixa, o `Qty awaiting invoice` puja si les mercaderies encara no s'han facturat |
| Transferència d'inventari | `Qty on hand` es mou entre ubicacions |

Consulteu [Les quantitats que controla Manager](/inventory/quantities/).

## Banc i efectiu

### Rebut

| | Compte |
|---|---|
| D | El compte bancari o d'efectiu (dins de `Cash & cash equivalents`), pel total |
| C | El compte de la línia, per l'import net de cada línia |
| C | El compte del codi d'impost (normalment `Tax payable`), per l'impost de cada línia |

Efectes addicionals:

- Una línia amb un article d'inventari és una venda al comptat: també comptabilitza el parell d'apunts del cost de vendes que es mostra a l'apartat Factura de venda, i redueix `Qty on hand` i `Qty owned`.
- Una línia sense compte s'anota a `Suspense`.
- Amb `Fixed total`, qualsevol diferència entre el total i les línies s'anota a `Suspense`.

### Pagament

| | Compte |
|---|---|
| D | El compte de la línia, per l'import net de cada línia |
| D | El compte del codi d'impost, per l'impost de cada línia |
| C | El compte bancari o d'efectiu, pel total |

Una línia amb un article d'inventari carrega `Inventory on hand` i augmenta `Qty on hand` i `Qty owned`.

### Transferència entre comptes

| | Compte |
|---|---|
| D | El compte bancari que rep els diners |
| C | El compte bancari des del qual es paga |

Els dos comptes bancaris es comptabilitzen directament. El compte `Inter Account Transfers` només es fa servir quan una transferència es registra com un pagament i un rebut separats, tots dos assignats a aquest compte: consulteu [Transferències entre comptes](/banking/transfers/).

### Conciliació bancària

No comptabilitza res. Compara el saldo d'un extracte amb les transaccions liquidades.

## Vendes

### Factura de venda

| | Compte |
|---|---|
| D | `Accounts receivable` (client, aquesta factura), pel total |
| C | El compte de la línia, per l'import net de cada línia. Per a un article d'inventari: `Inventory - sales`, o el compte d'ingressos personalitzat de l'article |
| C | El compte del codi d'impost, per l'impost |

Per a cada línia amb un article d'inventari, a més:

| | Compte | Import |
|---|---|---|
| D | `Inventory - cost`, o el compte de despeses personalitzat de l'article | Quantitat × el cost unitari de l'article en la data de la factura |
| C | `Inventory on hand` | El mateix |

Opcions:

| Opció | Apunt |
|---|---|
| `Rounding` | La diferència d'arrodoniment a `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (client), C `Accounts receivable`, per l'import retingut |

Quantitats: `Qty owned` baixa. `Qty to deliver` puja, o `Qty on hand` baixa si la casella `Also acts as delivery note` està marcada. Si les mercaderies es van lliurar abans de la factura, `Qty to invoice` baixa i `Qty to deliver` no canvia.

### Nota de crèdit

El contrari d'una factura de venda.

| | Compte |
|---|---|
| D | El compte de la línia, pel net |
| D | El compte del codi d'impost, per l'impost |
| C | `Accounts receivable` (client; la factura triada, o l'aparellada automàticament) |

Per als articles d'inventari: D `Inventory on hand`, C `Inventory - cost`, al cost unitari en la data de la nota de crèdit.

### Càrrec per pagament tardà

| | Compte |
|---|---|
| D | `Accounts receivable` (client, la factura) |
| C | `Late payment fees` |

### Temps facturable

| Quan | D | C |
|---|---|---|
| S'introdueix | `Billable time` (client) | `Billable time - movement` |
| Es factura, en la data de la factura | `Billable time - movement` | `Billable time` (client) |
| | (i la línia de la factura s'abona a `Billable time - invoiced`) | |
| Es dona de baixa, en la data de la baixa | `Billable time - movement` | `Billable time` (client) |

### Rebut de retenció d'impost

| | Compte |
|---|---|
| D | `Withholding tax` |
| C | `Withholding tax receivable` (client) |

## Compres

### Factura de compra

| | Compte |
|---|---|
| D | El compte de la línia, pel net. Per a un article d'inventari: `Inventory on hand` |
| D | El compte del codi d'impost, per l'impost |
| C | `Accounts payable` (proveïdor, aquesta factura), pel total |

Opcions:

| Opció | Apunt |
|---|---|
| `Freight-in` | L'import del transport s'afegeix a les línies d'inventari en proporció al seu valor |
| `Withholding tax` | D `Accounts payable`, C `Withholding tax payable` (proveïdor) |

Quantitats: `Qty owned` puja. `Qty to receive` puja, o `Qty on hand` puja si la casella `Also acts as goods receipt` està marcada. Si les mercaderies es van rebre abans de la factura, `Qty awaiting invoice` baixa i `Qty to receive` no canvia.

### Nota de dèbit

El contrari d'una factura de compra: D `Accounts payable`; C el compte de la línia o `Inventory on hand`; C l'impost.

### Declaració de despeses

| | Compte |
|---|---|
| D | El compte de la línia, pel net |
| D | El compte del codi d'impost, per l'impost |
| C | Depèn de `Paid by`: un treballador → `Employee clearing account`; un compte de capital → `Capital Accounts`; un pagador de despeses → `Expense claims` |

## Sous

### Rebut de sou

| | Compte | Import |
|---|---|---|
| D | El compte de despeses de cada ítem de guanys | Els guanys |
| C | El compte de cada ítem de deducció | Les deduccions |
| C | `Employee clearing account` (treballador) | Pagament net = guanys − deduccions |
| D | El compte de despeses de cada ítem de contribució | Les contribucions |
| C | El compte de passiu de cada ítem de contribució | Les contribucions |

## Actius

### Entrada de depreciació

| | Compte |
|---|---|
| D | `Fixed assets - depreciation`, o el compte de despeses personalitzat de l'actiu |
| C | `Fixed assets, accumulated depreciation` (actiu) |

### Entrada d'amortització

| | Compte |
|---|---|
| D | `Intangible assets - amortization` |
| C | `Intangible assets, accumulated amortization` (actiu) |

### Baixa d'un actiu fix o intangible

No és un document: resulta de marcar la casella de baixa a la fitxa de l'actiu. En la data de baixa:

| | Compte | Import |
|---|---|---|
| D | El compte de depreciació o d'amortització acumulada (actiu) | La depreciació o l'amortització acumulada |
| D | `Fixed assets - loss on disposal`, o el compte triat | El valor en llibres |
| C | `Fixed assets, at cost` (actiu) | El cost |

L'import obtingut per la venda, registrat contra el compte de cost de l'actiu i amb data igual o anterior a la data de baixa, redueix l'import que va a la pèrdua per baixa. Consulteu [Actius fixos](/assets/fixed-assets/).

## Inventari

### Baixa d'inventari

| | Compte | Import |
|---|---|---|
| D | El compte de baixa triat (per defecte: el compte de despeses de baixes d'inventari) | Quantitat × cost unitari en aquella data |
| C | `Inventory on hand` | El mateix |

### Ordre de producció

| | Compte | Import |
|---|---|---|
| C | `Inventory on hand`, per cada material | Quantitat × cost unitari |
| C | Cada compte de costos fora d'inventari afegit | L'import introduït |
| D | `Inventory on hand`, per l'article acabat | El total dels anteriors |

### Cost unitari

Cada «cost unitari» esmentat més amunt és l'entrada de l'article a `Settings` → `Inventory Unit Costs` amb la data més recent que sigui igual o anterior a la data de la transacció. Si no hi ha cap entrada, el cost és zero. Consulteu [Càlcul del cost de l'inventari](/inventory/costing/).

## Assentament comptable

Exactament els càrrecs i abonaments introduïts, més les línies d'impost on es fa servir un codi d'impost. Si l'assentament no quadra, la diferència s'anota a `Suspense`.

## Saldos inicials

Cada saldo inicial s'anota al seu propi compte i pren la contrapartida de `Retained earnings`. Els saldos inicials van abans de totes les transaccions amb data. Consulteu [Saldos inicials](/accountants/starting-balances/).

## Impostos

| A la línia | Apunt |
|---|---|
| Import sense impostos | El net al compte de la línia; l'impost s'afegeix i s'anota al compte del codi d'impost |
| Import amb impostos inclosos | Impost = import ÷ (100 + tipus) × tipus, que es treu de l'import; la resta al compte de la línia |
| Codi amb `Reverse charged` | L'impost s'anota dues vegades, com a càrrec i com a abonament, i el net és zero |
| Codi `Pass-through (100%)` | Tot l'import de la línia al compte del codi d'impost |
| Un codi amb diversos tipus | Cada component al seu propi compte |

## Apunts que Manager afegeix en fer els informes

No es desen ni estan lligats a cap document. Es calculen cada vegada que es genera un informe.

| Apunt | Què fa | Consulta |
|---|---|---|
| Benefici al patrimoni net | Cada apunt en un compte d'ingressos o de despeses també es compta a `Retained earnings` al balanç general | [Tancament de l'exercici](/accountants/year-end/) |
| Revaloració de moneda estrangera | Recalcula cada saldo en moneda estrangera a l'últim tipus de canvi igual o anterior a la data de l'informe; la diferència va a `Foreign exchange gains (losses)` | [Guanys i pèrdues per diferències de canvi](/currencies/gains-and-losses/) |
| Revaloració d'inversions | Recalcula cada inversió com a quantitat × últim preu de mercat; la diferència va a `Investment gains (losses)` | [Inversions](/assets/investments/) |
| Inventari negatiu | Mou el valor dels articles amb quantitat en propietat zero o negativa de `Inventory on hand` a `Negative inventory clearing` | [Problemes amb l'inventari](/inventory/troubleshooting/) |
| Aparellament automàtic de factures | Aplica els rebuts, pagaments i abonaments que no indiquen cap factura a les factures per ordre de data de venciment | [Cobrar](/sales/getting-paid/) |
| Criteri de caixa | Quan un informe fa servir `Cash basis`: elimina la proporció no pagada dels ingressos, les despeses i l'impost de cada factura | [El benefici no és efectiu](/concepts/profit-vs-cash/) |
| Préstec interdivisional | Equilibra cada divisió quan una transacció afecta més d'una divisió | [Divisions i projectes](/accountants/divisions-and-projects/) |
