---
title: "Clients"
description: "Afegiu les persones i empreses a qui veneu a crèdit, consulteu què us deu cadascuna i envieu-los estats de compte."
sourceHash: "810b109ce1fd"
---
A Manager, un client és algú a qui envieu factures i que paga més endavant. No cal cap fitxa de client per a algú que paga al moment: registreu un [rebut](/banking/receipts-and-payments/) i escriviu-hi el seu nom.

Activeu la pestanya `Customers` amb `Customize`.

## Afegir un client

Obriu `Customers`, feu clic a `New Customer`, ompliu el formulari i feu clic a `Create`.

| Camp | Què fa |
|---|---|
| `Name` | El nom del client, que s'imprimeix als documents |
| `Code` | Opcional. Podeu escriure el codi en lloc del nom quan trieu el client |
| `Credit limit` | El màxim que esteu disposats que us degui. Manager mostra quant de crèdit li queda. No us impedeix facturar per sobre del límit |
| `Currency` | Es mostra si teniu monedes estrangeres. Tots els pressupostos, comandes, factures i notes de crèdit d'aquest client seran aleshores en aquesta moneda |
| `Billing address` | S'omple automàticament als pressupostos, comandes, factures i notes de crèdit |
| `Delivery address` | S'omple a les notes d'entrega. Es mostra si feu servir la pestanya `Delivery Notes` |
| `Email` | Es fa servir quan envieu un document al client per correu electrònic |
| `Division` | Es mostra si feu servir divisions |
| `Control account` | Es mostra si heu creat comptes de control personalitzats per als clients |
| `Autofill` → `Sales Invoice` → `Due date` | Les vostres condicions de pagament per a aquest client, per exemple `Net` 30 `Days`. Les factures noves del client comencen amb aquestes condicions |
| `Autofill` → `Billable Time` → `Hourly rate` | Es mostra si feu servir el temps facturable |
| `Inactive` | Amaga el client de les llistes. L'historial es conserva |

::: tip Per a què serveixen els codis
El camp `Code` permet distingir dos clients que tenen el mateix nom. També us permet donar d'alta cada departament o sucursal d'un client gran com un client a part, cadascun amb les seves factures i el seu saldo.
:::

Per a qualsevol altra dada que vulgueu guardar d'un client, com ara una ruta de repartiment o una zona de vendes, afegiu-hi un [camp personalitzat](/customize/custom-fields/).

Un client nou no deu res. Si un client ja us devia diners quan vau començar a fer servir Manager, introduïu-ne les factures impagades: vegeu [Saldos inicials](/accountants/starting-balances/).

## Eliminar un client

Només podeu esborrar un client mentre res no hi faci referència: `Edit` i després `Delete`. Un cop un client té factures o altres transaccions, Manager s'hi nega i llista què hi fa referència. En aquest cas, marqueu `Inactive`. Desmarqueu-ho si el client torna.

## Llegir la llista

Feu servir `Edit columns` per triar les columnes. Les més útils:

| Columna | Significat |
|---|---|
| `Accounts receivable` | El que us deu el client ara mateix, en la seva moneda. Feu-hi clic per veure les transaccions que hi ha al darrere |
| `Status` | `Paid` quan el saldo és zero, `Unpaid` quan us deu diners, `Overpaid` quan sou vosaltres qui li'n deveu |
| `Available credit` | `Credit limit` menys `Accounts receivable`. Buit si no s'ha fixat cap límit |
| `Uninvoiced` | Temps facturable i despeses facturables del client que encara no heu facturat. Feu-hi clic per facturar-los |
| `Qty to deliver` | Mercaderia que heu facturat al client però que encara no heu lliurat |
| `Qty to invoice` | Mercaderia que heu lliurat al client però que encara no heu facturat |
| `Withholding tax receivable` | Impost que el client ha retingut dels pagaments i del qual espereu un certificat |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Quants en té el client de cada mena. Feu clic en un nombre per veure'ls |

El total de la columna `Accounts receivable` és la línia `Accounts receivable` del vostre balanç general.

## Un client amb saldo a favor

L'estat `Overpaid` i un valor negatiu a `Accounts receivable` volen dir que sou vosaltres qui deveu diners al client. Això passa quan:

- ha pagat una bestreta abans que li facturéssiu,
- ha pagat dues vegades o ha pagat de més, o
- heu emès una nota de crèdit després que hagués pagat.

