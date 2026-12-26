---
title: "Como funciona a multimoeda"
description: "As ideas que hai detrás das moedas estranxeiras en Manager, cunha factura en euros coa que podes experimentar."
sourceHash: "e65e509fb28f"
---
Se só traballas cunha moeda, salta esta sección. Se tes unha conta bancaria noutra moeda, ou clientes ou provedores que facturan e pagan noutra, segue lendo.

## Tres ideas

### 1. Unha soa moeda base

Os teus libros lévanse nunha moeda, a túa **moeda base**. Todos os informes están nela. Calquera importe noutra moeda convértese á moeda base para os libros.

### 2. Saldos que viven nunha moeda estranxeira

Algunhas cousas teñen un saldo que realmente está noutra moeda: unha conta bancaria en euros ten euros, e un cliente ao que lle facturas en euros débeche euros. Manager garda o **importe en moeda estranxeira** e o seu **valor en moeda base**, un a carón do outro.

Poden estar nunha moeda estranxeira:

- as contas bancarias e de efectivo
- os clientes
- os provedores
- os empregados
- as contas especiais

Todo o demais está sempre en moeda base: as túas contas de ingresos e de gastos, o inventario, os activos fixos, as contas de capital e as outras contas do balance de situación.

### 3. Os tipos de cambio cambian, así que os valores cambian

Un euro que che deben vale un número distinto de dólares cada día. Por iso:

- Cando se produce unha transacción, convértese ao **tipo de cambio dese día** e o seu valor en moeda base queda fixado.
- Cando miras un informe, calquera saldo estranxeiro que siga aberto móstrase ao **último tipo de cambio con data igual ou anterior á do informe**.
- A diferenza é unha **ganancia ou perda por diferenzas de cambio**.

Manager fai esa revalorización só, cada vez que se abre un informe. Ti nunca fas o asento.

## Próbao

Os teus libros están en dólares estadounidenses. Factúraslle 1,000 euros a un cliente. O exemplo comeza con dous tipos de cambio: o do día en que facturas e o do día en que cobras. Móveos.

Despois usa o botón «+ Engadir» da parte superior do exemplo para engadir no medio un informe de fin de mes e, a continuación, unha factura que queda sen pagar.

<div data-widget="currency"></div>

Cousas que podes probar:

- Pon os dous tipos de cambio iguais. Non hai ganancia nin perda.
- Sobe o tipo de cambio do pagamento. Os euros convértense en máis dólares dos que rexistraches como vendas: unha ganancia.
- Co informe de fin de mes engadido, sobe o tipo de cambio de finais de xaneiro. A débeda vale máis dólares: aparece unha ganancia en xaneiro, aínda que non se pagou nada. Esa é unha ganancia **non realizada**.
- Cambia outra vez o tipo de cambio do pagamento. Cando o cliente paga, a ganancia queda fixada polo que chegou de verdade. Esa é unha ganancia **realizada**.
- Coa factura sen pagar engadida, desmarca `The customer pays in February`. A débeda segue aberta e continúa revalorizándose.

## O mesmo exemplo en cifras

| Data | Feito | Tipo de cambio (1 EUR =) | Nos libros |
|---|---|--:|---|
| 10 de xaneiro | Factura de 1,000 EUR | 1.10 USD | Conta a cobrar e vendas de 1,100 USD |
| 31 de xaneiro | Fin de mes | 1.12 USD | A conta a cobrar móstrase por 1,120 USD. Ganancia de xaneiro: 20 |
| 15 de febreiro | O cliente paga; o teu banco convérteo en 1,150 USD | 1.15 USD | O banco sobe 1,150 USD. A conta a cobrar queda saldada. Ganancia de febreiro: 30 |

Ganancia total: 50, que son os 1,150 recibidos menos os 1,100 rexistrados como vendas.

## Quen fixa a moeda dun documento

Na maioría dos documentos non escolles a moeda. Depende de para quen ou para que é o documento.

| Documento | A súa moeda é a moeda de |
|---|---|
| Orzamento, pedido e factura de venda; nota de crédito | O cliente |
| Orzamento, pedido e factura de compra; nota de débito | O provedor |
| Recibo, pagamento | A conta bancaria ou de efectivo |
| Nómina | O empregado |
| Asento de diario, reclamación de gastos | Escóllela ti no formulario |

Así que, para facturarlle a alguén en euros, dáo de alta como cliente en euros.

## Onde van as ganancias e as perdas

A unha única conta da conta de perdas e ganancias: `Foreign exchange gains (losses)`. Manager engádea cando creas a túa primeira moeda estranxeira.

## O que tes que facer

1. Establece a túa moeda base e engade as moedas estranxeiras. Consulta [Configurar as moedas](/currencies/setup/).
2. Introduce tipos de cambio con regularidade: como mínimo a cada fin de mes e ao peche do exercicio.
3. Indica a moeda das contas bancarias, dos clientes e dos provedores.
4. Introduce as transaccións coma sempre. Consulta [Transaccións en moeda estranxeira](/currencies/transactions/).

Como entender as cifras de ganancias e perdas explícase en [Ganancias e perdas por diferenzas de cambio](/currencies/gains-and-losses/).
