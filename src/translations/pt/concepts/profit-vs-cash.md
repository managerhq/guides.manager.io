---
title: "Lucro não é dinheiro em caixa"
description: "Porque é que um negócio lucrativo pode ficar sem dinheiro, o que significam o regime de competência e o regime de caixa, e como o Manager lhe permite ver ambos."
sourceHash: "eaab2c916b02"
---
Quem começa um negócio olha muitas vezes para o saldo bancário para avaliar como o negócio está a correr. É o número errado para isso. Um negócio pode ser lucrativo e ter falta de dinheiro, ou estar a perder dinheiro com um saldo bancário saudável.

## Porque é que os dois diferem

Há quatro coisas que movimentam o dinheiro sem tocar no lucro, ou o lucro sem tocar no dinheiro:

| Acontecimento | Dinheiro | Lucro |
|---|---|---|
| Fatura a um cliente que paga no mês seguinte | Ainda não se altera | Aumenta agora |
| Um fornecedor fatura-lhe e o pagamento é feito no mês seguinte | Ainda não se altera | Diminui agora |
| Compra equipamento ou mercadorias | Diminui agora | Ainda não se altera (torna-se despesa mais tarde, como depreciação ou quando as mercadorias são vendidas) |
| Contrai um empréstimo, reembolsa um empréstimo, ou o proprietário coloca ou retira dinheiro | Altera-se | Nunca se altera |

## Duas formas de contar

O **regime de competência** conta a receita quando a ganha (a data da fatura) e as despesas quando incorre nelas (a data da fatura do fornecedor). É assim que os contabilistas medem o desempenho, e é assim que o Manager faz a sua contabilidade.

O **regime de caixa** conta a receita quando o dinheiro entra e as despesas quando o dinheiro sai. Algumas administrações fiscais permitem que os pequenos negócios declarem desta forma.

O exemplo abaixo é o mesmo negócio contado das duas formas. Começa com uma fatura: altere o mês em que é emitida e o mês em que é paga. Depois use o botão “+ Adicionar”, no topo, para adicionar pagamentos parciais e, a seguir, uma fatura de fornecedor e o aluguer.

<div data-widget="cash-accrual"></div>

## O mesmo exemplo numa tabela

É emitida a um cliente uma fatura de 4,000 em janeiro; ele paga metade em fevereiro e o resto em março. Uma fatura de fornecedor de 1,500 tem data de janeiro e é paga em fevereiro. O aluguer é de 500 por mês.

| Mês | Competência: receita | Competência: despesas | Competência: lucro | Caixa: receita | Caixa: despesas | Caixa: lucro |
|---|--:|--:|--:|--:|--:|--:|
| Janeiro | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Fevereiro | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Março | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Abril | 0 | 500 | (500) | 0 | 500 | (500) |
| **Total** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Os totais coincidem. Só o momento é diferente.

## No Manager escolhe em cada relatório

Nunca diz ao Manager “este negócio usa o regime de caixa”. Introduz sempre as faturas na data em que foram emitidas e os recibos na data em que o dinheiro entrou. Depois, em cada relatório, escolhe uma opção em `Accounting method`: `Accrual basis` ou `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` e os relatórios fiscais têm todos esta opção.
- O separador `Summary` tem uma caixa de seleção, `Show balances on cash basis`, no formulário `Edit`.

No regime de caixa, o Manager conta cada fatura na proporção do que já foi pago. Uma fatura paga pela metade mostra metade da sua receita e metade do seu imposto. As faturas por pagar deixam de constar em `Accounts receivable` e `Accounts payable`.

::: tip Qual devo usar?
Use o regime de competência para gerir o negócio: mostra-lhe se está realmente a ganhar dinheiro. Use o regime de caixa apenas quando as suas regras fiscais o exigirem. Se não tiver a certeza de qual se aplica ao seu caso, pergunte ao seu contabilista ou à autoridade tributária.
:::

## Acompanhar o dinheiro

Para ver para onde foi o dinheiro, use o seguinte:

- O separador `Bank and Cash Accounts` mostra o saldo de cada conta.
- O relatório `Cash Flow Statement` explica a variação do dinheiro ao longo de um período, dividida em atividades operacionais, de investimento e de financiamento.
- O relatório `Aged Receivables` mostra quem lhe deve dinheiro e há quanto tempo. As faturas por pagar são lucro que ainda não pode gastar.

Mais informações em [Demonstrações financeiras](/reports/financial-statements/).
