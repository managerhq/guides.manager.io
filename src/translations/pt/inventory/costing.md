---
title: "Custeio do inventário"
description: "Como o Manager determina quanto lhe custaram as mercadorias que vendeu. Custo médio, custos unitários e a Correção de Custo de Inventário que tem de executar."
sourceHash: "88594c6d35e8"
---
Quando vende um item, o Manager precisa de saber quanto esse item lhe custou, para poder mostrar o lucro. Se comprou o mesmo item a preços diferentes ao longo do tempo, que preço se aplica?

## Custo médio

O Manager utiliza uma **média ponderada móvel**. Todas as unidades de um item são tratadas como um único conjunto. Cada compra acrescenta a sua quantidade e o seu custo ao conjunto. O custo de uma unidade é o custo total do conjunto dividido pela sua quantidade. Cada venda retira unidades a essa média.

::: example
Compra 10 a 5.00 e depois 10 a 7.00. Tem 20 unidades que custaram 120.00, por isso a média é 6.00. Vende 8: o custo delas é 48.00. Continua a ter 12 unidades a 6.00, que valem 72.00.
:::

Experimente. Compre a preços diferentes, venda e observe a média.

<div data-widget="average-cost"></div>

O que deve notar:

- Uma compra a um novo preço altera a média de tudo o que está em inventário.
- Uma venda não altera a média.
- O preço de venda não tem nada a ver com o custo.

## Onde o Manager guarda o custo: custos unitários

O Manager guarda o custo por unidade de cada item como uma lista datada, em `Settings` → `Inventory Unit Costs`. Cada registo tem `Date`, `Inventory Item` e `Unit cost` na sua moeda base.

Quando vende um item, o elimina do inventário ou o utiliza na produção, o Manager procura o custo unitário do item **na data da transação ou antes dela** e usa o mais recente. Um registo mantém-se em vigor até ser substituído por outro com data posterior.

| Se | Então |
|---|---|
| O item tem um custo unitário na data da venda ou antes dela | Custo da venda = quantidade × esse custo unitário |
| O item não tem nenhum custo unitário | Custo da venda = zero. As quantidades movimentam-se na mesma. O seu lucro fica sobreavaliado até corrigir a situação |

## Correção de Custo de Inventário

Os custos unitários **não** são atualizados automaticamente cada vez que compra. Atualiza-os ao executar `Inventory Cost Correction`.

Esta função percorre, por ordem de data, todas as compras, vendas, eliminações e ordens de produção de cada item, calcula a média móvel em cada momento e compara o resultado com os custos unitários que tem. Depois mostra-lhe o que propõe alterar.

### Executar a correção

1. Vá a `Settings` → `Inventory Unit Costs` e clique em `Inventory Cost Correction`. Ou, no separador `Inventory Items`, clique em `Recalculate` por cima da coluna `Total cost`.
2. O Manager lista, item a item, os custos unitários que iria criar, atualizar ou eliminar.
3. Deixe marcados os que aceita e clique em `Apply Changes`.

Os seus relatórios mudam de imediato: o custo de vendas, o lucro e o valor do inventário passam a usar os novos custos unitários.

### Quando executá-la

- Antes de analisar o lucro de um período: pelo menos uma vez por mês.
- Depois de introduzir ou corrigir compras com data no passado.
- Depois de introduzir ordens de produção.
- No final do ano, antes de bloquear o período.

### Porque não é automática

Uma alteração a uma compra pode mudar o custo de todas as vendas posteriores desse item e de tudo o que foi fabricado a partir dele. Fazê-lo em silêncio, sempre que guarda um documento, faria com que os valores do passado mudassem sem aviso. Ao executá-la por si, mantém o controlo sobre o momento em que os números mudam.

A correção respeita a [data de bloqueio](/accountants/lock-date/): os custos unitários de um período bloqueado não são alterados.

### Também pode definir os custos unitários manualmente

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. É útil para o custeio padrão, ou para dar a um item o seu primeiro custo no dia em que começa.

## O mesmo exemplo com datas

