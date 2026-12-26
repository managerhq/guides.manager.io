---
title: "A contabilidade en dez minutos"
navTitle: "A contabilidade en dez minutos"
description: "Toda a idea da contabilidade nunha páxina, para quen nunca a estudou. Cunha pequena panadaría que podes levar ti mesmo."
sourceHash: "d15c51860822"
---
Non necesitas ser contable para usar Manager. Si necesitas unha idea aproximada do que significan os números da pantalla, porque Manager amósachos desde o primeiro día. Esta páxina dáche esa idea.

## A que responde a contabilidade

Levar a contabilidade responde a dúas preguntas:

1. **En que situación está a empresa agora mesmo?** Que ten, e quen ten dereitos sobre iso?
2. **Como lle foi durante un período?** Gañou máis do que consumiu?

Cada pregunta ten o seu propio informe. O primeiro é o **balance de situación**. O segundo é a **conta de perdas e ganancias**. En Manager os dous están na primeira pantalla que ves, a pestana `Summary`, un ao lado do outro.

## Cinco tipos de contas

Todo o que rexistras clasifícase en **contas**. Unha conta é simplemente unha morea cun nome, como «diñeiro no banco» ou «alugueiro». Cada conta pertence a un de cinco tipos:

| Tipo | O que contén | Exemplos | Informe |
|---|---|---|---|
| **Activo** | O que a empresa ten | Diñeiro no banco, diñeiro que che deben os clientes, existencias, equipamento | Balance de situación |
| **Pasivo** | O que a empresa lles debe a outros | Facturas de provedores sen pagar, préstamos, impostos cobrados por conta da facenda | Balance de situación |
| **Patrimonio neto** (en Manager, «Capital») | O que queda para os propietarios | O diñeiro que achegaron os propietarios, máis o beneficio que se deixou na empresa | Balance de situación |
| **Ingresos** | O que a empresa gañou | Vendas, xuros recibidos | Perdas e ganancias |
| **Gastos** | O que a empresa consumiu para gañalo | Alugueiro, salarios, o custo das mercadorías que vendeu | Perdas e ganancias |

## A única regra

Todo o que a empresa ten veu dalgún sitio. Ou alguén o prestou, ou o achegaron os propietarios, ou o gañou a empresa. Por iso isto sempre é verdade:

**Activo = Pasivo + Patrimonio neto**

Esa frase chámase ecuación contable. É a razón pola que un balance de situación «cadra». Non é algo que teñas que facer que se cumpra: se cada feito se rexistra correctamente, non pode ser falsa.

O beneficio pertence aos propietarios, así que **o beneficio forma parte do patrimonio neto**. Cando a empresa gaña 100, o seu activo medra en 100 e o patrimonio neto tamén. Ese é o vínculo entre os dous informes.

## Cada feito toca dúas contas

Como a ecuación ten que seguir sendo certa, nada pode cambiar nun só sitio. Se chega diñeiro ao banco, sempre hai un motivo: pagou un cliente, entrou un préstamo, o propietario achegou fondos. Rexistrar os dous lados de cada feito chámase **contabilidade por partida dobre**.

Os dous lados teñen nomes estraños, **debe** e **haber**. Polo de agora trátaos como «lado esquerdo» e «lado dereito». A guía seguinte, [Debe e haber](/concepts/debits-and-credits/), explícaos como é debido.

## Próbao: leva unha panadaría

Fai clic nos feitos de abaixo en calquera orde. Fíxate en dúas cousas: o asento que se rexistra e as dúas barras, que sempre teñen a mesma lonxitude.

O exemplo empeza pequeno, con cinco feitos. Cando iso che resulte claro, usa o botón «+ Engadir» da súa parte superior para incorporar os dous informes, despois a venda a crédito e os préstamos, e despois as existencias.

<div data-widget="ledger"></div>

Cousas que paga a pena probar:

Na versión sinxela:

- Fai clic en `Owner puts in 10,000`. O efectivo é 10,000 e non se gañou nada. **Que entre diñeiro non é o mesmo que ter ingresos.**
- Fai clic en `Buy an oven for 3,000`. As barras non cambian de lonxitude. **Comprar algo que dura non é un gasto.** Cambia un activo por outro.
- Fai clic en `Sell 400 of bread for cash` e despois `Pay 600 rent`. Un ingreso fai medrar o lado dos propietarios, un gasto faino minguar.

Despois de engadir os dous informes, repite eses clics e mira en que informe vai parar cada feito.

Despois de engadir o crédito e os préstamos:

- Fai clic en `Borrow 5,000 from the bank`. O efectivo sobe e o beneficio non. Pedir prestado tampouco é un ingreso.
- Fai clic en `Invoice a café 1,200 for cakes`. O beneficio sobe aínda que non chegou diñeiro ningún. **O ingreso gáñalo cando fas a venda, non cando che pagan.**
- Fai clic en `The café pays 1,200`. O efectivo sobe. O beneficio non cambia.
- Fai clic en `Owner takes out 500`. O efectivo baixa. O beneficio non cambia. **O diñeiro que retira o propietario non é un gasto.**

Despois de engadir as existencias:

- Fai clic en `Buy 800 of flour on credit`. Aínda non hai gasto: a fariña é un activo que tes no andel.
- Fai clic en `Invoice a café 1,200 for cakes`. Esta vez a venda tamén pasa 500 de ingredientes do andel a un gasto, así que o beneficio sobe en 700, non en 1,200.

::: manager Como se ve isto en Manager
Nunca escribes asentos como os de arriba. Enches un recibo, un pagamento, unha factura de venda ou unha factura de compra, e Manager fai o asento. `Cash & cash equivalents`, `Accounts receivable` e `Accounts payable` da panadaría son contas que Manager crea por ti. Consulta [Como leva Manager a contabilidade por ti](/concepts/documents-not-journals/).
:::

## O mesmo exemplo nunha táboa

Se prefires ler a facer clic, aquí tes un percorrido polo mes da panadaría.

| Feito | Activo | Pasivo | Patrimonio neto | Beneficio ata o momento |
|---|--:|--:|--:|--:|
| O propietario achega 10,000 | 10,000 | 0 | 10,000 | 0 |
| Pedir prestados 5,000 ao banco | 15,000 | 5,000 | 10,000 | 0 |
| Comprar un forno por 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Comprar 800 de fariña a crédito | 15,800 | 5,800 | 10,000 | 0 |
| Facturarlle 1,200 a unha cafetaría (os pasteis custan 500) | 16,500 | 5,800 | 10,700 | 700 |
| A cafetaría paga 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Pagar 600 de alugueiro | 15,900 | 5,800 | 10,100 | 100 |

En cada fila, o activo é igual ao pasivo máis o patrimonio neto.

## O que hai que lembrar

- O **balance de situación** é unha fotografía nunha data. A **conta de perdas e ganancias** é unha película dun período.
- Activo = Pasivo + Patrimonio neto, sempre.
- O beneficio é o crecemento do patrimonio neto que a empresa gañou por si mesma.
- O efectivo e o beneficio son cousas distintas. [O beneficio non é efectivo](/concepts/profit-vs-cash/) explica por que.
