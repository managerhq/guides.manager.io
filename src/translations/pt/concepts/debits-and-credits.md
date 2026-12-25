---
title: "Débitos e créditos"
description: "O que significam as duas palavras, uma regra que cobre todos os casos e um questionário para a fixar."
sourceHash: "a68ec4320b0d"
---
Débito e crédito são os dois lados de qualquer lançamento. As pessoas acham-nos confusos porque a linguagem corrente usa estas palavras de outra maneira (“creditámos a sua conta” soa a boa notícia). Na contabilidade não têm nenhum sentido de bom ou de mau. São apenas **esquerda** e **direita**.

## A regra

Um lançamento enumera contas e coloca um montante no lado do débito ou no lado do crédito de cada uma. O total dos débitos tem de ser igual ao total dos créditos.

O lado que faz uma conta aumentar depende do tipo de conta:

| Tipo de conta | Aumenta com um | Diminui com um |
|---|---|---|
| Ativo | Débito | Crédito |
| Despesa | Débito | Crédito |
| Passivo | Crédito | Débito |
| Capital próprio | Crédito | Débito |
| Receita | Crédito | Débito |

Uma forma de o memorizar: **os ativos e as despesas são para onde o dinheiro foi, por isso ficam no lado do débito. Os passivos, o capital próprio e as receitas são de onde o dinheiro veio, por isso ficam no lado do crédito.**

<div data-widget="dc-rule"></div>

## De onde vem a regra

A tabela não é arbitrária. Parta da equação contabilística:

Ativos = Passivos + Capital próprio

O lucro pertence aos proprietários, por isso, até ser incorporado no capital próprio, as receitas somam ao lado direito e as despesas subtraem dele:

Ativos = Passivos + Capital próprio + Receitas − Despesas

Passe as despesas para o outro lado:

**Ativos + Despesas = Passivos + Capital próprio + Receitas**

Os tipos de conta à esquerda aumentam com um débito, que significa “esquerda”. Os tipos à direita aumentam com um crédito, que significa “direita”. Como todos os lançamentos têm débitos e créditos iguais, os dois lados permanecem iguais depois de cada transação.

## Ler um lançamento

Eis uma venda a crédito de 1,200, sob a forma de lançamento:

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a receber | 1,200.00 | |
| Vendas | | 1,200.00 |

Leia-o assim: “O cliente deve-nos mais 1,200 (um ativo aumentou, logo débito). Ganhámos 1,200 (uma receita aumentou, logo crédito).”

E o pagamento do cliente:

| Conta | Débito | Crédito |
|---|--:|--:|
| Caixa e equivalentes de caixa | 1,200.00 | |
| Contas a receber | | 1,200.00 |

“O saldo bancário aumentou (débito num ativo). O cliente já não nos deve (crédito num ativo, para o fazer diminuir).”

## Porque é que o extrato bancário parece estar ao contrário

O seu extrato bancário mostra como crédito o dinheiro que deposita. Os seus registos mostram-no como débito. Ambos estão certos. O extrato é escrito do ponto de vista do banco: o seu depósito é dinheiro que o banco lhe deve, um passivo para o banco, e os passivos aumentam com um crédito. Nos seus registos, o mesmo dinheiro é um ativo.

## Praticar

Dez acontecimentos do dia a dia. Para cada um, escolha a conta que é debitada e a conta que é creditada.

<div data-widget="dc-quiz"></div>

## Preciso disto para usar o Manager?

Para o trabalho do dia a dia, não. Quando regista um pagamento de aluguer, o Manager sabe que a conta bancária diminui e que a despesa aumenta. Escolhe a conta e o programa determina os lados.

Precisa disto em três situações:

- **Movimentos do diário**, em que escreve os débitos e os créditos. Consulte [Movimentos do diário](/accountants/journal-entries/).
- **Saldos iniciais** de algumas contas, em que o Manager pergunta se o saldo é um débito ou um crédito. Os ativos são débitos. Os passivos e o capital próprio são créditos.
- **Ler o razão.** Clique em qualquer valor no separador `Summary` e o Manager apresenta as transações que lhe deram origem, com as colunas `Debit` e `Credit`.

::: tip Uma verificação rápida
Se não tiver a certeza do lado a que pertence um montante, pergunte o que aconteceu à conta bancária, porque essa é fácil: dinheiro que entra é um débito, dinheiro que sai é um crédito. A outra conta fica com o lado oposto.
:::
