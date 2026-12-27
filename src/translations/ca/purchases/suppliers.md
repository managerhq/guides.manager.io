---
title: "Proveïdors"
description: "Afegiu les empreses a les quals compreu a crèdit i controleu què deveu a cadascuna."
sourceHash: "d66bb6988759"
---
Un proveïdor, a Manager, és algú que us envia factures que pagueu més endavant. No us cal una fitxa de proveïdor per a les coses que pagueu al moment: registreu un [pagament](/banking/receipts-and-payments/) i escriviu-hi el nom.

Activeu la pestanya `Suppliers` amb `Customize`.

## Afegir un proveïdor

Obriu `Suppliers`, feu clic a `New Supplier`, ompliu el formulari i feu clic a `Create`.

| Camp | Què fa |
|---|---|
| `Name` | El nom del proveïdor |
| `Code` | Opcional. El podeu escriure en lloc del nom |
| `Credit limit` | El màxim que el proveïdor us deixa deure. Manager mostra quant en queda |
| `Currency` | Es mostra si teniu monedes estrangeres. Les comandes de compra, les factures i les notes de dèbit del proveïdor són llavors en aquesta moneda |
| `Address` | S'imprimeix a les comandes de compra |
| `Email` | Es fa servir quan envieu una comanda de compra per correu electrònic |
| `Division` | Es mostra si feu servir divisions |
| `Control account` | Es mostra si heu creat comptes de control personalitzats per a proveïdors |
| `Inactive` | Amaga el proveïdor de les llistes |

Un proveïdor amb transaccions no es pot suprimir, perquè les transaccions es quedarien sense proveïdor. En lloc d'això, marqueu `Inactive`. Els proveïdors inactius es queden al final de la llista `Suppliers`, atenuats, i allà els podeu editar i tornar a desmarcar la casella.

`Code` serveix per a més coses que per introduir dades de pressa: distingeix dos proveïdors amb el mateix nom, o dos departaments de comandes d'una mateixa empresa que heu configurat com a proveïdors separats. Per registrar qualsevol altra dada d'un proveïdor, com ara una persona de contacte, afegiu-hi un [camp personalitzat](/customize/custom-fields/).

## Llegir la llista

| Columna | Significat |
|---|---|
| `Accounts payable` | El que deveu ara al proveïdor, en la seva moneda. Feu-hi clic per veure les transaccions |
| `Status` | `Paid` quan el saldo és zero, `Unpaid` quan li deveu diners, `Overpaid` quan és ell qui us en deu |
| `Available credit` | `Credit limit` menys `Accounts payable` |
| `Qty to receive` | Mercaderies que el proveïdor ha facturat i que no han arribat |
| `Qty awaiting invoice` | Mercaderies que han arribat però que el proveïdor no ha facturat |
| `Withholding tax payable` | Impost que heu retingut dels pagaments al proveïdor i que encara deveu a l'administració tributària |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Quants n'hi ha de cada tipus. Feu-hi clic per veure'ls |

El total de la columna `Accounts payable` és la línia `Accounts payable` del vostre balanç general.

## Estats de compte i antiguitat

| Informe | Què mostra |
|---|---|
| `Aged Payables` | Les factures de proveïdors impagades segons el retard que porten. Feu-lo servir per planificar els pagaments |
| `Supplier Summary` | Saldo inicial, import facturat, import pagat i saldo final de cada proveïdor en un període |
| `Supplier Statements (Unpaid Invoices)` | Les factures impagades d'un proveïdor |
| `Supplier Statements (Transactions)` | Tot el que hi ha hagut amb un proveïdor en un període, per comparar-ho amb l'estat de compte que us ha enviat |

Els estats de compte de proveïdors són per al vostre ús. Rarament s'envien al proveïdor.

A `Supplier Statements (Transactions)`, el deure i l'haver s'entenen des del punt de vista del que deveu: una factura va a l'haver, perquè augmenta el deute, i un pagament va al deure.

En un estat de compte només hi ha el que ha passat per `Accounts payable`. Una factura que heu pagat amb un simple pagament a un compte de despesa no hi surt, encara que hàgiu triat el proveïdor com a `Payee`.

## Quan no us calen proveïdors

Si pagueu cada factura quan arriba, podeu prescindir de `Suppliers` i de `Purchase Invoices` i registrar cada factura com un pagament contra un compte de despesa. Perdeu la possibilitat de veure què deveu, perquè mai no deveu res durant gaire temps.

Podeu combinar les dues maneres: factures per als proveïdors que us donen crèdit, i simples pagaments per a la botiga, els subministraments i tot el que compreu amb targeta. Tingueu present que un simple pagament no consumeix una bestreta ni un saldo a favor que tingueu amb un proveïdor, i que no forma part de l'historial d'aquest proveïdor. Per a això, introduïu una factura de compra i pagueu-la.

Feu servir proveïdors i factures de compra quan:

- pagueu les factures un temps després de rebre-les,
- voleu que les despeses comptin en el mes a què corresponen i no en el mes en què pagueu,
- compreu existències a crèdit, o
- necessiteu una llista del que deveu.
