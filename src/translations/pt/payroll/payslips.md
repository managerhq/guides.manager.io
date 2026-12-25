---
title: "Recibos de vencimento"
description: "Configure os itens de recibo de vencimento, crie um recibo de vencimento, pague ao trabalhador e entregue o que deduziu. Com um exemplo prático."
sourceHash: "594e5123bd7a"
---
Um recibo de vencimento indica o que um trabalhador ganhou num período de pagamento, o que lhe foi descontado e o que recebe. Na sua contabilidade, regista o custo salarial e o que deve ao trabalhador, à autoridade tributária e a outras entidades.

Um recibo de vencimento não movimenta dinheiro. Pagar ao trabalhador é um passo separado.

::: note O Manager não calcula o imposto
O Manager não conhece as tabelas do imposto sobre o rendimento nem as taxas de segurança social do seu país. É a si que cabe calcular as deduções, ou usar um simulador da sua autoridade tributária, e introduzir os valores. Verifique `Extensions` na barra superior: alguns países têm uma extensão para salários.
:::

## 1. Configurar os itens de recibo de vencimento

Os itens de recibo de vencimento são os elementos de base: os tipos de ganhos, deduções e contribuições que aparecem nos seus recibos de vencimento. Configure-os uma vez em `Settings` → `Payslip Items`.

| Tipo | O que é | Exemplos | O que escolhe |
|---|---|---|---|
| Ganhos | O que o trabalhador ganha | Salário mensal, salário à hora, horas extraordinárias, prémio, comissão | Uma conta de despesa, como “Salários” |
| Deduções | Retiradas da remuneração do trabalhador | Imposto sobre o rendimento retido, contribuição do trabalhador para a pensão, reembolso de empréstimo | Normalmente uma conta de passivo, como “Imposto sobre salários a pagar” |
| Contribuições | Pagas por si, além da remuneração do trabalhador | Contribuição do empregador para a pensão, segurança social a cargo do empregador | Uma conta de despesa e uma conta de passivo |

Crie primeiro as contas no seu [plano de contas](/accountants/chart-of-accounts/). As mais habituais:

- Despesas: “Salários e ordenados”, “Contribuições do empregador para pensões”
- Passivos: “Imposto sobre salários a pagar”, “Pensões a pagar”

Um item sem conta envia os seus valores para `Suspense`.

Algumas ideias que ajudam a decidir os itens e as contas:

