---
title: "Contas bancárias e de caixa"
description: "Adicione as suas contas bancárias, caixas e cartões de crédito e compreenda os saldos que o Manager apresenta para cada um."
sourceHash: "cf1b30d7cb99"
---
Uma conta bancária ou de caixa no Manager é qualquer lugar onde a empresa guarda dinheiro: uma conta corrente, uma conta poupança, a caixa de uma loja, um fundo fixo de caixa, um serviço de pagamentos como o PayPal ou um cartão de crédito. O Manager trata todos da mesma forma.

Ative o separador `Bank and Cash Accounts` em `Customize`, se ainda não o fez.

## Adicionar uma conta

1. Abra `Bank and Cash Accounts` e clique em `New Bank or Cash Account`.
2. Preencha o formulário e clique em `Create`.

| Campo | O que introduzir |
|---|---|
| `Name` | O nome que dá à conta, por exemplo “Conta empresarial ANZ” ou “Caixa da loja” |
| `Code` | Código curto, opcional |
| `Currency` | Só aparece se tiver moedas estrangeiras. Deixe vazio para a sua moeda base |
| `Division` | Só aparece se utilizar divisões |
| `Control account` | Só aparece se tiver criado contas de controlo personalizadas para contas bancárias. Utilize-o para apresentar um cartão de crédito como passivo: consulte [Contas de controlo](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Marque para registar o IBAN |
| `Can have pending transactions` | Marque nas contas em que um pagamento pode ser registado antes de o banco o processar. Explicado mais abaixo |
| `Credit limit` | Marque para registar um limite de descoberto ou do cartão |
| `Inactive` | Oculta das listas uma conta encerrada |

Uma conta nova tem saldo zero. Para introduzir o dinheiro que já lá está, vá a `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Consulte [Saldos iniciais](/accountants/starting-balances/).

::: note Adicione apenas contas que pertencem à empresa
Não adicione uma conta bancária pessoal nem um cartão pessoal que só de vez em quando é utilizado para a empresa. Registe o que foi comprado com ele como um [reembolso de despesa](/purchases/expense-claims/).
:::

Ao adicionar a primeira conta, são criadas duas contas no seu plano de contas: `Cash & cash equivalents`, que totaliza no balanço todas as suas contas bancárias e de caixa, e `Inter Account Transfers`, explicada em [Transferências entre contas](/banking/transfers/).

## Dinheiro que entra, dinheiro que sai

Três separadores registam os movimentos de uma conta bancária ou de caixa:

| Separador | Regista |
|---|---|
| `Receipts` | Dinheiro recebido |
| `Payments` | Dinheiro pago |
| `Inter Account Transfers` | Dinheiro movido de uma das suas contas para outra |

Consulte [Recibos e pagamentos](/banking/receipts-and-payments/).

## As colunas

| Coluna | Significado |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Transações importadas a que ainda falta atribuir uma conta. Clique no número para as tratar |
| `Cleared balance` | O total das transações que o banco já processou. Deve coincidir com o seu extrato bancário |
| `Pending deposits` | Dinheiro que registou como recebido e que o banco ainda não processou |
| `Pending withdrawals` | Pagamentos que registou e que o banco ainda não processou |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. O que a conta terá quando tudo estiver processado. É o saldo que consta da sua contabilidade |
| `Last Bank Reconciliation` | A data da reconciliação mais recente da conta |

Utilize `Edit columns` para escolher quais são apresentadas.

## Pendente e compensado

Algumas transações demoram. Passa um cheque no dia 28 e o fornecedor deposita-o no dia 4. Recebe pagamentos com cartão na sexta-feira e o dinheiro chega à sua conta na segunda-feira.

Se a opção `Can have pending transactions` estiver marcada na conta, cada recibo, pagamento e transferência dessa conta tem um campo `Cleared`:

| Opção | Significado |
|---|---|
| `On the same date` | O banco processou-a na data da transação |
| `On a later date` | Introduza a data em que apareceu no extrato bancário. Deixe a data vazia enquanto ainda estiver à espera: a transação fica então com o estado `Pending` |

Na sua contabilidade, a transação conta a partir da sua própria data. Para a comparação com o extrato bancário, conta a partir da data de compensação. É essa diferença que faz funcionar a [reconciliação bancária](/banking/reconciliation/).

Numa caixa de loja, deixe `Can have pending transactions` desmarcada. O dinheiro em espécie nunca fica pendente. Também a pode deixar desmarcada numa conta bancária que só alimenta com a importação de extratos: as transações importadas são sempre compensadas na sua própria data.

### Quando uma transação pendente é compensada

No separador `Bank and Cash Accounts`, clique no valor que aparece em `Pending deposits` ou `Pending withdrawals` na linha da conta. O Manager lista as transações que ainda estão à espera. Clique em `Edit` na que já chegou ao banco e introduza a data do extrato.

## Contas de caixa

Crie uma conta de caixa para cada lugar onde guarda dinheiro em espécie: “Caixa da loja”, “Fundo fixo de caixa”. Registe as vendas a dinheiro como recibos na caixa, e o depósito da receita no banco como uma transferência entre contas da caixa para a conta bancária.

Conte o dinheiro regularmente e compare-o com o saldo no Manager. Se forem diferentes, registe um pagamento (falta de caixa) ou um recibo (sobra de caixa) numa conta como “Faltas e sobras de caixa”.

## Cartões de crédito

Um cartão de crédito que pertence à empresa é uma conta bancária com saldo negativo. As compras são pagamentos feitos com o cartão, por isso o saldo desce. Os reembolsos e o pagamento da fatura do cartão fazem-no subir de novo.

1. Adicione o cartão como uma conta bancária. Marque `Credit limit` para registar o limite do cartão.
2. Registe cada compra como um pagamento a partir do cartão.
3. Registe o pagamento da fatura do cartão como uma transferência entre contas da sua conta bancária para o cartão.

Se já devia dinheiro no cartão quando começou a utilizar o Manager, introduza o saldo inicial como um valor negativo.

Pode apresentar o cartão no balanço de duas formas. Ambas estão corretas.

| Onde aparece o cartão | Como | Indicado para |
|---|---|---|
| Dentro de `Cash & cash equivalents`, reduzindo esse valor | Não faça nada. É o comportamento predefinido | Ver rapidamente quanto dinheiro lhe resta depois de pago o cartão |
| Como um passivo | Crie nos passivos uma conta de controlo personalizada para contas bancárias, chamada por exemplo “Cartões de crédito”, e escolha-a no campo `Control account` do cartão. Consulte [Contas de controlo](/accountants/control-accounts/) | Ver separadamente o que tem e o que deve. É melhor se não liquida o cartão todos os meses |

No separador `Bank and Cash Accounts`, o saldo do cartão é negativo em ambos os casos. Nos passivos do separador `Summary`, o mesmo saldo é apresentado como um valor positivo em dívida.

## Importar extratos em vez de digitar

Se o seu banco permite descarregar extratos, pode importá-los e categorizar as linhas, em vez de introduzir à mão cada recibo e cada pagamento. Consulte [Importar extratos bancários](/banking/import-bank-statements/).
