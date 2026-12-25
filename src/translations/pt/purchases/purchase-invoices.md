---
title: "Facturas de compra"
description: "Introduza as facturas que os fornecedores lhe enviam, para que a despesa conte na data certa e saiba quanto deve."
---
Uma factura de compra é uma conta de um fornecedor que vai pagar mais tarde. Não é criada por si: quem a cria é o fornecedor. É introduzida no Manager para que a sua contabilidade mostre a despesa e a dívida.

Ative `Suppliers` e `Purchase Invoices` em `Customize`.

## Introduzir uma factura de compra

Abra `Purchase Invoices` e clique em `New Purchase Invoice`.

| Campo | O que introduzir |
|---|---|
| `Issue date` | A data impressa na factura do fornecedor |
| `Due date` | `Immediate`, `Net` com um número de dias, ou `By` com uma data |
| `Reference` | O número da factura do fornecedor |
| `Supplier` | De quem é a factura |
| `Purchase Quote`, `Purchase Order` | Ligações opcionais |
| `Description` | Opcional |

As linhas:

| Coluna | O que introduzir |
|---|---|
| `Item` | Um item de inventário ou um item sem inventário, se os usa. Os itens sem inventário servem também para compras: atribua a um deles uma conta de compra e um preço em `Settings` → `Non-inventory Items`, para algo que compra regularmente, e basta escolhê-lo para a linha ficar preenchida |
| `Account` | O que foi comprado: uma conta de despesa, ou um ativo como `Fixed assets, at cost` |
| `Description` | Detalhe opcional |
| `Qty`, `Unit price` | Quantidade e preço de cada unidade |
| `Discount` | Se a coluna de desconto estiver ativa |
| `Tax Code` | O imposto da linha, se o pode deduzir |
| `Project`, `Division` | Se os usa |

Opções abaixo das linhas:

