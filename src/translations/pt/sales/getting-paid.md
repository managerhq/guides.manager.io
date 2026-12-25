---
title: "Receber dos clientes"
description: "Lance o pagamento de um cliente numa fatura. Pagamentos parciais, um pagamento para várias faturas, adiantamentos, e como o Manager associa os pagamentos por si só."
sourceHash: "1d26f8855b38"
---
Quando um cliente paga uma fatura, lança-se um recibo. O recibo vai para `Accounts receivable`, não para uma conta de vendas: a venda já foi contada quando a fatura foi emitida. Lançá-la de novo como venda seria contá-la duas vezes.

## O caminho rápido

1. Abra a fatura com `View`.
2. Clique em `Copy to` → `New Receipt`.
3. O Manager preenche o cliente, a conta, a fatura e o saldo devedor. Defina `Date`, escolha a conta em `Received in` e altere o valor se for um pagamento parcial.
4. Clique em `Create`.

## O caminho longo

Num novo recibo:

1. `Paid by`: `Customer`, e escolha o cliente.
2. Na linha, `Account`: `Accounts receivable`.
3. Aparecem mais dois campos. `Customer`: escolha o cliente. `Invoice`: escolha a fatura, ou deixe o campo em `Automatic`.
4. Indique o valor.

## O que acontece nas suas contas

| Conta | Débito | Crédito |
|---|--:|--:|
| Caixa e equivalentes de caixa (a conta bancária) | 1,100.00 | |
| Contas a receber (o cliente) | | 1,100.00 |

O lucro não é afetado.

## Pagamentos parciais

Indique o valor efetivamente recebido. A fatura continua como `Coming due` ou `Overdue`, com um valor menor em `Balance due`. Lance o pagamento seguinte da mesma forma.

## Um pagamento para várias faturas

Uma de duas:

- adicione uma linha para cada fatura, cada uma com `Accounts receivable`, o cliente, a fatura e o valor relativo a essa fatura; ou
- use uma única linha, deixe `Invoice` em `Automatic` e deixe o Manager distribuir o dinheiro.

A partir de um relatório `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` cria um recibo com uma linha para cada fatura por pagar.

## Associação automática

Quando se credita dinheiro a um cliente sem indicar uma fatura, o Manager aplica-o por si:

1. Pega nas faturas por pagar do cliente por ordem de **data de vencimento**, da mais antiga para a mais recente. As faturas que vencem no mesmo dia seguem a ordem da referência.
2. Liquida a primeira e depois passa o que sobra para a seguinte.
3. O que sobrar depois de todas as faturas estarem pagas fica na conta do cliente como crédito e é usado pela próxima fatura dele.

Indicar uma fatura na linha substitui esta regra para esse valor.

Experimente. O cliente abaixo tem três faturas por pagar. Indique um valor recebido e veja para onde vai. Depois use o botão “+ Adicionar”, em cima, para indicar uma fatura na linha do recibo.

<div data-widget="allocation"></div>

A mesma associação aplica-se às notas de crédito sem fatura escolhida e, do lado das compras, aos pagamentos que faz a fornecedores.

::: tip Quando indicar a fatura
Deixe em automático quando o cliente simplesmente paga o que deve, começando pelo mais antigo. Indique a fatura quando o cliente lhe diz qual é a fatura que paga, sobretudo se ele contesta uma fatura mais antiga.
:::

## Adiantamentos e pagamentos antecipados

Um cliente paga antes de a fatura ser emitida.

1. Lance o recibo para `Accounts receivable` → o cliente. Não há fatura para escolher.
2. O valor de `Status` do cliente passa a `Overpaid` e o saldo dele fica negativo: deve-lhe mercadorias ou a devolução do dinheiro.
3. Quando emitir a fatura, o adiantamento é aplicado a ela automaticamente.

Até lá, o dinheiro não é receita. Está na sua conta bancária, mas é devido ao cliente.

Pontos a ter em atenção:

- **Não escolha nada em `Item`** na linha do adiantamento, mesmo que o adiantamento seja para mercadorias. Um item lançaria uma venda. A venda é lançada mais tarde, pela fatura.
- **Imposto.** Um adiantamento normalmente não leva `Tax Code`, porque ainda nada foi fornecido. Algumas autoridades tributárias tributam os adiantamentos no momento em que são recebidos. Verifique a regra que se aplica no seu caso.
- **É outra pessoa que paga o adiantamento.** Defina `Paid by` como `Other` e escreva o nome de quem paga. Na linha de `Accounts receivable` pode então escolher qualquer cliente.
- **O adiantamento só é usado por uma fatura.** Se mais tarde lançar a venda como um simples recibo para uma conta de receita, o adiantamento fica intacto na conta do cliente. Emita uma fatura para a venda e lance um recibo nessa fatura pela parte que o adiantamento não cobriu.
- **O cliente tem faturas mais antigas por pagar.** Um adiantamento lançado desta forma é aplicado primeiro a essas faturas, começando pela data de vencimento mais antiga, o que pode não ser o que foi combinado. Para evitar isso, mantenha o adiantamento fora de `Accounts receivable`, como se descreve a seguir.

### Manter um adiantamento à parte

Se um adiantamento não pode ser absorvido por outras faturas, ou se quer que os adiantamentos apareçam como um valor próprio no balanço, guarde-o numa [conta especial](/assets/special-accounts/).

