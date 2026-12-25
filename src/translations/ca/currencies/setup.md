---
title: "Configurar les monedes"
description: "Establiu la moneda base, afegiu-hi monedes estrangeres i introduïu els tipus de canvi."
sourceHash: "679d68fe80f9"
---
La configuració de les monedes és a `Settings` → `Currencies`. Té tres parts: `Base Currency`, `Foreign Currencies` i `Exchange Rates`.

## Moneda base

És la moneda en què es porten els vostres llibres i informes. Normalment és la moneda del país on opereu i pagueu impostos.

Obriu `Base Currency` i ompliu:

| Camp | Exemple |
|---|---|
| `Code` | USD |
| `Name` | Dòlar dels Estats Units |
| Símbol davant de l'import | $ |
| Símbol darrere de l'import | (buit) |
| Decimals | 2 |

::: warning Establiu-la una sola vegada
Trieu la moneda base abans d'introduir transaccions i no la canvieu després. Canviar-ne més endavant el codi o el nombre de decimals no converteix cap import.
:::

## Monedes estrangeres

Obriu `Foreign Currencies` i feu clic a `New Foreign Currency` per a cada moneda amb què treballeu. Els camps són els mateixos que per a la moneda base.

Marqueu una moneda com a `Inactive` quan deixeu de fer-la servir.

Quan afegiu la primera moneda estrangera, es crea el compte `Foreign exchange gains (losses)` i apareixen camps de moneda als comptes bancaris, clients, proveïdors, treballadors i comptes especials.

## Tipus de canvi

Obriu `Exchange Rates` i feu clic a `New Exchange Rate`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Date` | La data a partir de la qual s'aplica el tipus de canvi |
| `Currency` | La moneda estrangera |
| `Exchange rate` | Quantes unitats de la moneda base val una unitat de la moneda estrangera |

El formulari diu, per exemple, `1 EUR = [ ] USD`. Si teniu el tipus de canvi a l'inrevés, feu servir el botó del costat del camp per invertir-lo, de manera que digui `1 USD = [ ] EUR`.

### Com es fan servir els tipus de canvi

- Un tipus de canvi s'aplica **des de la seva data fins al següent** que introduïu per a aquella moneda. No cal un tipus de canvi per a cada dia.
- Quan un document necessita un tipus de canvi, Manager agafa el més recent que tingui una data igual o anterior a la del document.
- Quan un informe valora un saldo en moneda estrangera, agafa el més recent que tingui una data igual o anterior a la de l'informe.

### Amb quina freqüència cal introduir tipus de canvi

| La vostra situació | Introduïu tipus de canvi |
|---|---|
| Unes quantes transaccions en moneda estrangera l'any | En la data de cada transacció i a final d'any |
| Comerç exterior habitual | Com a mínim cada mes, a final de mes |
| Saldos bancaris en moneda estrangera que pesen en els vostres resultats | Cada vegada que genereu informes |

Introduïu sempre un tipus de canvi per a la **data de tancament de l'exercici**, perquè el balanç general valori els saldos en moneda estrangera al tipus de canvi de tancament.

::: warning Si falta el tipus de canvi, val 1
Si Manager no troba cap tipus de canvi per a una moneda, fa servir 1: un euro es compta com un dòlar. No us avisa res. Si un saldo en moneda estrangera sembla exageradament incorrecte, comproveu que la moneda té tipus de canvi.
:::

### Obtenir els tipus de canvi

Aneu a `Settings` → `Web Services` i activeu el servei de tipus de canvi. Aleshores apareix un botó d'actualització al costat dels camps de tipus de canvi, que obté el tipus de canvi d'aquella data.

### Comprovar els tipus de canvi dels documents

Cada document conserva el tipus de canvi amb què es va desar. La llista `Exchange Rates` té una columna `Transactions` que mostra quantes transaccions cauen dins del període de cada tipus de canvi. Feu-hi clic per comparar el tipus de canvi propi de cada transacció amb el de la taula, i per actualitzar-los en bloc si heu introduït els tipus de canvi tard.

## Indicar qui i què és en una moneda estrangera

En cadascun d'aquests elements, trieu la moneda al camp `Currency`:

- [Comptes bancaris i d'efectiu](/banking/bank-accounts/)
- [Clients](/sales/customers/)
- [Proveïdors](/purchases/suppliers/)
- [Treballadors](/payroll/employees/)
- [Comptes especials](/assets/special-accounts/)

Deixeu-lo buit per a la moneda base.

::: warning Trieu la moneda abans de la primera transacció
Establiu la moneda d'un client, d'un proveïdor o d'un compte bancari quan el creeu. Si la canvieu més endavant, tots els imports existents d'aquell registre es reinterpreten com si fossin en la nova moneda.
:::

Un client a qui es factura en dues monedes necessita dues fitxes de client, una per moneda.

## Saldos inicials

Si comenceu amb saldos en moneda estrangera, introduïu el tipus de canvi de cada moneda a `Settings` → `Starting Balances` → `Exchange Rates`. Converteix els saldos inicials en moneda estrangera i és el tipus de canvi que es fa servir fins que n'introduïu un amb data. Vegeu [Saldos inicials](/accountants/starting-balances/).
