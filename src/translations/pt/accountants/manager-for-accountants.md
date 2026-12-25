---
title: "Manager para contabilistas"
description: "O que o Manager tem de diferente para quem já conhece as partidas dobradas. O razão, as contas de controlo, o fim de exercício e o que mais o vai surpreender."
sourceHash: "4dc3ee6ed1d7"
---
Se já utilizou outros programas de contabilidade, a maior parte do Manager vai parecer-lhe familiar. Algumas decisões de conceção são diferentes o suficiente para valer a pena conhecê-las antes de começar. Esta página enumera-as e remete para os detalhes.

## O razão é calculado, não armazenado

O Manager armazena documentos: recibos, pagamentos, faturas, recibos de vencimento, movimentos do diário. Não armazena lançamentos no razão geral. O razão é gerado a partir dos documentos sempre que é preciso um valor.

Consequências:

- **Não há etapa de lançamento, nem lotes, nem estado “por lançar”.** Um documento guardado está no razão.
- **As edições voltam a lançar o passado.** Alterar uma fatura antiga, a conta associada a um item de inventário, a conta de controlo de um cliente ou a taxa de um código de imposto altera o razão em todas as transações afetadas, nas datas originais.
- **A eliminação não deixa lançamento de estorno.** A pista de auditoria é o ecrã `History`, que regista cada criação, atualização e eliminação com os valores anteriores e posteriores, e não uma cadeia de estornos.
- **A integridade dos períodos é responsabilidade sua.** Utilize a [data de bloqueio](/accountants/lock-date/) assim que um período tiver sido reportado.

## Não há encerramento de exercício

As contas de resultados nunca são encerradas contra o capital próprio. Cada lançamento numa conta de resultados é, no mesmo instante, contado na conta `Retained earnings` do balanço. Um balanço em qualquer data mostra, portanto, os lucros acumulados incluindo o resultado até essa data, e está sempre equilibrado.

Uma demonstração de resultados limita-se a somar as contas de receita e de despesas entre duas datas. Um novo exercício começa do zero porque são escolhidas novas datas. Consulte [Fim de exercício](/accountants/year-end/).

## Os razões auxiliares são contas de controlo, automaticamente

Clientes, fornecedores, contas bancárias, trabalhadores, itens de inventário, ativos fixos, investimentos, contas de capital e contas especiais são razões auxiliares. Cada um é totalizado numa conta de controlo que o Manager cria quando é adicionado o primeiro registo: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` e assim por diante.

- Não é possível lançar numa conta de controlo sem indicar a subconta. Uma linha na conta `Accounts receivable` pede o cliente. Se a subconta faltar, o valor vai para a conta `Suspense`.
- O razão auxiliar coincide sempre com a sua conta de controlo, porque são os mesmos dados.
- Pode criar contas de controlo adicionais e atribuir-lhes clientes, contas bancárias ou ativos individuais, por exemplo para apresentar um cartão de crédito como passivo. Consulte [Contas de controlo](/accountants/control-accounts/).

## O plano de contas começa quase vazio

Não há um plano de contas modelo nem um campo “tipo” de conta. A natureza de uma conta resulta do lugar onde é colocada: do lado do balanço, em `Assets`, `Liabilities` ou `Equity`, ou do lado da demonstração de resultados, num grupo de receitas ou de despesas. A estrutura da demonstração de resultados é construída por si, com grupos e subtotais. Consulte [Plano de contas](/accountants/chart-of-accounts/).

Os códigos de conta são opcionais.

## A conta Indefinido em vez de erros de validação

O Manager prefere guardar um documento incompleto e assinalá-lo a recusar guardá-lo. Uma linha sem conta, um movimento do diário desequilibrado ou uma importação bancária por categorizar lança o valor por explicar na conta `Suspense`, que só aparece no separador `Summary` quando tem saldo. Consulte [A conta Indefinido](/accountants/suspense/).

## Livros em regime de competência, regime de caixa a pedido

Os livros são sempre mantidos em regime de competência. O regime de caixa é uma opção de relatório (`Accounting method`) nas demonstrações financeiras e nos relatórios de impostos, calculada no momento, reconhecendo cada fatura na proporção do valor pago. Um único conjunto de livros fornece as duas visões. Consulte [Lucro não é dinheiro](/concepts/profit-vs-cash/).

## Os pagamentos são imputados automaticamente, salvo indicação em contrário

Um recibo lançado na conta `Accounts receivable` para um cliente, sem fatura selecionada, é aplicado às faturas desse cliente, começando pela data de vencimento mais antiga. O mesmo se aplica aos fornecedores. Para proceder de outro modo, selecione uma fatura na linha. Consulte [Receber dos clientes](/sales/getting-paid/).

## A moeda estrangeira é reavaliada nos relatórios, nunca por lançamento

Os saldos em moeda estrangeira (contas bancárias, clientes, fornecedores, trabalhadores, contas especiais) são convertidos à taxa de câmbio mais recente, igual ou anterior à data do relatório, cada vez que um relatório é gerado. A diferença vai para a conta `Foreign exchange gains (losses)`. Nunca se lança um movimento de reavaliação. Os valores realizados e não realizados não são separados na demonstração de resultados; um relatório à parte apresenta a parte realizada. Consulte [Ganhos e perdas cambiais](/currencies/gains-and-losses/).

## Inventário: permanente, com uma etapa de custeio executada por si

O inventário é permanente. As compras debitam a conta `Inventory on hand`. As vendas lançam o custo das vendas na data da fatura, utilizando um custo unitário datado. Esses custos unitários não são mantidos automaticamente: cabe-lhe executar a função `Inventory Cost Correction`, que calcula um custo médio ponderado móvel a partir do histórico de transações e os atualiza. Até lá, as vendas de um item sem custo unitário lançam custo zero. Consulte [Custeio do inventário](/inventory/costing/).

As quantidades são acompanhadas em duas dimensões, a propriedade e a localização física, para que as mercadorias faturadas mas ainda não entregues fiquem visíveis. Consulte [As quantidades que o Manager acompanha](/inventory/quantities/).

## A depreciação é introduzida, não programada

Não há processamento automático de depreciações. Um relatório em forma de mapa de cálculo apura os valores pelo método do saldo decrescente e pode criar o lançamento por si; tudo o resto é introduzido pelo valor. Consulte [Ativos fixos e depreciação](/assets/fixed-assets/).

## Os saldos iniciais não têm data

Os saldos iniciais são introduzidos em `Settings` → `Starting Balances`. Ficam antes de qualquer transação datada e cada um tem como contrapartida a conta `Retained earnings`, pelo que não há nenhum movimento de abertura a equilibrar. As contas a receber e a pagar são introduzidas como faturas individuais por pagar. Consulte [Saldos iniciais](/accountants/starting-balances/).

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
