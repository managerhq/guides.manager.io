---
title: "Treballadors"
description: "Afegiu les persones a qui pagueu i enteneu el saldo que Manager manté per a cadascuna."
sourceHash: "8b2e4ff1237c"
---
La pestanya `Employees` conté les persones de la vostra nòmina. Per a cadascuna, Manager manté un saldo acumulat: el que l'empresa li deu, o el que ella deu a l'empresa.

Activeu `Employees` amb `Customize`.

## Necessiteu aquesta pestanya?

::: note Qui es considera treballador
Ho decideix la legislació local. Algú que cobra amb regularitat pot ser igualment un soci o un empresari individual, i el que cobra són [retirades](/assets/capital-accounts/), o un subcontractista, que és un [proveïdor](/purchases/suppliers/). Introduïu una persona com a treballador quan el que li pagueu és un sou.
:::

Si una gestoria de nòmines o el vostre comptable calcula els sous i porta el registre de cada persona, pot ser que no necessiteu ni `Employees` ni `Payslips`. En aquest cas, registreu cada pagament de nòmines com uns quants imports globals, a partir de les xifres que us doni la gestoria: els sous pagats, i els impostos i altres imports ingressats. És l'opció més senzilla quan les normes sobre nòmines són complicades o canvien sovint.

Feu servir les pestanyes quan vulgueu que Manager generi rebuts de sou i mantingui un saldo per a cada persona.

## Afegiu un treballador

Obriu `Employees`, feu clic a `New Employee`, ompliu el formulari i feu clic a `Create`.

| Camp | Què fa |
|---|---|
| `Name` | S'imprimeix als rebuts de sou |
| `Code` | Opcional: un número de treballador |
| `Address` | S'imprimeix als rebuts de sou |
| `Email` | Es fa servir quan envieu rebuts de sou per correu electrònic |
| `Currency` | Si el treballador cobra en una moneda estrangera |
| `Division` | Si feu servir divisions |
| `Control account` | Si heu creat comptes de control personalitzats per als treballadors |
| `Inactive` | Amaga algú que ha plegat. El seu historial es conserva. Desmarqueu la casella si torna |

Si el dia que vau començar a fer servir Manager devíeu sous a un treballador, o ell us devia diners, introduïu-ho a `Settings` → `Starting Balances` → `Employees`. Consulteu [Saldos inicials](/accountants/starting-balances/).

## El saldo del treballador

El saldo de cada treballador és en un compte anomenat `Employee clearing account`, que apareix al vostre balanç general dins dels passius.

| Què passa | Efecte sobre el saldo |
|---|---|
| Emeteu un rebut de sou | Puja en l'import del sou net: li deveu diners |
| Li pagueu el sou | Baixa |
| Presenta una declaració de despeses que ha pagat ell | Puja |
| Li doneu una bestreta | Baixa, potser per sota de zero: us deu diners |

La llista mostra el saldo i un estat:

| `Status` | Significat |
|---|---|
| `Paid` | El saldo és zero |
| `Unpaid` | Deveu diners al treballador |
| `Paid in advance` | El treballador us deu diners, o ha cobrat abans de tenir el rebut de sou |

Feu clic en un saldo per veure els rebuts de sou i els pagaments que hi ha al darrere.

El botó `Amount to pay` fa una llista de tots els treballadors a qui deveu diners, cosa que va molt bé el dia de pagament.

## La rutina habitual

1. **Creeu un rebut de sou** per a cada treballador per al període de pagament. Això registra el cost salarial i el que deveu. Consulteu [Rebuts de sou](/payroll/payslips/).
2. **Pagueu** cada treballador. Registreu un pagament amb `Employee clearing account` i el treballador a la línia.
3. **Pagueu a l'administració tributària** i als fons de pensions els imports que heu deduït.

## Bestretes i préstecs al personal

Per donar una bestreta, registreu un pagament a `Employee clearing account` → el treballador. El seu estat passa a ser `Paid in advance`. El rebut de sou següent el redueix.

Per a un préstec més llarg que es torna al llarg de molts mesos, potser preferiu un compte de control personalitzat per als treballadors, a part, que es digui, per exemple, «Préstecs al personal», perquè els préstecs no es barregin amb els sous pendents de pagament. Consulteu [Comptes de control](/accountants/control-accounts/).

Una altra manera és mantenir el préstec fora del saldo del treballador i descomptar-li les devolucions del sou:

1. Creeu un compte d'actiu al pla de comptes, com ara «Préstecs al personal».
2. Quan lliureu el préstec, registreu un pagament a aquest compte.
3. Creeu un [ítem de nòmina](/payroll/payslips/) de deducció, com ara «Devolució de préstec», amb «Préstecs al personal» com a compte.
4. Afegiu la deducció a cada rebut de sou fins que el préstec estigui tornat.

Cada rebut de sou redueix llavors el préstec i el sou net del treballador en el mateix import. Un compte normal conté un sol total per a tot el personal, de manera que aquesta opció és adequada per a una empresa que només ha de seguir uns quants préstecs.

## Informes

| Informe | Què mostra |
|---|---|
| `Employee Summary` | Els totals dels rebuts de sou de cada treballador durant un període |
| `Employee Statements (Transactions)` | Tots els rebuts de sou i pagaments d'un treballador |
| `Payslip Summary` | Els totals de cada ítem de nòmina durant un període |
| `Payslip Totals per Item and Employee` | El mateix, desglossat per treballador |
