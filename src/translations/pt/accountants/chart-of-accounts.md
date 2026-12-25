---
title: "Plano de contas"
description: "Como construir a sua lista de contas. Grupos, subtotais, as contas que o Manager adiciona sozinho e como a estrutura determina os seus relatórios."
sourceHash: "ec0c81c82ef0"
---
O plano de contas é a lista das contas pelas quais as suas transações são distribuídas. No Manager é também a estrutura do separador `Summary`, do balanço e da demonstração de resultados: a ordem definida aqui é a ordem em que são apresentados.

Abra-o em `Settings` → `Chart of Accounts`.

## Dois lados

O ecrã tem dois painéis.

| Painel | Contém | Botões |
|---|---|---|
| `Balance Sheet` | Três títulos fixos: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Os seus grupos e contas de receita e de despesas | `New Group`, `New Account`, `New Total` |

Cada linha tem um botão `Edit` e setas para a mover para cima ou para baixo.

Não há nenhum “tipo de conta” a escolher. Uma conta é um ativo porque foi colocada em `Assets`. É uma despesa porque foi colocada num grupo de despesas.

Os títulos `Assets` e `Liabilities` não podem ser renomeados. O título `Equity` pode: clique em `Edit` ao lado dele para lhe chamar, por exemplo, “Fundos dos sócios” num clube ou “Fundos acumulados” numa instituição de solidariedade.

## Planeie antes de construir

O plano de contas decide o que os seus relatórios lhe podem dizer; por isso, dedique-lhe alguns minutos antes de introduzir transações.

- **Parta das declarações que tem de entregar.** Se a sua declaração de impostos pede as despesas com veículos e as deslocações em separado, crie contas separadas. É muito mais fácil lançar em contas que correspondem à declaração do que dividir uma conta em cima do prazo.
- **Pense no que vai querer comparar.** Crie uma conta para cada valor que pretenda ver mês a mês ou ano a ano. Não recolha detalhe que nunca vai utilizar.
- **Crie contas que durem.** Uma conta com transações não pode ser eliminada. “Eventos” é uma boa conta. “Jantar de beneficência de 2026” não é: continuará nas suas demonstrações anos mais tarde. Utilize um [projeto](/accountants/divisions-and-projects/) para trabalhos pontuais e nunca crie uma conta por cliente.
- **Anote o que vai para onde.** Uma linha por conta, indicando que transações lhe pertencem, ajuda quem fizer a contabilidade depois de si.

::: tip Experimente num negócio de teste
Crie um segundo negócio, construa nele o plano de contas e introduza um punhado de transações típicas. Veja o separador `Summary` e os relatórios. Deitar fora um negócio de teste é mais fácil do que reorganizar uma contabilidade real.
:::

## Adicionar uma conta de receita ou de despesas

1. No lado `Profit and Loss Statement`, clique em `New Account`.
2. Preencha o formulário e clique em `Create`.

| Campo | O que faz |
|---|---|
| `Name` | Como a conta se chama no ecrã e nos relatórios |
| `Code` | Opcional. Se utilizar códigos, a conta aparece nas listas como “Código - Nome” |
| `Group` | Em que grupo fica. Uma conta sem grupo é apresentada em `Uncategorized` |
| `Cash Flow Statement` | Se os movimentos contam como atividades operacionais, de investimento ou de financiamento |
| `Autofill` → `Line description` | Texto colocado numa linha quando esta conta é escolhida |
| `Autofill` → `Tax Code` | Código de imposto colocado numa linha quando esta conta é escolhida. Aparece a partir do momento em que existe um código de imposto |
| `Inactive` | Oculta a conta das listas sem tocar no seu histórico |

::: tip Comece com poucas contas
Crie uma conta quando quiser ver o total dela num relatório. “Despesas com veículos” é útil. Uma conta separada para cada veículo raramente o é: para isso, utilize [projetos ou divisões](/accountants/divisions-and-projects/) ou um campo personalizado.
:::

## Grupos e totais no lado da demonstração de resultados

Os grupos reúnem contas sob um título com um subtotal. Ao criar um grupo, indica se se trata de um grupo do tipo `Income group`, do tipo `Expense group` ou de um subgrupo de outro grupo (`Subgroup of`).

O botão `New Total` adiciona uma linha de total acumulado entre grupos. É assim que se obtém uma demonstração em vários níveis:

| Linha | Tipo |
|---|---|
| Vendas | Grupo de receitas |
| Custo de vendas | Grupo de despesas |
| **Lucro bruto** | Total |
| Despesas operacionais | Grupo de despesas |
| **Lucro operacional** | Total |
| Outras receitas | Grupo de receitas |
| Custos financeiros | Grupo de despesas |
| **Lucro líquido (prejuízo)** | O total final, sempre presente. Pode ser renomeado |

