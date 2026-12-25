---
title: "Les primeres transaccions"
description: "Un recorregut de mitja hora. Afegiu un compte bancari, registreu un pagament i un rebut, factureu a un client, cobreu i llegiu el resultat a la pestanya Resum."
sourceHash: "a1d2e2c4a81c"
---
Aquest recorregut porta una empresa nova i buida per les coses que la majoria d'empreses fan cada setmana. Si voleu, feu servir una empresa de prova: creeu-ne una que es digui «Pràctiques» des de la pantalla `Businesses` i elimineu-la després. Vegeu [Practicar en una empresa de prova](/start/practice-business/).

## 1. Activeu les pestanyes

Feu clic a `Customize` i marqueu `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` i `Sales Invoices`. Feu clic a `Update`.

## 2. Afegiu un compte bancari

1. Obriu `Bank and Cash Accounts` i feu clic a `New Bank or Cash Account`.
2. A `Name`, escriviu el nom que doneu al compte, per exemple «Compte corrent de l'empresa».
3. Feu clic a `Create`.

El compte comença a zero. Si el vostre compte real ja té diners, ho indiqueu a Manager a `Settings` → `Starting Balances`. Vegeu [Saldos inicials](/accountants/starting-balances/). Per a aquest recorregut, deixeu-lo a zero.

Mireu ara la pestanya `Summary`. Sota `Assets` ha aparegut una línia nova: `Cash & cash equivalents`. Manager ha afegit aquest compte per vosaltres.

## 3. Registreu els diners que hi ha posat el propietari

No podeu gastar d'un compte buit, així que primer registreu els diners del propietari.

1. Activeu la pestanya `Capital Accounts` amb `Customize`, obriu-la, feu clic a `New Capital Account`, introduïu el nom del propietari i feu clic a `Create`.
2. Obriu `Receipts` i feu clic a `New Receipt`.
3. Indiqueu la data a `Date`. Trieu el vostre compte bancari a `Received in`.
4. A la primera línia, trieu `Capital Accounts` a `Account` i després trieu el propietari.
5. Introduïu 5,000 com a import. Feu clic a `Create`.

A `Summary`, `Cash & cash equivalents` és 5,000.00 i també ho és `Capital Accounts` sota `Equity`. El benefici continua sent zero: els diners del propietari no són ingressos.

## 4. Creeu un compte de despeses i pagueu una factura

Manager no porta cap llista de comptes d'ingressos i de despeses. Creeu els que la vostra empresa necessita.

1. Aneu a `Settings` → `Chart of Accounts`.
2. Al costat de `Profit and Loss Statement`, feu clic a `New Account`.
3. Poseu-li el nom «Lloguer» i feu clic a `Create`. Feu el mateix per a «Vendes» i «Material d'oficina».

Ara pagueu el lloguer:

1. Obriu `Payments` i feu clic a `New Payment`.
2. Indiqueu la data a `Date` i trieu el compte bancari a `Paid from`.
3. A `Payee`, trieu `Other` i escriviu el nom de l'arrendador.
4. A la línia, trieu `Rent` a `Account` i introduïu 800.
5. Feu clic a `Create`.

Ara `Summary` mostra `Rent` 800.00 a les despeses, una pèrdua neta de 800.00 i 4,200.00 al banc.

## 5. Factureu a un client

1. Obriu `Customers`, feu clic a `New Customer`, introduïu un nom i feu clic a `Create`.
2. Obriu `Sales Invoices` i feu clic a `New Sales Invoice`.
3. Ompliu `Issue date` i trieu el client a `Customer`.
4. A la línia, escriviu un text a `Description`, trieu `Sales` a `Account` i introduïu 1 a `Qty` i 1,500 a `Unit price`.
5. Feu clic a `Create`.

Ara veieu la factura tal com la veurà el client. Feu servir `Print`, `PDF` o `Email` per enviar-la.

Comproveu `Summary`: `Accounts receivable` és 1,500.00 i `Sales` és 1,500.00. Teniu un benefici de 700.00 i el saldo del banc no ha canviat. La venda compta des de la data de la factura, tant si heu cobrat com si no.

A la llista de `Sales Invoices`, la factura mostra 1,500.00 a `Balance due`.

## 6. Cobreu

1. Obriu la factura amb `View`.
2. Feu clic a `Copy to` i després a `New Receipt`.
3. Manager omple el client, el compte `Accounts receivable`, la factura i l'import que encara es deu. Trieu el compte bancari a `Received in` i indiqueu la data a `Date`.
4. Feu clic a `Create`.

Ara l'estat de la factura és `Paid in full`. A `Summary`, `Accounts receivable` torna a ser zero i al banc hi ha 5,700.00. El benefici continua sent 700.00, perquè el cobrament només ha convertit un actiu (un deute que tenien amb vosaltres) en un altre (efectiu).

## 7. Llegiu el resultat

La vostra pestanya `Summary` hauria de mostrar:

| Balanç general | | Pèrdues i guanys | |
|---|--:|---|--:|
| Efectiu i equivalents d'efectiu | 5,700.00 | Vendes | 1,500.00 |
| Comptes de capital | 5,000.00 | Lloguer | 800.00 |
| Resultats acumulats | 700.00 | Utilitat neta (pèrdua) | 700.00 |

`Retained earnings` és el nom que Manager dona al benefici que l'empresa ha conservat. Sempre és igual a tot el benefici obtingut fins ara, i per això el balanç general quadra: 5,700 d'actius, 5,000 del propietari més 700 guanyats.

Feu clic a qualsevol de les xifres. Cadascuna obre les transaccions que hi ha al darrere.

## Què heu après

- Els diners que entren són un **rebut**. Els diners que surten són un **pagament**. Cadascun necessita un compte bancari o d'efectiu i un compte que digui per a què era.
- Una **factura de venda** registra l'ingrés el dia que factureu i un deute que el client té amb vosaltres. Un **rebut** contra `Accounts receivable` salda el deute.
- Alguns comptes els crea Manager. Els comptes d'ingressos i de despeses els creeu vosaltres.
- `Summary` mostra sempre la situació actual. No cal comptabilitzar ni tancar res.

## I ara què

- [Configurar l'empresa de debò](/start/setup-checklist/)
- [Comptes bancaris i d'efectiu](/banking/bank-accounts/)
- [Factures de venda](/sales/sales-invoices/)
- [La comptabilitat en deu minuts](/concepts/the-big-picture/), si les paraules d'aquí dalt us eren noves
