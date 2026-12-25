---
title: "As suas primeiras transações"
description: "Um percurso de meia hora. Adicione uma conta bancária, registe um pagamento e um recibo, fature a um cliente, receba o pagamento e leia o resultado no separador Resumo."
sourceHash: "a1d2e2c4a81c"
---
Este percurso leva um negócio novo e vazio pelas operações que a maioria dos negócios faz todas as semanas. Se preferir, use um negócio de teste: crie um chamado “Prática” no ecrã `Businesses` e remova-o no fim. Consulte [Praticar num negócio de teste](/start/practice-business/).

## 1. Ativar os separadores

Clique em `Customize` e marque `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` e `Sales Invoices`. Clique em `Update`.

## 2. Adicionar uma conta bancária

1. Abra `Bank and Cash Accounts` e clique em `New Bank or Cash Account`.
2. Em `Name`, escreva o nome que dá à conta, por exemplo “Conta à ordem do negócio”.
3. Clique em `Create`.

A conta começa a zero. Se a sua conta real já tiver dinheiro, indique-o ao Manager em `Settings` → `Starting Balances`. Consulte [Saldos iniciais](/accountants/starting-balances/). Para este percurso, deixe-a a zero.

Veja agora o separador `Summary`. Apareceu uma nova linha em `Assets`: `Cash & cash equivalents`. O Manager adicionou essa conta por si.

## 3. Registar o dinheiro que o proprietário investiu

Não é possível gastar a partir de uma conta vazia, por isso registe primeiro o dinheiro do proprietário.

1. Ative o separador `Capital Accounts` com `Customize`, abra-o, clique em `New Capital Account`, introduza o nome do proprietário e clique em `Create`.
2. Abra `Receipts` e clique em `New Receipt`.
3. Defina o campo `Date`. Escolha a sua conta bancária em `Received in`.
4. Na primeira linha, escolha `Capital Accounts` em `Account` e, em seguida, escolha o proprietário.
5. Introduza 5,000 como montante. Clique em `Create`.

Em `Summary`, `Cash & cash equivalents` apresenta 5,000.00 e `Capital Accounts`, em `Equity`, também. O lucro continua a zero: o dinheiro do proprietário não é receita.

## 4. Criar uma conta de despesa e pagar uma despesa

O Manager não traz uma lista de contas de receita e de despesa. Cabe-lhe criar aquelas de que o seu negócio precisa.

1. Vá a `Settings` → `Chart of Accounts`.
2. No lado `Profit and Loss Statement`, clique em `New Account`.
3. Dê-lhe o nome “Aluguer” e clique em `Create`. Faça o mesmo para “Vendas” e “Material de escritório”.

Agora pague o aluguer:

1. Abra `Payments` e clique em `New Payment`.
2. Defina o campo `Date` e escolha a conta bancária em `Paid from`.
3. Em `Payee`, escolha `Other` e escreva o nome do senhorio.
4. Na linha, escolha `Rent` em `Account` e introduza 800.
5. Clique em `Create`.

`Summary` mostra agora `Rent` com 800.00 nas despesas, um prejuízo líquido de 800.00 e 4,200.00 no banco.

## 5. Faturar a um cliente

1. Abra `Customers`, clique em `New Customer`, introduza um nome e clique em `Create`.
2. Abra `Sales Invoices` e clique em `New Sales Invoice`.
3. Defina o campo `Issue date` e escolha uma opção em `Customer`.
4. Na linha, preencha o campo `Description`, escolha `Sales` em `Account`, introduza 1 em `Qty` e 1,500 em `Unit price`.
5. Clique em `Create`.

Está agora a ver a fatura tal como o cliente a verá. Use `Print`, `PDF` ou `Email` para a enviar.

Verifique `Summary`: `Accounts receivable` apresenta 1,500.00 e `Sales` apresenta 1,500.00. Tem um lucro de 700.00 e o saldo bancário não se alterou. A venda conta a partir da data da fatura, quer já tenha recebido o pagamento, quer não.

Na lista `Sales Invoices`, a fatura apresenta 1,500.00 na coluna `Balance due`.

## 6. Receber o pagamento

1. Abra a fatura com `View`.
2. Clique em `Copy to` e depois em `New Receipt`.
3. O Manager preenche o cliente, a conta `Accounts receivable`, a fatura e o montante ainda em dívida. Escolha a conta bancária em `Received in` e defina o campo `Date`.
4. Clique em `Create`.

O estado da fatura é agora `Paid in full`. Em `Summary`, `Accounts receivable` voltou a zero e o banco tem 5,700.00. O lucro continua a ser de 700.00, porque o pagamento apenas transformou um ativo (uma dívida a receber) noutro (dinheiro).

## 7. Ler o resultado

O seu separador `Summary` deverá mostrar:

| Balanço | | Demonstração de resultados | |
|---|--:|---|--:|
| Caixa e equivalentes de caixa | 5,700.00 | Vendas | 1,500.00 |
| Contas de Capital | 5,000.00 | Aluguer | 800.00 |
| Lucros acumulados | 700.00 | Lucro líquido (prejuízo) | 700.00 |

`Retained earnings` é o nome que o Manager dá ao lucro que o negócio reteve. É sempre igual a todo o lucro obtido até ao momento, e por isso o balanço fica equilibrado: 5,700 de ativos, 5,000 do proprietário mais 700 ganhos.

Clique em qualquer um dos valores. Cada um abre as transações que lhe deram origem.

## O que aprendeu

- O dinheiro que entra é um **recibo**. O dinheiro que sai é um **pagamento**. Cada um precisa de uma conta bancária ou de caixa e de uma conta que indique a que se destinou.
- Uma **fatura de venda** regista a receita no dia em que fatura e uma dívida do cliente. Um **recibo** lançado em `Accounts receivable` liquida a dívida.
- Algumas contas são criadas pelo Manager. As contas de receita e de despesa são criadas por si.
- `Summary` mostra sempre a posição atual. Não é preciso lançar nem fechar nada.

## A seguir

- [Configurar a sério](/start/setup-checklist/)
- [Contas bancárias e de caixa](/banking/bank-accounts/)
- [Faturas de venda](/sales/sales-invoices/)
- [Contabilidade em dez minutos](/concepts/the-big-picture/), se as palavras acima foram novidade para si
