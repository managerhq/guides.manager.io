---
title: "Contabilidade em dez minutos"
navTitle: "Contabilidade em dez minutos"
description: "Toda a ideia da contabilidade numa só página, para quem nunca a estudou. Com uma pequena padaria que pode gerir por si."
sourceHash: "d15c51860822"
---
Não precisa de ser contabilista para usar o Manager. Precisa, sim, de uma noção geral do que significam os números no ecrã, porque o Manager os mostra desde o primeiro dia. Esta página dá-lhe essa noção.

## A que responde a contabilidade

Fazer a contabilidade responde a duas perguntas:

1. **Em que ponto está o negócio neste momento?** O que tem, e quem tem direitos sobre isso?
2. **Como correu ao longo de um período?** Ganhou mais do que consumiu?

Cada pergunta tem o seu próprio relatório. O primeiro é o **balanço**. O segundo é a **demonstração de resultados**. No Manager, ambos estão no primeiro ecrã que vê, o separador `Summary`, lado a lado.

## Cinco tipos de contas

Tudo o que regista é distribuído por **contas**. Uma conta é apenas um monte com nome, como “dinheiro no banco” ou “aluguer”. Cada conta pertence a um de cinco tipos:

| Tipo | O que contém | Exemplos | Relatório |
|---|---|---|---|
| **Ativos** | O que o negócio tem | Dinheiro no banco, dinheiro que os clientes lhe devem, inventário, equipamento | Balanço |
| **Passivos** | O que o negócio deve a terceiros | Faturas de fornecedores por pagar, empréstimos, imposto cobrado para o Estado | Balanço |
| **Capital próprio** | O que resta para os proprietários | Dinheiro que os proprietários colocaram, mais o lucro retido no negócio | Balanço |
| **Receitas** | O que o negócio ganhou | Vendas, juros recebidos | Demonstração de resultados |
| **Despesas** | O que o negócio consumiu para o ganhar | Aluguer, salários, o custo das mercadorias que vendeu | Demonstração de resultados |

## A regra única

Tudo o que o negócio tem veio de algum lado. Ou alguém o emprestou, ou os proprietários o forneceram, ou o negócio o ganhou. Por isso, isto é sempre verdade:

**Ativos = Passivos + Capital próprio**

A esta frase chama-se equação contabilística. É a razão pela qual um balanço fica “equilibrado”. Não é algo que tenha de tornar verdadeiro: se cada acontecimento for registado corretamente, não pode ser falso.

O lucro pertence aos proprietários, por isso **o lucro faz parte do capital próprio**. Quando o negócio ganha 100, os seus ativos aumentam 100 e o capital próprio também. É esta a ligação entre os dois relatórios.

## Cada acontecimento toca em duas contas

Como a equação tem de se manter verdadeira, nada pode mudar num só lugar. Se entra dinheiro no banco, há sempre uma razão: um cliente pagou, entrou um empréstimo, o proprietário colocou fundos. Registar os dois lados de cada acontecimento chama-se **contabilidade por partidas dobradas**.

Os dois lados têm nomes estranhos, **débito** e **crédito**. Por agora, trate-os como “lado esquerdo” e “lado direito”. O guia seguinte, [Débitos e créditos](/concepts/debits-and-credits/), explica-os devidamente.

## Experimente: gerir uma padaria

Clique nos acontecimentos abaixo por qualquer ordem. Observe duas coisas: o lançamento que é registado e as duas barras, que ficam sempre com o mesmo comprimento.

O exemplo começa pequeno, com cinco acontecimentos. Quando isso fizer sentido, use o botão “+ Adicionar”, no topo do exemplo, para acrescentar os dois relatórios, depois as vendas a crédito e os empréstimos, e depois o inventário.

<div data-widget="ledger"></div>

O que vale a pena experimentar:

Na versão simples:

- Clique em `Owner puts in 10,000`. O dinheiro é 10,000 e nada foi ganho. **Dinheiro que entra não é o mesmo que receita.**
- Clique em `Buy an oven for 3,000`. As barras não mudam de comprimento. **Comprar algo que dura não é uma despesa.** Troca um ativo por outro.
- Clique em `Sell 400 of bread for cash` e depois em `Pay 600 rent`. A receita faz crescer o lado dos proprietários, uma despesa fá-lo diminuir.

Depois de adicionar os dois relatórios, repita esses cliques e veja em que relatório vai parar cada acontecimento.

Depois de adicionar o crédito e os empréstimos:

- Clique em `Borrow 5,000 from the bank`. O dinheiro aumenta e o lucro não. Pedir emprestado também não é receita.
- Clique em `Invoice a café 1,200 for cakes`. O lucro aumenta, embora não tenha entrado dinheiro nenhum. **Ganha a receita quando faz a venda, não quando lhe pagam.**
- Clique em `The café pays 1,200`. O dinheiro aumenta. O lucro não se altera.
- Clique em `Owner takes out 500`. O dinheiro diminui. O lucro não se altera. **O dinheiro que o proprietário retira não é uma despesa.**

Depois de adicionar o inventário:

- Clique em `Buy 800 of flour on credit`. Ainda não há despesa: a farinha é um ativo na sua prateleira.
- Clique em `Invoice a café 1,200 for cakes`. Desta vez, a venda também passa 500 de ingredientes da prateleira para uma despesa, pelo que o lucro aumenta 700, e não 1,200.

::: manager Como isto aparece no Manager
Nunca escreve lançamentos como os de cima. Preenche um recibo, um pagamento, uma fatura de venda ou uma fatura de compra, e o Manager faz o lançamento. As contas `Cash & cash equivalents`, `Accounts receivable` e `Accounts payable` da padaria são contas que o Manager cria por si. Consulte [Como o Manager faz a contabilidade por si](/concepts/documents-not-journals/).
:::

## O mesmo exemplo numa tabela

Se prefere ler a clicar, eis um percurso pelo mês da padaria.

| Acontecimento | Ativos | Passivos | Capital próprio | Lucro até ao momento |
|---|--:|--:|--:|--:|
| O proprietário coloca 10,000 | 10,000 | 0 | 10,000 | 0 |
| Pedir 5,000 emprestados ao banco | 15,000 | 5,000 | 10,000 | 0 |
| Comprar um forno por 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Comprar 800 de farinha a crédito | 15,800 | 5,800 | 10,000 | 0 |
| Faturar 1,200 a um café (os bolos custaram 500) | 16,500 | 5,800 | 10,700 | 700 |
| O café paga 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Pagar 600 de aluguer | 15,900 | 5,800 | 10,100 | 100 |

Em todas as linhas, os ativos são iguais aos passivos mais o capital próprio.

## O que reter

- O **balanço** é uma fotografia numa data. A **demonstração de resultados** é um filme de um período.
- Ativos = Passivos + Capital próprio, sempre.
- O lucro é o crescimento do capital próprio que o negócio obteve por si mesmo.
- Dinheiro e lucro são coisas diferentes. [Lucro não é dinheiro em caixa](/concepts/profit-vs-cash/) explica porquê.
