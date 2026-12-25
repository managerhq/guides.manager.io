---
title: "Divisions i projectes"
description: "Dues maneres de veure el benefici d'una part de l'empresa. Les divisions per a parts permanents com ara sucursals, els projectes per a feines amb un principi i un final."
sourceHash: "bb71ad9292a0"
---
Una sola comptabilitat pot respondre igualment «com va la sucursal de Sydney?» o «hem guanyat diners amb la reforma dels Smith?». Manager té dues eines per a això.

| | Divisions | Projectes |
|---|---|---|
| Per a | Parts permanents de l'empresa: sucursals, departaments, fons, línies de producte | Feines amb un inici i un final: un contracte d'obra, un esdeveniment, un encàrrec d'un client |
| Segueix | Els ingressos, les despeses i també els actius i els passius | Només els ingressos i les despeses |
| Es configura a | `Settings` → `Divisions` | La pestanya `Projects` |
| Us dona | Un compte de pèrdues i guanys i un balanç general per divisió, de costat | Una xifra de benefici per projecte |

Podeu fer servir totes dues eines alhora.

## Divisions

### Creeu-les

`Settings` → `Divisions` → `New Division`. Introduïu un nom al camp `Name` i, opcionalment, un codi al camp `Code`.

Quan una divisió tanca, editeu-la i marqueu la casella `Inactive`. Ja no s'ofereix a les transaccions noves i es manté als informes de períodes anteriors.

### Etiqueteu les transaccions

Quan existeix una divisió, apareix un camp `Division` en dues menes de llocs.

**A les línies de les transaccions**, quan el compte de la línia és un compte d'ingressos o de despeses, un compte de balanç creat per vosaltres o el compte `Retained earnings`. Trieu la divisió per a aquella línia.

**Als registres**, per a allò que pertany sencer a una divisió. Definiu la divisió una sola vegada al registre i totes les seves transaccions la segueixen:

- comptes bancaris i d'efectiu
- clients i proveïdors
- treballadors
- actius fixos i intangibles
- articles d'inventari
- comptes de capital i comptes especials
- pagadors de despeses

Un registre sense divisió pertany a l'empresa en conjunt. El seu saldo apareix als estats de tota l'empresa i no a la columna de cap divisió.

Per repartir un cost entre divisions, introduïu-lo en diverses línies, una per divisió, cadascuna amb la seva part de l'import.

::: tip Afegir divisions a una empresa existent
No cal que torneu a començar. Creeu les divisions i després editeu cada compte bancari, client, proveïdor, actiu i altres registres i trieu-ne la divisió. Les transaccions anteriors la segueixen.
:::

### Quan les divisions fan operacions entre elles

Si el compte bancari d'una divisió paga una despesa d'una altra divisió, la primera ha deixat diners a la segona. Manager manté cada divisió quadrada portant la diferència a un compte anomenat `Interdivisional loan`. Es mostra al balanç general de cada divisió i dona zero en el conjunt de l'empresa.

### Informes per divisió

Als informes `Profit and Loss Statement`, `Balance Sheet` i `Trial Balance`, cada columna es pot assignar a una divisió. Afegiu una columna per divisió per comparar-les de costat, i deixeu buit el camp `Division` en una columna més per mostrar tota l'empresa. Vegeu [Estats financers](/reports/financial-statements/).

La columna d'una divisió conté només el que està etiquetat amb aquella divisió. Els ingressos i les despeses sense etiquetar apareixen només a la columna de tota l'empresa, de manera que pot ser que les columnes de les divisions no sumin el mateix.

`Reports` → `Division Exception Report` troba el que us heu oblidat d'etiquetar. Per a un període, mostra els comptes d'ingressos i de despeses que tenen imports sense divisió. Feu clic en un import per veure'n les transaccions, i obriu cadascuna amb `Edit` per afegir-hi la divisió. L'informe només us pot dir que falta una divisió, no que la que s'ha triat sigui la correcta.

## Projectes

### Creeu-los

Activeu la pestanya `Projects` amb `Customize`. Feu clic a `New Project` i introduïu un nom al camp `Name`.

### Etiqueteu les transaccions

Apareix un camp `Project` a les línies dels rebuts, dels pagaments, de les factures de venda i de compra, de les notes de crèdit i de dèbit, dels assentaments comptables, de les declaracions de despeses, dels rebuts de sou, de les baixes d'inventari i de les comandes de compra. S'ofereix quan la línia és un ingrés o una despesa. Les línies que només mouen diners entre comptes de balanç, com ara el pagament d'una factura, no s'etiqueten. L'ingrés o la despesa ja es va etiquetar a la factura, i etiquetar també el pagament el comptaria dues vegades.

No afegiu comptes al pla de comptes per a un projecte. Els projectes s'acaben, i els comptes es queden als vostres estats financers per sempre.

### Llegiu la pestanya Projectes

| Columna | Significat |
|---|---|
| `Income` | Ingressos etiquetats amb el projecte |
| `Expenses` | Despeses etiquetades amb el projecte |
| `Profit` | Ingressos menys despeses. Feu-hi clic per veure un estat de resultats del projecte |
| `Purchase Orders` | Comandes de compra del projecte que encara no s'han facturat: costos que ja heu compromès |
| `Revised profit` | El benefici menys aquests compromisos |

Quan un projecte s'ha acabat, marqueu-hi la casella `Inactive`. Desapareix de les llistes i conserva l'historial.

## Quina eina he de fer servir?

- Si mai en voldreu un **balanç general**, o si existirà mentre existeixi l'empresa: una divisió.
- Si s'acaba, i només voleu saber si ha donat diners: un projecte.
- Si només voleu etiquetar coses, per exemple quin venedor ha fet una venda, feu servir un [camp personalitzat](/customize/custom-fields/).