| Opção | O que faz |
|---|---|
| `Amounts are tax inclusive` | Os preços que introduziu incluem imposto |
| `Freight-in` | Acrescenta o transporte e custos semelhantes ao custo dos itens de inventário da factura. Consulte [Custeio do inventário](/inventory/costing/). Se o transporte for facturado por alguém que não é o fornecedor das mercadorias, consulte [Frete facturado por outra entidade](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Se tem de reter imposto ao pagar a este fornecedor |
| `Also acts as goods receipt` | Para itens de inventário: as mercadorias chegaram com esta factura. Consulte [As quantidades que o Manager acompanha](/inventory/quantities/) |
| `Closed invoice` | Oculta a factura das listas onde se escolhe uma factura |

Clique em `Create`.

::: warning Os números do fornecedor ou os seus, não ambos
`Reference` pode conter o número da factura do fornecedor, ou pode marcar `Automatic reference` e deixar o Manager numerar as facturas. A numeração automática parte do número mais alto já usado e soma um, por isso basta um único número de factura de fornecedor, como 884213, para que o número automático seguinte seja 884214. Escolha um método e mantenha-o.
:::

Para uma factura parecida com outra que já introduziu, abra a factura anterior e clique em `Clone`. Se emitiu uma ordem de compra, abra-a e use `Copy to` → `New Purchase Invoice`. Consulte [Requisições de compra, ordens de compra e recibos de mercadorias](/purchases/purchase-orders/).

::: tip Anexe o original
Depois de guardar, anexe uma digitalização ou uma fotografia da factura do fornecedor a partir da página de visualização. Vai conseguir sempre encontrá-la, e o seu contabilista pode vê-la sem ter de a pedir.
:::

## O que faz às suas contas

Uma factura de 500 de reparações mais 10% de imposto:

| Conta | Débito | Crédito |
|---|--:|--:|
| Reparações e manutenção | 500.00 | |
| Imposto a pagar | 50.00 | |
| Contas a pagar (o fornecedor) | | 550.00 |

O imposto que pagou reduz o que deve à autoridade tributária, e é por isso que é um débito em `Tax payable`.

Se uma linha tem um item de inventário, o valor vai para `Inventory on hand` em vez de ir para uma despesa. Torna-se despesa quando as mercadorias são vendidas.

## O que escolher como conta

| A factura refere-se a | Conta |
|---|---|
| Um custo corrente: renda, eletricidade, telefone, reparações | A conta de despesa |
| Mercadorias para revenda que controla como inventário | Escolha o item de inventário na linha |
| Equipamento, veículos, mobiliário | `Fixed assets, at cost` e, em seguida, o ativo. Crie primeiro o ativo no separador `Fixed Assets` |
| Algo que vai cobrar a um cliente | `Billable expenses` e, em seguida, o cliente. Consulte [Tempo e despesas faturáveis](/sales/billable-time/) |
| Um custo que cobre meses futuros, como um seguro anual | Uma conta de ativo “Despesas antecipadas”, reconhecida mês a mês com um [movimento do diário](/accountants/journal-entries/) |

## Status

Os mesmos das facturas de venda, vistos do seu lado:

| Status | Significado |
|---|---|
| `Coming due` | Por pagar, ainda não vencida |
| `Overdue` | Por pagar, com a data de vencimento ultrapassada |
| `Paid in full` | Nada mais a pagar |
| `Overpaid` | Pagou mais do que o total da factura |

O pagamento é tratado em [Pagar a fornecedores](/purchases/paying-suppliers/).

### Uma factura que mostra pagamento em excesso

`Overpaid` numa factura significa que lhe foi imputado mais do que o seu total. Clique no `Balance due` da factura para ver todas as transações que lhe foram aplicadas. A causa costuma ser uma destas:

| Causa | Correção |
|---|---|
| O pagamento foi introduzido com o valor errado | Edite o pagamento |
| O pagamento foi aplicado à factura errada | Edite o pagamento e escolha a factura certa |
| Pagou realmente a mais | Edite o pagamento e divida-o em duas linhas: uma pelo total da factura, com a factura escolhida, e outra pelo excedente, com `Invoice` deixado em `Automatic`. O excedente vai para as outras facturas por pagar do fornecedor, começando pela data de vencimento mais antiga, ou fica à espera como crédito para a próxima |
| Chegou uma nota de débito depois de a factura estar paga | Obtenha a devolução do dinheiro e registe o recibo associado à factura, ou edite a nota de débito e limpe o campo `Purchase Invoice`, para que o crédito fique guardado para a próxima factura |

Diga ao fornecedor o que prefere: a devolução do dinheiro, ou o crédito mantido na sua conta.

## Quando o seu total difere do total do fornecedor por um cêntimo

O Manager calcula o desconto e o imposto linha a linha e arredonda cada linha. Alguns fornecedores somam primeiro as linhas e só depois aplicam o desconto ou o imposto, uma única vez. Os dois métodos podem diferir em um ou dois cêntimos.

::: example
Duas linhas de 11.55 e 24.59 com um desconto de 3%.

- Linha a linha: 11.20 + 23.85 = **35.05**
- Sobre o total: 36.14 × 0.97 = 35.0558, arredondado para **35.06**
:::

A sua factura tem de coincidir com a do fornecedor, caso contrário o extrato dele e o seu saldo em `Accounts payable` nunca vão bater certo. Não use um desconto em percentagem neste caso. Em vez disso:

- introduza os preços já com desconto em `Unit price` e acrescente o cêntimo em falta a um deles, ou
- mude a coluna `Discount` para `Exact amount` e introduza descontos cuja soma dê o valor do fornecedor.

Não importa qual das linhas fica com o cêntimo.

Se a diferença vem do imposto, marque `Amounts are tax inclusive` e introduza os preços com imposto incluído que constam da factura do fornecedor.

## Facturas que se repetem

Rendas, assinaturas e locações podem ser configuradas como facturas de compra recorrentes em `Settings` → `Recurring Transactions`. Consulte [Transações recorrentes](/customize/recurring-transactions/).

## Introduzir muitas facturas rapidamente

`Batch Create`, no separador `Purchase Invoices`, permite colar linhas de uma folha de cálculo. Consulte [Listas e ferramentas em massa](/customize/lists-and-bulk-tools/).
