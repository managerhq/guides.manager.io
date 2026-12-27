---
title: "Manager para contabilistas"
description: "O que o Manager tem de diferente para quem já conhece as partidas dobradas, e porque foi construído assim. O razão, as contas de controlo, o fim de exercício e mais."
sourceHash: "aa8c8382c328"
---
Se já utilizou outros programas de contabilidade, a maior parte do Manager vai parecer-lhe familiar. Algumas coisas funcionam de maneira diferente, cada uma por uma razão. Esta página explica quais são e o que ganha com elas, diz claramente onde a conceção lhe deixa trabalho e remete para os detalhes.

## O razão é calculado, não armazenado

O Manager armazena documentos: recibos, pagamentos, faturas, recibos de vencimento, movimentos do diário. Não armazena lançamentos no razão geral. O razão é gerado a partir dos documentos sempre que é preciso um valor, pelo que o razão e os documentos nunca podem divergir.

O que isto lhe dá:

- **Um documento guardado está no razão.** Não há etapa de lançamento, nem lotes, nem estado “por lançar” para acompanhar.
- **Corrige um erro onde ele foi cometido.** Corrija uma fatura antiga, a conta associada a um item de inventário, a conta de controlo de um cliente ou a taxa de um código de imposto, e todas as transações afetadas ficam certas na data original. Não há estornos nem novos lançamentos para explicar mais tarde.
- **A pista de auditoria está completa sem lançamentos de estorno.** O ecrã `History` regista cada criação, atualização e eliminação com os valores anteriores e posteriores.
- **Cabe-lhe decidir quando um período é definitivo.** Defina a [data de bloqueio](/accountants/lock-date/) assim que um período tiver sido reportado, e nada nessa data ou antes dela pode ser alterado.

## O fim de exercício não precisa de lançamento de encerramento

As contas de resultados nunca são encerradas contra o capital próprio, porque não é preciso. Cada lançamento numa conta de resultados é, no mesmo instante, contado na conta `Retained earnings` do balanço. Um balanço em qualquer data mostra, portanto, os lucros acumulados incluindo o resultado até essa data, e está sempre equilibrado.

Uma demonstração de resultados soma as contas de receita e de despesas entre quaisquer duas datas, pelo que um novo exercício começa do zero porque são escolhidas novas datas. Não há rotina de encerramento a executar nem nada a reabrir se for preciso corrigir um valor de um exercício anterior. Qualquer período é reportado da mesma forma: um exercício económico, um ano civil ou os últimos doze meses. Consulte [Fim de exercício](/accountants/year-end/).

## Os razões auxiliares são contas de controlo, automaticamente

