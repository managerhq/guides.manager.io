---
title: "Recàrrecs per demora i descomptes per pagament anticipat"
description: "Cobreu un recàrrec als clients que paguen tard i premieu els que paguen aviat."
sourceHash: "6f0ed76f5a3a"
---
## Recàrrecs per demora

Un recàrrec per demora és un càrrec addicional sobre una factura vençuda. A Manager és un petit document propi que s'afegeix al que el client deu per aquella factura.

### Configuració

1. Activeu la pestanya `Late Payment Fees` amb `Customize`.
2. A cada factura que hagi de generar recàrrecs, marqueu `Late payment fees` i introduïu-hi el percentatge mensual. Perquè quedi activat a cada factura nova, definiu-lo a `Form Defaults` de les factures de venda.

### Cobrar els recàrrecs

Manager no afegeix recàrrecs en silenci. Calcula quins toquen i us ho pregunta.

1. Obriu la pestanya `Late Payment Fees`. Si hi ha recàrrecs per cobrar, Manager mostra un avís amb el nombre de pendents.
2. Obriu la llista de pendents. Cada fila és una factura vençuda amb el recàrrec que Manager ha calculat.
3. Marqueu els que voleu cobrar i feu clic a `New Late Payment Fee`.

Com es calcula el recàrrec:

- El primer recàrrec es merita l'endemà de la data de venciment de la factura.
- Cada recàrrec posterior es merita un mes després de l'anterior.
- L'import és el saldo pendent de la factura en aquell moment multiplicat pel percentatge mensual.

::: example Els recàrrecs s'acumulen
Una factura de 100.00 cobra un 1.5% al mes. L'endemà del venciment, Manager proposa un recàrrec d'1.50 i el saldo pendent passa a ser de 101.50. Un mes després encara no s'ha pagat, de manera que el recàrrec següent és l'1.5% de 101.50, és a dir, 1.52. Cada recàrrec es calcula sobre el que es deu, inclosos els recàrrecs anteriors.
:::

Detalls que val la pena saber:

- **Un sol recàrrec per factura cada vegada.** Si una factura porta uns quants mesos de retard, la llista de pendents només en mostra el recàrrec següent. Creeu-lo i la llista mostrarà el que ve després. Repetiu-ho fins que no quedi res pendent. Cal fer-ho així perquè cada recàrrec depèn de l'anterior.
- **Mesos curts.** «Un mes després» segueix el calendari. Després d'un recàrrec amb data 31 d'octubre ve el del 30 de novembre i després el del 30 de desembre.
- **El termini compta a partir de l'últim recàrrec de la factura**, inclòs un que hàgiu introduït a mà. Un recàrrec manual amb data d'avui ajorna el següent automàtic fins d'aquí a un mes.
- **Una factura pagada no genera res més.** Els recàrrecs s'aturen quan el saldo pendent arriba a zero.
- Una factura marcada amb `Closed invoice` ja no genera recàrrecs.

::: tip Arribar a un acord per menys
Si acordeu un recàrrec més petit per aconseguir cobrar una factura antiga, esborreu els recàrrecs ja cobrats a la pestanya `Late Payment Fees`, introduïu l'import acordat a mà com un sol recàrrec i desmarqueu `Late payment fees` a la factura perquè no se'n proposin més.
:::

També podeu introduir un recàrrec a mà: `New Late Payment Fee`, i després els camps `Date`, `Customer`, `Sales Invoice` i `Amount`.

### Què fa

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per cobrar (el client, en aquella factura) | 15.00 | |
| Multes per demora (ingrés) | | 15.00 |

El saldo pendent de la factura augmenta en l'import del recàrrec. Manager afegeix el compte d'ingressos `Late payment fees` al vostre pla de comptes. Podeu canviar-li el nom o moure'l a un altre grup a `Settings` → `Chart of Accounts`.

## Descomptes per pagament anticipat

Un descompte per pagament anticipat és una oferta: pagueu dins d'un cert nombre de dies i pagareu menys.

### Oferir-lo

A la factura, marqueu `Early payment discount`. Introduïu el descompte com a percentatge o com a import, i el nombre de dies al camp `If paid within`.

L'oferta s'imprimeix a la factura. Als vostres comptes encara no canvia res, perquè no sabeu si el client s'hi acollirà.

Els dies es compten des de la data d'emissió de la factura. Un percentatge es calcula sobre el total de la factura, impost inclòs.

Això no és el mateix que la columna `Discount` de les línies. Un descompte de línia abaixa el preu per a tothom, de seguida. Un descompte per pagament anticipat és condicional i afecta tota la factura.

### Quan el client s'hi acull

El client paga l'import reduït dins del termini. Registreu el rebut pel que heu rebut realment.

La factura té ara un petit saldo pendent: el descompte. Manager detecta que la factura s'ha pagat dins del període del descompte i la llista com a descompte pendent a la pestanya `Credit Notes`. Obriu la llista de pendents, marqueu la factura i feu clic a `New Credit Note`. La nota de crèdit liquida el saldo restant i redueix els vostres ingressos en l'import del descompte.

Per tenir-hi dret, el client ha d'haver pagat tot menys el descompte abans de la data límit. Un pagament parcial més petit no hi dona dret.

::: example
Una factura de 300.00 més un 10% d'impost suma 330.00 i ofereix un 5% si es paga en un termini de 10 dies. El descompte és de 16.50.

El client paga 313.50 el dia 8. Registreu un rebut de 313.50 contra la factura, cosa que hi deixa 16.50 pendents. Manager llista la factura com a descompte pendent. `New Credit Note` crea això:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Vendes | 15.00 | |
| Impost a pagar | 1.50 | |
| Comptes per cobrar (el client, en aquella factura) | | 16.50 |

La factura té ara l'estat `Paid in full`.
:::

La nota de crèdit porta la data del dia en què la creeu. Fa servir els mateixos comptes i codis d'impost que les línies de la factura i hi reparteix el descompte de manera proporcional, de manera que baixen tant els ingressos com l'impost.

::: warning L'impost sobre el descompte
A la majoria de llocs, un descompte per pagament anticipat redueix el preu imposable, que és el que fa la nota de crèdit. En alguns, l'impost continua meritant-se sobre el preu complet. Si és el vostre cas, editeu la nota de crèdit i traieu el codi d'impost de les seves línies, perquè tot el descompte es resti dels ingressos. Pregunteu al vostre comptable quina norma s'aplica.
:::

### Quan el client paga tard

Deu l'import complet. Si tot i això ha pagat l'import reduït, la factura es queda parcialment impagada. Reclameu-li la diferència o emeteu-ne una nota de crèdit a mà.
