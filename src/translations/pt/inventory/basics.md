---
title: "Noções básicas de inventário"
description: "O que é um item de inventário, como criá-lo e o que acontece quando o compra e o vende."
sourceHash: "8b1343ea0c40"
---
Um item de inventário é algo físico que compra ou fabrica, guarda e vende. O Manager acompanha duas coisas a seu respeito: **quantas unidades** tem e **quanto lhe custaram**.

Use itens de inventário quando precisar de conhecer as quantidades ou o lucro de cada produto. Se vende apenas serviços, ou se compra mercadorias e as consome de imediato, não precisa deles. Para serviços e taxas que fatura repetidamente, use itens sem inventário: consulte [Faturas de venda](/sales/sales-invoices/).

## A ideia num parágrafo

Comprar mercadorias não é uma despesa. É trocar dinheiro por mercadorias, e estas ficam no seu balanço em `Inventory on hand`. Quando vende um item, acontecem duas coisas: o preço de venda é receita (`Inventory - sales`) e o custo desse item passa de `Inventory on hand` para uma despesa (`Inventory - cost`). A diferença é o seu lucro bruto na venda.

## Criar um item

Ative `Inventory Items` em `Customize`. Abra o separador e clique em `New Inventory Item`.

| Campo | O que faz |
|---|---|
| `Item code` | Opcional. Um código de artigo ou SKU. É apresentado como “código - nome”. Não use números de série: cada unidade passaria a ser um item separado |
| `Item name` | O nome do item nos documentos |
| `Unit Name` | Opcional: unidade, caixa, kg, metro. É impressa a seguir às quantidades. Um item tem uma única unidade, por isso compre-o, venda-o e conte-o nessa unidade |
| `Valuation method` | Uma etiqueta que regista o método que utiliza. Consulte [Custeio do inventário](/inventory/costing/) para saber como o Manager calcula o custo |
| `Division` | Se utilizar divisões |
| `Control account` | Se tiver criado contas de controlo personalizadas para o inventário |
| `Reorder point` | Marque para definir `Qty desired`: o nível que pretende manter. O Manager indica-lhe então quantas unidades encomendar |
| `Custom income account` | Marque para enviar as vendas deste item para uma conta diferente de `Inventory - sales` |
| `Custom expense account` | Marque para enviar o respetivo custo de vendas para uma conta diferente de `Inventory - cost` |
| `Autofill` → `Line description` | Texto colocado na linha quando o item é escolhido |
| `Autofill` → `Purchases` → `Unit price` | O seu preço de compra habitual |
| `Autofill` → `Sales` → `Unit price` | O seu preço de venda habitual |
| `Autofill` → `Tax Code` | O código de imposto colocado na linha |
| `Hide item name on printed documents` | Imprime apenas o código |
| `Inactive` | Oculta um item que já não vende |

Alterar mais tarde os preços ou o texto de preenchimento automático de um item afeta apenas os novos documentos. Os documentos que já introduziu mantêm os seus valores.

Um item novo não tem quantidade. Para as mercadorias que já possui, introduza um saldo inicial: consulte [Saldos iniciais](/accountants/starting-balances/).

Quando adiciona o seu primeiro item, aparecem quatro contas no seu plano de contas:

| Conta | Tipo | Contém |
|---|---|---|
| `Inventory on hand` | Ativo | O custo das mercadorias que lhe pertencem |
| `Inventory - sales` | Receita | As vendas de itens de inventário |
| `Inventory - cost` | Despesa | O custo dos itens que vendeu |
| `Negative inventory clearing` | Ativo | Normalmente vazia. Consulte [Problemas de inventário](/inventory/troubleshooting/) |

## Comprar mercadorias

Escolha o item na linha de uma fatura de compra (ou de um pagamento, se pagar no momento). Introduza a quantidade e o preço que pagou.

Uma compra de 10 unidades a 5.00:

| Conta | Débito | Crédito |
|---|--:|--:|
| Inventário Atual | 50.00 | |
| Contas a pagar | | 50.00 |

Ainda não há despesa.

## Vender mercadorias

Escolha o item na linha de uma fatura de venda (ou de um recibo, numa venda a dinheiro). Introduza a quantidade e o preço de venda.

Uma venda de 4 unidades a 12.00, que custaram 5.00 cada:

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a receber | 48.00 | |
| Inventário - Vendas | | 48.00 |
| Inventário - Custo | 20.00 | |
| Inventário Atual | | 20.00 |