- **Os itens são o que o trabalhador vê. As contas são o que é visto por si.** Vários itens podem partilhar uma conta. “Salário normal”, “Remuneração de férias” e “Horas extraordinárias” podem ir todos para “Salários e ordenados”, ou cada um para a sua própria conta, se os quiser separados na demonstração de resultados. Verifique se a sua autoridade tributária exige que alguns tipos de remuneração sejam declarados em separado.
- **Escolha a conta de uma dedução perguntando quem fica com o dinheiro.** O imposto vai para a autoridade tributária e as quotas sindicais para o sindicato, por isso essas são contas de passivo. Uma dedução que fica na própria empresa, como o reembolso de um empréstimo ao pessoal, vai para a conta de ativo que contém o empréstimo. Consulte [Adiantamentos e empréstimos ao pessoal](/payroll/employees/#advances-and-loans-to-staff).
- **Uma contribuição é ao mesmo tempo um custo e uma dívida.** Paga-a além da remuneração do trabalhador, por isso é uma despesa. Ainda não a entregou, por isso é também um passivo. É por isso que um item de contribuição tem duas contas. As contribuições do empregador e do trabalhador para a pensão podem partilhar uma conta de passivo, uma vez que ambas vão para o mesmo fundo.
- **Itens antigos.** Marque `Inactive` num item que já não utiliza. Ele mantém-se nos recibos de vencimento anteriores.

## 2. Criar um recibo de vencimento

Ative `Payslips` em `Customize`. Clique em `New Payslip`.

| Campo | O que introduzir |
|---|---|
| `Date` | A data de pagamento, ou o último dia do período de pagamento |
| `Reference` | Opcional |
| `Employee` | A quem se destina |
| `Description` | Por exemplo, “Salários de março” |
| Linhas de `Earnings` | `Item`, `Description` opcional, `Units` e taxa (por exemplo, horas × valor por hora; para um salário mensal, 1 × o valor) |
| Linhas de `Deductions` | `Item`, `Amount` |
| Linhas de `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Imprime no recibo de vencimento os totais acumulados desde o início do ano. Introduza a data a partir da qual os totais começam |

Clique em `Create`. O recibo de vencimento mostra `Gross pay`, `Deduction`, `Net pay` e `Contribution`.

- **Salário bruto** = total dos ganhos
- **Salário líquido** = salário bruto − deduções. É o que o trabalhador recebe.
- **As contribuições** não alteram o salário líquido.

## 3. Exemplo prático

A Maria ganha 3,000 por mês. Retém 450 de imposto sobre o rendimento e 150 para a pensão dela. Além disso, contribui com 240 para a pensão dela.

| | Valor |
|---|--:|
| Ganhos: Salário | 3,000.00 |
| Dedução: Imposto sobre o rendimento | 450.00 |
| Dedução: Pensão (trabalhador) | 150.00 |
| **Salário líquido** | **2,400.00** |
| Contribuição: Pensão (empregador) | 240.00 |

O que o recibo de vencimento faz às suas contas:

| Conta | Débito | Crédito |
|---|--:|--:|
| Salários e ordenados | 3,000.00 | |
| Contribuições do empregador para pensões | 240.00 | |
| Imposto sobre salários a pagar | | 450.00 |
| Pensões a pagar | | 390.00 |
| Conta de compensação de funcionário (Maria) | | 2,400.00 |

O seu custo salarial do mês é 3,240. Deve 2,400 à Maria, 450 à autoridade tributária e 390 ao fundo de pensões.

## 4. Pagar ao trabalhador

Há três formas de iniciar o pagamento. Todas terminam no mesmo lançamento.

| Situação | O que fazer |
|---|---|
| Um recibo de vencimento de um trabalhador | Abra o recibo de vencimento e clique em `Copy to` → `New Payment`. A linha é preenchida com `Employee clearing account`, o trabalhador e o salário líquido. Escolha a conta bancária em `Paid from` |
| Todos de uma vez, no dia de pagamento | No separador `Employees`, abra `Amount to pay` e clique em `New Payment`. O pagamento tem uma linha para cada trabalhador a quem deve, com o valor em dívida. Em `Payee`, introduza algo como “Salários” |
| Manualmente | `Payments` → `New Payment`. `Paid from`: a sua conta bancária. Linha: `Account` `Employee clearing account` e depois o trabalhador. Valor: o que está a pagar |

Se deve a um trabalhador mais de um recibo de vencimento, ou também reembolsos de despesa, pague todo o saldo dele numa única linha. Clique no saldo no separador `Employees` para ver de que é composto.

Registar um pagamento não envia dinheiro. Faça também as transferências bancárias, passe os cheques ou prepare os envelopes de pagamento.

| Conta | Débito | Crédito |
|---|--:|--:|
| Conta de compensação de funcionário (Maria) | 2,400.00 | |
| Caixa e equivalentes de caixa | | 2,400.00 |

O saldo da Maria volta a zero.

::: warning Não registe os salários pagos como despesa
A despesa foi registada pelo recibo de vencimento. Se o pagamento também for para “Salários”, o seu custo salarial fica duplicado e `Employee clearing account` não para de crescer. Os pagamentos ao pessoal vão para `Employee clearing account`.
:::

## 5. Entregar as deduções

Quando pagar à autoridade tributária, registe um pagamento para “Imposto sobre salários a pagar”. Quando pagar ao fundo de pensões, registe um pagamento para “Pensões a pagar”. Essas contas devem voltar a zero depois de cada pagamento.

## Recibos de vencimento que se repetem

Para o pessoal com salário fixo cujo recibo de vencimento é igual todos os meses, configure um recibo de vencimento recorrente em `Settings` → `Recurring Transactions`. Consulte [Transações recorrentes](/customize/recurring-transactions/).

## Enviar recibos de vencimento

No ecrã de visualização de um recibo de vencimento, use `Print`, `PDF` ou `Email`. Para imprimir de uma só vez todos os recibos de um processamento de salários, use `Batch View` no separador `Payslips`.

## Projetos e divisões

As linhas de ganhos podem ter `Project` e `Division`, para que o custo salarial possa ser imputado a um trabalho ou a um departamento.

## Perguntas frequentes

**Um trabalhador recebeu o valor errado.** Edite o recibo de vencimento. O saldo dele mostra a diferença, que regulariza com o pagamento seguinte.

**Remuneração de férias, subsídio de doença, abonos.** Crie um item de ganhos para cada tipo que queira ver em separado nos recibos de vencimento e em `Payslip Summary`.

**Benefícios que são tributados mas não são pagos em dinheiro.** Adicione-os como um item de ganhos e retire o mesmo valor com um item de dedução, para que o salário líquido não se altere e os totais para efeitos de imposto fiquem corretos.

**Prestadores de serviços.** Um prestador de serviços que lhe emite faturas é um fornecedor, e não um trabalhador.
