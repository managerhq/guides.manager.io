---
title: "Configurar moedas"
description: "Defina a moeda base, adicione moedas estrangeiras e introduza taxas de câmbio."
sourceHash: "679d68fe80f9"
---
As configurações de moeda estão em `Settings` → `Currencies`. Há três partes: `Base Currency`, `Foreign Currencies` e `Exchange Rates`.

## Moeda base

A moeda em que estão a sua contabilidade e os seus relatórios. Normalmente, a moeda do país onde exerce a atividade e paga impostos.

Abra `Base Currency` e preencha:

| Campo | Exemplo |
|---|---|
| `Code` | USD |
| `Name` | Dólar dos EUA |
| Símbolo antes do valor | $ |
| Símbolo depois do valor | (vazio) |
| Casas decimais | 2 |

::: warning Defina-a uma única vez
Escolha a moeda base antes de introduzir transações e não a altere depois. Alterar mais tarde o código ou as casas decimais não converte nenhum valor.
:::

## Moedas estrangeiras

Abra `Foreign Currencies` e clique em `New Foreign Currency` para cada moeda com que trabalha. Os campos são os mesmos da moeda base.

Marque uma moeda como `Inactive` quando deixar de a utilizar.

Ao adicionar a primeira moeda estrangeira, é criada a conta `Foreign exchange gains (losses)` e passam a aparecer campos de moeda nas contas bancárias, nos clientes, nos fornecedores, nos trabalhadores e nas contas especiais.

## Taxas de câmbio

Abra `Exchange Rates` e clique em `New Exchange Rate`.

| Campo | O que introduzir |
|---|---|
| `Date` | A data a partir da qual a taxa se aplica |
| `Currency` | A moeda estrangeira |
| `Exchange rate` | Quantas unidades da moeda base vale uma unidade da moeda estrangeira |

O formulário apresenta, por exemplo, `1 EUR = [ ] USD`. Se tiver a taxa no sentido inverso, utilize o botão ao lado do campo para a inverter, de modo que apresente `1 USD = [ ] EUR`.

### Como as taxas são utilizadas

- Uma taxa aplica-se **desde a sua data até à taxa seguinte** que introduzir para essa moeda. Não precisa de uma taxa para cada dia.
- Quando um documento precisa de uma taxa, o Manager utiliza a mais recente até à data do documento, inclusive.
- Quando um relatório valoriza um saldo em moeda estrangeira, utiliza a mais recente até à data do relatório, inclusive.

### Com que frequência introduzir taxas

| A sua situação | Introduza taxas |
|---|---|
| Um pequeno número de transações em moeda estrangeira por ano | Na data de cada transação e no fim do ano |
| Comércio regular com o estrangeiro | Pelo menos mensalmente, no fim do mês |
| Saldos bancários em moeda estrangeira com peso nos seus resultados | Sempre que produzir relatórios |

Introduza sempre uma taxa para a **data de fim do ano**, para que o balanço valorize os saldos em moeda estrangeira à taxa de fecho.

::: warning Uma taxa em falta significa 1
Se o Manager não encontrar nenhuma taxa para uma moeda, utiliza 1: um euro é contado como um dólar. Não é apresentado nenhum aviso. Se um saldo em moeda estrangeira parecer completamente errado, verifique se a moeda tem taxas de câmbio.
:::

### Obter taxas automaticamente

Vá a `Settings` → `Web Services` e ative o serviço de taxas de câmbio. Passa então a aparecer, ao lado dos campos de taxa de câmbio, um botão de atualização que obtém a taxa dessa data.

### Verificar as taxas nos documentos

Cada documento conserva a taxa com que foi guardado. A lista `Exchange Rates` tem uma coluna `Transactions` que mostra quantas transações caem no período de cada taxa. Clique nela para comparar a taxa de cada transação com a taxa da tabela, e para as atualizar em bloco se introduziu as taxas com atraso.

## Indicar quem e o que está em moeda estrangeira

Em cada um destes, escolha a moeda no campo `Currency`:

- [Contas bancárias e de caixa](/banking/bank-accounts/)
- [Clientes](/sales/customers/)
- [Fornecedores](/purchases/suppliers/)
- [Trabalhadores](/payroll/employees/)
- [Contas especiais](/assets/special-accounts/)

Deixe vazio para a moeda base.

::: warning Escolha a moeda antes da primeira transação
Defina a moeda de um cliente, de um fornecedor ou de uma conta bancária quando o criar. Alterá-la mais tarde reinterpreta todos os valores existentes desse registo como estando na nova moeda.
:::

Um cliente a quem fatura em duas moedas precisa de dois registos de cliente, um por moeda.

## Saldos iniciais

Se começar com saldos em moeda estrangeira, introduza a taxa de cada moeda em `Settings` → `Starting Balances` → `Exchange Rates`. Ela converte os saldos iniciais em moeda estrangeira e é a taxa utilizada até introduzir uma taxa com data. Consulte [Saldos iniciais](/accountants/starting-balances/).
