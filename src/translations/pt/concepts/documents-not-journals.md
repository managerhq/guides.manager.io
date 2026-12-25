---
title: "Como o Manager faz a contabilidade por si"
navTitle: "Como o Manager faz a contabilidade"
description: "Regista o que aconteceu como um recibo, um pagamento ou uma fatura. O Manager converte-o em partidas dobradas. Veja como as duas coisas se ligam."
sourceHash: "1e9c951303ec"
---
Os sistemas de contabilidade mais antigos, e a maioria dos manuais, partem do diário: escreve-se um lançamento e depois transporta-se para o razão. O Manager funciona ao contrário. Regista **o que aconteceu**, usando o tipo de documento que um negócio já tem, e o Manager deduz o lançamento.

## O que regista são documentos

| O que aconteceu | O que introduz no Manager | Separador |
|---|---|---|
| Entrou dinheiro numa conta bancária ou de caixa | Um recibo | `Receipts` |
| Saiu dinheiro de uma conta bancária ou de caixa | Um pagamento | `Payments` |
| Movimentou dinheiro entre as suas próprias contas | Uma transferência entre contas | `Inter Account Transfers` |
| Faturou a um cliente que vai pagar mais tarde | Uma fatura de venda | `Sales Invoices` |
| Um fornecedor faturou-lhe e o pagamento será feito mais tarde | Uma fatura de compra | `Purchase Invoices` |
| Fez um reembolso a um cliente ou reduziu o que ele deve | Uma nota de crédito | `Credit Notes` |
| Um fornecedor reduziu a sua dívida para com ele | Uma nota de débito | `Debit Notes` |
| Alguém pagou um custo do negócio do seu próprio bolso | Um reembolso de despesa | `Expense Claims` |
| Calculou a remuneração de um trabalhador | Um recibo de vencimento | `Payslips` |
| Qualquer coisa que não cabe em mais lado nenhum | Um movimento do diário | `Journal Entries` |

Cada separador só é ativado quando precisa dele. Um negócio que vende a pronto pagamento e não tem inventário pode usar `Bank and Cash Accounts`, `Receipts` e `Payments` e mais nada. Consulte [Escolher os separadores](/start/tabs/).

## O Manager faz os lançamentos

Cada documento tem um padrão fixo. Alguns exemplos, cada um com um montante de 100 e sem imposto:

**Um pagamento de aluguer a partir da conta bancária**

| Conta | Débito | Crédito |
|---|--:|--:|
| Aluguer | 100.00 | |
| Caixa e equivalentes de caixa | | 100.00 |

**Uma fatura de venda de consultoria**

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a receber | 100.00 | |
| Receita de consultoria | | 100.00 |

**Um recibo desse cliente, a pagar a fatura**

| Conta | Débito | Crédito |
|---|--:|--:|
| Caixa e equivalentes de caixa | 100.00 | |
| Contas a receber | | 100.00 |

Nos documentos, escolheu apenas “que conta bancária”, “que cliente” e “que conta de receita ou de despesa”. O outro lado ficou implícito pelo tipo de documento.

A lista completa está em [O que cada transação lança](/reference/postings/).

## O razão está sempre atualizado

O Manager não armazena os lançamentos do razão. Calcula-os a partir dos seus documentos de cada vez que mostra um valor. Daqui resultam três coisas úteis:

- **Não existe o passo de “lançar”.** Um documento afeta os relatórios no momento em que o guarda.
- **Editar corrige tudo.** Se alterar o montante, a data ou a conta de uma fatura antiga, todos os relatórios refletem a alteração. Não há nada para estornar e voltar a introduzir.
- **Eliminar remove mesmo.** Um documento eliminado não deixa nenhum vestígio nas contas.

Essa liberdade é a razão pela qual o Manager tem também uma [data de bloqueio](/accountants/lock-date/): quando um período está fechado, bloqueia-o para que ninguém o altere por engano.

## Ver os lançamentos por trás de qualquer número

No separador `Summary`, cada saldo é uma ligação. Clique no valor ao lado de `Accounts receivable` e o Manager mostra quem deve o dinheiro. Clique no saldo de um cliente e são apresentadas as faturas e os recibos que o compõem. Clique no valor ao lado de uma conta de despesa e vê todas as transações dessa conta, com as colunas `Debit` e `Credit`.

Quando um número parece errado, é assim que se descobre porquê: clique nele e continue a clicar até chegar ao documento.

## Contas que nunca tem de criar

Algumas contas aparecem por si mesmas quando começa a usar uma funcionalidade:

| Quando adiciona | O Manager adiciona a conta |
|---|---|
| Uma conta bancária ou de caixa | `Cash & cash equivalents` |
| Um cliente | `Accounts receivable` |
| Um fornecedor | `Accounts payable` |
| Um item de inventário | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Um trabalhador | `Employee clearing account` |
| Um ativo fixo | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Um código de imposto | `Tax payable` |

Cada uma é uma única linha do balanço que totaliza muitos saldos mais pequenos. `Accounts receivable` é o total em dívida de todos os clientes; o montante de cada cliente está no separador `Customers`. Os contabilistas chamam-lhes **contas de controlo**. Pode mudar-lhes o nome e pode dividi-las, mas não as pode eliminar enquanto a funcionalidade estiver em uso. Mais informações em [Contas de controlo](/accountants/control-accounts/).

As contas de receita e de despesa são desenhadas por si. Consulte [Plano de contas](/accountants/chart-of-accounts/).

## Quando o Manager não sabe onde colocar algo

Se guardar uma linha sem escolher uma conta, o montante vai para uma conta chamada `Suspense`. Só aparece no separador `Summary` quando contém alguma coisa. Trate-a como uma lista de tarefas: clique no saldo, abra cada transação e escolha a conta certa. Uma contabilidade terminada não tem saldo em `Suspense`. Consulte [A conta Indefinido](/accountants/suspense/).
