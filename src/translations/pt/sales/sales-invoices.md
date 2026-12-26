---
title: "Faturas de venda"
description: "Crie uma fatura, compreenda todas as opções do formulário e interprete os estados das faturas."
sourceHash: "dc61139d94e2"
---
Uma fatura de venda diz a um cliente quanto lhe deve e até quando. Na sua contabilidade faz duas coisas na data de emissão: lança a receita e lança o que o cliente lhe fica a dever.

::: note Pago no momento? Não precisa de uma fatura
Uma fatura destina-se a um cliente que paga mais tarde. Se o cliente pagar no momento da venda, registe antes um recibo e escolha na respetiva linha a sua conta de vendas ou o item: consulte [Uma venda a dinheiro](/banking/receipts-and-payments/#a-cash-sale). A exceção é uma venda com retenção na fonte, que tem de ser uma fatura mesmo que seja paga de imediato.
:::

Ative `Customers` e `Sales Invoices` em `Customize`.

## Criar uma fatura

Abra `Sales Invoices` e clique em `New Sales Invoice`.

### O topo do formulário

| Campo | O que indicar |
|---|---|
| `Issue date` | A data da fatura. A receita conta a partir desta data |
| `Due date` | `Immediate`, `Net` com um número de dias após a data de emissão, ou `By` com uma data fixa |
| `Reference` | O número da fatura. Marque `Automatic reference` e o Manager usa o número seguinte ao mais alto já utilizado. Só são lidos os algarismos das referências existentes, por isso evite prefixos como INV- com a numeração automática: consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | A quem fatura. As condições de pagamento e o endereço de cobrança do cliente são preenchidos |
| `Sales Quote`, `Sales Order` | Ligações opcionais ao orçamento ou à encomenda que deu origem a esta fatura. Aparecem depois de escolher um cliente |
| `Billing address` | Vem do cliente. Pode alterá-lo para esta fatura |
| `Exchange rate` | Só para clientes em moeda estrangeira |
| `Description` | Título opcional para toda a fatura |

### As linhas

| Coluna | O que indicar |
|---|---|
| `Item` | Um item de inventário, um item sem inventário ou um kit. Ao escolher um, são preenchidos a descrição, o preço, a conta e o código de imposto |
| `Account` | A conta de receita da linha. Preenchida se escolheu um item |
| `Description` | Aquilo que cobra |
| `Qty` | Quantidade |
| `Unit price` | Preço de uma unidade |
| `Discount` | Aparece se ativar a coluna de desconto. Uma percentagem ou um valor |
| `Tax Code` | Aparece assim que tiver códigos de imposto |
| `Project`, `Division` | Aparecem se os usar |

Total da linha = `Qty` × `Unit price` − `Discount`. Clique em `Add line` para acrescentar mais.

Um desconto indicado na coluna `Discount` não é lançado numa conta própria. Torna a linha menor, pelo que é lançada menos receita, exatamente como se tivesse escrito um preço mais baixo. Se quer ver os descontos concedidos como um valor nas suas contas, adicione antes uma linha separada: escolha uma conta como “Descontos concedidos”, descreva o desconto e indique-o como valor negativo em `Unit price`.

Não precisa de itens. Num negócio simples, escreva uma descrição, escolha a sua conta de vendas e indique um preço. Os itens poupam escrita quando vende as mesmas coisas repetidamente: consulte [Itens sem inventário](#non-inventory-items) mais abaixo.

### As opções

Por baixo das linhas há uma lista de caixas de seleção. Cada uma ativa uma funcionalidade para esta fatura.

| Opção | O que faz |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Mostra essas colunas |
| `Amounts are tax inclusive` | Os preços que escreveu já incluem imposto. Desmarcada, o imposto é acrescentado ao preço |
| `Rounding` | Arredonda o total da fatura. A diferença vai para `Rounding expense` |
| `Withholding tax` | Para clientes que têm de reter imposto ao pagar-lhe. Consulte [Retenção na fonte](/tax/withholding-tax/) |
| `Early payment discount` | Oferece um desconto se a fatura for paga dentro de um certo número de dias |
| `Late payment fees` | Cobra uma percentagem mensal se for paga com atraso. Consulte [Taxas de atraso e descontos de pagamento antecipado](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Para faturas em moeda estrangeira, imprime também o total na sua moeda |
| `Custom title` | Substitui a palavra “Factura” no topo, por exemplo por “Fatura fiscal” |
| `Custom theme` | Usa outro modelo de apresentação. Consulte [Temas e rodapés](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Deixa esses campos fora da fatura impressa |
| `Show item images`, `Show tax amount column` | Acrescenta-os à fatura impressa |
| `Also acts as delivery note` | Para faturas com itens de inventário: as mercadorias saem do seu inventário com esta fatura. Consulte [As quantidades que o Manager acompanha](/inventory/quantities/) |
| `Footers` | Texto no fundo, como os dados bancários |
| `Closed invoice` | Em faturas já existentes. Oculta a fatura das listas onde se escolhe uma fatura |

Clique em `Create`. Vê a fatura pronta.

::: tip Defina uma só vez
Se marca as mesmas opções em todas as faturas, defina-as como predefinição. Na lista `Sales Invoices` clique em `Form Defaults`, preencha o formulário tal como uma nova fatura deve começar e clique em `Update`. A numeração automática, as condições de pagamento e os rodapés são os casos habituais. Consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).
:::

## Partir de um documento existente

Raramente precisa de escrever uma fatura de raiz.

| Ponto de partida | Como |
|---|---|
| Uma fatura anterior para a mesma coisa | Abra-a e clique em `Clone` |
| Um orçamento, uma encomenda ou uma nota de entrega | Abra o documento, `Copy to` → `New Sales Invoice`. Consulte [Orçamentos e encomendas](/sales/quotes-and-orders/) |
| Uma fatura de compra de mercadorias que revende | Abra-a, `Copy to` → `New Sales Invoice`. As linhas passam com os seus preços de venda. Escolha o cliente |
| Tempo e despesas faturáveis | A partir da coluna `Uninvoiced` no separador `Customers`. Consulte [Tempo e despesas faturáveis](/sales/billable-time/) |

::: tip Atualizar um preço antigo
Uma fatura duplicada ou copiada traz os preços do documento de origem. Se entretanto alterou o preço de um item, limpe o campo `Item` da linha e escolha de novo o mesmo item. O Manager preenche o preço atual do item, juntamente com a descrição, a quantidade e o código de imposto habituais, por isso verifique-os depois. Isto funciona em todos os formulários que têm itens.
:::

## Enviar

No ecrã de visualização da fatura:

- `Print` imprime-a.
- `PDF` descarrega-a.
- `Email` envia-a como anexo em PDF, depois de o [e-mail](/customize/email/) estar configurado.

## O que a fatura faz nas suas contas

Uma fatura de 1,000 mais 10% de imposto:

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a receber (o cliente) | 1,100.00 | |
| Vendas | | 1,000.00 |
| Imposto a pagar | | 100.00 |

Se as linhas tiverem itens de inventário, o custo dessas mercadorias passa de `Inventory on hand` para `Inventory - cost` na mesma data. Consulte [Custeio do inventário](/inventory/costing/).

## Estados

A coluna `Status` diz-lhe em que ponto está cada fatura.

| Estado | Significado |
|---|---|
| `Coming due` | Por pagar, e a data de vencimento ainda não passou |
| `Overdue` | Por pagar, e a data de vencimento já passou |
| `Paid in full` | Não há mais nada a pagar |
| `Overpaid` | Foi recebido na fatura mais do que o total dela |

`Balance due` mostra o que ainda está por pagar. Clique no valor para ver os pagamentos e os créditos aplicados à fatura. `Days to Due Date` e `Days overdue` ajudam a ordenar por urgência.

O lançamento do pagamento é tratado em [Receber dos clientes](/sales/getting-paid/).

## Alterar ou anular uma fatura

- **Um erro, antes de o cliente ter feito alguma coisa com a fatura:** use `Edit` e corrija-a.
- **O cliente já a tem:** deixe a fatura como está e emita uma [nota de crédito](/sales/credit-notes/), para que os seus dados e os do cliente mostrem os mesmos documentos.
- **Criada por engano:** `Edit` e depois `Delete`. Uma fatura com um pagamento associado não pode ser eliminada enquanto o pagamento não for alterado.

Se a fatura tiver data num período bloqueado, consulte [Data de bloqueio](/accountants/lock-date/).

## Itens sem inventário

Se fatura repetidamente os mesmos serviços, crie-os uma vez em `Settings` → `Non-inventory Items`. Cada um tem um nome, uma descrição predefinida, um preço de venda, uma conta de receita e um código de imposto. Ao escolher o item numa linha, todos eles são preenchidos.

Um item sem inventário não tem quantidade em inventário nem custo. Para mercadorias que mantém em inventário, use [itens de inventário](/inventory/basics/).

## Faturas que se repetem

Para um cliente a quem fatura o mesmo valor todos os meses, crie uma fatura de venda recorrente em `Settings` → `Recurring Transactions`, ou abra uma fatura existente e use `Copy to` → `New Recurring Sales Invoice`. Consulte [Transações recorrentes](/customize/recurring-transactions/).

## Relatórios úteis

| Relatório | Mostra |
|---|---|
| `Aged Receivables` | Faturas por pagar, por antiguidade |
| `Sales Invoice Totals by Customer` | A quem vendeu mais num período |
| `Sales Invoice Totals by Item` | O que vendeu mais |
| `Sales Invoice Totals by Custom Field` | Vendas agrupadas por um campo seu, como o vendedor |

Os três relatórios de totais contam apenas faturas de venda. Uma venda lançada como recibo sem fatura não entra neles, por isso os totais podem ser inferiores aos das suas contas de vendas.

`Sales Invoice Totals by Custom Field` pode agrupar por um campo personalizado da fatura, da linha da fatura, do cliente, do item de inventário ou do item sem inventário. Isso responde à maioria das perguntas: vendas por vendedor (um campo da fatura), por país (um campo do cliente), por marca (um campo do item). As vendas em que o campo está vazio ficam fora do relatório. Consulte [Campos personalizados](/customize/custom-fields/).
