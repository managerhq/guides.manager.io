---
title: "Demonstrações financeiras"
description: "Crie uma demonstração de resultados, um balanço, uma demonstração de fluxos de caixa e uma demonstração das alterações no capital próprio, com colunas comparativas."
sourceHash: "3a6493047119"
---
As demonstrações financeiras são os relatórios que entrega aos proprietários, aos bancos e às autoridades tributárias. Estão no separador `Reports`, em `Financial Statements`.

## Como funcionam os relatórios no Manager

Os relatórios são guardados, tal como os documentos.

1. Clique no nome de um relatório. Vê os relatórios desse tipo que já criou.
2. Clique em `New Report`.
3. Preencha o formulário e clique em `Create`.

O relatório é calculado de novo sempre que o abre, pelo que reflete sempre os seus dados atuais. Para fazer a versão deste ano, abra a do ano passado, clique em `Clone` e altere as datas.

O que o Manager guarda é a definição do relatório: as datas, o título, as colunas e as opções. Não guarda os valores. Daqui resultam duas coisas:

- Eliminar um relatório guardado não faz perder nada. Pode criá-lo de novo e obter os mesmos valores, porque as transações ficam intactas.
- Pode configurar um relatório para o ano inteiro no primeiro dia do ano. Sempre que o abrir, mostra o ano até ao momento.

Pode clicar em qualquer valor de um relatório para ver as transações que lhe dão origem. A partir de um relatório, pode utilizar `Print`, gerar um `PDF`, enviá-lo com `Email` ou utilizar `Copy to clipboard` para o colar numa folha de cálculo.

## Opções comuns à maioria dos relatórios

| Opção | O que faz |
|---|---|
| `Title`, `Description` | O cabeçalho do relatório |
| Colunas | Um ou mais períodos. Veja abaixo |
| `Accounting method` | `Accrual basis` ou `Cash basis`. Consulte [Lucro não é dinheiro](/concepts/profit-vs-cash/) |
| `Rounding` | Arredonda os valores, por exemplo às unidades ou aos milhares |
| `Groups to collapse` | Mostra um grupo de contas como uma única linha |
| `Show account codes` | Mostra os códigos ao lado dos nomes das contas |
| `Exclude zero balances` | Deixa de fora as contas vazias |
| `Footer` | Texto na parte inferior |

## Colunas comparativas

Um relatório pode ter várias colunas. Cada coluna tem as suas próprias datas e, em alguns relatórios, a sua própria divisão.

Clique em `Add comparative column` para acrescentar uma. Utilizações:

| Pretende | Colunas |
|---|---|
| Este ano em comparação com o ano passado | Duas colunas com as datas de cada ano |
| Mês a mês | Doze colunas, uma por mês |
| Filial a filial | Uma coluna por [divisão](/accountants/divisions-and-projects/), com as mesmas datas |
| Real e acumulado | Uma coluna para o mês, outra para o ano até à data |

## Demonstração de resultados

As receitas menos as despesas de um período. Cada coluna tem as datas `From` e `To`, um nome opcional e uma divisão opcional.

A sua estrutura, incluindo subtotais como o lucro bruto, vem do lado da demonstração de resultados do seu [plano de contas](/accountants/chart-of-accounts/).

Como ler:

| Linha | Pergunta a que responde |
|---|---|
| Vendas menos custo de vendas = lucro bruto | Vende por mais do que as mercadorias lhe custam? |
| Lucro bruto menos despesas operacionais | Essa margem cobre o custo de gerir a empresa? |
| `Net profit (loss)` | O que sobra |

`Profit and Loss Statement by Group` mostra o detalhe de um grupo, o que é útil quando o relatório principal tem esse grupo reduzido a uma linha.

## Balanço

Os ativos, os passivos e o capital próprio numa data. Cada coluna tem uma única `Date`.