1. Crie uma conta especial para o adiantamento do cliente, numa conta de controlo do passivo, como “Adiantamentos de clientes”.
2. Lance o recibo para essa conta especial em vez de `Accounts receivable`. As faturas do cliente continuam por pagar e a conta especial mostra o valor que tem em seu poder.
3. Quando faturar o trabalho, adicione à fatura uma linha para a mesma conta especial, com o adiantamento como valor negativo. O total da fatura é o que o cliente ainda tem de pagar, e a conta especial volta a zero.

::: example
Um cliente com duas faturas por pagar paga 5,000 de adiantamento por uma nova encomenda. Lançados em `Accounts receivable`, os 5,000 liquidariam as duas faturas antigas. Lançados na conta especial, as faturas antigas continuam em dívida. Mais tarde a encomenda é faturada por 12,000, com uma segunda linha de −5,000 para a conta especial, pelo que a fatura pede 7,000.
:::

Isto é opcional. Para a maioria das empresas, a forma simples descrita acima é suficiente.

## Pagamentos em excesso

Se um cliente pagar mais do que deve, lance o que recebeu. O excedente fica como crédito na conta dele. Deixe-o para a próxima fatura ou [reembolse-o](/sales/credit-notes/).

## Quando a associação o surpreende

### Uma fatura nova já está parcialmente paga

Cria uma fatura e o valor de `Balance due` é logo inferior ao total. O cliente tinha um crédito na conta, e o Manager usou-o. Normalmente está certo: não se deve pedir a um cliente dinheiro que já se tem.

Se não esperava um crédito, descubra de onde veio:

1. Clique no valor de `Balance due` da fatura. A lista mostra que recibo ou nota de crédito foi aplicado.
2. Para ter a visão completa, clique no valor de `Accounts receivable` do cliente no separador `Customers`, ou crie um relatório `Customer Statements (Transactions)` para ele.

As causas habituais:

| Causa | Solução |
|---|---|
| O cliente pagou mesmo a mais ou adiantado | Nada. Está correto |
| Um recibo foi lançado no cliente errado | Edite o recibo e escolha o cliente certo |
| Um recibo ou uma nota de crédito destinado a uma fatura ficou em `Automatic`, e essa fatura não era a mais antiga | Edite-o e escolha a fatura |

### Uma fatura mostra `Overpaid`

Foi aplicado à fatura mais do que o total dela, por isso o valor de `Balance due` é negativo. Clique em `Balance due` para ver tudo o que lhe foi aplicado e depois edite a transação que está errada.

| Causa | Solução |
|---|---|
| O cliente pagou mais do que a fatura | Edite o recibo e divida-o em duas linhas: o valor da fatura com a fatura escolhida, e o resto com `Invoice` em `Automatic`. O resto vai para as outras faturas por pagar do cliente ou fica como crédito |
| Um recibo indica a fatura errada | Edite o recibo e escolha a certa |
| Uma nota de crédito indica uma fatura que já estava paga | Não há nada de errado no saldo do cliente. Para deixar o crédito passar para outras faturas, edite a nota de crédito e limpe `Sales Invoice` |
| Indicou uma fatura num recibo e o cliente queria pagar outra | Veja o exemplo |

::: example Indicar a fatura errada
Um cliente tem duas faturas por pagar: uma mais antiga de 5,000 e uma mais recente de 150.

1. O cliente paga 150 sem dizer a que se referem. O recibo é lançado na fatura mais antiga, que passa a mostrar 4,850 em dívida.
2. O cliente paga 5,000 e diz que são para a fatura mais antiga. O recibo é lançado dessa forma.

A fatura mais antiga está agora `Overpaid` em 150 e a mais recente continua a mostrar 150 em dívida, embora o cliente não deva nada. O erro foi o primeiro recibo. Edite-o e limpe o campo `Invoice`. O Manager passa os 150 para a fatura que ainda precisa deles, e ambas mostram `Paid in full`.
:::

Uma fatura `Overpaid` não significa que o total do cliente esteja errado. O valor de `Accounts receivable` do cliente é o mesmo em qualquer dos casos. Significa que o dinheiro está associado ao documento errado. Resolva estes casos antes de enviar extratos.

## Pagamento por outros meios que não dinheiro

| Situação | Como lançar |
|---|---|
| O cliente devolveu mercadorias ou foi combinada uma redução | Uma [nota de crédito](/sales/credit-notes/) |
| O cliente reteve imposto no pagamento | [Retenção na fonte](/tax/withholding-tax/) |
| Deve dinheiro à mesma entidade como fornecedor e combinam compensar os valores | Um movimento do diário: débito em `Accounts payable` → fornecedor, crédito em `Accounts receivable` → cliente |
| A dívida nunca será paga | Dê-a como perdida: consulte [Movimentos do diário](/accountants/journal-entries/) |
| O banco descontou uma comissão do pagamento | Duas linhas no recibo: `Accounts receivable` pelo valor total da fatura, e uma linha negativa para uma conta de despesa bancárias pela comissão |

## Pagamentos que chegam numa importação bancária

Quando importa um extrato bancário, o pagamento de um cliente chega como um recibo sem categoria. Atribua-lhe a categoria `Accounts receivable` → o cliente. Uma [regra bancária](/banking/bank-rules/) pode fazer isto para os clientes que pagam com regularidade.

## Verificar quem pagou

- Separador `Sales Invoices`: ordene por `Status` ou `Days overdue`.
- Separador `Customers`: a coluna `Accounts receivable`.
- `Reports` → `Aged Receivables`.