El saldo a favor es consumeix automàticament amb la seva pròxima factura. Si en lloc d'això voleu tornar-li els diners, vegeu [Notes de crèdit i reemborsaments](/sales/credit-notes/).

## Estats de compte

Un estat de compte és un resum que envieu a un client per recordar-li què deu. N'hi ha de dues menes, totes dues a `Reports`:

| Informe | Què mostra | Per a què serveix |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Cada factura impagada amb la data de venciment i el saldo | Per reclamar el pagament |
| `Customer Statements (Transactions)` | Totes les factures, notes de crèdit i pagaments d'un període, amb el saldo acumulat | Quan un client vol comprovar els seus registres amb els vostres |

Feu clic a l'informe, després a `New Report`, trieu el client i les dates, i feu clic a `Create`. Des de l'estat de compte podeu fer servir `Print` per imprimir-lo, `PDF` per generar-ne un PDF o `Email` per enviar-lo per correu electrònic.

Un estat de compte no té cap efecte sobre els vostres comptes. En un estat de compte de transaccions, les factures són càrrecs (el client deu més) i els pagaments són abonaments (el client deu menys).

::: note Les vendes al comptat no surten als estats de compte
Un estat de compte mostra el que ha passat pel saldo de `Accounts receivable` del client. Una venda registrada només com un rebut en un compte d'ingressos no ha tocat mai aquest saldo, de manera que no hi apareix, encara que hàgiu triat el client al camp `Paid by`.
:::

## Qui us deu diners i amb quin retard

`Reports` → `Aged Receivables` llista les factures impagades segons el retard que acumulen. Mireu-vos-ho cada setmana. Vegeu [Tots els informes](/reports/all-reports/).

## Portal del client

A les edicions de servidor i al núvol podeu deixar que un client consulti els seus documents en línia.

### Crear-ne un

Aneu a `Settings` → `Customer Portals`, feu clic a `New Customer Portal`, trieu el client i marqueu què pot veure: pressupostos de venda, comandes de venda, factures de venda, notes de crèdit, notes d'entrega.

### Donar accés al client

No hi ha nom d'usuari ni contrasenya. El portal és una adreça web que conté un identificador aleatori llarg, i qualsevol persona que tingui l'adreça el pot obrir.

1. A `Settings` → `Customer Portals`, feu clic a `View` al portal.
2. El camp `Customer Portal` mostra un enllaç, `Go to Customer Portal`. Copieu l'adreça de l'enllaç.
3. Envieu l'adreça al client.

### Què veu el client

- Una pàgina `Summary` amb el seu nom, l'adreça de facturació, l'adreça d'entrega i el correu electrònic tal com els teniu registrats.
- Una llista per a cada tipus de document que heu marcat. La llista de factures mostra el total de cada factura, el saldo pendent i si està pagada.
- Cada document es pot obrir i imprimir.

El portal és només de lectura. El client no hi pot canviar res, i no pot veure rebuts, estats de compte ni informes. Llegeix les vostres dades en temps real, de manera que una factura nova o editada apareix la pròxima vegada que hi entri.

### Coses que cal saber

- El navegador del client ha de poder arribar al vostre Manager. A l'edició al núvol sempre és així. A l'edició de servidor, el vostre servidor ha de ser accessible des d'internet. A l'edició d'escriptori, l'enllaç només s'obre al vostre ordinador.
- Per canviar el que veu el client, editeu el portal i marqueu o desmarqueu tipus de document.
- Per tancar el portal, editeu-lo i feu clic a `Delete`. L'adreça deixa de funcionar immediatament.

::: warning Tracteu l'enllaç com una clau
Qualsevol persona que aconsegueixi l'adreça veu els mateixos documents, amb els vostres preus. No es pot endevinar, però sí que es pot reenviar. Marqueu només els tipus de document que el client necessita, i esborreu el portal si l'adreça acaba en males mans.
:::

## Un proveïdor que també és client

Creeu-lo una vegada a cada pestanya. Des de la pantalla `View` d'un client, `Copy to` → `New Supplier` hi copia les dades. Els seus dos saldos es mantenen per separat. Per compensar l'un amb l'altre, vegeu [Pagar als proveïdors](/purchases/paying-suppliers/).
