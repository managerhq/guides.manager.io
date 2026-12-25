---
title: "Contas incorporadas"
description: "Referência: todas as contas que o Manager cria por si próprio, onde ficam, o que as faz aparecer e para que servem."
sourceHash: "1efad2ad0ded"
---
O Manager acrescenta contas ao seu [plano de contas](/accountants/chart-of-accounts/) à medida que começa a utilizar as funcionalidades. Pode mudar-lhes o nome, atribuir-lhes um código e movê-las para outro grupo. Não pode eliminá-las enquanto a funcionalidade que precisa delas estiver em uso. Desaparecem quando deixa de estar.

## Balanço: ativos

| Conta | Aparece quando | Contém |
|---|---|---|
| `Cash & cash equivalents` | Adiciona uma conta bancária ou de caixa | O total de todas as contas bancárias e de caixa |
| `Accounts receivable` | Adiciona um cliente | O que os clientes lhe devem |
| `Inventory on hand` | Adiciona um item de inventário | O custo das mercadorias que lhe pertencem |
| `Negative inventory clearing` | Adiciona um item de inventário | O custo associado a itens cuja quantidade que lhe pertence é zero ou negativa. Normalmente vazia |
| `Fixed assets, at cost` | Adiciona um ativo fixo | O que pagou pelos ativos fixos |
| `Fixed assets, accumulated depreciation` | Adiciona um ativo fixo | A depreciação lançada até à data (um valor negativo) |
| `Intangible assets, at cost` | Adiciona um ativo intangível | O que pagou pelos ativos intangíveis |
| `Intangible assets, accumulated amortization` | Adiciona um ativo intangível | A amortização lançada até à data |
| `Investments` | Adiciona um investimento | Os investimentos ao valor de mercado |
| `Special Accounts` | Adiciona uma conta especial | O total das contas especiais na conta de controlo predefinida |
| `Billable time` | Regista tempo faturável | O trabalho feito e ainda não faturado |
| `Billable expenses` | Ativa as despesas faturáveis | Os custos a refaturar aos clientes |
| `Withholding tax receivable` | Ativa esta opção em `Settings` → `Withholding tax` | O imposto retido pelos clientes, a aguardar os comprovativos |
| `Withholding tax` | Regista um recibo de imposto retido na fonte | O imposto retido já comprovado, que pode deduzir |

## Balanço: passivos

| Conta | Aparece quando | Contém |
|---|---|---|
| `Accounts payable` | Adiciona um fornecedor | O que deve aos fornecedores |
| `Tax payable` | Adiciona um código de imposto com uma taxa, na conta predefinida | O imposto cobrado menos o imposto pago: o que deve à autoridade tributária |
| `Employee clearing account` | Adiciona um trabalhador | O que deve aos trabalhadores, ou o que eles lhe devem |
| `Expense claims` | Adiciona um pagador de reembolsos de despesa | O que deve às pessoas que pagaram custos da empresa |
| `Withholding tax payable` | Ativa esta opção em `Settings` → `Withholding tax` | O imposto que reteve aos fornecedores e deve à autoridade tributária |
| `Interdivisional loan` | Adiciona uma divisão | O que as divisões devem umas às outras. O saldo é zero para a empresa no seu todo |

## Balanço: capital próprio

| Conta | Aparece quando | Contém |
|---|---|---|
| `Retained earnings` | Sempre | Todos os lucros e prejuízos até à data, mais as contrapartidas dos saldos iniciais e os lançamentos diretos |
| `Capital Accounts` | Adiciona uma conta de capital | As participações dos proprietários |
| `Inter Account Transfers` | Adiciona uma conta bancária ou de caixa | Uma conta de compensação para transferências registadas como pagamentos e recibos separados. Deve estar a zero |
| `Suspense` | Sempre, mas só é mostrada quando tem saldo | Os valores que o Manager não conseguiu classificar. Deve estar a zero |

## Demonstração de resultados: receitas

| Conta | Aparece quando | Contém |
|---|---|---|
| `Inventory - sales` | Adiciona um item de inventário | As vendas de itens de inventário |
| `Billable time - invoiced` | Regista tempo faturável | O tempo faturado |
| `Billable time - movement` | Regista tempo faturável | O tempo registado menos o tempo faturado ou anulado |
| `Billable expenses - invoiced` | Ativa as despesas faturáveis | As despesas refaturadas |
| `Late payment fees` | Regista uma taxa de pagamento atrasado | As taxas cobradas aos clientes |
| `Investment gains (losses)` | Adiciona um investimento | A variação do valor de mercado dos investimentos |

## Demonstração de resultados: despesas

| Conta | Aparece quando | Contém |
|---|---|---|
| `Inventory - cost` | Adiciona um item de inventário | O custo dos itens de inventário vendidos |
| Eliminações de Inventario | Regista uma eliminação de inventário | O custo das mercadorias eliminadas |
| `Billable expenses - cost` | Ativa as despesas faturáveis | O custo das despesas refaturadas |
| `Fixed assets - depreciation` | Adiciona um ativo fixo | A depreciação do período |
| `Fixed assets - loss on disposal` | Aliena um ativo fixo | O valor registado dos ativos alienados, menos o produto da venda |
| `Intangible assets - amortization` | Adiciona um ativo intangível | A amortização do período |
| `Intangible assets - loss on disposal` | Aliena um ativo intangível | O valor registado dos ativos intangíveis alienados, menos o produto da venda |
| `Foreign exchange gains (losses)` | Adiciona uma moeda estrangeira | Os ganhos e as perdas cambiais, realizados e não realizados |
| `Rounding expense` | Utiliza `Rounding` numa fatura de venda | As diferenças de arredondamento |

## Contas de controlo e as suas versões personalizadas

Muitas das contas de balanço acima são contas de controlo: uma única linha que totaliza um razão auxiliar. Pode criar mais contas de cada tipo em `Settings` → `Control Accounts` e atribuir-lhes registos. Quando nada utilizar a conta predefinida, ela desaparece. Consulte [Contas de controlo](/accountants/control-accounts/).

## Contas criadas por si

Tudo o resto: as suas contas de vendas de serviços, todas as despesas correntes, empréstimos, capital social, acréscimos e diferimentos. Consulte [Plano de contas](/accountants/chart-of-accounts/).