Lucro bruto: 28.00. Nunca tem de escrever o segundo par de linhas. O Manager acrescenta-as, usando o custo unitário do item na data da venda.

::: warning Duas coisas que tem de fazer para que isto funcione
**1. Diga ao Manager quando as mercadorias chegam e saem fisicamente.** Uma fatura altera quem é o dono das mercadorias. Não as coloca nem as retira da sua prateleira, a menos que marque `Also acts as goods receipt` (faturas de compra) ou `Also acts as delivery note` (faturas de venda), ou que introduza recibos de mercadorias e notas de entrega em separado. Consulte [As quantidades que o Manager acompanha](/inventory/quantities/).

**2. Mantenha os custos unitários atualizados.** O custo de uma venda provém do custo unitário do item, e os custos unitários são atualizados quando executa `Inventory Cost Correction`. Se um item não tiver custo unitário, as suas vendas são registadas com custo zero. Consulte [Custeio do inventário](/inventory/costing/).
:::

## Devoluções e trocas

As mercadorias devolvidas por um cliente a quem emitiu uma fatura são registadas com uma [nota de crédito](/sales/credit-notes/). As mercadorias que devolve a um fornecedor que lhe emitiu uma fatura são registadas com uma [nota de débito](/purchases/debit-notes/).

Quando não existe fatura, porque as mercadorias foram pagas no momento, pode registar uma troca num único documento. Dê a cada item a sua própria linha e introduza uma quantidade **negativa** para o item que é devolvido.

| Quem | Documento | Quantidade positiva | Quantidade negativa |
|---|---|---|---|
| Um cliente troca um item | Recibo | O item que o cliente leva | O item que o cliente devolve |
| Troca um item com um fornecedor | Pagamento | O item que recebe | O item que devolve |

No item devolvido, use o mesmo preço e o mesmo código de imposto da venda ou da compra original. O total é a diferença de preço. Um total negativo significa que o dinheiro segue no sentido contrário: num recibo, está a reembolsar o cliente.

::: example
Um cliente que pagou 195 em dinheiro por um candeeiro devolve-o e leva, em vez dele, um kit de candeeiro com o preço de 87. Introduza um recibo com duas linhas: kit de candeeiro, quantidade 1, preço 87, e candeeiro, quantidade −1, preço 195. O total é −108, o valor que devolve ao cliente. Os candeeiros aumentam uma unidade e os kits de candeeiro diminuem uma unidade.
:::

Use um recibo para um cliente e um pagamento para um fornecedor, e não o contrário. Um recibo trata as suas linhas como vendas, por isso o item devolvido anula a receita e o custo de vendas. Um pagamento trata as suas linhas como compras, por isso o item devolvido sai de `Inventory on hand` pelo preço que introduzir.

## Ler o separador Itens de Inventário

A lista começa com estas colunas:

| Coluna | Significado |
|---|---|
| `Item name` | |
| `Qty owned` | Quantas unidades lhe pertencem |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Quanto lhe custaram as mercadorias que lhe pertencem. O total desta coluna é o seu `Inventory on hand` |

Existem muitas outras colunas de quantidades. Adicione-as com `Edit columns`. Estão todas explicadas em [As quantidades que o Manager acompanha](/inventory/quantities/).

Clique em qualquer valor para ver as transações que lhe deram origem.

## Uma configuração simples que funciona

Para uma pequena loja ou um comerciante que não precisa de notas de entrega nem de recibos de mercadorias:

1. Ative `Inventory Items`, `Suppliers`, `Purchase Invoices` e, se vender a crédito, `Customers` e `Sales Invoices`.
2. Em `Form Defaults` das faturas de compra, marque `Also acts as goods receipt`. Em `Form Defaults` das faturas de venda, marque `Also acts as delivery note`.
3. Crie os seus itens com os preços de venda.
4. Introduza as compras e as vendas à medida que acontecem.
5. Uma vez por mês, ou antes de analisar o lucro, execute `Inventory Cost Correction`.
6. Conte o seu inventário de vez em quando e elimine a diferença. Consulte [Localizações, transferências e eliminações](/inventory/locations-and-write-offs/).

## Relatórios

| Relatório | Mostra |
|---|---|
| `Inventory Value Summary` | Para cada item, num período: valor inicial, compras, produção, ajustes, custo de vendas, valor final |
| `Inventory Quantity Summary` | O mesmo em unidades |
| `Inventory Profit Margin` | Vendas, custo de vendas, lucro e margem de cada item |
| `Inventory Price List` | Os seus preços de venda |
| `Inventory Quantity by Location` | A quantidade existente em cada localização |
