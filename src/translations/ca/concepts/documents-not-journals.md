---
title: "Com us porta Manager la comptabilitat"
navTitle: "Com porta Manager la comptabilitat"
description: "Registreu el que ha passat en forma de rebut, pagament o factura. Manager ho converteix en partida doble. Aquí veureu com es relacionen les dues coses."
sourceHash: "1e9c951303ec"
---
Els sistemes comptables més antics, i la majoria de manuals, parteixen del llibre diari: escriviu un assentament i després el passeu al llibre major. Manager funciona al revés. Registreu **què ha passat**, amb la mena de document que una empresa ja té, i Manager en dedueix l'assentament.

## Vosaltres registreu documents

| Què ha passat | Què introduïu a Manager | Pestanya |
|---|---|---|
| Han entrat diners en un compte bancari o d'efectiu | Un rebut | `Receipts` |
| Han sortit diners d'un compte bancari o d'efectiu | Un pagament | `Payments` |
| Heu mogut diners entre els vostres propis comptes | Una transferència entre comptes | `Inter Account Transfers` |
| Heu facturat a un client que pagarà més endavant | Una factura de venda | `Sales Invoices` |
| Un proveïdor us ha facturat i pagareu més endavant | Una factura de compra | `Purchase Invoices` |
| Heu fet un reemborsament a un client o heu reduït el que deu | Una nota de crèdit | `Credit Notes` |
| Un proveïdor ha reduït el que li deveu | Una nota de dèbit | `Debit Notes` |
| Algú ha pagat un cost de l'empresa de la seva butxaca | Una declaració de despeses | `Expense Claims` |
| Heu calculat el sou d'un treballador | Un rebut de sou | `Payslips` |
| Qualsevol cosa que no encaixa enlloc més | Un assentament comptable | `Journal Entries` |

Cada pestanya només s'activa quan la necessiteu. Una empresa que ven al comptat i no té existències podria fer servir `Bank and Cash Accounts`, `Receipts` i `Payments` i res més. Vegeu [Trieu les pestanyes](/start/tabs/).

## Manager fa els assentaments

Cada document té un patró fix. Uns quants exemples, cadascun per un import de 100 i sense impostos:

**Un pagament de lloguer des del compte bancari**

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Lloguer | 100.00 | |
| Efectiu i equivalents d'efectiu | | 100.00 |

**Una factura de venda per serveis de consultoria**

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per cobrar | 100.00 | |
| Ingressos per consultoria | | 100.00 |

**Un rebut d'aquest client, que paga la factura**

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Efectiu i equivalents d'efectiu | 100.00 | |
| Comptes per cobrar | | 100.00 |

Als documents només heu triat «quin compte bancari», «quin client» i «quin compte d'ingressos o de despeses». L'altre costat ja venia donat per la mena de document.

La llista completa és a [Què comptabilitza cada transacció](/reference/postings/).

## El llibre major sempre està al dia

Manager no desa els assentaments del llibre major. Els calcula a partir dels vostres documents cada vegada que mostra una xifra. D'això se'n deriven tres coses útils:

- **No hi ha cap pas de «comptabilitzar».** Un document afecta els informes en el moment que el deseu.
- **Editar ho arregla tot.** Si canvieu l'import, la data o el compte d'una factura antiga, tots els informes reflecteixen el canvi. No cal anul·lar res ni tornar-ho a introduir.
- **Esborrar elimina de debò.** Un document esborrat no deixa cap rastre als comptes.

Aquesta llibertat és el motiu pel qual Manager també té una [data de bloqueig](/accountants/lock-date/), que a la pantalla es diu «Dia de tancament»: quan un període és definitiu, el bloquegeu perquè ningú el canviï per accident.

## Vegeu els assentaments que hi ha darrere de qualsevol nombre

A la pestanya `Summary`, cada saldo és un enllaç. Feu clic a la xifra que hi ha al costat de `Accounts receivable` i Manager us mostrarà qui deu els diners. Feu clic al saldo d'un client i us mostrarà les factures i els rebuts que el componen. Feu clic a la xifra que hi ha al costat d'un compte de despeses i hi veureu totes les transaccions, amb les columnes `Debit` i `Credit`.

Quan un nombre sembla incorrecte, aquesta és la manera d'esbrinar per què: feu-hi clic, i continueu fent clic fins que arribeu al document.

## Comptes que no heu de crear mai

Alguns comptes apareixen sols quan comenceu a fer servir una funció:

| Quan afegiu | Manager afegeix el compte |
|---|---|
| Un compte bancari o d'efectiu | `Cash & cash equivalents` |
| Un client | `Accounts receivable` |
| Un proveïdor | `Accounts payable` |
| Un article d'inventari | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Un treballador | `Employee clearing account` |
| Un actiu fix | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Un codi d'impost | `Tax payable` |

Cadascun és una sola línia del balanç que suma molts saldos més petits. `Accounts receivable` és el total que deuen tots els clients; l'import de cada client és a la pestanya `Customers`. Els comptables en diuen **comptes de control**. Podeu canviar-ne el nom i els podeu dividir, però no els podeu esborrar mentre la funció s'estigui fent servir. Més informació a [Comptes de control](/accountants/control-accounts/).

Els comptes d'ingressos i de despeses els dissenyeu vosaltres. Vegeu [Pla de comptes](/accountants/chart-of-accounts/).

## Quan Manager no sap on posar una cosa

Si deseu una línia sense triar un compte, l'import va a un compte anomenat `Suspense`. Només apareix a la pestanya `Summary` quan conté alguna cosa. Tracteu-lo com una llista de tasques pendents: feu clic al saldo, obriu cada transacció i trieu el compte correcte. Uns llibres acabats no tenen cap saldo a `Suspense`. Vegeu [El compte «Sense classificar»](/accountants/suspense/).
