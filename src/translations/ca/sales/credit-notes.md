---
title: "Notes de crèdit i reemborsaments"
description: "Reduïu el que deu un client per devolucions, errors o descomptes, i torneu-li diners."
sourceHash: "d6652e82c708"
---
Una nota de crèdit és el contrari d'una factura. Redueix el que us deu el client i redueix els vostres ingressos pel mateix import. Feu-ne servir una quan:

- el client torna mercaderia,
- heu cobrat de més,
- acordeu un descompte després de facturar, o
- una factura no s'hauria d'haver emès i el client ja la té.

Activeu `Credit Notes` amb `Customize`.

## Crear una nota de crèdit

La manera més ràpida és des de la factura: obriu-la i feu `Copy to` → `New Credit Note`. Manager copia el client i les línies i enllaça la nota de crèdit amb la factura. Elimineu les línies que no s'abonen i ajusteu-ne les quantitats o els preus.

O bé feu clic a `New Credit Note` a la pestanya `Credit Notes`.

| Camp | Què s'hi introdueix |
|---|---|
| `Issue date` | La data de l'abonament |
| `Reference` | El número de la nota de crèdit |
| `Customer` | A qui es fa l'abonament |
| `Sales Invoice` | La factura a què correspon. Deixeu-hi el valor `Automatic` perquè Manager apliqui l'abonament a les factures més antigues del client |
| Línies | Què s'abona: el mateix article o compte, la mateixa quantitat i el mateix preu que a la factura |
| `Amounts are tax inclusive` | Igual que a la factura |
| `Also acts as delivery note` | Per als articles d'inventari retornats: la mercaderia torna a entrar a les existències amb aquesta nota de crèdit |

Introduïu les quantitats i els imports com a nombres positius. Una nota de crèdit ja vol dir «menys».

::: tip Una rebaixa de preu sense que torni res
Si feu una rebaixa sobre un article d'inventari i el client es queda la mercaderia, deixeu buit el camp `Qty` d'aquesta línia i introduïu l'import de la rebaixa al camp `Unit price`. Sense quantitat, la nota de crèdit redueix els ingressos i no toca les existències.
:::

Si feu servir notes d'entrega i no marqueu `Also acts as delivery note`, registreu la mercaderia que torna amb una [nota d'entrega](/sales/delivery-notes/) que tingui un valor negatiu al camp `Qty`.

## Què fa

Una nota de crèdit de 200 més un 10% d'impost:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Vendes | 200.00 | |
| Impost a pagar | 20.00 | |
| Comptes per cobrar (el client) | | 220.00 |

- Si la factura no està pagada, el seu saldo pendent baixa en 220.
- Si la factura ja estava pagada, el client té ara un saldo a favor de 220 al seu compte. El seu estat passa a ser `Overpaid`.

En el cas dels articles d'inventari, la mercaderia retornada torna a entrar a `Inventory on hand` i el cost de vendes es reverteix.

## Tornar els diners

Si el client té un saldo a favor i vol que li torneu els diners en lloc de guardar-lo per a la pròxima vegada, registreu un pagament:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, i trieu el client.
3. Línia: al camp `Account`, `Accounts receivable`, i després el client. Import: el reemborsament.
4. `Create`.

El saldo del client torna a zero. Introduïu l'import com a nombre positiu. Si el reemborsament correspon a una sola factura, trieu-la al camp `Invoice`; si no, deixeu-hi `Automatic`.

::: warning El pagament només mou diners
Un pagament de reemborsament a `Accounts receivable` no redueix els vostres ingressos ni el vostre impost, ni torna mercaderia a les existències. Això ho fa la nota de crèdit. Si al client li correspon un reemborsament per una devolució o perquè li heu cobrat de més, emeteu primer la nota de crèdit i després pagueu el saldo a favor que genera.
:::

## Reemborsar una venda al comptat

Una venda registrada amb un rebut i sense factura no ha passat mai per `Accounts receivable`, de manera que una nota de crèdit no té res per reduir. Revertiu la venda de la mateixa manera com es va registrar: amb un rebut, fent servir nombres negatius.

1. Obriu el rebut original i feu clic a `Clone`, o comenceu-ne un de nou amb `New Receipt`.
2. Conserveu una línia per a cada cosa que es reemborsa, amb el mateix valor als camps `Item` o `Account` i el mateix `Tax Code` que a la venda.
3. Poseu en negatiu el camp `Qty` de la mercaderia que torna. Si no hi ha cap columna `Qty`, marqueu `Column` → `Qty`. Per a una rebaixa sense devolució, deixeu `Qty` buit i introduïu l'import com a nombre negatiu.
4. `Create`. El rebut té un total negatiu: surten diners del compte bancari, i els ingressos i l'impost baixen.

::: warning No reemborseu vendes d'articles amb un pagament
En un pagament, un article d'inventari vol dir que l'esteu comprant. Un reemborsament introduït així es tracta com una compra: no reverteix la venda ni el seu cost, i canvia el cost mitjà de l'article. Un rebut amb una quantitat negativa es tracta com una venda a la inversa. La mercaderia torna a `Inventory on hand` i el cost de vendes es recupera.
:::

Si el comprador al comptat també està donat d'alta com a client i s'estima més tenir un saldo a favor al seu compte que no pas recuperar els diners, podeu emetre una nota de crèdit.

## Quina opció fer servir

| Situació | Què cal fer |
|---|---|
| La factura té un error i no s'ha enviat | Editeu la factura |
| La factura s'ha enviat i cal revertir-ne una part | Nota de crèdit per aquesta part |
| La factura s'ha enviat i és del tot errònia | Nota de crèdit per l'import total i després una factura nova correcta |
| Es reemborsa una venda al comptat sense factura | Un rebut negatiu. Vegeu [Reemborsar una venda al comptat](#refunding-a-cash-sale) |
| El client ha pagat de més per error | Cap nota de crèdit. El pagament en excés ja és un saldo a favor. Reemborseu-lo amb un pagament o deixeu-lo per a la pròxima factura |
| Un client no pagarà mai | Nota de crèdit si la vostra normativa fiscal us permet recuperar l'impost; si no, un [assentament comptable](/accountants/journal-entries/) de crèdit incobrable |
