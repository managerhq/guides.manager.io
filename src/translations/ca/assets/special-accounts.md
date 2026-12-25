---
title: "Comptes especials"
description: "Un lloc flexible per a préstecs, fiances, retencions de garantia i qualsevol altra cosa per a la qual necessiteu molts saldos separats."
sourceHash: "d98f10bb54f2"
---
De vegades necessiteu molts comptes del mateix tipus, cadascun amb el seu saldo, que no són ni clients, ni proveïdors, ni treballadors, ni comptes bancaris. Crear un compte separat al pla de comptes per a cadascun us ompliria el balanç general de línies. Els comptes especials resolen aquest problema.

Un compte especial funciona com un client o un proveïdor: té el seu propi saldo, i tots els comptes especials d'un mateix tipus se sumen en una sola línia del balanç.

## Per a què serveixen

| Ús | Cada compte especial és | Compte de control dins de |
|---|---|---|
| Préstecs que heu rebut | Un préstec | Passius |
| Préstecs que heu concedit | Un prestatari | Actius |
| Fiances que teniu de clients o llogaters | Un client o llogater | Passius |
| Fiances que heu pagat | Un arrendador o proveïdor | Actius |
| Retencions de garantia en contractes | Un contracte | Actius o passius |
| Diners custodiats per compte de clients | Un client | Passius |
| Comptes de préstec d'administradors o accionistes | Una persona | Passius o actius |
| Targetes regal i saldo a favor de clients | Una targeta o un client | Passius |

Els comptes especials són només comptes de balanç. No es poden fer servir per a ingressos ni despeses.

## Configuració

1. Activeu `Special Accounts` amb `Customize`.
2. Decidiu on han d'anar al balanç general. Per defecte, tots els comptes especials s'agrupen en una sola línia anomenada `Special Accounts`, dins dels actius. Per als passius, o per separar tipus diferents, creeu comptes de control personalitzats: `Settings` → `Control Accounts`, per a comptes especials, `New Control Account`, amb un nom com ara «Préstecs a pagar» i el grup del balanç que correspongui. Vegeu [Comptes de control](/accountants/control-accounts/).
3. Feu clic a `New Special Account`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Name` | Per exemple «Préstec d'equips, First Bank» |
| `Code` | Opcional |
| `Currency` | Si el saldo es porta en una moneda estrangera |
| `Tax Code` | Un codi d'impost per defecte per a les transaccions del compte, si n'hi ha |
| `Division` | Si feu servir divisions |
| `Control account` | El compte de control en què s'agrupa |

## Com es fa servir

En qualsevol línia d'un rebut, un pagament, una factura o un assentament comptable, trieu el compte de control (per exemple «Préstecs a pagar») i després el compte especial.

::: example Un préstec
1. Compte de control «Préstecs a pagar» dins dels passius. A dins, el compte especial «Préstec d'equips, First Bank».
2. Arriba el préstec: rebut de 30,000 a «Préstecs a pagar» → «Préstec d'equips, First Bank».
3. Cada mes torneu 900, dels quals 200 són interessos: pagament amb dues línies, 700 al compte especial i 200 a un compte «Despeses per interessos».

La pestanya `Special Accounts` mostra el saldo que encara deveu.
:::

::: example La fiança d'un client
1. Compte de control «Fiances de clients» dins dels passius. Un compte especial per client.
2. Fiança rebuda: rebut al compte especial.
3. Fiança tornada: pagament al compte especial.
:::

::: example Diners custodiats per compte de tercers
Una administradora de finques cobra el lloguer per compte dels propietaris dels edificis que gestiona. Crea un compte de control «Fons de tercers a pagar» dins dels passius i un compte especial per a cada immoble. El lloguer cobrat va al compte especial de l'immoble. Els diners que es traspassen al propietari, o que es gasten en l'immoble, en surten. El balanç general mostra una sola línia, sigui quin sigui el nombre d'immobles que gestiona, i la pestanya `Special Accounts` mostra què es té per a cadascun.
:::

::: example Saldo a favor de clients
1. Compte de control «Saldo a favor de clients» dins dels passius. Un compte especial per a cada targeta regal o client.
2. Es ven una targeta regal per 400: rebut al compte especial.
3. El client compra alguna cosa per 500 i fa servir la targeta: un rebut amb dues línies, 500 al vostre compte de vendes i −400 al compte especial. El client paga els 100 restants.

El compte especial torna a estar a zero, de manera que el mateix saldo no es pot fer servir dues vegades. Podeu consultar el saldo d'un client a la pestanya `Special Accounts` encara que s'hagi descuidat la targeta.
:::

Quan un compte especial ja no s'ha de fer servir més, com ara un préstec que s'ha acabat de tornar, editeu-lo i marqueu `Inactive`. No es pot suprimir mentre hi hagi transaccions que hi facin referència.

## Compte especial o una altra cosa?

| Necessiteu | Feu servir |
|---|---|
| Un o dos préstecs | N'hi ha prou amb un simple compte de passiu al pla de comptes |
| Molts saldos del mateix tipus | Comptes especials |
| Un saldo per propietari | [Comptes de capital](/assets/capital-accounts/) |
| Un saldo per client per béns i serveis | [Clients](/sales/customers/) |
| Un pagament anticipat d'un client a compte d'una factura | El compte del client mateix: vegeu [Cobrar](/sales/getting-paid/) |
