---
title: "As quantidades que o Manager acompanha"
navTitle: "Tipos de quantidade"
description: "Quantidade existente, Quantidade em estoque, Qtde a entregar, Qtde a receber, Qty reservada e as restantes. O que cada uma significa, o que a altera e um simulador para experimentar."
sourceHash: "7a78d14c9cc2"
---
A maioria dos sistemas de inventário guarda um número por item: quantos existem. O Manager guarda vários, porque a pergunta “quantos temos?” tem mais de uma resposta honesta.

Suponha que ontem faturou 10 cadeiras a um cliente e que as cadeiras ainda estão no seu armazém à espera da transportadora. Quantas cadeiras tem? Estão lá dez. Nenhuma delas é sua. O Manager mostra os dois factos.

## Duas perguntas

**De quem é?** A propriedade muda com as **faturas**. Uma fatura de compra torna as mercadorias suas. Uma fatura de venda torna-as do cliente. A propriedade é o que interessa às suas contas: o valor do inventário no seu balanço é o valor do que lhe pertence.

**Onde está?** O local muda com os **recibos de mercadorias e as notas de entrega**. Um recibo de mercadorias coloca as mercadorias na sua prateleira. Uma nota de entrega retira-as de lá. Estes documentos não envolvem dinheiro e nunca afetam as suas contas.

A diferença entre as duas perguntas dá origem a mais dois números: mercadorias que lhe pertencem e ainda não chegaram, e mercadorias na sua prateleira que já não são suas.

## As colunas de quantidades

No separador `Inventory Items`, clique em `Edit columns` para as mostrar.

| Coluna | Significado | Como é calculada |
|---|---|---|
| `Qty on hand` | Fisicamente na sua posse | Mercadorias recebidas menos mercadorias entregues |
| `Qty to receive` | Já lhe foi faturado, mas as mercadorias ainda não chegaram | Faturas de compra menos recibos de mercadorias |
| `Qty to deliver` | Já faturou, mas ainda não entregou as mercadorias | Faturas de venda menos notas de entrega |
| `Qty owned` | O que lhe pertence | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Prometido em encomendas de vendas ainda não faturadas nem entregues | Das encomendas de vendas |
| `Qty available` | O que ainda poderia prometer a um novo cliente | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Em ordens de compra ainda não faturadas nem recebidas | Das ordens de compra |
| `Qty to be available` | O que poderá vender quando tudo o que está a caminho tiver chegado | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | O nível de inventário que pretende manter | O ponto de reordenação definido no item |
| `Qty to order` | Quantas unidades comprar para voltar ao nível desejado | `Qty desired` − `Qty to be available`, quando o resultado é superior a zero |

A que deve fixar:

**Quantidade em estoque = Quantidade existente + Qtde a receber − Qtde a entregar**

## Experimente

Registe documentos para um item e observe os números.

O exemplo começa com os quatro documentos e as quatro quantidades mais importantes. Clique numa fatura de compra, num recibo de mercadorias, numa fatura de venda e numa nota de entrega e, depois, experimente-os fora de ordem: entregue antes de faturar, ou fature antes de as mercadorias chegarem.

Quando isso estiver claro, use o botão “+ Adicionar” no topo do exemplo para acrescentar faturas que movimentam as mercadorias num só passo, depois as encomendas e, por fim, a reordenação.

<div data-widget="inventory-qty"></div>

## O que cada documento altera

`q` é a quantidade na linha. Um traço significa que não há alteração.

