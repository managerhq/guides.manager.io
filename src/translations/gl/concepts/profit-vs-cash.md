---
title: "O beneficio non é efectivo"
description: "Por que unha empresa rendible pode quedar sen diñeiro, que significan o criterio de devindicación e o criterio de caixa, e como che deixa Manager ver os dous."
sourceHash: "eaab2c916b02"
---
Os propietarios de empresas novas miran a miúdo o saldo do banco para xulgar como vai a empresa. Non é o número axeitado para iso. Unha empresa pode ser rendible e andar escasa de efectivo, ou estar perdendo diñeiro cun saldo bancario saneado.

## Por que son distintos

Catro cousas moven o efectivo sen tocar o beneficio, ou o beneficio sen tocar o efectivo:

| Feito | Efectivo | Beneficio |
|---|---|---|
| Factúraslle a un cliente que paga o mes que vén | Aínda non cambia | Sobe agora |
| Un provedor factúrache e pagas o mes que vén | Aínda non cambia | Baixa agora |
| Compras equipamento ou existencias | Baixa agora | Aínda non cambia (convértese en gasto máis tarde, como depreciación ou cando as existencias se venden) |
| Recibes un préstamo, devolves un préstamo, ou o propietario mete ou saca diñeiro | Cambia | Nunca cambia |

## Dúas maneiras de contar

O **criterio de devindicación** conta os ingresos cando os gañas (a data da factura) e os gastos cando incorres neles (a data da factura do provedor). Así miden os contables o resultado, e así leva Manager a túa contabilidade.

O **criterio de caixa** conta os ingresos cando chega o diñeiro e os gastos cando sae o diñeiro. Algunhas facendas permiten que as pequenas empresas declaren deste xeito.

O exemplo de abaixo é a mesma empresa contada das dúas maneiras. Empeza cunha factura: cambia o mes en que se emite e o mes en que se paga. Despois usa o botón «+ Engadir» da parte superior para engadir pagamentos parciais, e a continuación unha factura de provedor e o alugueiro.

<div data-widget="cash-accrual"></div>

## O mesmo exemplo nunha táboa

A un cliente factúranselle 4,000 en xaneiro, paga a metade en febreiro e o resto en marzo. Unha factura de provedor de 1,500 ten data de xaneiro e págase en febreiro. O alugueiro é de 500 ao mes.

| Mes | Devindicación: ingresos | Devindicación: gastos | Devindicación: beneficio | Caixa: ingresos | Caixa: gastos | Caixa: beneficio |
|---|--:|--:|--:|--:|--:|--:|
| Xaneiro | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Febreiro | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Marzo | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Abril | 0 | 500 | (500) | 0 | 500 | (500) |
| **Total** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Os totais coinciden. Só cambia o momento.

## En Manager escolles en cada informe

Nunca lle dis a Manager «esta empresa vai polo criterio de caixa». Sempre introduces as facturas na data en que se emitiron e os recibos na data en que chegou o diñeiro. Despois, en cada informe, escolles unha opción en `Accounting method`: `Accrual basis`, que é o criterio de devindicación, ou `Cash basis`, que é o criterio de caixa.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` e os informes de impostos teñen todos esta opción.
- A pestana `Summary` ten unha caixa de verificación, `Show balances on cash basis`, no seu formulario `Edit`.

Co criterio de caixa Manager conta cada factura en proporción á parte dela que se pagou. Unha factura pagada pola metade amosa a metade dos seus ingresos e a metade do seu imposto. As facturas sen pagar desaparecen de `Accounts receivable` e de `Accounts payable`.

::: tip Cal debo usar?
Usa o criterio de devindicación para dirixir a empresa: diche se de verdade estás a gañar diñeiro. Usa o criterio de caixa só onde as túas normas fiscais o pidan. Se non sabes cal che corresponde, pregúntalle ao teu contable ou á facenda.
:::

## Vixiar o efectivo

Para ver a onde foi o efectivo, usa isto:

- A pestana `Bank and Cash Accounts` amosa o saldo de cada conta.
- O informe `Cash Flow Statement` explica a variación do efectivo durante un período, dividida en actividades de explotación, de investimento e de financiamento.
- O informe `Aged Receivables` amosa quen che debe diñeiro e desde cando. As facturas sen cobrar son beneficio que aínda non podes gastar.

Máis información en [Estados financeiros](/reports/financial-statements/).