| Data | Documento | Qt. | Valor | Quantidade em estoque | Custo total | Média |
|---|---|--:|--:|--:|--:|--:|
| 1 mar. | Fatura de compra, 10 a 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mar. | Fatura de compra, 10 a 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mar. | Fatura de venda, 8 a 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` cria um custo unitário para o item: 15 de março, 6.00. A venda de 15 de março gera então estes lançamentos:

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a receber | 96.00 | |
| Inventário - Vendas | | 96.00 |
| Inventário - Custo | 48.00 | |
| Inventário Atual | | 48.00 |

Até executar a correção, o item não tem custo unitário e as duas últimas linhas ficam a zero.

## O que entra no custo

| Documento | Efeito no custo |
|---|---|
| Fatura de compra, pagamento ou reembolso de despesa com o item | Acrescenta a `Inventory on hand` o valor da linha, convertido para a moeda base à taxa de câmbio do documento |
| `Freight-in` numa fatura de compra | Acrescenta o transporte, os direitos aduaneiros e custos semelhantes aos itens de inventário dessa fatura, repartidos em proporção do valor de cada linha |
| Uma linha de compra com o item e com `Qty` em branco | Acrescenta o valor ao valor do item sem alterar a quantidade. Consulte [Frete faturado por outra entidade](#freight-billed-by-someone-else) |
| Nota de débito | Retira o valor devolvido |
| Ordem de produção | O custo do item acabado é o dos materiais utilizados mais quaisquer outros custos que acrescente. Consulte [Kits e ordens de produção](/inventory/kits-and-production/) |
| Saldo inicial | Quantidade que lhe pertence × o custo médio que introduzir |

O imposto que pode recuperar não faz parte do custo.

### Exemplo de frete

Uma fatura de compra tem duas linhas: item A por 600 e item B por 400. O transporte é 100. Marque `Freight-in` e adicione uma linha de 100.

- O custo do item A passa a ser 600 + 60 = 660.
- O custo do item B passa a ser 400 + 40 = 440.

### Frete faturado por outra entidade

`Freight-in` só funciona quando o transporte está na mesma fatura de compra que as mercadorias. Muitas vezes não está: uma transportadora, um despachante ou a alfândega faturam-lhe em separado, ou paga-lhes no momento.

Acrescente esses custos aos itens por si. Na fatura de compra ou no pagamento relativo ao frete:

1. Adicione uma linha e escolha o item de inventário a que o custo pertence.
2. Apague o conteúdo do campo `Qty`, para que fique em branco.
3. Introduza o custo como valor e indique na descrição de que se trata.

O valor é acrescentado ao valor do item em `Inventory on hand`. A quantidade não muda, por isso o custo médio do item sobe. Adicione uma linha para cada item que partilha o custo.

::: example
Compra 100 unidades a 4.00 a um fornecedor. Uma transportadora fatura-lhe 20.00 pela entrega. Na fatura da transportadora, adicione uma linha com o item, sem quantidade e com 20.00. O item passa a ter 100 unidades que custaram 420.00: uma média de 4.20.
:::

O mesmo tipo de linha funciona na fatura do próprio fornecedor, em vez de `Freight-in`, quando o custo não deve ser repartido em proporção do valor. Um item pesado e barato pode merecer uma parte maior do transporte do que um item leve e caro. A repartição é decidida por si.

Os dois documentos podem ter datas diferentes. O custo adicional conta a partir da data do documento do frete. Execute `Inventory Cost Correction` a seguir.

## Quando o custo é reconhecido

O custo de vendas é registado na **data da fatura** (ou na data do recibo, numa venda a dinheiro), e não na data de entrega. A receita e o respetivo custo ficam no mesmo período.

## Um saldo inicial também precisa de um custo unitário

Um saldo inicial define a quantidade e o valor com que começa. Não cria um custo unitário. Depois de introduzir os saldos iniciais, execute `Inventory Cost Correction` assim que tiver algumas transações, ou adicione para cada item um custo unitário com a data do seu início, igual ao custo médio inicial do item.

## O campo Método de avaliação

Cada item tem um `Valuation method` com as opções `First in, first out`, `Weighted average cost` e `Manual`. Regista o método que utiliza para o item e pode ser apresentado como coluna. `Inventory Cost Correction` calcula uma média ponderada móvel.

O relatório `Inventory Costing Calculation Worksheet` pode valorizar o seu inventário final numa determinada data, quer pelo método primeiro a entrar, primeiro a sair, quer pelo custo médio ponderado. É um auxiliar de cálculo e não altera as suas contas.

## Para contabilistas

::: accountant
- O sistema é de inventário permanente. As compras são capitalizadas na conta de controlo do inventário; o custo de vendas é reconhecido na data da venda ao custo unitário datado.
- O custo unitário é uma série temporal de dados mestre, e não uma camada ao nível da transação. Alterar ou eliminar um registo de custo unitário recalcula o custo de todas as saídas no respetivo intervalo.
- A correção percorre cada item cronologicamente, mantém a quantidade e o valor acumulados, define o custo unitário de cada dia com saídas como valor ÷ quantidade e funde custos iguais consecutivos. Itera para que as cadeias de ordens de produção convirjam.
- As saídas que levariam a quantidade abaixo de zero são custeadas quando entradas posteriores repõem uma quantidade não negativa.
- No momento do relatório, qualquer item com quantidade própria nula ou negativa e um valor residual vê esse valor transferido para `Negative inventory clearing`. Consulte [Problemas de inventário](/inventory/troubleshooting/).
- `Inventory Value Summary` deve coincidir com as contas de controlo do inventário no balanço.
:::
