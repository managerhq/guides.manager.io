---
title: "Notes d'entrega"
description: "Registreu la mercaderia que surt de les vostres instal·lacions per separat de la facturació."
sourceHash: "e7ca13e9f2eb"
---
Una nota d'entrega (també anomenada albarà) enumera la mercaderia lliurada a un client. Porta quantitats i no porta preus. Acompanya la mercaderia, i el client la signa.

A Manager, una nota d'entrega només canvia les quantitats en existències. No toca mai els vostres comptes.

## Necessito notes d'entrega?

| La vostra situació | Cal fer servir notes d'entrega? |
|---|---|
| Veneu serveis | No |
| La mercaderia surt quan factureu, o gairebé | No. En lloc d'això, marqueu `Also acts as delivery note` a les factures |
| Envieu abans o després de facturar i heu de saber què queda per lliurar | Sí |
| Teniu diversos magatzems i heu d'anotar de quin ha sortit la mercaderia | Sí |

::: warning Si veneu articles d'inventari, trieu una de les dues opcions
A Manager, una factura d'articles d'inventari no treu per si sola la mercaderia del vostre prestatge. Anota que deveu mercaderia al client (`Qty to deliver`). La mercaderia surt de `Qty on hand` quan introduïu una nota d'entrega, o quan la factura té marcada l'opció `Also acts as delivery note`.

Si no feu cap de les dues coses, el valor de `Qty on hand` no baixa mai. Si no voleu notes d'entrega, marqueu `Also acts as delivery note` a `Form Defaults` de les factures de venda perquè quedi activada a cada factura nova.
:::

## Crear una nota d'entrega

Activeu `Delivery Notes`. El més habitual és crear-la des de la factura o de la comanda de venda: obriu-la i feu `Copy to` → `New Delivery Note`.

| Camp | Què s'hi introdueix |
|---|---|
| `Delivery date` | Quan va sortir la mercaderia |
| `Reference` | El número de la nota d'entrega |
| `From` | La ubicació d'inventari d'on va sortir la mercaderia |
| `To` | El client |
| `Order number`, `Invoice number` | Enllaços a la comanda de venda i a la factura de venda |
| `Delivery address` | De la fitxa del client |
| Línies | `Item`, `Description`, `Qty` |

Coses que cal saber sobre el formulari:

- El camp `Delivery address` només s'omple si el client té un valor a `Delivery address` a la seva fitxa. Manager no recorre a l'adreça de facturació, de manera que heu d'escriure l'adreça si el camp és buit.
- Una nota d'entrega treu mercaderia d'una sola ubicació d'inventari. Si la mercaderia surt de dues ubicacions, calen dues notes d'entrega.
- L'enllaç a la comanda de venda és el que permet a Manager alliberar el valor de `Qty reserved` de la comanda i calcular-ne el valor de `Status`. `Copy to` omple els enllaços per vosaltres. Si escriviu una nota d'entrega des de zero, trieu-hi vosaltres mateixos la comanda i la factura.
- `Custom title` canvia el nom del document, per exemple a «Llista d'embalatge».
- Mercaderia que torna del client: introduïu una nota d'entrega amb un valor negatiu al camp `Qty` que acompanyi la [nota de crèdit](/sales/credit-notes/), tret que la nota de crèdit tingui marcada l'opció `Also acts as delivery note`.

## Què fa

Per a cada article d'inventari de la nota:

- El valor de `Qty on hand` baixa.
- El valor de `Qty to deliver` baixa, si al client ja se li ha facturat la mercaderia.
- El valor de `Qty to invoice` puja, si encara no se li ha facturat. Torna a baixar quan li factureu.

El valor de `Qty owned` no canvia: la propietat passa al client amb la factura, no amb el lliurament. Ho trobareu explicat, amb un exemple amb què podeu jugar, a [Les quantitats que controla Manager](/inventory/quantities/).

## Veure què queda per lliurar

- Pestanya `Customers`, columna `Qty to deliver`: feu clic en una xifra per veure'n els articles.
- Pestanya `Inventory Items`, columna `Qty to deliver`: feu clic en una xifra per veure'n els clients.
- Pestanya `Sales Orders`, columna `Qty reserved`: mercaderia de comandes que no s'ha facturat ni lliurat.

## Veure què queda per facturar

La mercaderia que heu lliurat abans de facturar és fàcil d'oblidar. Manager la manté a la vista:

- Pestanya `Customers`, columna `Qty to invoice`: feu clic en una xifra per veure'n els articles.
- Pestanya `Inventory Items`, columna `Qty to invoice`: feu clic en una xifra per veure'n els clients.
