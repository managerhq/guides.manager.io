---
title: "Transaccións en moeda estranxeira"
description: "Facturas, recibos, pagamentos e transferencias nos que intervén unha moeda estranxeira, incluído o pagamento dunha factura estranxeira desde unha conta bancaria en moeda base."
sourceHash: "0b6732fe6993"
---
Introducir unha transacción en moeda estranxeira é igual ca introducir calquera outra, cun ou dous campos máis. Que campos aparecen depende das moedas dos elementos que interveñen.

## A mesma moeda nos dous lados

Un cliente en euros paga na túa conta bancaria en euros. A un provedor en euros págaselle desde ela.

O documento está en euros. Na parte superior aparece un campo `Exchange rate`.

- Déixao baleiro e Manager pon o tipo de cambio máis recente da túa táboa `Exchange Rates` con data igual ou anterior á do documento.
- Ou escribe o tipo de cambio real.

O tipo de cambio gárdase no documento e queda con el. Cambiar a táboa máis adiante non altera os documentos gardados.

O mesmo vale para as facturas: unha factura de venda a un cliente en euros está en euros e ten un campo `Exchange rate`.

## Moedas distintas: o campo do importe na outra moeda

Moitas veces os dous lados están en moedas distintas. Un cliente en euros paga, e o diñeiro chega en dólares á túa conta bancaria en dólares.

Cando a conta dunha liña pertence a alguén cuxa moeda é distinta da moeda do documento, aparece nesa liña un campo adicional, etiquetado co código da outra moeda. Chámalle o **importe na outra moeda**.

Introduces entón os dous importes, que é exactamente a información que aparece no teu extracto bancario e na factura:

| Campo | Que introducir |
|---|---|
| O importe da liña | O que se moveu na conta bancaria, na moeda da conta bancaria |
| O importe na outra moeda | O que se salda con iso, na moeda do cliente ou do provedor |

O tipo de cambio dedúcese dos dous importes. Nunca tes que calculalo.

Aparece nas liñas que van a `Accounts receivable`, `Accounts payable`, `Employee clearing account`, contas especiais e contas bancarias.

### Exemplo: unha factura en euros cobrada nunha conta en dólares

Facturácheslle 1,000 EUR a un cliente en euros. O teu banco abóache 1,150 USD.

No recibo:

- `Received in`: a conta bancaria en USD.
- Liña: `Accounts receivable` → o cliente → a factura.
- Importe: 1,150.00.
- Importe na outra moeda (EUR): 1,000.00.

A factura queda pagada por completo, en euros. A túa conta bancaria sobe 1,150 dólares.

### Exemplo: pagarlle a un provedor en euros desde unha conta en dólares

A factura do provedor é de 2,000 EUR. O teu banco cárgache 2,240 USD.

No pagamento:

- `Paid from`: a conta bancaria en USD.
- Liña: `Accounts payable` → o provedor → a factura.
- Importe: 2,240.00.
- Importe na outra moeda (EUR): 2,000.00.

### Exemplo: un cliente en moeda base paga nunha conta estranxeira

Un cliente en dólares paga 500 USD da súa factura na túa conta en euros, na que se abonan 455 EUR.

- `Received in`: a conta bancaria en EUR. Importe: 455.00.
- Importe na outra moeda (USD): 500.00.

### Se deixas baleiro o importe na outra moeda

Manager fai a conversión coa táboa `Exchange Rates` na data do documento. O resultado raras veces coincidirá exactamente coa factura, e quedará nela un pequeno saldo. Introduce o importe na outra moeda sempre que o coñezas.

## Transferencias entre as túas propias contas

Nunha [transferencia entre contas](/banking/transfers/) con contas en moedas distintas, aparece un segundo campo `Amount` a carón de `Received in`. Introduce o que saíu dunha conta e o que chegou á outra.

| Contas | Que introduces |
|---|---|
| Moeda base ↔ moeda estranxeira | Os dous importes. O tipo de cambio dedúcese |
| Moeda estranxeira ↔ outra moeda estranxeira distinta | Os dous importes, máis un valor en `Exchange rate` para a moeda da conta de orixe, para que a transferencia se poida valorar en moeda base |

## As comisións bancarias e a marxe do banco

O tipo de cambio do teu banco adoita ser peor ca o do mercado, e pode que ademais che cobre unha comisión. Rexistra o que pasou de verdade: o importe que realmente chegou á túa conta ou saíu dela. A marxe do banco acaba en `Foreign exchange gains (losses)` sen ningún traballo adicional. Unha comisión que aparece á parte no extracto é un pagamento á parte, ou unha segunda liña no mesmo pagamento, contra unha conta de comisións bancarias.

## Asentos de diario e reclamacións de gastos

Estes dous teñen o seu propio campo `Currency`. Escolle unha moeda estranxeira e todos os importes do documento estarán nela, convertidos co `Exchange rate` do documento.

## Inventario e activos fixos comprados en moeda estranxeira

O inventario e os activos fixos lévanse sempre en moeda base. Unha factura de compra estranxeira convértese ao seu propio tipo de cambio, e ese valor en moeda base pasa a ser o custo do artigo. Non se revaloriza despois. Asegúrate de que o tipo de cambio dunha factura así sexa correcto, porque determina o teu custo.

## Imprimir unha factura estranxeira co total en moeda base

Nunha factura de venda a un cliente estranxeiro, marca `Total amount in base currency` para imprimir o total tamén na túa moeda. Algunhas administracións tributarias esíxeno.
