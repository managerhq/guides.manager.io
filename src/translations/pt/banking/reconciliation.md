---
title: "Reconciliação bancária"
description: "Comprove que os seus registos coincidem com o extrato bancário e encontre a diferença quando não coincidem."
sourceHash: "27eb22e19144"
---
Reconciliar significa verificar que o saldo no Manager coincide com o saldo do seu extrato bancário na mesma data. Permite detetar transações em falta, duplicados, valores errados e transações na conta errada. Faça-o para todas as contas, sempre que chegar um extrato.

## A ideia

A sua contabilidade e os registos do banco descrevem a mesma conta, com uma diferença: **o momento**. Regista um pagamento no dia em que o faz. O banco regista-o no dia em que é processado.

O Manager trata disto com a data de compensação de cada transação (consulte [Contas bancárias e de caixa](/banking/bank-accounts/)):

- **Saldo compensado numa data** = tudo o que o banco tinha processado até essa data. É este o número que tem de ser igual ao do extrato.
- As transações **pendentes** estão na sua contabilidade, mas ainda não num extrato.

Pratique com o exemplo abaixo. Começa com uma coisa errada na contabilidade. Depois de a corrigir, utilize o botão “+ Adicionar”, em cima, para experimentar um valor mal digitado e, a seguir, um cheque que o banco ainda não processou.

<div data-widget="reconciliation"></div>

## Reconciliar uma conta

Ative o separador `Bank Reconciliations` em `Customize`.

1. Abra `Bank Reconciliations` e clique em `New Bank Reconciliation`.
2. Introduza:
   - `Date`: a data de fecho do extrato bancário.
   - `Bank account`: a conta.
   - `Statement balance`: o saldo final impresso no extrato.
3. Clique em `Create`.

O Manager compara o saldo do extrato com o total de todas as transações da conta que tinham sido compensadas até essa data, inclusive.

| `Status` | Significado |
|---|---|
| `Reconciled` | Os dois coincidem. Está concluído |
| `Not reconciled` | São diferentes. A coluna `Discrepancy` mostra em quanto |

Não é preciso marcar as linhas uma a uma. Se os totais coincidirem na data do extrato, a conta está reconciliada.

Clique em `View` numa reconciliação para ver o cálculo, que pode imprimir para os seus ficheiros:

| Linha | Significado |
|---|---|
| `Closing balance as per bank statement` | O valor que introduziu |
| `Pending deposit`, `Pending withdrawal` | Uma linha por cada transação que estava na sua contabilidade até essa data e que o banco ainda não tinha processado |
| `Adjusted closing balance as per bank statement` | O saldo do extrato depois desses movimentos pendentes |
| `Closing balance as per balance sheet` | O saldo da conta na sua contabilidade nessa data |
| `Discrepancy` | A diferença entre os dois últimos. Zero quando a conta está reconciliada |

## Encontrar uma discrepância

Clique no valor da coluna `Discrepancy`. O Manager conduz a verificação passo a passo:

1. Mostra o saldo final que introduziu e o da reconciliação anterior, se existir. Confirme que os digitou corretamente.
2. Lista as transações que ainda estão pendentes. Verifique se alguma delas já tinha, de facto, chegado ao banco na data do extrato. Em caso afirmativo, clique em `Edit` e introduza a data de compensação.
3. Lista as transações compensadas desde a reconciliação anterior, com os botões `New Receipt` e `New Payment` para as linhas em falta. O movimento líquido destas transações tem de ser igual à diferença entre os dois saldos finais.

Compare a lista com o extrato.

| O que encontra | Solução |
|---|---|
| Uma linha do extrato que não está no Manager | Introduza o recibo ou o pagamento em falta. As comissões e os juros bancários são os suspeitos do costume |
| Uma transação no Manager que não está no extrato | Se ainda não chegou ao banco, edite-a e defina `Cleared` como `On a later date`, sem data, para que fique pendente. Se não devia existir, elimine-a |
| A mesma transação duas vezes | Elimine uma |
| Um valor diferente | Corrija o valor no Manager |
| Valor certo, conta errada | Edite a transação e escolha a conta bancária certa |
| Uma data de compensação posterior à data do extrato, ou anterior, quando o extrato diz outra coisa | Corrija a data de compensação |

Truques úteis:

- **A discrepância é igual ao valor de uma transação:** essa transação está em falta ou duplicada.
- **A discrepância é o dobro do valor de uma transação:** um recibo foi introduzido como pagamento, ou o contrário.
- **A discrepância é divisível por 9:** foram trocados dois algarismos, por exemplo 540 digitado como 450.
- **A lista é longa:** o Manager propõe-lhe introduzir um saldo final para uma data a meio do período. Leia no extrato o saldo desse dia e introduza-o. A metade que coincide fica reconciliada, e só tem de verificar a outra metade. Repita, e em pouco tempo estará a analisar alguns dias em vez de um mês.
- **A discrepância já existe desde um extrato anterior:** reconcilie primeiro a data anterior. Avance a partir da última data que ficou reconciliada.

Depois de corrigir a causa, o estado muda sozinho para `Reconciled`. Não precisa de editar a reconciliação.

## Cheques e depósitos em trânsito

Um cheque passado a 28 de junho que o banco processa a 3 de julho está correto nos dois lados:

- Na sua contabilidade, o dinheiro saiu a 28 de junho. A demonstração de resultados de junho e o balanço de 30 de junho incluem-no.
- No extrato de 30 de junho, não aparece. A sua data de compensação é 3 de julho, por isso a reconciliação de 30 de junho deixa-o de fora.

É por isso que a conta precisa de ter a opção `Can have pending transactions` marcada: ela dá a cada transação uma data de compensação separada da sua própria data.

## Com que frequência

Pelo menos uma vez por mês, para todas as contas bancárias e cartões de crédito. Se importa extratos todas as semanas, comparar o valor de `Cleared balance` com o saldo do banco demora uns segundos de cada vez.

## Depois de reconciliar

O separador `Bank and Cash Accounts` mostra a data na coluna `Last Bank Reconciliation`. Quando um período inteiro estiver reconciliado e verificado, pondere definir a [data de bloqueio](/accountants/lock-date/).
