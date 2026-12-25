---
title: "Ativos fixos e depreciação"
description: "Registe equipamento, veículos e edifícios, reparta o custo pelos anos em que os utiliza e trate da venda ou do envio para a sucata."
sourceHash: "60f9b8881bfa"
---
Um ativo fixo é algo que a empresa compra para usar durante vários anos: um veículo, uma máquina, um computador, mobiliário, um edifício. O custo não é uma despesa do ano em que o compra. É repartido pela vida útil do ativo. A parte imputada a cada ano chama-se **depreciação**.

::: owner
Compra uma carrinha por 20,000 e conta usá-la durante cinco anos. Se os 20,000 pesassem todos no lucro deste ano, este ano pareceria péssimo e os quatro seguintes pareceriam bons demais, embora a carrinha tenha trabalhado o mesmo em cada um deles. A depreciação imputa uma parte a cada ano.
:::

## As três contas

| Conta | Tipo | O que contém |
|---|---|---|
| `Fixed assets, at cost` | Ativo | O que pagou pelos ativos |
| `Fixed assets, accumulated depreciation` | Ativo (negativo) | Toda a depreciação imputada até agora |
| `Fixed assets - depreciation` | Despesa | A depreciação imputada no período |

**Valor registado** = custo − depreciação acumulada. É o valor pelo qual o ativo figura no balanço.

## 1. Criar o ativo

Ative `Fixed Assets` em `Customize`. Clique em `New Fixed Asset`.

| Campo | O que introduzir |
|---|---|
| `Item code` | Opcional: um número de ativo |
| `Item name` | Por exemplo “Carrinha de entregas, ABC-123” |
| `Description` | Opcional: número de série, localização |
| `Depreciation rate` | Percentagem por ano. É usada pela folha de cálculo de depreciação |
| `Division` | Se usa divisões |
| Contas de controlo | Se criou contas personalizadas, para o custo e para a depreciação acumulada |
| `Custom depreciation expense account` | Para imputar a depreciação deste ativo a outra conta de despesa |

Não existe um campo para o custo. O custo vem da transação com que comprou o ativo.

## 2. Registar a compra

No pagamento ou na fatura de compra do ativo:

1. Na linha, escolha a conta `Fixed assets, at cost`.
2. Escolha o ativo no campo `Fixed asset` que aparece.
3. Introduza o valor.

| Conta | Débito | Crédito |
|---|--:|--:|
| Mais valias fixas, a custo (Carrinha de entregas) | 20,000.00 | |
| Caixa e equivalentes de caixa | | 20,000.00 |

O `Acquisition cost` do ativo aparece agora no separador `Fixed Assets`.

Criar o ativo não regista nada nas suas contas. Enquanto não introduzir a compra, o ativo fica no separador `Fixed Assets` sem custo. O documento a usar depende da forma como pagou:

| Como comprou | Registo |
|---|---|
| Pagou de imediato a partir de uma conta bancária ou de caixa | Pagamento |
| A crédito, a um fornecedor | [Fatura de compra](/purchases/purchase-invoices/) |
| Alguém pagou do seu bolso | [Reembolso de despesa](/purchases/expense-claims/) |
| Com um empréstimo que pagou diretamente ao vendedor | [Movimento do diário](/accountants/journal-entries/): débito em `Fixed assets, at cost` → o ativo, crédito na conta do empréstimo |

::: note As prestações do empréstimo não fazem parte do ativo
Quando um empréstimo paga um ativo, crie primeiro uma conta de passivo para o empréstimo. As prestações vão para essa conta do empréstimo, e os juros para uma conta de despesa. Não alteram o custo, a depreciação nem o valor registado do ativo.
:::

Os custos posteriores que melhoram o ativo, como um motor novo, são acrescentados da mesma forma. As reparações e a manutenção são despesas normais.

