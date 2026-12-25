---
title: "Problemas de inventário e como resolvê-los"
navTitle: "Problemas de inventário"
description: "Quantidades negativas, custo de vendas a zero, um saldo em Limpeza de inventário negativo e quantidades que nunca diminuem."
sourceHash: "2d39c5898243"
---
A maioria dos problemas de inventário tem uma de três causas: documentos introduzidos pela ordem errada, a caixa de seleção “também serve como”, ou custos unitários desatualizados. Esta página enumera os sintomas e a solução para cada um.

## A Quantidade existente nunca diminui (ou nunca aumenta)

**Sintoma.** Vende há meses e o valor de `Qty on hand` não se altera. O de `Qty to deliver` é elevado.

**Causa.** As suas faturas de venda não têm `Also acts as delivery note` marcado e não está a introduzir notas de entrega. A versão do lado das compras: o valor de `Qty to receive` é elevado porque as faturas de compra não têm `Also acts as goods receipt` marcado.

**Solução.**

1. Para o futuro, marque a caixa em `Form Defaults` nos separadores `Sales Invoices` e `Purchase Invoices`.
2. Para as faturas existentes, use `Batch Update` nesses separadores para marcar a caixa em todas de uma só vez. Consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).

Consulte [As quantidades que o Manager acompanha](/inventory/quantities/).

## O custo de vendas é zero, ou o lucro parece demasiado alto

**Sintoma.** `Inventory - cost` está a zero ou é muito baixo. `Inventory Profit Margin` mostra uma margem próxima de 100%.

**Causa.** Os itens não têm custo unitário, ou os custos unitários estão desatualizados.

**Solução.** Execute `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction` e depois `Apply Changes`. Consulte [Custeio do inventário](/inventory/costing/).

## A Quantidade em estoque ou a Quantidade existente é negativa

**Sintoma.** Uma quantidade está abaixo de zero e aparece a vermelho.

**Causa.** De acordo com os seus registos, vendeu ou entregou mais do que alguma vez comprou ou recebeu. O Manager permite que isto aconteça porque, na vida real, a venda é muitas vezes introduzida antes da compra. Motivos habituais:

| Motivo | Solução |
|---|---|
| A compra ainda não foi introduzida | Introduza-a |
| A compra tem data posterior à venda | Corrija a data |
| A compra foi introduzida noutro item | Edite a compra e escolha o item certo |
| Uma venda foi introduzida duas vezes | Apague o duplicado |
| Havia mercadorias antes de começar a usar o Manager | Introduza um saldo inicial para o item |
| As unidades não coincidem: comprado em caixas, vendido à unidade | Use sempre a mesma unidade, ou converta com uma ordem de produção |

Clique na quantidade para ver as transações por ordem de data e descobrir onde ficou negativa pela primeira vez.

::: note Vendas a dinheiro de mercadorias que ainda não tem
Um recibo retira sempre as mercadorias da prateleira de imediato. Se receber o pagamento de algo que está esgotado, o item fica negativo e nada aparece em `Qty to deliver` para lhe lembrar que o cliente continua à espera. Mantenha a sua própria nota do que está em dívida. Ou registe a venda como uma fatura de venda sem `Also acts as delivery note` e um recibo associado a essa fatura: as mercadorias aparecem então em `Qty to deliver` até as entregar.
:::

## Um saldo em Limpeza de inventário negativo

**Sintoma.** Uma conta chamada `Negative inventory clearing` apresenta um saldo no separador `Summary`.

**O que é.** Quando a quantidade que lhe pertence de um item é zero ou negativa, não há nada na prateleira que `Inventory on hand` possa valorizar. Qualquer valor de custo ainda associado ao item é apresentado em `Negative inventory clearing`, para que `Inventory on hand` mostre sempre apenas o valor das mercadorias que realmente lhe pertencem.

Um saldo nessa conta significa: estes itens têm uma quantidade igual ou inferior a zero e os seus custos ainda não foram regularizados.

**Solução.**

1. Clique no saldo. O Manager lista os itens em causa.
2. Trate da causa: normalmente uma compra em falta ou tardia, como na tabela acima.
3. Clique em `Recalculate` para executar `Inventory Cost Correction`.

Quando o item voltar a ter quantidade em inventário e os seus custos forem recalculados, o saldo desaparece por si.

Se restar um pequeno valor de um item que já não mantém em inventário, a mesma página tem um botão `New Journal Entry`. Ele prepara um movimento que transfere os saldos selecionados para `Inventory - cost`.

## O Custo total no separador Itens de Inventário não coincide com o balanço

**Verifique.**

- `Negative inventory clearing`: os valores que lá estão não estão em `Inventory on hand`.
- Contas de controlo personalizadas: os itens atribuídos a outra conta de controlo estão numa linha diferente do balanço.
- Datas: o separador mostra a posição de hoje; o seu balanço pode ser de outra data.

`Reports` → `Inventory Value Summary` reconcilia o valor inicial, os movimentos e o valor final de cada item.

## O custo médio de um item parece errado

Clique no `Total cost` ou na `Qty owned` do item para listar todas as transações com o respetivo valor.

| O que vê | Significado |
|---|---|
| Uma compra com quantidade e sem valor, ou com valor e sem quantidade | Uma linha introduzida incorretamente. Edite o documento |
| Uma compra em moeda estrangeira com um valor estranho | A taxa de câmbio dessa fatura está errada |
| Uma fatura de compra com preços que incluem imposto e sem código de imposto | O imposto foi incluído no custo |
| Vendas custeadas a custos unitários muito diferentes em datas próximas | Os custos unitários foram introduzidos manualmente, ou há uma correção em atraso. Execute `Inventory Cost Correction` |

## Alterei uma compra antiga e nada aconteceu ao custo de vendas

Os custos unitários só são atualizados quando executa `Inventory Cost Correction`. Execute-a.

Se o período estiver bloqueado, os custos unitários desse período não serão alterados. Consulte [Data de bloqueio](/accountants/lock-date/).

## Não consigo apagar um item de inventário

O item é usado em pelo menos um documento. O Manager lista esses documentos. Em vez disso, marque `Inactive` no item: ele desaparece das listas e o seu histórico mantém-se.