`Layout` controla a disposição:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` inclui todo o lucro até à data do relatório. Não existe uma linha separada de “resultado do exercício corrente”: para essa discriminação, utilize a demonstração das alterações no capital próprio.

`Balance Sheet by Group` mostra o detalhe de um grupo.

## Demonstração de fluxos de caixa

Explica por que razão o saldo bancário mudou ao longo de um período, em três secções:

| Secção | Conteúdo típico |
|---|---|
| Atividades operacionais | Dinheiro recebido de clientes, dinheiro pago a fornecedores e ao pessoal, impostos |
| Atividades de investimento | Compra e venda de equipamento e de investimentos |
| Atividades de financiamento | Empréstimos recebidos e reembolsados, entradas e saques dos proprietários |

Existe em duas formas: `Direct method`, que lista o dinheiro recebido e pago, e `Indirect method`, que parte do lucro e o ajusta pelos itens que não são dinheiro.

A secção em que entram os movimentos de uma conta é definida na própria conta, no campo `Cash Flow Statement`. Os grupos da demonstração são criados em `Settings` → `Cash Flow Statement Groups`.

## Demonstração das alterações no capital próprio

Para cada conta de capital próprio ao longo de um período: saldo no início, movimentos, saldo no fim. Para `Retained earnings`, mostra o lucro ou o prejuízo do período numa linha própria. É aqui que vê o lucro do ano separado do dos anos anteriores.

## Balancete e razão geral

Em `General Ledger`:

| Relatório | Mostra |
|---|---|
| `Trial Balance` | Todas as contas com o respetivo saldo devedor ou credor. O total dos débitos é igual ao total dos créditos |
| `General Ledger Summary` | Para cada conta: saldo de abertura, débitos, créditos, saldo final |
| `General Ledger Transactions` | Todos os lançamentos, de todas as contas ou de uma só |

É isto que um contabilista ou um auditor lhe vai pedir.

## Demonstrações a partir de valores que já tem

Por vezes precisa de uma demonstração de um período que nunca foi introduzido no Manager: um banco pede a demonstração de resultados do ano passado, ou pretende ter os anos anteriores como colunas comparativas. Se souber os totais, por exemplo a partir de uma folha de cálculo, não tem de introduzir todas as transações.

1. Crie um movimento do diário com a data do último dia do período.
2. Credite cada conta de receita pelo seu total do período e debite cada conta de despesa pelo seu total.
3. Equilibre o movimento com `Retained earnings`: um débito, se o período deu lucro.
4. Crie o relatório `Profit and Loss Statement` para esse período. Repita para cada período anterior e acrescente-os como colunas comparativas.

O balanço não é afetado, porque o lucro já faz parte de `Retained earnings`. Consulte [Movimentos do diário](/accountants/journal-entries/).

## Orçamentos e previsões

Em `Forecasts`, no separador `Reports`, há dois relatórios. Funcionam de maneira diferente.

### Orçamento

Um orçamento é um plano para um período, que compara com o que realmente aconteceu. É introduzido no próprio relatório.

1. Clique em `Profit and Loss Statement (Actual vs Budget)` e, depois, em `New Report`.
2. Introduza `From` e `To`, escolha uma opção em `Accounting method` e, se o orçamento for de uma só divisão, uma `Division`.
3. Acrescente uma linha para cada conta de receita e de despesas que está a orçamentar, com o respetivo `Amount` para o período. Introduza as receitas como números positivos e as despesas como números negativos.
4. Opcionalmente, marque `Exclude zero balances` e `Round decimals`. Clique em `Create`.

O relatório mostra os valores reais e os orçamentados lado a lado para esse período. Um relatório contém um só orçamento. Para ter um orçamento por mês, crie o primeiro e, depois, utilize `Clone` para cada mês seguinte e altere as datas e os valores.

Construa primeiro o seu [plano de contas](/accountants/chart-of-accounts/): só pode orçamentar contas que existam.

### Previsão

Uma previsão projeta receitas e despesas no futuro a partir de um valor inicial e de uma taxa de crescimento.

1. Vá a `Settings` → `Forecasts` e clique em `New Forecast`.
2. Introduza em `Date` a data do primeiro valor previsto e escolha em `Repeat` a frequência com que se repete, de `Every day` a `Every year`, ou `Never` para um valor único.
3. Se se repetir, introduza `Growth`: a percentagem em que cada valor é superior ao anterior. Utilize um valor negativo para uma diminuição.
4. Acrescente uma linha para cada conta, com o respetivo `Amount` inicial. As receitas são positivas, as despesas são negativas.
5. Vá a `Reports` → `Forecast Profit & Loss Statement` → `New Report` e acrescente uma coluna para cada período que pretende ver. Este relatório aparece quando tem uma previsão.

::: example
Uma previsão com data de 1 de abril, `Every month`, `Growth` de 5%, com vendas de 10,000, dá 10,000 em abril, 10,500 em maio e 11,025 em junho.
:::

O que convém saber:

- **Todas as previsões contam em todos os relatórios de previsão.** Não pode escolher quais são utilizadas por um relatório. Marque `Inactive` numa previsão para a deixar de fora.
- Pode tirar partido disso. Faça uma previsão para receitas que crescem 5% e outra para despesas que crescem 2%, e o relatório combina-as.
- Faça corresponder `Repeat` às colunas que pretende apresentar. Para colunas mensais, introduza valores mensais que se repetem com `Every month`.

Quando estiver satisfeito com uma previsão, introduza os valores dela num relatório de orçamento para acompanhar os resultados reais em comparação com ela.

## Partilhar demonstrações

Dê títulos claros aos relatórios e inclua o período. Se envia o mesmo conjunto todos os meses, mantenha um relatório guardado de cada tipo e duplique-o todos os meses.
