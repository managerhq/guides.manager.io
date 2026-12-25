---
title: "Informes personalitzats i consultes avançades"
navTitle: "Informes personalitzats"
description: "Creeu el vostre propi informe a partir del llibre major, o la vostra pròpia vista de qualsevol llista, triant columnes, filtres, ordenació i agrupació."
sourceHash: "1ab2f21e90d6"
---
Quan cap informe integrat no respon la vostra pregunta, Manager té dues eines que us permeten dissenyar-ne un de propi. Totes dues comparteixen els mateixos quatre blocs:

| Bloc | Què decideix |
|---|---|
| `Select` | Quines columnes es mostren |
| `Where` | Quines files s'inclouen |
| `Order by` | Com s'ordena |
| `Group by` | Per què es totalitza |

El bloc `Select` hi és sempre. Els altres tres són caselles de selecció: marqueu-ne una per afegir-ne les línies.

| | Informes personalitzats | Consultes avançades |
|---|---|---|
| Treballen sobre | Les transaccions del llibre major: tots els apunts de l'empresa | Les files d'una pestanya, com ara les factures de venda o els clients |
| On són | `Reports` → `Custom Reports` | El desplegable que hi ha al costat de `Search` en qualsevol llista |
| Van bé per a | «Despeses per proveïdor», «vendes per projecte i mes» | «Factures no pagades de més de 1,000», «clients d'una ciutat» |

## Consultes avançades

Una consulta avançada és una vista desada d'una llista.

### Crear-ne una

1. Obriu la pestanya, per exemple `Sales Invoices`.
2. Obriu el desplegable que hi ha al costat del quadre `Search` i feu clic a `New Advanced Query`.
3. Poseu-li un nom al camp `Name`.
4. A `Select`, trieu les columnes.
5. Opcionalment, afegiu-hi condicions, ordenació i agrupació.
6. Feu clic a `Create`.

La consulta es desa per a aquella pestanya. Trieu-la al mateix desplegable sempre que la necessiteu.

### Condicions

Cada condició compara una columna amb un valor: igual a, conté, més gran que, és buit, etc. Perquè una fila es mostri, s'han de complir totes les condicions.

### Agrupació

Agrupeu per una columna per obtenir una fila per valor. Les columnes numèriques es totalitzen.

### Exemples

| Pestanya | Consulta | Configuració |
|---|---|---|
| `Sales Invoices` | Vençudes per client | On: `Status` és `Overdue`. Agrupar per: `Customer`. Seleccionar: `Customer`, `Balance due` |
| `Sales Invoices` | Factures d'aquest mes | On: `Issue date` és dins del mes. Ordena per: `Issue date` |
| `Payments` | Pagaments a un beneficiari | On: `Payee` conté el nom |
| `Inventory Items` | Articles que cal tornar a demanar | On: `Qty to order` és més gran que 0. Seleccionar: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Clients que superen el seu límit | On: `Available credit` és més petit que 0 |

Els camps personalitzats es poden fer servir com a columnes, condicions i grups. Aquest és el motiu principal per afegir-ne: consulteu [Camps personalitzats](/customize/custom-fields/).

Feu servir `Copy to clipboard` per portar el resultat a un full de càlcul.

## Informes personalitzats

Un informe personalitzat consulta el llibre major: tots els càrrecs i abonaments que Manager deriva dels vostres documents.

### Crear-ne un

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Introduïu un nom a `Name` i el període a `From` i `To`.
3. Trieu una opció a `Accounting method`.
4. Construïu la consulta amb `Select` i, opcionalment, amb condicions, ordre i agrupació.
5. Feu clic a `Create`.

Cada línia de `Select` es converteix en una columna. Si el nom del camp és llarg, escriviu-li un encapçalament més curt a `Alias`. Amb `Group by` marcat també podeu marcar `Groups to collapse`, que mostra cada grup com una sola línia de total.

### Què podeu preguntar

Cada apunt del llibre major sap la seva data, el compte, l'import, el document del qual prové i, quan correspon, el client, el proveïdor, l'article d'inventari, el projecte, la divisió i el codi d'impost. Així, podeu preguntar coses com ara:

| Pregunta | Agrupar per | On |
|---|---|---|
| Despeses per proveïdor | Proveïdor | El compte és dins dels vostres grups de despeses |
| Vendes per projecte | Projecte | El compte és el vostre compte de vendes |
| Despesa per divisió i compte | Divisió, compte | – |

Comenceu amb una selecció petita i un període curt, mireu el resultat i després afineu-lo.

Hi ha dues coses que solen confondre:

- **Les files són apunts, no documents.** Una factura de venda d'un article d'inventari s'anota a comptes per cobrar, vendes, impostos, inventari i cost de vendes, de manera que sense cap condició apareix diverses vegades. Afegiu una condició `Where` sobre el compte per quedar-vos amb els apunts que voleu.
- **Les condicions s'uneixen amb «i».** Un apunt les ha de complir totes. No hi ha «o»: per obtenir «això o allò», excloeu tota la resta.

Per fer una variació d'un informe, obriu-lo amb `View`, feu clic a `Clone` i modifiqueu la còpia.

## Quan fer servir cada eina

| Què voleu | Feu servir |
|---|---|
| Un conjunt diferent de columnes en una llista | `Edit columns`: consulteu [Llistes i eines massives](/customize/lists-and-bulk-tools/) |
| Una llista de documents filtrada o totalitzada | Una consulta avançada |
| Totals dels moviments dels comptes per alguna dimensió | Un informe personalitzat |
| Estats estàndard | Els [informes integrats](/reports/all-reports/) |
