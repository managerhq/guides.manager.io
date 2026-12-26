---
title: "Factures de venda"
description: "Creeu una factura, enteneu totes les opcions del formulari i interpreteu els estats de les factures."
sourceHash: "dc61139d94e2"
---
Una factura de venda diu a un client què us deu i fins quan té per pagar. Als vostres llibres fa dues coses en la data d'emissió: registra l'ingrés i registra que el client us deu diners.

::: note Us han pagat a l'acte? No us cal cap factura
Una factura és per a un client que paga més endavant. Si el client paga en el moment de la venda, registreu un rebut en lloc d'una factura i trieu a la seva línia el vostre compte de vendes o l'article: vegeu [Una venda al comptat](/banking/receipts-and-payments/#a-cash-sale). L'excepció és una venda amb retenció d'impostos, que ha de ser una factura encara que es pagui a l'acte.
:::

Activeu `Customers` i `Sales Invoices` amb `Customize`.

## Crear una factura

Obriu `Sales Invoices` i feu clic a `New Sales Invoice`.

### La part superior del formulari

| Camp | Què s'hi introdueix |
|---|---|
| `Issue date` | La data de la factura. L'ingrés compta a partir d'aquesta data |
| `Due date` | `Immediate`, `Net` amb un nombre de dies després de la data d'emissió, o `By` amb una data fixa |
| `Reference` | El número de la factura. Marqueu `Automatic reference` i Manager farà servir el número següent al més alt que ja s'hagi utilitzat. De les referències existents només se'n llegeixen les xifres, de manera que és millor evitar prefixos com ara INV- amb la numeració automàtica: vegeu [Llistes i eines massives](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | A qui factureu. S'omplen les seves condicions de pagament i la seva adreça de facturació |
| `Sales Quote`, `Sales Order` | Enllaços opcionals al pressupost o a la comanda d'on prové aquesta factura. Es mostren després de triar un client |
| `Billing address` | La del client. La podeu canviar per a aquesta factura |
| `Exchange rate` | Només per a clients en moneda estrangera |
| `Description` | Encapçalament opcional per a tota la factura |

### Les línies

| Columna | Què s'hi introdueix |
|---|---|
| `Item` | Un article d'inventari, un article no inventariat o un kit. En triar-ne un s'omplen la descripció, el preu, el compte i el codi d'impost |
| `Account` | El compte d'ingressos de la línia. S'omple si heu triat un article |
| `Description` | Què cobreu |
| `Qty` | La quantitat |
| `Unit price` | El preu d'una unitat |
| `Discount` | Es mostra si activeu la columna de descompte. Un percentatge o un import |
| `Tax Code` | Es mostra quan ja teniu codis d'impost |
| `Project`, `Division` | Es mostren si els feu servir |

Total de la línia = `Qty` × `Unit price` − `Discount`. Feu clic a `Add line` per afegir-ne més.

Un descompte introduït a la columna `Discount` no es comptabilitza en un compte propi. Fa la línia més petita, de manera que es registra menys ingrés, exactament com si haguéssiu escrit un preu més baix. Si voleu veure els descomptes concedits com una xifra als vostres comptes, afegiu-hi una línia separada: trieu un compte com ara «Descomptes concedits», descriviu el descompte i introduïu-lo com un valor negatiu al camp `Unit price`.

No calen articles. En una empresa senzilla, escriviu una descripció, trieu el vostre compte de vendes i introduïu un preu. Els articles estalvien feina d'escriure quan veneu les mateixes coses repetidament: vegeu [Articles no inventariats](#non-inventory-items) més avall.

### Les opcions

Sota les línies hi ha una llista de caselles de selecció. Cadascuna activa una funció per a aquesta factura.

| Opció | Què fa |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Mostra aquestes columnes |
| `Amounts are tax inclusive` | Els preus que heu escrit ja inclouen l'impost. Si no està marcada, l'impost s'hi afegeix a sobre |
| `Rounding` | Arrodoneix el total de la factura. La diferència va a `Rounding expense` |
| `Withholding tax` | Per a clients que han de retenir impost quan us paguen. Vegeu [Retenció d'impostos](/tax/withholding-tax/) |
| `Early payment discount` | Ofereix un descompte si es paga dins d'un nombre de dies |
| `Late payment fees` | Cobra un percentatge mensual si es paga tard. Vegeu [Recàrrecs per demora i descomptes per pagament anticipat](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | A les factures en moneda estrangera, imprimeix també el total en la vostra moneda |
| `Custom title` | Substitueix la paraula «Factura» de la part superior, per exemple per «Factura fiscal» |
| `Custom theme` | Fa servir un disseny diferent. Vegeu [Temes i peus de pàgina](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | No els mostra a la factura impresa |
| `Show item images`, `Show tax amount column` | Els afegeix a la factura impresa |
| `Also acts as delivery note` | Per a factures amb articles d'inventari: la mercaderia surt de les vostres existències amb aquesta factura. Vegeu [Les quantitats que controla Manager](/inventory/quantities/) |
| `Footers` | Text a la part inferior, com ara les dades bancàries |
| `Closed invoice` | A les factures existents. Amaga la factura de les llistes on es tria una factura |

Feu clic a `Create`. Veureu la factura acabada.

::: tip Definiu-ho una sola vegada
Si marqueu les mateixes opcions a totes les factures, definiu-les com a valors per defecte. A la llista `Sales Invoices` feu clic a `Form Defaults`, ompliu el formulari tal com ha de començar una factura nova i feu clic a `Update`. La numeració automàtica, les condicions de pagament i els peus de pàgina són els més habituals. Vegeu [Llistes i eines massives](/customize/lists-and-bulk-tools/).
:::

## Partir d'un document existent

Poques vegades cal escriure una factura des de zero.

| Punt de partida | Com |
|---|---|
| Una factura anterior pel mateix concepte | Obriu-la i feu clic a `Clone` |
| Un pressupost, una comanda o una nota d'entrega | Obriu-lo i feu `Copy to` → `New Sales Invoice`. Vegeu [Pressupostos i comandes](/sales/quotes-and-orders/) |
| Una factura de compra de mercaderia que reveneu | Obriu-la i feu `Copy to` → `New Sales Invoice`. Les línies es traslladen amb els vostres preus de venda. Trieu el client |
| Temps i despeses facturables | Des de la columna `Uninvoiced` de la pestanya `Customers`. Vegeu [Temps i despeses facturables](/sales/billable-time/) |

::: tip Posar al dia un preu antic
Una factura clonada o copiada porta els preus del document d'on prové. Si des d'aleshores heu canviat el preu d'un article, buideu el camp `Item` de la línia i torneu a triar el mateix article. Manager hi posa el preu actual de l'article, juntament amb la descripció, la quantitat i el codi d'impost habituals, de manera que convé revisar-los després. Això funciona a tots els formularis que tenen articles.
:::

## Enviar-la

Des de la pantalla de visualització de la factura:

- `Print` la imprimeix.
- `PDF` la descarrega.
- `Email` l'envia com a fitxer PDF adjunt, un cop configurat el [correu electrònic](/customize/email/).

## Com afecta la factura els vostres comptes

Una factura de 1,000 més un 10% d'impost:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per cobrar (el client) | 1,100.00 | |
| Vendes | | 1,000.00 |
| Impost a pagar | | 100.00 |

Si les línies contenen articles d'inventari, el cost d'aquesta mercaderia passa de `Inventory on hand` a `Inventory - cost` en la mateixa data. Vegeu [Càlcul del cost de l'inventari](/inventory/costing/).

## Estats

La columna `Status` us diu en quina situació es troba cada factura.

| Estat | Significat |
|---|---|
| `Coming due` | Impagada, i la data de venciment encara no ha passat |
| `Overdue` | Impagada, i la data de venciment ja ha passat |
| `Paid in full` | No queda res per pagar |
| `Overpaid` | S'ha rebut contra la factura més que el seu total |

`Balance due` mostra el que encara queda per pagar. Feu-hi clic per veure els pagaments i abonaments aplicats a la factura. `Days to Due Date` i `Days overdue` us ajuden a ordenar per urgència.

El registre del cobrament s'explica a [Cobrar](/sales/getting-paid/).

## Modificar o anul·lar una factura

- **Un error, abans que el client hi hagi fet res:** feu servir `Edit` a la factura i corregiu-la.
- **El client ja la té:** deixeu la factura tal com està i emeteu una [nota de crèdit](/sales/credit-notes/), perquè els vostres registres i els seus mostrin els mateixos documents.
- **Creada per error:** `Edit` i després `Delete`. Una factura que té un pagament aplicat no es pot esborrar fins que es modifiqui el pagament.

Si la factura té data dins d'un període bloquejat, vegeu [Data de bloqueig](/accountants/lock-date/).

## Articles no inventariats

Si factureu els mateixos serveis repetidament, creeu-los una sola vegada a `Settings` → `Non-inventory Items`. Cadascun té un nom, una descripció per defecte, un preu de venda, un compte d'ingressos i un codi d'impost. En triar l'article en una línia s'omplen tots.

Un article no inventariat no té quantitat en existències ni cost. Per a la mercaderia que teniu en existències, feu servir [articles d'inventari](/inventory/basics/).

## Factures que es repeteixen

Per a un client a qui factureu el mateix import cada mes, configureu una factura de venda recurrent a `Settings` → `Recurring Transactions`, o obriu una factura existent i feu servir `Copy to` → `New Recurring Sales Invoice`. Vegeu [Transaccions recurrents](/customize/recurring-transactions/).

## Informes útils

| Informe | Què mostra |
|---|---|
| `Aged Receivables` | Les factures impagades per antiguitat |
| `Sales Invoice Totals by Customer` | A qui heu venut més en un període |
| `Sales Invoice Totals by Item` | Què heu venut més |
| `Sales Invoice Totals by Custom Field` | Les vendes agrupades per un camp vostre, com ara el venedor |

Els tres informes de totals només compten factures de venda. Una venda registrada com un rebut sense factura no hi surt, de manera que els seus totals poden ser inferiors als dels vostres comptes de vendes.

`Sales Invoice Totals by Custom Field` pot agrupar per un camp personalitzat de la factura, de la línia de la factura, del client, de l'article d'inventari o de l'article no inventariat. Això cobreix la majoria de preguntes: vendes per venedor (un camp de la factura), per país (un camp del client), per marca (un camp de l'article). Les vendes en què el camp és buit queden fora de l'informe. Vegeu [Camps personalitzats](/customize/custom-fields/).
