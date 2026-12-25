---
title: "Pla de comptes"
description: "Com construir la vostra llista de comptes. Els grups, els subtotals, els comptes que Manager afegeix tot sol i com l'estructura determina els vostres informes."
sourceHash: "ec0c81c82ef0"
---
El pla de comptes és la llista de comptes en què es classifiquen les vostres transaccions. A Manager és també l'estructura de la pestanya `Summary`, del balanç general i del compte de pèrdues i guanys: l'ordre que definiu aquí és l'ordre en què es mostren.

Obriu-lo a `Settings` → `Chart of Accounts`.

## Dos costats

La pantalla té dos panells.

| Panell | Conté | Botons |
|---|---|---|
| `Balance Sheet` | Tres encapçalaments fixos: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Els vostres grups i comptes d'ingressos i de despeses | `New Group`, `New Account`, `New Total` |

Cada fila té un botó `Edit` i unes fletxes per moure-la amunt o avall.

No s'ha de triar cap «tipus de compte». Un compte és un actiu perquè l'heu posat sota `Assets`. És una despesa perquè l'heu posat en un grup de despeses.

Els encapçalaments `Assets` i `Liabilities` no es poden reanomenar. L'encapçalament `Equity` sí: feu clic a `Edit` al seu costat per anomenar-lo, per exemple, «Fons socials» en un club o «Fons acumulats» en una entitat benèfica.

## Planifiqueu abans de construir

El pla de comptes decideix què us poden dir els informes, així que dediqueu-hi uns minuts abans d'introduir transaccions.

- **Partiu dels formularis que heu de presentar.** Si la declaració d'impostos demana per separat les despeses de vehicles i les de viatge, feu-ne comptes separats. És molt més fàcil anotar en comptes que coincideixen amb el formulari que no pas dividir un compte quan s'acaba el termini.
- **Penseu què voldreu comparar.** Feu un compte per a cada xifra que vulgueu veure mes contra mes o any contra any. No recolliu un detall que no fareu servir mai.
- **Feu comptes que durin.** Un compte que té transaccions no es pot eliminar. «Esdeveniments» és un bon compte. «Sopar benèfic 2026» no ho és: encara sortirà als vostres estats financers anys després. Feu servir un [projecte](/accountants/divisions-and-projects/) per a les feines puntuals, i no feu mai un compte per client.
- **Deixeu escrit què va a cada lloc.** Una línia per compte, que digui quines transaccions hi pertoquen, ajuda qui porti la comptabilitat després de vosaltres.

::: tip Proveu-ho en una empresa de prova
Creeu una segona empresa, construïu-hi el pla de comptes i introduïu-hi unes quantes transaccions típiques. Mireu la pestanya `Summary` i els informes. Llençar una empresa de prova és més fàcil que reorganitzar una comptabilitat real.
:::

## Afegir un compte d'ingressos o de despeses

1. Al costat `Profit and Loss Statement`, feu clic a `New Account`.
2. Ompliu el formulari i feu clic a `Create`.

| Camp | Què fa |
|---|---|
| `Name` | Com s'anomena el compte a la pantalla i als informes |
| `Code` | Opcional. Si feu servir codis, el compte es mostra com a «Codi - Nom» a les llistes |
| `Group` | El grup on se situa. Un compte sense grup es mostra sota `Uncategorized` |
| `Cash Flow Statement` | Si els moviments compten com a activitats d'explotació, d'inversió o de finançament |
| `Autofill` → `Line description` | Text que es posa a la línia quan es tria aquest compte |
| `Autofill` → `Tax Code` | Codi d'impost que es posa a la línia quan es tria aquest compte. Es mostra quan ja teniu algun codi d'impost |
| `Inactive` | Amaga el compte de les llistes sense tocar-ne l'historial |

::: tip Comenceu amb pocs comptes
Creeu un compte quan vulgueu veure'n el total en un informe. «Despeses de vehicles» és útil. Un compte separat per a cada vehicle poques vegades ho és: per a això feu servir [projectes o divisions](/accountants/divisions-and-projects/) o un camp personalitzat.
:::

## Grups i totals al costat de pèrdues i guanys

Els grups reuneixen comptes sota un encapçalament amb un subtotal. Quan creeu un grup, indiqueu si és un `Income group`, un `Expense group` o bé un subgrup d'un altre grup (`Subgroup of`).

El botó `New Total` afegeix una línia de total acumulat entre grups. Així s'obté un compte de pèrdues i guanys esglaonat:

| Línia | Classe |
|---|---|
| Vendes | Grup d'ingressos |
| Cost de vendes | Grup de despeses |
| **Marge brut** | Total |
| Despeses d'explotació | Grup de despeses |
| **Resultat d'explotació** | Total |
| Altres ingressos | Grup d'ingressos |
| Despeses financeres | Grup de despeses |
| **Utilitat neta (pèrdua)** | El total final, que hi és sempre. El podeu reanomenar |

