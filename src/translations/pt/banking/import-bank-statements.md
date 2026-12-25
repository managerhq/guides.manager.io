---
title: "Importar extratos bancários"
description: "Descarregue do seu banco um ficheiro de extrato, importe-o e transforme as linhas em recibos e pagamentos categorizados."
sourceHash: "620e975c6a2b"
---
Em vez de digitar cada recibo e cada pagamento, pode descarregar um ficheiro do seu banco e deixar que o Manager os crie. Depois, indica ao Manager a que se referia cada um.

## 1. Descarregar um ficheiro do seu banco

No seu banco online, procure “exportar” ou “descarregar transações”. Escolha um destes formatos, se estiver disponível:

| Formato | Extensão do ficheiro | Notas |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Fiável |
| QIF | `.qif` | Fiável |
| MT940 | `.sta`, `.swi`, `.940` | Fiável |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Fiável |
| IIF | `.iif` | Fiável |
| CSV | `.csv` | Funciona se o ficheiro tiver uma linha de cabeçalho. Veja abaixo |

Não é possível importar extratos em PDF.

### Se utilizar CSV

Um ficheiro CSV é uma tabela simples, e cada banco organiza a sua de maneira diferente. O Manager precisa de:

- Uma primeira linha com os cabeçalhos das colunas.
- Uma coluna de data, com um cabeçalho como ``Date`` ou ``Transaction Date``.
- Uma coluna de valor, com um cabeçalho como ``Amount``. Ou duas colunas, ``Debit`` e ``Credit``.
- Opcionalmente, ``Description``, ``Payee`` e ``Reference``.

Se o ficheiro do seu banco tiver cabeçalhos diferentes, abra-o numa folha de cálculo, mude o nome dos cabeçalhos e guarde-o novamente como CSV.

Um ficheiro CSV não diz se 03/04 é 3 de abril ou 4 de março. O Manager deduz isso a partir de todas as datas do ficheiro. Um ficheiro que só abrange os primeiros doze dias de um mês não lhe dá nenhuma pista, por isso verifique as datas depois de importar um ficheiro assim. Utilize CSV apenas se o seu banco não oferecer nenhum dos outros formatos.

## 2. Importar

1. Abra `Bank and Cash Accounts`.
2. Clique em `Import bank statement`.
3. Escolha a conta bancária e o ficheiro. Clique em `Next`.
4. O Manager mostra um resumo: o saldo antes e depois, quantas transações serão importadas e quantas reconheceu como já importadas.
5. Clique em `Import`.

Também pode começar de dentro de uma conta: clique no valor da coluna `Cleared balance` e depois em `Import bank statement`. A conta fica assim já escolhida.

O dinheiro que entra torna-se um recibo. O dinheiro que sai torna-se um pagamento. Cada um é criado sem conta, por isso fica **não categorizado**.

Cada um traz a data, a descrição e a referência do extrato, e é compensado na sua própria data. Quem pagou, ou a quem se pagou, fica vazio, porque um extrato não diz se um nome é de um cliente, de um fornecedor ou de nenhum dos dois. Defina `Paid by` ou `Payee` com uma regra bancária, ou editando a transação.

### Extratos sobrepostos não causam problemas

Se uma linha do ficheiro tiver a mesma data e o mesmo valor que uma transação compensada que já existe nessa conta bancária, o Manager considera-a já importada e ignora-a. Assim, pode descarregar “os últimos 30 dias” todas as semanas sem criar duplicados.

O mesmo teste pode, raramente, ignorar uma linha que não é um duplicado. Se duas transações diferentes do mesmo valor foram compensadas no mesmo dia e já tinha introduzido uma delas à mão, o Manager não consegue saber a qual das duas correspondem as linhas do ficheiro. Verifique o número de transações reconhecidas como já importadas antes de clicar em `Import`, e depois compare o valor de `Cleared balance` com o extrato.

### Data de bloqueio

As linhas com data igual ou anterior à [data de bloqueio](/accountants/lock-date/) são ignoradas.

## 3. Categorizar

Depois de uma importação, o separador `Bank and Cash Accounts` mostra contagens em `Uncategorized Receipts` e `Uncategorized Payments`. Enquanto não as tratar, os respetivos valores ficam na conta `Suspense`.

Clique numa contagem. O Manager lista as transações não categorizadas dessa conta.

Para cada linha há três possibilidades:

| Situação | O que fazer |
|---|---|
| Uma regra bancária corresponde | O Manager mostra a conta que a regra sugere. Marque a linha |
| Nenhuma regra corresponde e este tipo de transação vai repetir-se | Crie uma regra a partir da linha. Ela vem já preenchida com a descrição da linha. Consulte [Regras bancárias](/banking/bank-rules/) |
| Um caso único | Abra a transação com `Edit` e escolha a conta |

Quando tiver marcado as linhas cujas sugestões estão certas, clique em `Batch Update`. O Manager aplica as contas sugeridas a todas de uma só vez.

Repita para os pagamentos.

## 4. Tratar as linhas especiais

Algumas linhas não são simples receitas ou despesas.

| Linha no extrato | Como categorizá-la |
|---|---|
| Um cliente que paga uma fatura | `Accounts receivable` → o cliente. Deixe a fatura em automático, ou escolha-a |
| O pagamento da fatura de um fornecedor | `Accounts payable` → o fornecedor |
| Uma transferência de ou para outra das suas contas | `Inter Account Transfers`. Consulte [Transferências entre contas](/banking/transfers/) |
| Salários pagos | `Employee clearing account` → o trabalhador |
| Saques ou entradas de capital do proprietário | `Capital Accounts` → o proprietário |
| Um depósito que cobre várias faturas | Edite o recibo e adicione uma linha por fatura |

::: warning Não registe duas vezes
Se já introduziu à mão um recibo de um pagamento de cliente, e o mesmo pagamento chega depois numa importação com uma data diferente, ficará com ele em duplicado. Para cada conta, ou introduz os pagamentos à mão ou confia nas importações. Se fizer as duas coisas, certifique-se de que a data de compensação e o valor do que foi introduzido à mão coincidem com o extrato, para que o Manager reconheça a linha como já importada.
:::

::: tip Importar poupa a digitação, não a verificação
Leia com atenção o que foi importado e como foi categorizado. Uma regra pode corresponder a uma transação em que não estava a pensar quando a escreveu.
:::

## 5. Verificar o saldo

Depois de categorizar, compare o valor de `Cleared balance` da conta com o saldo final do seu extrato bancário. Devem ser iguais. Depois, registe-o formalmente com uma [reconciliação bancária](/banking/reconciliation/).

## Anular uma importação

Se importou o ficheiro errado ou para a conta errada, abra `History`, no canto superior direito da empresa, e anule a importação a partir daí. Ou utilize `Batch Delete` nos separadores `Receipts` e `Payments` para remover as transações que ela criou.