Clientes, fornecedores, contas bancárias, trabalhadores, itens de inventário, ativos fixos, investimentos, contas de capital e contas especiais são razões auxiliares. Cada um é totalizado numa conta de controlo que o Manager cria quando é adicionado o primeiro registo: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` e assim por diante.

- Não é possível lançar numa conta de controlo sem indicar a subconta. Uma linha na conta `Accounts receivable` pede o cliente. Se a subconta faltar, o valor vai para a conta `Suspense`.
- O razão auxiliar coincide sempre com a sua conta de controlo, porque são os mesmos dados.
- Pode criar contas de controlo adicionais e atribuir-lhes clientes, contas bancárias ou ativos individuais, por exemplo para apresentar um cartão de crédito como passivo. Consulte [Contas de controlo](/accountants/control-accounts/).

## O plano de contas é desenhado por si

O plano de contas quase não tem estrutura fixa. A estrutura da demonstração de resultados é construída por si, com grupos, grupos dentro de grupos e subtotais, pelo que uma demonstração com vários níveis, com o lucro bruto, o resultado operacional e qualquer outro subtotal que apresente, é uma questão de arrumação. Não há um campo “tipo” de conta: a natureza de uma conta resulta do lugar onde é colocada, do lado do balanço, em `Assets`, `Liabilities` ou `Equity`, ou do lado da demonstração de resultados, num grupo de receitas ou de despesas. O tipo de uma conta e o seu lugar nas demonstrações não podem, portanto, divergir.

Pela mesma razão, não há um plano de contas modelo. Uma nova empresa começa apenas com algumas contas, e as contas de controlo aparecem à medida que as funcionalidades são utilizadas, pelo que o plano contém o que a empresa precisa, em vez de uma lista predefinida a desbastar. O custo é que a configuração inicial é um trabalho feito à mão por si. Consulte [Plano de contas](/accountants/chart-of-accounts/).

Os códigos de conta são opcionais.

## Os registos incompletos são guardados e assinalados, não recusados

O Manager guarda um documento incompleto e assinala-o, em vez de recusar guardá-lo. Uma linha sem conta, um movimento do diário desequilibrado ou uma importação bancária por categorizar lança o valor por explicar na conta `Suspense`. Nunca se perde trabalho por faltar um pormenor, os livros continuam equilibrados e tudo o que precisa de atenção está num só lugar. A conta `Suspense` só aparece no separador `Summary` quando tem saldo, pelo que uns livros limpos não a mostram. Consulte [A conta Indefinido](/accountants/suspense/).

## Livros em regime de competência, regime de caixa a pedido

Os livros são sempre mantidos em regime de competência. O regime de caixa é uma opção de relatório (`Accounting method`) nas demonstrações financeiras e nos relatórios de impostos, calculada no momento, reconhecendo cada fatura na proporção do valor pago. Um único conjunto de livros fornece as duas visões. Consulte [Lucro não é dinheiro](/concepts/profit-vs-cash/).

## Os pagamentos são imputados automaticamente, salvo indicação em contrário

Um recibo lançado na conta `Accounts receivable` para um cliente, sem fatura selecionada, é aplicado às faturas desse cliente, começando pela data de vencimento mais antiga. O mesmo se aplica aos fornecedores. Para proceder de outro modo, selecione uma fatura na linha. Consulte [Receber dos clientes](/sales/getting-paid/).

## A moeda estrangeira é reavaliada nos relatórios, nunca por lançamento

Os saldos em moeda estrangeira (contas bancárias, clientes, fornecedores, trabalhadores, contas especiais) são convertidos à taxa de câmbio mais recente, igual ou anterior à data do relatório, cada vez que um relatório é gerado. A diferença vai para a conta `Foreign exchange gains (losses)`. Um balanço em qualquer data já está, portanto, reavaliado: não há nenhum movimento de reavaliação de fim de mês a lançar nem nenhum a estornar no mês seguinte.

A demonstração de resultados mostra um único valor para as diferenças cambiais, realizadas e não realizadas em conjunto. O total calcula-se depressa. A separação não, porque obriga a percorrer todas as transações em moeda estrangeira do período, pelo que só é calculada quando a pede, num relatório à parte. Assim as demonstrações financeiras mantêm-se rápidas, e a separação continua a ser uma análise do total, não um lançamento nos seus livros. Consulte [Ganhos e perdas cambiais](/currencies/gains-and-losses/).

## Inventário: permanente, e os custos só mudam quando o decidir

O inventário é permanente. As compras debitam a conta `Inventory on hand`. As vendas lançam o custo das vendas na data da fatura, utilizando um custo unitário datado. Os custos unitários são atualizados quando executa a função `Inventory Cost Correction`, que calcula um custo médio ponderado móvel a partir do histórico de transações e lhe mostra o que propõe alterar antes de guardar o que quer que seja.

Esta etapa é deliberada. Se os custos fossem recalculados automaticamente, uma compra com data anterior alteraria discretamente o custo das vendas dos meses seguintes, possivelmente em períodos que já reportou. Muitos sistemas evitam isso nunca recalculando os custos depois de um registo com data anterior, o que o deixa sem forma de corrigir um erro real. O Manager permite-lhe corrigir retroativamente, mas só quando o decidir e depois de ter visto as alterações. Como os custos unitários são valores armazenados, os seus livros também não mudam só porque uma nova versão do Manager calcula o custo de outra maneira.

O que lhe é pedido: execute-a regularmente, e antes de reportar. Até lá, as vendas de um item sem custo unitário lançam custo zero. Consulte [Custeio do inventário](/inventory/costing/).

As quantidades são acompanhadas em duas dimensões, a propriedade e a localização física, para que as mercadorias faturadas mas ainda não entregues fiquem visíveis, tal como as mercadorias entregues mas ainda não faturadas.

A propriedade acompanha a fatura, e não o movimento das mercadorias. Uma fatura de venda lança a venda e o custo das vendas. Uma nota de entrega não lança nada. Por isso, as mercadorias que entregou mas ainda não faturou continuam em `Inventory on hand` e ainda não é registado qualquer rendimento relativo a elas. Do lado das compras, as mercadorias que recebeu mas que ainda não lhe foram faturadas não estão em `Inventory on hand` e não é registada qualquer dívida a pagar.

Esta simplificação é deliberada. Um único documento decide todos os lançamentos, pelo que uma nota de entrega ou um recibo de mercadorias pode ser introduzido, alterado ou omitido sem mexer no saldo de nenhuma conta, e uma empresa que nunca os use continua a ter os livros corretos.

O que lhe é pedido: se uma venda tiver de ser reconhecida quando as mercadorias saem, date a fatura desse dia. `Qty to invoice` e `Qty awaiting invoice` mostram o que se movimentou sem fatura, para que o possa verificar antes de reportar. Consulte [As quantidades que o Manager acompanha](/inventory/quantities/).

## A depreciação é introduzida, não programada

O Manager não mantém um plano de depreciação para cada ativo e não lança a depreciação por iniciativa própria. A depreciação de cada período é introduzida por si, pelo que nada chega aos livros sem que o tenha visto. Um relatório em forma de mapa de cálculo apura os valores pelo método do saldo decrescente e pode criar o lançamento por si; para qualquer outro método, o valor é calculado e introduzido por si. Com muitos ativos, isto dá mais trabalho do que um processamento programado. Consulte [Ativos fixos e depreciação](/assets/fixed-assets/).

## Os saldos iniciais não têm data

Os saldos iniciais são introduzidos em `Settings` → `Starting Balances`. Ficam antes de qualquer transação datada e cada um tem como contrapartida a conta `Retained earnings`, pelo que não há nenhum movimento de abertura a equilibrar e pode introduzi-los uma secção de cada vez, por qualquer ordem. As contas a receber e a pagar são introduzidas como faturas individuais por pagar. Consulte [Saldos iniciais](/accountants/starting-balances/).

## Trabalhar com clientes

- Um cliente com a edição para desktop pode enviar-lhe um ficheiro de cópia de segurança. Importa-o, trabalha e devolve uma cópia de segurança. Só um dos dois deve introduzir dados de cada vez.
- Na edição para servidor ou na edição na nuvem, o cliente adiciona-o como utilizador. Consulte [Utilizadores e permissões](/admin/users-and-permissions/).
- As alterações em massa fazem-se copiando uma lista para uma folha de cálculo, editando-a e colando-a de volta. Consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).

## Referência rápida

| Pretende | Vá a |
|---|---|
| Ver o balancete | `Reports` → `Trial Balance` |
| Ver o razão de uma conta | Clique no saldo dela em `Summary`, ou `Reports` → `General Ledger Transactions` |
| Lançar um ajustamento | `Journal Entries` |
| Ver o que um documento lança | [O que cada transação lança](/reference/postings/) |
| Bloquear um período | `Settings` → `Lock Date` |
| Ver quem alterou o quê | `History`, em cima à direita, dentro da empresa |
