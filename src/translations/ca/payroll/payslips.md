---
title: "Rebuts de sou"
description: "Configureu els ítems de nòmina, creeu un rebut de sou, pagueu el treballador i ingresseu el que heu deduït. Amb un exemple pràctic."
sourceHash: "594e5123bd7a"
---
Un rebut de sou indica què ha guanyat un treballador en un període de pagament, què se li ha descomptat i què rep. Als vostres llibres registra el cost salarial i el que deveu al treballador, a l'administració tributària i a altres.

Un rebut de sou no mou diners. Pagar el treballador és un pas a part.

::: note Manager no calcula els impostos
Manager no coneix les taules de l'impost sobre la renda ni els tipus de cotització a la seguretat social del vostre país. Les deduccions les calculeu vosaltres, o feu servir una calculadora de la vostra administració tributària, i n'introduïu els imports. Mireu `Extensions` a la barra superior: alguns països tenen un complement de nòmines.
:::

## 1. Configureu els ítems de nòmina

Els ítems de nòmina són les peces bàsiques: els tipus de guanys, deduccions i contribucions que apareixen als vostres rebuts de sou. Configureu-los una sola vegada a `Settings` → `Payslip Items`.

| Tipus | Què és | Exemples | Què trieu |
|---|---|---|---|
| Guanys | El que guanya el treballador | Salari, sou per hores, hores extres, prima, comissió | Un compte de despesa, com ara «Salaris» |
| Deduccions | El que es descompta del sou del treballador | Retenció de l'impost sobre la renda, aportació del treballador al pla de pensions, devolució d'un préstec | Normalment un compte de passiu, com ara «Impostos sobre nòmines a pagar» |
| Contribucions | El que pagueu vosaltres a més del sou del treballador | Aportació de l'empresa al pla de pensions, seguretat social a càrrec de l'empresa | Un compte de despesa i un compte de passiu |

Creeu primer els comptes al vostre [pla de comptes](/accountants/chart-of-accounts/). Els més habituals:

- Despeses: «Sous i salaris», «Aportacions de l'empresa a pensions»
- Passius: «Impostos sobre nòmines a pagar», «Pensions a pagar»

Un ítem sense compte envia els seus imports a `Suspense`.

Algunes coses que ajuden a l'hora de decidir els ítems i els comptes:

- **Els ítems són el que veu el treballador. Els comptes són el que veieu vosaltres.** Diversos ítems poden compartir un mateix compte. «Salari ordinari», «Paga de vacances» i «Hores extres» poden anar tots a «Sous i salaris», o cadascun al seu compte si els voleu veure separats al compte de pèrdues i guanys. Comproveu si la vostra administració tributària demana que alguns tipus de retribució es declarin per separat.
- **Trieu el compte d'una deducció preguntant-vos qui rep els diners.** L'impost va a l'administració tributària i les quotes sindicals al sindicat, de manera que aquests són comptes de passiu. Una deducció que es queda la mateixa empresa, com ara la devolució d'un préstec al personal, va al compte d'actiu on consta el préstec. Consulteu [Bestretes i préstecs al personal](/payroll/employees/#advances-and-loans-to-staff).
- **Una contribució és alhora un cost i un deute.** La pagueu a més del sou del treballador, de manera que és una despesa. Encara no l'heu ingressada, de manera que també és un passiu. Per això un ítem de contribució té dos comptes. Les aportacions de l'empresa i del treballador al pla de pensions poden compartir un mateix compte de passiu, ja que totes dues van al mateix fons.
- **Ítems antics.** Marqueu `Inactive` en un ítem que ja no feu servir. Es manté als rebuts de sou anteriors.

## 2. Creeu un rebut de sou

Activeu `Payslips` amb `Customize`. Feu clic a `New Payslip`.

