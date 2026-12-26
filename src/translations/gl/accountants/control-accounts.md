---
title: "Contas de control"
description: "As liñas do balance de situación que totalizan os teus clientes, provedores, contas bancarias e outros libros auxiliares, e como dividilas."
sourceHash: "9ddcd3f29660"
---
Unha conta de control é unha liña do balance de situación que representa moitos saldos individuais.

::: owner
`Accounts receivable` no teu balance de situación di que os clientes che deben 12,400 en total. Non di quen. Iso dío a pestana `Customers`: cada cliente ten o seu propio saldo, e os saldos suman 12,400. A liña do balance de situación é a conta de control. A lista de clientes que hai detrás chámase libro auxiliar.
:::

## As contas de control que crea Manager

| Libro auxiliar (pestana) | Conta de control predeterminada | Onde está |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Activos |
| `Customers` | `Accounts receivable` | Activos |
| `Suppliers` | `Accounts payable` | Pasivo |
| `Inventory Items` | `Inventory on hand` | Activos |
| `Fixed Assets` | `Fixed assets, at cost` e `Fixed assets, accumulated depreciation` | Activos |
| `Intangible Assets` | `Intangible assets, at cost` e `Intangible assets, accumulated amortization` | Activos |
| `Investments` | `Investments` | Activos |
| `Employees` | `Employee clearing account` | Pasivo |
| `Capital Accounts` | `Capital Accounts` | Capital |
| `Special Accounts` | `Special Accounts` | Activos |

Cada unha aparece cando engades o primeiro rexistro na súa pestana.

## Usar unha conta de control nunha transacción

Cando escolles unha conta de control nunha liña, Manager pregunta a que subconta te refires:

- `Accounts receivable` pide o `Customer` e, opcionalmente, a `Invoice`.
- `Accounts payable` pide o `Supplier` e, opcionalmente, a `Invoice`.
- `Fixed assets, at cost` pide o `Fixed asset`.
- `Capital Accounts` pide a conta de capital.
- `Employee clearing account` pide o `Employee`.

Se deixas a subconta baleira, Manager non pode saber de quen é o saldo que ten que cambiar e leva o importe a `Suspense`.

## Por que poderías querer máis dunha

A configuración predeterminada dáche unha liña por libro auxiliar. Ás veces non abonda:

| Situación | Contas de control personalizadas que crear |
|---|---|
| Unha tarxeta de crédito é unha débeda, non un activo | Unha conta de control de pasivo «Tarxetas de crédito» para contas bancarias |
| Queres cada banco na súa propia liña | Unha conta de control por banco |
| Préstamos a partes vinculadas e de partes vinculadas, levados como contas especiais | «Préstamos a cobrar» no activo e «Préstamos a pagar» no pasivo |
| Vehículos e maquinaria por separado | «Vehículos, a custo», «Maquinaria, a custo» e as correspondentes contas de depreciación acumulada |
| Materias primas e produtos rematados por separado | Dúas contas de control de inventario |
| Contas a cobrar comerciais e non comerciais | Dúas contas de control de clientes |
| Salarios a pagar e préstamos ao persoal | Dúas contas de control de empregados |

## Crear unha conta de control personalizada

1. Vai a `Settings` → `Control Accounts`.
2. Escolle a clase de libro auxiliar para a que é.
3. Fai clic en `New Control Account`.
4. Introduce un `Name`, opcionalmente un `Code`, e escolle o `Group` do balance de situación ao que pertence. Fai clic en `Create`.

## Asignarlle rexistros

Cando existe polo menos unha conta de control personalizada para un libro auxiliar, cada rexistro dese libro auxiliar ten un campo `Control account` no seu formulario.

1. Abre o rexistro con `Edit`: a conta bancaria, o cliente, o activo fixo, etc.
2. Escolle a conta de control en `Control account`.
3. Fai clic en `Update`.

Se deixas o campo baleiro, o rexistro segue na conta de control predeterminada. Os activos fixos teñen dous campos, un para o custo e outro para a depreciación acumulada.

Todas as transaccións do rexistro, pasadas e futuras, pasan de vez á nova conta de control. Se xa ningún rexistro usa a conta de control predeterminada, esta desaparece do plan de contas. Segue sendo a conta predeterminada: un rexistro novo co campo `Control account` baleiro faina volver.

::: example Activos fixos por categoría
Unha empresa quere os terreos e edificios, os vehículos de motor e o mobiliario en liñas separadas, cada unha coa súa propia depreciación acumulada.

1. En `Settings` → `Control Accounts`, crea tres contas de control para activos fixos a custo: «Terreos e edificios», «Vehículos de motor» e «Mobiliario».
2. Crea outras tres para a depreciación acumulada: «Terreos e edificios, depreciación acumulada» e o mesmo para as outras dúas.
3. Pon as seis no mesmo grupo do balance de situación, de modo que cada liña de custo quede xunto á súa liña de depreciación.
4. Edita cada activo na pestana `Fixed Assets` e escolle as súas dúas contas de control.
:::

::: example Unha tarxeta de crédito
1. `Settings` → `Control Accounts`, clase contas bancarias, `New Control Account`, nome «Tarxetas de crédito», grupo `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nome «Visa da empresa», `Control account` «Tarxetas de crédito».
3. Rexistra as compras coa tarxeta como pagamentos desde «Visa da empresa». Rexistra a liquidación da tarxeta como unha transferencia entre contas desde a túa conta bancaria a «Visa da empresa».

O saldo da tarxeta aparece agora no pasivo.
:::

## Cando xa non a necesitas

Abre a conta de control con `Edit` e marca `Inactive`. Queda oculta nas listas de selección e conserva o seu historial. Só se poden facer inactivas as contas de control que creaches ti, non as integradas.
