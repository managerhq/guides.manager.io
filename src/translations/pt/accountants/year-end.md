---
title: "Fim de exercício e lucros acumulados"
navTitle: "Fim de exercício"
description: "O Manager não tem lançamento de encerramento. Como funcionam os lucros acumulados, o que fazer no final de um exercício e uma lista de verificação."
sourceHash: "44fa56712d7b"
---
Em muitos sistemas de contabilidade “encerra-se o exercício”: um processo passa o lucro do ano para os lucros acumulados e repõe a zero as contas de receita e de despesas. O Manager não tem esse processo, porque não precisa dele.

## Como funciona

Cada valor lançado numa conta de receita ou de despesas é também contado, no mesmo instante, na conta `Retained earnings` do balanço.

Assim:

- **O balanço inclui sempre o lucro até à data.** Em qualquer data, a conta `Retained earnings` contém todos os resultados alguma vez registados até essa data, mais tudo o que foi lançado diretamente na conta `Retained earnings`.
- **A demonstração de resultados limita-se a somar um intervalo de datas.** De 1 de janeiro a 31 de dezembro, mostra esse ano. Um novo ano começa do zero porque são pedidas datas diferentes.

::: owner
Pense num automóvel. O conta-quilómetros total mostra todos os quilómetros alguma vez percorridos: são os lucros acumulados. O conta-quilómetros parcial mostra os quilómetros desde a última vez que decidiu começar a contar: é a demonstração de resultados. Começar um novo ano é pressionar o botão do conta-quilómetros parcial. Ao conta-quilómetros total não acontece nada.
:::

No separador `Summary`, o valor de `Net profit (loss)`, à direita, já está dentro da conta `Retained earnings`, à esquerda.

## O que significa “passar para o novo ano” no Manager

Uma só coisa: alterar as datas que visualiza.

1. No separador `Summary`, clique em `Edit`.
2. Marque a opção `Show balances for specified period`.
3. Defina o campo `From` como o primeiro dia do novo exercício.
4. Clique em `Update`.

Para os relatórios, crie um novo relatório, ou duplique o do ano anterior e altere-lhe as datas.

## Ver o lucro do ano separado dos anos anteriores

O balanço mostra um único valor na conta `Retained earnings`. Para ver como ele é composto, utilize `Reports` → `Statement of Changes in Equity`. Para os lucros acumulados, este relatório mostra o saldo no início do período, o lucro ou prejuízo do período, os outros movimentos e o saldo no final.

## Passar o lucro para os proprietários

O que acontece ao lucro depende do tipo de empresa. Nada disto é automático.

| Empresa | O que costuma acontecer | Como |
|---|---|---|
| Empresário em nome individual | O lucro pertence ao proprietário. Muitos deixam-no na conta `Retained earnings`; alguns passam-no para a conta de capital do proprietário | Movimento do diário: débito na conta `Retained earnings`, crédito em `Capital Accounts` → proprietário |
| Sociedade de pessoas | O lucro é repartido entre os sócios de acordo com o contrato | Movimento do diário: débito na conta `Retained earnings`, crédito na conta de capital de cada sócio |
| Sociedade de capitais | O lucro fica na conta `Retained earnings` até ser declarado um dividendo | Movimento do diário: débito na conta `Retained earnings`, crédito numa conta “Dividendos a pagar” |

Há exemplos práticos em [Movimentos do diário](/accountants/journal-entries/).

## Uma configuração mais simples para empresários em nome individual

Se for o único proprietário, todo o lucro é seu, e também tudo o que está na conta `Retained earnings`. Pode então dispensar por completo as contas de capital e as transferências de fim de exercício.

1. Vá a `Settings` → `Chart of Accounts`, clique em `Edit` ao lado de `Retained earnings` e renomeie a conta, por exemplo para “Capital do proprietário”.
2. Quando colocar dinheiro na empresa, registe o recibo nessa conta. Quando retirar dinheiro, registe o pagamento nela.
3. Dê a essas linhas uma descrição sempre igual, como “Levantamentos” e “Entradas de fundos”.

O balanço passa a ter uma única linha de capital próprio. Para ver quanto levantou este ano, crie um relatório `Statement of Changes in Equity` para o ano: os movimentos da conta são totalizados por descrição, pelo que todas as linhas com a descrição “Levantamentos” aparecem como um só valor ao lado do lucro do ano.

Isto serve apenas para uma empresa com um único proprietário. Com sócios ou acionistas, é preciso saber a parte de cada pessoa, e é para isso que existem as [contas de capital](/assets/capital-accounts/).

## Lista de verificação de fim de exercício

| Passo | Guia |
|---|---|
| Reconcilie cada conta bancária com o respetivo extrato na data de fim de exercício | [Reconciliação bancária](/banking/reconciliation/) |
| Salde a conta `Suspense` e as transações bancárias por categorizar | [A conta Indefinido](/accountants/suspense/) |
| Reveja o relatório `Aged Receivables`. Dê baixa das dívidas que não serão pagas | [Clientes](/sales/customers/) |
| Reveja o relatório `Aged Payables`. Verifique se há faturas de fornecedores ainda por introduzir | [Fornecedores](/purchases/suppliers/) |
| Conte as mercadorias. Dê baixa das faltas. Execute a função `Inventory Cost Correction` | [Custeio do inventário](/inventory/costing/) |
| Introduza a depreciação do ano | [Ativos fixos e depreciação](/assets/fixed-assets/) |
| Introduza os acréscimos e os pagamentos antecipados | [Movimentos do diário](/accountants/journal-entries/) |
| Introduza as taxas de câmbio da data de fim de exercício, se tiver moedas estrangeiras | [Configurar moedas](/currencies/setup/) |
| Confira a conta `Tax payable` com as suas declarações de impostos | [Relatórios de impostos](/tax/tax-reports/) |
| Produza a demonstração de resultados, o balanço e o balancete | [Demonstrações financeiras](/reports/financial-statements/) |
| Faça uma cópia de segurança e guarde-a | [Fazer e restaurar cópias de segurança](/admin/backup/) |
| Defina a data de bloqueio como a data de fim de exercício | [Data de bloqueio](/accountants/lock-date/) |
| Passe o período do separador `Summary` para o novo ano | Acima |