| Camp | Què s'hi posa |
|---|---|
| `Date` | La data de pagament, o l'últim dia del període de pagament |
| `Reference` | Opcional |
| `Employee` | Per a qui és |
| `Description` | Per exemple, «Sou de març» |
| Línies de `Earnings` | `Item`, `Description` opcional, `Units` i tarifa (per exemple, hores × preu per hora; per a un salari, 1 × l'import) |
| Línies de `Deductions` | `Item`, `Amount` |
| Línies de `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Imprimeix al rebut de sou els totals acumulats de l'any. Introduïu la data a partir de la qual es calculen els totals |

Feu clic a `Create`. El rebut de sou mostra `Gross pay`, `Deduction`, `Net pay` i `Contribution`.

- **Pagament total** (el sou brut) = total de guanys
- **Pagament net** (el sou net) = sou brut − deduccions. És el que rep el treballador.
- **Les contribucions** no canvien el sou net.

## 3. Exemple pràctic

La Maria guanya 3,000 al mes. Li reteniu 450 de l'impost sobre la renda i 150 per a la seva pensió. A més, vosaltres aporteu 240 a la seva pensió.

| | Import |
|---|--:|
| Guanys: Salari | 3,000.00 |
| Deducció: Impost sobre la renda | 450.00 |
| Deducció: Pensió (treballador) | 150.00 |
| **Pagament net** | **2,400.00** |
| Contribució: Pensió (empresa) | 240.00 |

Què fa el rebut de sou als vostres comptes:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Sous i salaris | 3,000.00 | |
| Aportacions de l'empresa a pensions | 240.00 | |
| Impostos sobre nòmines a pagar | | 450.00 |
| Pensions a pagar | | 390.00 |
| Compte compensacions per a salaris (Maria) | | 2,400.00 |

El vostre cost salarial del mes és 3,240. Deveu 2,400 a la Maria, 450 a l'administració tributària i 390 al fons de pensions.

## 4. Pagueu el treballador

Hi ha tres maneres d'iniciar el pagament. Totes acaben en el mateix assentament.

| Situació | Què heu de fer |
|---|---|
| Un rebut de sou per a un treballador | Obriu el rebut de sou i feu clic a `Copy to` → `New Payment`. La línia s'omple amb `Employee clearing account`, el treballador i el sou net. Trieu el compte bancari a `Paid from` |
| Tothom de cop, el dia de pagament | A la pestanya `Employees`, obriu `Amount to pay` i feu clic a `New Payment`. El pagament té una línia per a cada treballador a qui deveu diners, amb l'import que li deveu. A `Payee`, poseu-hi alguna cosa com ara «Nòmines» |
| A mà | `Payments` → `New Payment`. `Paid from`: el vostre compte bancari. Línia: `Account` `Employee clearing account` i, després, el treballador. Import: el que pagueu |

Si deveu a un treballador més d'un rebut de sou, o també declaracions de despeses, pagueu tot el seu saldo en una sola línia. Feu clic al saldo a la pestanya `Employees` per veure de què es compon.

Registrar un pagament no envia diners. Heu de fer també les transferències bancàries, estendre els xecs o omplir els sobres de la paga.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Compte compensacions per a salaris (Maria) | 2,400.00 | |
| Efectiu i equivalents d'efectiu | | 2,400.00 |

El saldo de la Maria torna a ser zero.

::: warning No registreu com a despesa els sous pagats
La despesa ja l'ha registrada el rebut de sou. Si el pagament també va a «Salaris», el vostre cost salarial es duplica i `Employee clearing account` no para de créixer. Els pagaments al personal van a `Employee clearing account`.
:::

## 5. Ingresseu les deduccions

Quan pagueu a l'administració tributària, registreu un pagament a «Impostos sobre nòmines a pagar». Quan pagueu al fons de pensions, registreu un pagament a «Pensions a pagar». Aquests comptes han de tornar a zero després de cada pagament.

## Rebuts de sou que es repeteixen

Per al personal amb salari fix que té el mateix rebut de sou cada mes, configureu un rebut de sou recurrent a `Settings` → `Recurring Transactions`. Consulteu [Transaccions recurrents](/customize/recurring-transactions/).

## Enviar els rebuts de sou

Des de la pantalla de visualització d'un rebut de sou, feu servir `Print`, `PDF` o `Email`. Per imprimir de cop tots els rebuts d'un pagament de nòmines, feu servir `Batch View` a la pestanya `Payslips`.

## Projectes i divisions

Les línies de guanys poden portar els camps `Project` i `Division`, de manera que el cost salarial es pot imputar a un encàrrec o a un departament.

## Preguntes freqüents

**S'ha pagat un import equivocat a un treballador.** Editeu el rebut de sou. El seu saldo mostra la diferència, que liquideu amb el pagament següent.

**Paga de vacances, baixa per malaltia, complements.** Creeu un ítem de guanys per a cada tipus que vulgueu veure per separat als rebuts de sou i a `Payslip Summary`.

**Retribucions en espècie que tributen però no es paguen en efectiu.** Afegiu-les com un ítem de guanys i descompteu el mateix import amb un ítem de deducció, de manera que el sou net no canviï i els totals a efectes fiscals siguin correctes.

**Contractistes.** Un contractista que us factura és un proveïdor, no un treballador.
