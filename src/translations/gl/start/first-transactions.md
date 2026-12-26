---
title: "As túas primeiras transaccións"
description: "Un percorrido de media hora. Engade unha conta bancaria, rexistra un pagamento e un recibo, factúralle a un cliente, cobra e le o resultado na pestana Resumen."
sourceHash: "a1d2e2c4a81c"
---
Este percorrido leva unha empresa nova e baleira polas cousas que a maioría das empresas fan cada semana. Se queres, usa unha empresa de proba: crea unha chamada «Prácticas» desde a pantalla `Businesses` e elimínaa despois. Consulta [Practicar nunha empresa de proba](/start/practice-business/).

## 1. Activar as pestanas

Fai clic en `Customize` e marca `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` e `Sales Invoices`. Fai clic en `Update`.

## 2. Engadir unha conta bancaria

1. Abre `Bank and Cash Accounts` e fai clic en `New Bank or Cash Account`.
2. En `Name`, escribe como lle chamas á conta, por exemplo «Conta corrente da empresa».
3. Fai clic en `Create`.

A conta empeza en cero. Se a túa conta real xa ten diñeiro, indícasllo a Manager en `Settings` → `Starting Balances`. Consulta [Saldos iniciais](/accountants/starting-balances/). Para este percorrido, déixaa en cero.

Mira agora a pestana `Summary`. Apareceu unha liña nova debaixo de `Assets`: `Cash & cash equivalents`. Manager engadiu esa conta por ti.

## 3. Rexistrar o diñeiro que achegou o propietario

Non podes gastar dunha conta baleira, así que rexistra primeiro o diñeiro do propietario.

1. Activa a pestana `Capital Accounts` con `Customize`, ábrea, fai clic en `New Capital Account`, introduce o nome do propietario e fai clic en `Create`.
2. Abre `Receipts` e fai clic en `New Receipt`.
3. Establece o campo `Date`. Escolle a túa conta bancaria en `Received in`.
4. Na primeira liña, escolle `Capital Accounts` en `Account` e despois escolle o propietario.
5. Introduce 5,000 como importe. Fai clic en `Create`.

En `Summary`, `Cash & cash equivalents` é 5,000.00 e tamén o é `Capital Accounts` debaixo de `Equity`. O beneficio segue a ser cero: o diñeiro do propietario non é un ingreso.

## 4. Crear unha conta de gastos e pagar unha factura

Manager non trae unha lista de contas de ingresos e de gastos. Ti creas as que a túa empresa necesita.

1. Vai a `Settings` → `Chart of Accounts`.
2. No lado de `Profit and Loss Statement` fai clic en `New Account`.
3. Ponlle de nome «Alquiler» e fai clic en `Create`. Fai o mesmo para «Ventas» e «Material de oficina».

Agora paga o alugueiro:

1. Abre `Payments` e fai clic en `New Payment`.
2. Establece o campo `Date` e escolle a conta bancaria en `Paid from`.
3. En `Payee`, escolle `Other` e escribe o nome do arrendador.
4. Na liña, escolle `Rent` en `Account` e introduce 800.
5. Fai clic en `Create`.

`Summary` amosa agora `Rent` con 800.00 nos gastos, unha perda neta de 800.00 e 4,200.00 no banco.

## 5. Facturarlle a un cliente

1. Abre `Customers`, fai clic en `New Customer`, introduce un nome e fai clic en `Create`.
2. Abre `Sales Invoices` e fai clic en `New Sales Invoice`.
3. Establece o campo `Issue date` e escolle un cliente en `Customer`.
4. Na liña, escribe algo en `Description`, escolle `Sales` en `Account`, introduce 1 en `Qty` e 1,500 en `Unit price`.
5. Fai clic en `Create`.

Agora estás a ver a factura tal como a verá o cliente. Usa `Print`, `PDF` ou `Email` para enviala.

Comproba `Summary`: `Accounts receivable` é 1,500.00 e `Sales` é 1,500.00. Tes un beneficio de 700.00 e o saldo do banco non cambiou. A venda conta desde a data da factura, cobrases ou non.

Na lista de `Sales Invoices` a factura amosa en `Balance due` un importe de 1,500.00.

## 6. Cobrar

1. Abre a factura con `View`.
2. Fai clic en `Copy to` e despois `New Receipt`.
3. Manager enche o cliente, a conta `Accounts receivable`, a factura e o importe que aínda se debe. Escolle a conta bancaria en `Received in` e establece o campo `Date`.
4. Fai clic en `Create`.

O estado da factura é agora `Paid in full`. En `Summary`, `Accounts receivable` volve estar en cero e o banco ten 5,700.00. O beneficio segue a ser 700.00, porque o cobramento só converteu un activo (unha débeda que tiñan contigo) noutro (diñeiro).

## 7. Ler o resultado

A túa pestana `Summary` debería amosar:

| Balance de situación | | Perdas e ganancias | |
|---|--:|---|--:|
| Efectivo e equivalentes de efectivo | 5,700.00 | Ventas | 1,500.00 |
| Contas de capital | 5,000.00 | Alquiler | 800.00 |
| Beneficios retidos | 700.00 | Beneficio neto (pérdidas) | 700.00 |

`Retained earnings` é o nome que Manager lle dá ao beneficio que a empresa conservou. Sempre é igual a todo o beneficio obtido ata o momento, e por iso o balance de situación cadra: 5,700 de activos, 5,000 do propietario máis 700 gañados.

Fai clic en calquera das cifras. Cada unha abre as transaccións que hai detrás dela.

## O que aprendiches

- O diñeiro que entra é un **recibo**. O diñeiro que sae é un **pagamento**. Cada un necesita unha conta bancaria ou de efectivo e unha conta que diga para que foi.
- Unha **factura de venda** rexistra un ingreso o día en que facturas, e unha débeda que o cliente ten contigo. Un **recibo** contra `Accounts receivable` salda a débeda.
- Algunhas contas créaas Manager. As contas de ingresos e de gastos créalas ti.
- `Summary` amosa sempre a situación actual. Non hai nada que contabilizar nin que pechar.

## Por onde seguir

- [Configurar a empresa de verdade](/start/setup-checklist/)
- [Contas bancarias e de efectivo](/banking/bank-accounts/)
- [Facturas de venda](/sales/sales-invoices/)
- [A contabilidade en dez minutos](/concepts/the-big-picture/), se as palabras de arriba eran novas para ti