## Afegir un compte de balanç

Feu clic a `New Account` al costat `Balance Sheet`. Els camps són els mateixos. Feu servir comptes de balanç propis per a allò que Manager no cobreix amb una funció específica, com ara un préstec, despeses anticipades, despeses meritades o una fiança pagada.

Feu servir `New Group` per crear encapçalaments com ara «Actius corrents» i «Actius no corrents». Els grups poden anar dins d'altres grups.

Abans de crear un compte de balanç, comproveu que Manager no tingui ja una funció per a això:

| Per a | Feu servir això en lloc d'un compte simple |
|---|---|
| Comptes bancaris, efectiu, targetes de crèdit | La pestanya `Bank and Cash Accounts` |
| Diners que us deuen els clients | `Customers` i `Sales Invoices` |
| Diners que deveu als proveïdors | `Suppliers` i `Purchase Invoices` |
| Maquinària i vehicles | `Fixed Assets` |
| Existències | `Inventory Items` |
| Aportacions i retirades dels propietaris | `Capital Accounts` |
| Molts préstecs o dipòsits de la mateixa mena | `Special Accounts` |
| Sous que es deuen al personal | `Employees` i `Payslips` |

Cadascuna d'aquestes funcions manté un saldo per compte bancari, client, actiu o persona, cosa que un compte simple no pot fer.

::: warning No creeu el vostre propi compte de «Comptes per cobrar»
Si creeu un compte simple amb aquest nom, Manager no pot vincular les factures de venda als clients, ni classificar per antiguitat el que us deuen, ni aplicar una bestreta o un pagament en excés a una factura. El mateix passa amb un compte de «Comptes per pagar» fet a mà. Afegiu un client o un proveïdor i apareixerà el compte de debò.
:::

## Comptes que Manager afegeix per vosaltres

Quan comenceu a fer servir una funció, els comptes que necessita apareixen al pla de comptes. Els podeu reanomenar, posar-los un codi i moure'ls a un altre grup. No els podeu eliminar mentre la funció es faci servir. Un compte predefinit reanomenat continua mostrant en aquesta pantalla el nom original, ratllat, al costat del nou, de manera que sempre podeu saber quin és. Exemples:

| Compte | Apareix quan |
|---|---|
| `Retained earnings` | Sempre |
| `Cash & cash equivalents` | Afegiu un compte bancari o d'efectiu |
| `Accounts receivable` | Afegiu un client |
| `Accounts payable` | Afegiu un proveïdor |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Afegiu un article d'inventari |
| `Tax payable` | Afegiu un codi d'impost amb un percentatge |
| `Employee clearing account` | Afegiu un treballador |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Afegiu un actiu fix |
| `Capital Accounts` | Afegiu un compte de capital |
| `Foreign exchange gains (losses)` | Afegiu una moneda estrangera |

La llista completa és a [Comptes integrats](/reference/built-in-accounts/).

::: tip Col·loqueu els comptes predefinits per endavant
Un compte predefinit només apareix quan la seva funció té algun registre. Per situar-lo, reanomenar-lo i codificar-lo abans de començar, afegiu ara un registre: un compte bancari, un client, un actiu fix. El compte apareix i el podeu col·locar.
:::

## Poseu-ho tot en ordre

Feu servir les fletxes de cada fila per moure comptes i grups. L'ordre d'aquí és l'ordre de la pestanya `Summary` i dels estats financers. El més habitual és ordenar els actius de més a menys líquids (banc, comptes per cobrar, inventari, actius fixos) i els passius del venciment més proper al més llunyà.

## Canviar el pla de comptes més endavant

- **Reanomenar o moure** un compte no té cap risc en cap moment. Els informes de períodes anteriors fan servir el nom i el lloc nous, perquè el llibre major es torna a calcular cada vegada.
- **Fusionar** dos comptes: no hi ha cap botó de fusió. Feu servir `Batch Recode` a les pestanyes que contenen transaccions, o bé una cerca amb recodificació, per passar les transaccions d'un compte a l'altre, i després elimineu el que ha quedat buit. Vegeu [Llistes i eines massives](/customize/lists-and-bulk-tools/).
- **Eliminar** un compte només funciona quan res no el fa servir. Si no, marqueu-lo com a `Inactive`.

## Plans de comptes ja fets

Si preferiu no començar de zero, mireu a `Extensions`, a la barra superior. Hi ha un constructor de plans de comptes, i alguns paquets de país inclouen un pla de comptes. Vegeu [Extensions](/customize/extensions/).
