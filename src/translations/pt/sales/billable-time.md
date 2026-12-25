---
title: "Tempo faturável e despesas faturáveis"
navTitle: "Tempo e despesas faturáveis"
description: "Anote as horas trabalhadas e os custos pagos por conta de um cliente à medida que acontecem e fature tudo mais tarde, de uma só vez."
sourceHash: "ae06c467bf8b"
---
Se cobra por hora, ou se paga custos por um cliente para depois lhos cobrar, precisa de um lugar onde juntar esses valores até à faturação. O Manager tem um para cada caso.

## Tempo faturável

### Configurar

Ative `Billable Time` em `Customize`. Se um cliente tiver uma taxa horária habitual, indique-a na ficha do cliente em `Autofill` → `Billable Time` → `Hourly rate`.

### Lançar o tempo

Abra `Billable Time` e clique em `New Billable Time`.

| Campo | O que indicar |
|---|---|
| `Date` | O dia em que o trabalho foi feito |
| `Customer` | Para quem foi feito |
| `Description` | O que foi feito. Este texto passa a ser o texto da linha da fatura |
| `Hourly rate` | Preenchida a partir do cliente |
| `Hours`, `Minutes` | Tempo gasto |
| `Status` | Começa como `Uninvoiced`. Não lhe mexa: a faturação altera-o por si |

O tempo faturável é uma lista do trabalho a cobrar. Não é um relógio de ponto: não tem hora de início nem de fim e não alimenta os recibos de vencimento.

Para indicar quem fez o trabalho ou de que tipo de trabalho se tratou, adicione [campos personalizados](/customize/custom-fields/) ao tempo faturável, por exemplo o nome de um trabalhador ou uma lista de tipos de serviço. Podem aparecer como colunas no separador, onde é possível pesquisar e ordenar por eles.

### Faturar

1. Abra o separador `Customers`. A coluna `Uninvoiced` mostra, para cada cliente, o valor do tempo ainda não faturado.
2. Clique no valor. O Manager lista os lançamentos.
3. Marque os que quer faturar e clique em `New Sales Invoice`.

O Manager cria uma fatura com uma linha para cada lançamento e muda esses lançamentos para `Invoiced`. Cada lançamento passa a mostrar a fatura em que entrou.

A fatura é uma fatura normal. Use `Edit` para acrescentar outras linhas, alterar um preço ou dar um desconto antes de a enviar. Comece pela lista `Uninvoiced` e acrescente as outras linhas depois: numa fatura não existe um botão para ir buscar o tempo.

### Cobrar menos do que foi lançado

| Quando | O que fazer |
|---|---|
| Antes de faturar, e nunca será faturado | Edite o lançamento e defina `Status` como `Written-off` |
| Antes de faturar, e só uma parte será faturada | Edite o lançamento e reduza o tempo ou a taxa |
| Ao faturar | Edite a nova fatura e baixe o preço ou indique um valor em `Discount` na linha |
| Depois de faturar | Uma [nota de crédito](/sales/credit-notes/) com uma linha para `Billable time - invoiced`, com a fatura escolhida. Se o cliente simplesmente não puder pagar, dê antes a dívida como perdida: consulte [Movimentos do diário](/accountants/journal-entries/) |

### Estados

| Estado | Significado |
|---|---|
| `Uninvoiced` | Lançado e à espera de ser faturado |
| `Invoiced` | Incluído numa fatura de venda |
| `Written-off` | Não será faturado. Edite o lançamento, defina o estado e a data em que desistiu de o cobrar |

### O que acontece nas suas contas

::: accountant
O tempo faturável é reconhecido como receita quando o trabalho é feito, não quando é faturado.

Quando se lança um tempo de 300:

| Conta | Débito | Crédito |
|---|--:|--:|
| Tempo faturável (ativo) | 300.00 | |
| Tempo faturável - movimento (receita) | | 300.00 |

Quando é faturado, esse lançamento é estornado na data da fatura e a linha da fatura credita `Billable time - invoiced`:

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a receber | 300.00 | |
| Tempo faturável - facturado (receita) | | 300.00 |
| Tempo faturável - movimento (receita) | 300.00 | |
| Tempo faturável (ativo) | | 300.00 |

No conjunto das duas etapas, a receita líquida é de 300, reconhecida quando o trabalho foi feito. `Billable time` no balanço é o seu trabalho em curso ainda não faturado. Dar um tempo como perdido estorna o primeiro lançamento na data em que isso é feito.

