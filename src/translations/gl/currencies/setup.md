---
title: "Configurar as moedas"
description: "Establece a moeda base, engade moedas estranxeiras e introduce tipos de cambio."
sourceHash: "679d68fe80f9"
---
A configuración das moedas está en `Settings` → `Currencies`. Ten tres partes: `Base Currency`, `Foreign Currencies` e `Exchange Rates`.

## Moeda base

A moeda na que están os teus libros e os teus informes. Normalmente é a moeda do país no que traballas e pagas impostos.

Abre `Base Currency` e enche:

| Campo | Exemplo |
|---|---|
| `Code` | USD |
| `Name` | Dólar estadounidense |
| Símbolo antes do importe | $ |
| Símbolo despois do importe | (baleiro) |
| Decimais | 2 |

::: warning Establécea unha soa vez
Escolle a moeda base antes de introducir transaccións e non a cambies despois. Cambiar máis adiante o código ou os decimais non converte ningún importe.
:::

## Moedas estranxeiras

Abre `Foreign Currencies` e fai clic en `New Foreign Currency` para cada moeda coa que traballes. Os campos son os mesmos ca os da moeda base.

Marca unha moeda como `Inactive` cando deixes de usala.

Ao engadir a primeira moeda estranxeira créase a conta `Foreign exchange gains (losses)` e aparecen campos de moeda nas contas bancarias, nos clientes, nos provedores, nos empregados e nas contas especiais.

## Tipos de cambio

Abre `Exchange Rates` e fai clic en `New Exchange Rate`.

| Campo | Que introducir |
|---|---|
| `Date` | A data desde a que se aplica o tipo de cambio |
| `Currency` | A moeda estranxeira |
| `Exchange rate` | Cantas unidades da moeda base vale unha unidade da moeda estranxeira |

O formulario di, por exemplo, `1 EUR = [ ] USD`. Se tes o tipo de cambio ao revés, usa o botón que hai a carón do campo para invertelo, de maneira que diga `1 USD = [ ] EUR`.

### Como se usan os tipos de cambio

- Un tipo de cambio aplícase **desde a súa data ata o seguinte tipo de cambio** que introduzas para esa moeda. Non necesitas un tipo de cambio para cada día.
- Cando un documento necesita un tipo de cambio, Manager colle o máis recente con data igual ou anterior á do documento.
- Cando un informe valora un saldo estranxeiro, colle o máis recente con data igual ou anterior á do informe.

### Cada canto introducir tipos de cambio

| A túa situación | Introduce tipos de cambio |
|---|---|
| Unhas poucas transaccións en moeda estranxeira ao ano | Na data de cada transacción e ao peche do exercicio |
| Comercio exterior habitual | Como mínimo cada mes, a fin de mes |
| Saldos bancarios en moeda estranxeira que pesan nos teus resultados | Sempre que xeres informes |

Introduce sempre un tipo de cambio para a túa **data de peche do exercicio**, para que o balance de situación valore os saldos estranxeiros ao tipo de cambio de peche.

::: warning Se falta o tipo de cambio, úsase 1
Se Manager non atopa ningún tipo de cambio para unha moeda, usa 1: un euro cóntase como un dólar. Nada te avisa. Se un saldo estranxeiro parece totalmente disparatado, comproba que a moeda teña tipos de cambio.
:::

### Obter os tipos de cambio automaticamente

Vai a `Settings` → `Web Services` e activa o servizo de tipos de cambio. Aparece entón un botón de actualización a carón dos campos de tipo de cambio, que obtén o tipo de cambio desa data.

### Comprobar os tipos de cambio dos documentos

Cada documento conserva o tipo de cambio co que se gardou. A lista `Exchange Rates` ten unha columna `Transactions` que mostra cantas transaccións caen no período de cada tipo de cambio. Fai clic nela para comparar o tipo de cambio de cada transacción co da táboa, e para actualizalos en bloque se introduciches os tipos de cambio tarde.

## Indicar quen e que está nunha moeda estranxeira

En cada un destes, escolle a moeda no campo `Currency`:

- [Contas bancarias e de efectivo](/banking/bank-accounts/)
- [Clientes](/sales/customers/)
- [Provedores](/purchases/suppliers/)
- [Empregados](/payroll/employees/)
- [Contas especiais](/assets/special-accounts/)

Déixao baleiro para a moeda base.

::: warning Escolle a moeda antes da primeira transacción
Establece a moeda dun cliente, dun provedor ou dunha conta bancaria cando os crees. Se a cambias despois, todos os importes existentes dese rexistro pasan a interpretarse como se estivesen na nova moeda.
:::

Un cliente ao que se lle factura en dúas moedas necesita dúas fichas de cliente, unha por moeda.

## Saldos iniciais

Se comezas con saldos en moeda estranxeira, introduce o tipo de cambio de cada moeda en `Settings` → `Starting Balances` → `Exchange Rates`. Converte os saldos iniciais estranxeiros e é o tipo de cambio que se usa ata que introduzas un con data. Consulta [Saldos iniciais](/accountants/starting-balances/).