| Documento | Em estoque | Existente | A receber | A entregar | Reservada | Em pedido |
|---|---|---|---|---|---|---|
| Ordem de compra | – | – | – | – | – | +q |
| Fatura de compra | +q | – | +q | – | – | −q se estiver ligada à ordem |
| Fatura de compra com `Also acts as goods receipt` | +q | +q | – | – | – | −q se estiver ligada |
| Recibo de mercadorias | – | +q | −q | – | – | −q se estiver ligado e ainda não faturado |
| Nota de débito (devolução ao fornecedor) | −q | – | −q | – | – | – |
| Nota de débito com `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Encomenda de vendas | – | – | – | – | +q | – |
| Fatura de venda | −q | – | – | +q | −q se estiver ligada à encomenda | – |
| Fatura de venda com `Also acts as delivery note` | −q | −q | – | – | −q se estiver ligada | – |
| Nota de entrega | – | −q | – | −q | −q se estiver ligada e ainda não faturada | – |
| Nota de crédito (devolução do cliente) | +q | – | – | −q | – | – |
| Nota de crédito com `Also acts as delivery note` | +q | +q | – | – | – | – |
| Recibo com o item numa linha (venda a dinheiro) | −q | −q | – | – | – | – |
| Pagamento ou reembolso de despesa com o item (compra a dinheiro) | +q | +q | – | – | – | – |
| Eliminação de inventário | −q | −q | – | – | – | – |
| Transferência de inventário | – | −q numa localização, +q noutra | – | – | – | – |
| Ordem de produção | Item acabado +, materiais − | O mesmo | – | – | – | – |

As vendas a dinheiro e as compras a dinheiro movimentam as mercadorias de imediato: não existe uma fase “a entregar” quando o cliente sai com as mercadorias.

### Como as encomendas são libertadas

Uma linha de encomenda deixa de contar como reservada, ou como em pedido, assim que é faturada **ou** entregue, o que acontecer primeiro. A partir daí, a quantidade é acompanhada em `Qty to deliver` ou em `Qty to receive`, ou simplesmente desaparece.

Para que isto funcione, a fatura ou a nota de entrega tem de estar ligada à encomenda. Fica ligada quando a cria com `Copy to` a partir da encomenda, ou quando escolhe a encomenda no respetivo formulário.

## A caixa de seleção que decide tudo

Numa fatura de venda: `Also acts as delivery note`.
Numa fatura de compra: `Also acts as goods receipt`.

| | Caixa marcada | Caixa não marcada |
|---|---|---|
| Fatura de venda | As mercadorias saem de `Qty on hand` agora | As mercadorias continuam na sua posse e aparecem em `Qty to deliver` até introduzir uma nota de entrega |
| Fatura de compra | As mercadorias são acrescentadas a `Qty on hand` agora | As mercadorias aparecem em `Qty to receive` até introduzir um recibo de mercadorias |

Trata-se de uma escolha em cada documento, e não de uma definição da empresa ou do item. O Manager não verifica se os separadores `Delivery Notes` ou `Goods Receipts` estão ativados.

::: warning O erro de inventário mais comum
Se nunca marcar a caixa e nunca introduzir notas de entrega nem recibos de mercadorias, o valor de `Qty on hand` fica onde começou, enquanto os de `Qty to deliver` e de `Qty to receive` crescem sem limite. O valor de `Qty owned` continua correto.

Decida como trabalha e depois defina-o em `Form Defaults`:

- **As mercadorias movimentam-se com a fatura:** marque as duas caixas em `Form Defaults` das faturas de venda e das faturas de compra.
- **As mercadorias movimentam-se em separado:** deixe as caixas por marcar e use os separadores `Delivery Notes` e `Goods Receipts`.
:::

## Exemplo prático

Vende cadeiras. Não tem nada em inventário.

| Passo | Documento | Existente | A receber | A entregar | Em estoque | Reservada | Em pedido |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Ordem de compra de 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Fatura de compra de 20, ligada à ordem | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Recibo de mercadorias de 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Encomenda de vendas de 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Fatura de venda de 8, ligada à encomenda | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Nota de entrega de 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Depois do passo 4, o valor de `Qty available` é 12: vinte na prateleira, oito prometidas. Depois do passo 5 continua a ser 12: vinte na prateleira, oito pertencentes a um cliente.

## Ver o detalhe

Cada quantidade é uma ligação.

| Clique em | Para ver |
|---|---|
| `Qty on hand` | A quantidade em cada localização de inventário e, depois, as transações |
| `Qty owned` | Todas as transações do item, com um total acumulado |
| `Qty to deliver` | Que clientes estão à espera |
| `Qty to receive` | Que fornecedores ainda têm de entregar |
| `Qty reserved` | As encomendas de vendas |
| `Qty on order` | As ordens de compra |

## Reordenação

Marque `Reorder point` num item e introduza o valor de `Qty desired`. Adicione a coluna `Qty to order` à lista. Ordene por ela e fica com uma lista de compras que já tem em conta as mercadorias a caminho e as mercadorias já prometidas.

## Uma Quantidade existente negativa

O Manager permite que o valor de `Qty on hand` desça abaixo de zero e mostra-o a vermelho. Significa que saiu mais do que entrou, de acordo com o que introduziu. Causas habituais: um recibo de mercadorias que não foi introduzido, uma compra introduzida depois da venda, ou uma fatura de compra sem `Also acts as goods receipt`. Consulte [Problemas de inventário](/inventory/troubleshooting/).