Se alterar o preço na fatura, só muda a linha de `Billable time - invoiced`. O estorno é sempre pelos 300 lançados. Fature o tempo a 250 e a receita fica em 250: os 300 reconhecidos antes, menos os 300 estornados, mais os 250 faturados.
:::

Em palavras simples: o tempo não faturado aparece como ativo no separador `Summary` e já conta como receita.

`Reports` → `Billable Time Summary` dá os totais por cliente.

## Despesas faturáveis

Uma despesa faturável é um custo que paga por um cliente e que lhe vai cobrar depois: um serviço de entregas, uma taxa oficial, materiais para o trabalho dele.

### Configurar

Vá a `Settings` → `Billable Expenses` e marque `Enabled`. O Manager adiciona a conta `Billable expenses`.

### Lançar uma despesa

Ao lançar o pagamento, a fatura de compra ou o reembolso de despesa relativo ao custo, escolha `Billable expenses` como conta da linha e, em seguida, escolha o cliente em `Customer`.

Neste momento o custo não é uma despesa sua. Fica no balanço como um valor a recuperar.

Pode fazer o mesmo numa linha de um movimento do diário. Uma [nota de débito](/purchases/debit-notes/) do fornecedor relativa a um custo que tinha tornado faturável vai também para `Billable expenses` e para o mesmo cliente. Aparece como um valor negativo a repercutir.

::: note Imposto sobre o custo
- **Imposto que pode recuperar** (IVA ou GST sobre as suas compras): use o código de imposto na linha da compra, como de costume. O imposto vai para a sua conta de imposto e só o custo líquido se torna faturável.
- **Imposto que não pode recuperar**: não use código de imposto e indique o preço total. O imposto faz parte do custo que repercute.
:::

### Faturar

A despesa aparece na mesma coluna `Uninvoiced` do separador `Customers`, junto com o tempo faturável. Clique no valor, marque as despesas e clique em `New Sales Invoice`.

::: accountant
Na faturação, a linha da fatura credita `Billable expenses - invoiced` (receita) e o custo original sai do ativo `Billable expenses` para `Billable expenses - cost` (despesa). A demonstração de resultados mostra então o valor cobrado ao cliente e o respetivo custo em linhas separadas.
:::

Se a lista incluir um valor negativo vindo de uma nota de débito, marque-o juntamente com o custo a que diz respeito. Caso contrário, cobra ao cliente o custo total e fica com o crédito do fornecedor.

### Margem e redução

A linha da fatura começa pelo custo. Altere o preço na fatura se acrescentar uma margem ou se decidir suportar parte do custo. Só muda o valor que vai para `Billable expenses - invoiced`. O valor que sai para `Billable expenses - cost` é sempre o que pagou, pelo que a diferença entre as duas contas é o seu lucro ou prejuízo nos custos cobrados aos clientes.

::: example
Pagou 350 por materiais para um cliente e fatura-os a 400. `Billable expenses - invoiced` mostra 400, `Billable expenses - cost` mostra 350 e o lucro é de 50.
:::

### Um custo que não vai recuperar

| Quando | O que fazer |
|---|---|
| Antes de faturar | Edite o pagamento ou a fatura de compra e mude a conta da linha de `Billable expenses` para uma conta de despesa normal. Passa a ser uma despesa sua |
| Ao faturar | Baixe o preço ou indique um valor em `Discount` na linha da fatura. Um desconto de 100% oferece o custo ao cliente |
| Depois de faturar | Uma [nota de crédito](/sales/credit-notes/) com uma linha para `Billable expenses - invoiced`. Isto reduz o que o cliente deve e deixa o custo como estava. Não é possível escolher a própria conta `Billable expenses` numa nota de crédito |

### Colocar um custo numa fatura à mão

A lista `Uninvoiced` é o caminho seguro. Se escrever o custo a cobrar diretamente numa fatura, escolha `Billable expenses - invoiced` como conta da linha. Depois diga ao Manager a que custo ela corresponde:

- **O custo já tinha sido lançado.** Edite o pagamento ou a fatura de compra. Na linha de `Billable expenses`, mude `Invoice` de `Uninvoiced` para essa fatura de venda.
- **O custo vem mais tarde.** Ao lançá-lo, escolha `Billable expenses`, o cliente e essa fatura de venda em `Invoice`.

::: warning
Se saltar este passo, o custo fica em `Billable expenses` como se ainda estivesse por faturar. Os seus ativos e o seu lucro ficam ambos sobreavaliados até fazer a ligação.
:::
