---
title: "Informes d'impostos i pagament de l'impost"
navTitle: "Informes d'impostos"
description: "Obteniu les xifres per a la vostra declaració d'impostos, comproveu-les i registreu el pagament a l'administració tributària."
sourceHash: "b35b156167b0"
---
Al final de cada període impositiu necessiteu dues coses: les xifres que heu de posar a la declaració i un registre del pagament o de la devolució.

## Els informes

Són a la pestanya `Reports`, sota l'encapçalament `Tax Codes`, un cop teniu algun codi d'impost.

| Informe | Mostra | Feu-lo servir per a |
|---|---|---|
| `Tax Summary` | Per a cada codi d'impost: l'impost recaptat en les vendes, l'impost pagat en les compres i l'import net | Les xifres principals de la declaració |
| `Tax Audit` | Per a cada codi d'impost: les vendes i compres netes i l'impost, amb accés al detall de cada transacció | Comprovar les xifres i respondre preguntes sobre elles |
| `Tax Totals` | Per a cada codi d'impost i component: total abans d'impostos, impost i total amb impostos inclosos | Declaracions que demanen el volum d'operacions subjectes a l'impost |
| `Tax Transactions` | Totes les línies amb impost del període | Una llista completa, per revisar-la o exportar-la |
| `Tax Reconciliation` | Els comptes d'impostos: saldo inicial, impost generat pels codis d'impost, pagaments i devolucions, saldo final | Demostrar que el balanç coincideix amb les vostres declaracions |
| `Taxable Sales per Customer` | Les vendes subjectes a l'impost agrupades per client | Declaracions que detallen els clients |
| `Taxable Purchases per Supplier` | Les compres subjectes a l'impost agrupades per proveïdor | Declaracions que detallen els proveïdors |

## Creeu un informe

1. Feu clic al nom de l'informe i després a `New Report`.
2. Introduïu el període a `From` i `To`.
3. Trieu el valor de `Accounting method`:
   - `Accrual basis`: l'impost compta a la data de la factura.
   - `Cash basis`: l'impost compta quan es paga la factura, en proporció a la part pagada.
4. Feu clic a `Create`.

Els informes es desen. El període següent, obriu l'informe del període anterior, feu clic a `Clone` i canvieu les dates.

## Comproveu-ho abans de presentar la declaració

1. **Deixeu a zero el compte `Suspense`** i classifiqueu totes les transaccions bancàries importades. Tot el que queda sense classificar no té codi d'impost.
2. **Obriu `Tax Audit`** i repasseu les transaccions de cada codi. Busqueu compres amb un codi propi de vendes i imports grans o que no us sonin.
3. **Busqueu codis que faltin.** Feu clic al saldo d'un compte d'ingressos a `Summary` i comproveu que totes les línies que han de portar impost en portin.
4. **Concilieu.** A `Tax Reconciliation`, el saldo final del compte `Tax payable` ha de ser l'import que esteu a punt de pagar, més el que quedi pendent de períodes anteriors.

## Registreu el pagament

Quan pagueu a l'administració tributària:

1. `Payments` → `New Payment`.
2. `Paid from`: el vostre compte bancari. `Payee`: `Other`, l'administració tributària.
3. Línia: `Account` `Tax payable`. Import: el que heu pagat. **Sense codi d'impost.**

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Impost a pagar | 1,850.00 | |
| Efectiu i equivalents d'efectiu | | 1,850.00 |

Una devolució de l'administració tributària és, de la mateixa manera, un rebut al compte `Tax payable`.

Després del pagament, el compte `Tax payable` només ha de mostrar l'impost generat des del final del període que heu pagat.

## Arrodoniments i ajustos

Les declaracions sovint s'arrodoneixen a unitats senceres. Si pagueu 1,850 i la comptabilitat diu 1,850.37, els 0.37 es queden al compte `Tax payable`. Elimineu-los amb un petit assentament comptable contra un compte de despeses o d'ingressos.

Les sancions i els interessos que cobra l'administració tributària no són impost: registreu-los en un compte de despeses, no al compte `Tax payable`.

## Bloquegeu el període

Després de presentar la declaració, poseu la [data de bloqueig](/accountants/lock-date/) a l'últim dia del període, perquè les xifres que heu declarat no puguin canviar.

## Declaracions específiques de cada país

Les declaracions d'alguns països tenen caselles que no es corresponen una a una amb els codis d'impost. Mireu si a `Extensions`, a la barra superior, hi ha res per al vostre país: diverses extensions ofereixen un full de treball o una declaració amb el format oficial. Consulteu [Extensions](/customize/extensions/).
