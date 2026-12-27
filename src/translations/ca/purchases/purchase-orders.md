---
title: "Pressupostos de compra, comandes de compra i rebuts de mercaderies"
description: "Demaneu preus als proveïdors, feu comandes i registreu l'arribada de les mercaderies per separat de la factura."
navTitle: "Comandes de compra i rebuts de mercaderies"
sourceHash: "5aa6aea78fda"
---
Aquests tres documents envolten la factura de compra. Cap d'ells afecta els vostres comptes. A la pantalla, Manager anomena la comanda de compra «Ordre de compra».

| Document | Què diu | Afecta els comptes | Afecta les quantitats en existències |
|---|---|---|---|
| Pressupost de compra | «Què costaria això?» o «Això és el que ha ofert el proveïdor» | No | No |
| Comanda de compra | «Encarreguem això» | No | `Qty on order` |
| Factura de compra | «Devem diners al proveïdor» | Sí | Sí |
| Rebut de mercaderies | «Les mercaderies han arribat» | No | Sí |

Feu servir només el que necessiteu. Una empresa que compra al taulell no en necessita cap.

## La cadena

Cada document es pot copiar al següent amb `Copy to`:

1. Pressupost de compra → `New Purchase Order`
2. Comanda de compra → `New Goods Receipt` quan arriben les mercaderies
3. Comanda de compra → `New Purchase Invoice` quan arriba la factura

El document nou queda vinculat a aquell de què prové.

`Copy to` també permet passar de vendes a compres. Si només compreu les mercaderies quan un client ja les ha encarregades, obriu el pressupost de venda, la comanda de venda o la factura de venda i feu servir `Copy to` → `New Purchase Order`. Les línies es traspassen i vosaltres trieu el proveïdor. Quan les línies corresponen a diversos proveïdors, copieu una vegada per a cadascun i suprimiu les línies que no corresponguin.

## Pressupostos de compra

Activeu `Purchase Quotes`. Feu-los servir per registrar ofertes de proveïdors o per enviar una sol·licitud.

Marqueu `Request for quotation` per obtenir un document que enumera el que voleu sense preus, per enviar als proveïdors.

Quan el proveïdor respongui, podeu editar la sol·licitud, desmarcar `Request for quotation` i omplir-hi els seus preus, o bé deixar la sol·licitud tal com està i introduir la seva oferta com a segon pressupost de compra. La segona manera conserva un registre de totes dues.

| Estat | Quan |
|---|---|
| `Active` | Obert |
| `Accepted` | Se n'ha creat una comanda de compra o una factura de compra |
| `Cancelled` | Heu marcat `Cancelled` |

## Comandes de compra

Activeu `Purchase Orders`. Feu clic a `New Purchase Order`, introduïu el proveïdor i les línies, i envieu-la al proveïdor amb `Email`, `PDF` o `Print`.

| Columna | Significat |
|---|---|
| `Order Amount` | El valor de la comanda |
| `Invoice Amount` | El total de les factures de compra que hi estan vinculades |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` o `Invoiced` |
| `Qty on order` | Per als articles d'inventari: el que encara no s'ha facturat ni rebut |
| `Status` | `Pending`, `Completed` o `Cancelled` |

Una comanda de compra d'articles d'inventari augmenta `Qty on order` d'aquests articles, cosa que us indica que hi ha existències en camí abans que torneu a demanar-ne per error.

`Status` us diu si la comanda encara demana atenció:

- `Pending` mentre algun article d'inventari de la comanda no s'hagi facturat ni rebut.
- `Completed` quan cada article d'inventari de la comanda s'ha facturat o bé s'ha rebut, el que passi primer.
- `Cancelled` si heu marcat `Cancelled`.

N'hi ha prou amb qualsevol de les dues coses, perquè a partir d'aquell moment Manager controla les mercaderies per al proveïdor, no per a la comanda. Les mercaderies facturades però encara no rebudes es mostren a `Qty to receive`. Les mercaderies rebudes però encara no facturades es mostren a `Qty awaiting invoice`. Totes dues són columnes de les pestanyes `Suppliers` i `Inventory Items`. Així, una comanda amb l'estat `Completed` encara pot tenir mercaderies o una factura per arribar, i és allà on ho heu de buscar. Per conèixer-ne els motius, vegeu [Per què funciona així](/inventory/quantities/#why-it-works-this-way).

Una comanda sense articles d'inventari passa a `Completed` quan les factures que hi estan vinculades sumen el valor de `Order Amount`. Si una comanda té articles d'inventari i també altres línies, `Status` només segueix els articles d'inventari, de manera que convé mirar també `Invoice Status`.

Les línies d'una comanda de compra poden portar un `Project`. La pestanya [Projectes](/accountants/divisions-and-projects/) mostra les comandes de compra no facturades com a costos compromesos.

Marqueu `Cancelled` en una comanda que no se servirà.

## Rebuts de mercaderies

Un rebut de mercaderies registra que les mercaderies han arribat físicament. Té quantitats i no té preus.

### Necessito rebuts de mercaderies?

| La vostra situació | Cal fer servir rebuts de mercaderies? |
|---|---|
| No teniu existències | No |
| Les mercaderies i la factura arriben alhora, o gairebé | No. Marqueu `Also acts as goods receipt` a les factures de compra |
| Les mercaderies arriben abans o després de la factura, i heu de saber què no ha arribat | Sí |
| Teniu diverses ubicacions i heu de registrar on han anat les mercaderies | Sí |

::: warning Si compreu articles d'inventari, trieu una de les dues opcions
Una factura de compra d'articles d'inventari fa que les mercaderies siguin vostres a Manager, però no les posa al vostre prestatge. Esperen a `Qty to receive` fins que s'introdueix un rebut de mercaderies o fins que la factura té marcat `Also acts as goods receipt`.

Si no voleu rebuts de mercaderies, marqueu `Also acts as goods receipt` a `Form Defaults` per a les factures de compra.
:::

### Crear un rebut de mercaderies

Activeu `Goods Receipts`. Copieu des de la comanda de compra o la factura, o feu clic a `New Goods Receipt`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Date` | Quan han arribat les mercaderies |
| `Reference` | El vostre número, o el número d'albarà del proveïdor |
| `From` | El proveïdor |
| `To` | La ubicació de l'inventari on han entrat les mercaderies |
| Vincles a la comanda i a la factura | La comanda de compra i la factura de compra |
| Línies | `Item`, `Qty` |

Augmenta `Qty on hand`. Si el proveïdor ja ha facturat les mercaderies, redueix `Qty to receive`. Si no, augmenta `Qty awaiting invoice`, que torna a baixar quan introduïu la factura de compra. Vegeu [Les quantitats que controla Manager](/inventory/quantities/).

## Lliuraments incomplets

El proveïdor envia 80 unitats de les 100 encarregades.

1. Rebut de mercaderies per 80. `Qty on hand` augmenta en 80, i `Qty awaiting invoice` mostra 80 fins que s'introdueix la factura.
2. Si en factura les 100, `Qty to receive` mostra 20 fins que arribi la resta.
3. Si només en factura 80, la comanda mostra `Partially Invoiced` i `Qty on order` mostra 20.