Se já era dono do ativo antes de começar a usar o Manager, introduza o custo e a depreciação até à data em `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Registar a depreciação

O Manager não deprecia automaticamente. É o utilizador que introduz a depreciação, normalmente uma vez por ano ou uma vez por mês.

Ative `Depreciation Entries`. Clique em `New Depreciation Entry`.

| Campo | O que introduzir |
|---|---|
| `Date` | O último dia do período |
| `Reference`, `Description` | Opcionais |
| Linhas | `Fixed asset` e `Amount` para cada ativo |

| Conta | Débito | Crédito |
|---|--:|--:|
| Ativos fixos - depreciação | 4,000.00 | |
| Ativos fixos, depreciação acumulada (Carrinha de entregas) | | 4,000.00 |

O Manager soma o que introduz. No separador `Fixed Assets`, clique no valor de `Depreciation` de um ativo para ver todos os movimentos feitos para ele.

::: example Linha reta, mensal
Uma máquina de embalar custa 10,500 e deve durar 10 anos, ou seja, 120 meses. Em cada mês introduz 10,500 ÷ 120 = 87.50.
:::

### Deixar o Manager calcular

`Reports` → `Depreciation Calculation Worksheet` calcula os valores por si.

1. Clique em `New Report` e introduza o período.
2. Para cada ativo, o relatório mostra a depreciação que calcula, a depreciação que já introduziu no período e a diferença.
3. Clique em `New Depreciation Entry` no relatório. O Manager preenche um movimento de depreciação com as diferenças, com a data do último dia do período. Confira os valores, altere os que for preciso e clique em `Create`.

A folha de cálculo usa o método do **saldo decrescente**: em cada período aplica a `Depreciation rate` do ativo ao valor registado no início, em proporção do número de dias. Os ativos comprados durante o período são depreciados a partir do dia da compra.

Duas coisas a saber:

- **Trabalhe por ordem de datas.** A folha de cálculo parte do valor registado de cada ativo no primeiro dia do período. Se a depreciação de um período anterior ainda não foi introduzida, esse valor registado é alto demais, e o resultado também. Introduza primeiro os períodos anteriores.
- **A taxa é por 365 dias.** A depreciação de um dia é a taxa anual ÷ 365, por isso um ano bissexto dá um valor ligeiramente superior ao de um ano normal.

### Dois métodos comparados

| Método | Encargo de cada ano | Padrão |
|---|---|---|
| Linha reta | Custo × taxa | Igual todos os anos, até chegar a zero |
| Saldo decrescente | Valor registado × taxa | Maior no início, menor depois, nunca chega exatamente a zero |

<div data-widget="depreciation"></div>

Se usa a linha reta, ou qualquer método imposto pelas regras fiscais aplicáveis, calcule os valores por sua conta e introduza-os no movimento de depreciação. A folha de cálculo é uma comodidade, não uma obrigação.

## Ler o separador Ativos Fixos

| Coluna | Significado |
|---|---|
| `Acquisition cost` | Total do que pagou |
| `Depreciation` | Depreciação acumulada |
| `Book value` | Custo menos depreciação |
| `Status` | `Active` ou `Disposed` |

`Reports` → `Fixed Asset Summary` mostra o custo, a depreciação e o valor registado num período: um registo de ativos fixos.

## 4. Vender um ativo ou enviá-lo para a sucata

Quando um ativo é vendido, enviado para a sucata, perdido ou oferecido, retire-o do balanço. Caso contrário, o custo e a depreciação acumulada continuam a crescer com ativos que já não tem.

Faça-o por esta ordem:

1. **Impute a depreciação** até à data de alienação, se for essa a sua política.
2. **Se o vendeu, registe primeiro a venda.** Introduza um recibo (ou uma fatura de venda, se o comprador pagar mais tarde) com data igual ou anterior à data de alienação. Na linha escolha a conta `Fixed assets, at cost` e, em seguida, o ativo, e introduza o preço de venda. Isto reduz o valor pelo qual o ativo figura na sua contabilidade.
3. **Marque-o como alienado.** Edite o ativo, marque `Disposed fixed asset`, introduza a `Date of disposal` e clique em `Update`.

Na data de alienação, o Manager remove tudo o que restar do ativo em `Fixed assets, at cost` e em `Fixed assets, accumulated depreciation`, e coloca a diferença na conta de despesa `Fixed assets - loss on disposal`. Para usar outra conta, escolha-a no campo `Account` que aparece ao lado da data.

Como o preço de venda já foi abatido ao ativo, o valor que chega a `Fixed assets - loss on disposal` é o valor registado menos o preço de venda: o seu prejuízo na venda. Se vendeu por mais do que o valor registado, é uma despesa negativa, ou seja, um ganho. Se enviou o ativo para a sucata e não recebeu nada, é a totalidade do valor registado.

::: example
A carrinha custou 20,000 e tem 12,000 de depreciação acumulada, por isso o seu valor registado é de 8,000. Vende-a por 9,500.

O recibo:

| Conta | Débito | Crédito |
|---|--:|--:|
| Caixa e equivalentes de caixa | 9,500.00 | |
| Mais valias fixas, a custo (Carrinha de entregas) | | 9,500.00 |

A alienação, feita pelo Manager:

| Conta | Débito | Crédito |
|---|--:|--:|
| Ativos fixos, depreciação acumulada (Carrinha de entregas) | 12,000.00 | |
| Mais valias fixas, a custo (Carrinha de entregas) | | 10,500.00 |
| Ativos fixos - prejuízo na alienação | | 1,500.00 |

Um crédito de 1,500 numa conta de despesa: um ganho de 1,500 na venda.
:::

::: warning Registe a venda antes de marcar a caixa
Um ativo alienado deixa de poder ser escolhido em novas transações, e só os valores com data igual ou anterior à data de alienação são incluídos na alienação. Se já alienou o ativo, desmarque a caixa, introduza a venda e volte a marcá-la, ou então registe o recibo diretamente em `Fixed assets - loss on disposal`. O valor do lucro é o mesmo nos dois casos.
:::

`Reports` → `Fixed Asset Summary` mostra a história completa de um período. Para cada ativo, as compras aparecem em `Acquisition cost`, uma venda registada como acima em `Consideration received`, e os valores removidos na alienação em `Profit (loss)`. Uma venda registada diretamente em `Fixed assets - loss on disposal` não aparece neste relatório, porque não foi lançada no ativo.

Um ativo alienado continua no separador `Fixed Assets` com o status `Disposed`, e o seu histórico é conservado.

## Deduzir o custo total no primeiro ano

Algumas regras fiscais permitem deduzir o custo total de um ativo no ano em que o compra. Mesmo assim, crie o ativo e registe a compra como acima. Depois introduza um movimento de depreciação pelo custo total. O ativo continua no seu registo com um valor registado de zero, e é isso que se pretende: continua a ser seu e, se o vender mais tarde, o preço de venda é um ganho.

Se essas regras exigirem que o ativo se mantenha em uso durante um certo número de anos, acompanhe-o com [campos personalizados](/customize/custom-fields/) nos ativos fixos, por exemplo a data de entrada em funcionamento, o método usado e a data em que o período termina. Mostrados como colunas, transformam o separador `Fixed Assets` num registo que pode consultar antes de alienar seja o que for.

## Itens de baixo valor

A maioria das empresas define um limite abaixo do qual uma compra é simplesmente uma despesa, mesmo que dure anos: um agrafador, uma cadeira. As regras fiscais aplicáveis podem fixar esse limite por si.