## Adicionar uma conta do balanço

Clique em `New Account` no lado `Balance Sheet`. Os campos são os mesmos. Utilize contas do balanço próprias para aquilo para que o Manager não tem uma funcionalidade dedicada, como um empréstimo, despesas antecipadas, despesas a pagar já incorridas ou um depósito pago.

Utilize o botão `New Group` para criar títulos como “Ativos correntes” e “Ativos não correntes”. Os grupos podem ficar dentro de outros grupos.

Antes de criar uma conta do balanço, verifique se o Manager não tem já uma funcionalidade para o efeito:

| Para | Utilize isto em vez de uma conta simples |
|---|---|
| Contas bancárias, dinheiro em caixa, cartões de crédito | O separador `Bank and Cash Accounts` |
| Dinheiro que os clientes devem | `Customers` e `Sales Invoices` |
| Dinheiro que deve aos fornecedores | `Suppliers` e `Purchase Invoices` |
| Equipamento e veículos | `Fixed Assets` |
| Mercadorias em armazém | `Inventory Items` |
| Entradas e levantamentos dos proprietários | `Capital Accounts` |
| Muitos empréstimos ou depósitos do mesmo tipo | `Special Accounts` |
| Salários devidos ao pessoal | `Employees` e `Payslips` |

Cada uma delas mantém um saldo por conta bancária, cliente, ativo ou pessoa, o que uma conta simples não consegue.

::: warning Não crie a sua própria conta “Contas a receber”
Se criar uma conta simples com esse nome, o Manager não consegue ligar as faturas de venda aos clientes, calcular a antiguidade do que é devido nem aplicar um adiantamento ou um pagamento em excesso a uma fatura. O mesmo vale para uma conta “Contas a pagar” feita por si. Adicione um cliente ou um fornecedor e a conta verdadeira aparece.
:::

## Contas que o Manager adiciona por si

Quando começa a utilizar uma funcionalidade, as contas de que ela precisa aparecem no plano de contas. Pode renomeá-las, atribuir-lhes um código e movê-las para outro grupo. Não pode eliminá-las enquanto a funcionalidade estiver em uso. Uma conta incorporada renomeada continua a mostrar neste ecrã o nome original, riscado, ao lado do novo, para que seja sempre possível saber de que conta se trata. Exemplos:

| Conta | Aparece quando |
|---|---|
| `Retained earnings` | Sempre |
| `Cash & cash equivalents` | Adiciona uma conta bancária ou de caixa |
| `Accounts receivable` | Adiciona um cliente |
| `Accounts payable` | Adiciona um fornecedor |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Adiciona um item de inventário |
| `Tax payable` | Adiciona um código de imposto com uma taxa |
| `Employee clearing account` | Adiciona um trabalhador |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Adiciona um ativo fixo |
| `Capital Accounts` | Adiciona uma conta de capital |
| `Foreign exchange gains (losses)` | Adiciona uma moeda estrangeira |

A lista completa está em [Contas incorporadas](/reference/built-in-accounts/).

::: tip Organize as contas incorporadas com antecedência
Uma conta incorporada só aparece quando a respetiva funcionalidade tem um registo. Para a posicionar, renomear e codificar antes de começar, adicione já um registo: uma conta bancária, um cliente, um ativo fixo. A conta aparece e pode organizá-la.
:::

## Pôr tudo em ordem

Utilize as setas de cada linha para mover contas e grupos. A ordem aqui é a ordem no separador `Summary` e nas demonstrações financeiras. A prática corrente é ordenar os ativos do mais líquido para o menos líquido (banco, contas a receber, inventário, ativos fixos) e os passivos do vencimento mais próximo para o mais distante.

## Alterar o plano de contas mais tarde

- **Renomear ou mover** uma conta é seguro em qualquer momento. Os relatórios de períodos anteriores utilizam o novo nome e o novo lugar, porque o razão é calculado de novo de cada vez.
- **Fundir** duas contas: não há botão de fusão. Utilize a função `Batch Recode` nos separadores que contêm transações, ou uma pesquisa com recodificação, para passar as transações de uma conta para a outra e, em seguida, elimine a que ficou vazia. Consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).
- **Eliminar** uma conta só funciona quando nada a utiliza. Caso contrário, marque-a como `Inactive`.

## Planos de contas prontos a usar

Se preferir não começar do nada, procure em `Extensions`, na barra superior. Há um construtor de planos de contas, e alguns pacotes de país incluem um plano. Consulte [Extensões](/customize/extensions/).
