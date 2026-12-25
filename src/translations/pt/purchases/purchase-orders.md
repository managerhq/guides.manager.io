---
title: "Requisições de compra, ordens de compra e recibos de mercadorias"
description: "Peça preços aos fornecedores, faça encomendas e registe a chegada das mercadorias separadamente da fatura."
navTitle: "Ordens de compra e recibos de mercadorias"
sourceHash: "a1ae255f2e3c"
---
Estes três documentos giram em torno da fatura de compra. Nenhum deles afeta as suas contas.

| Documento | O que diz | Afeta as contas | Afeta as quantidades de inventário |
|---|---|---|---|
| Requisição de compra | “Quanto custaria isto?” ou “Foi isto que o fornecedor propôs” | Não | Não |
| Ordem de compra | “Encomendamos isto” | Não | `Qty on order` |
| Fatura de compra | “Devemos ao fornecedor” | Sim | Sim |
| Recibo de mercadorias | “As mercadorias chegaram” | Não | Sim |

Use apenas o que lhe faz falta. Uma empresa que compra ao balcão não precisa de nenhum deles.

## A cadeia

Cada documento pode ser copiado para o seguinte com `Copy to`:

1. Requisição de compra → `New Purchase Order`
2. Ordem de compra → `New Goods Receipt`, quando as mercadorias chegam
3. Ordem de compra → `New Purchase Invoice`, quando a fatura chega

O novo documento fica ligado àquele de onde veio.

`Copy to` também passa das vendas para as compras. Se só compra as mercadorias depois de um cliente as ter encomendado, abra o orçamento de vendas, a encomenda de vendas ou a fatura de venda e use `Copy to` → `New Purchase Order`. As linhas são copiadas e só tem de escolher o fornecedor. Quando as linhas vêm de vários fornecedores, copie uma vez para cada um e elimine as linhas que não se aplicam.

## Requisições de compra

Ative `Purchase Quotes`. Use-as para registar propostas de fornecedores, ou para enviar um pedido.

Marque `Request for quotation` para gerar um documento que enumera o que pretende, sem preços, para enviar aos fornecedores.

Quando o fornecedor responder, pode editar o pedido, desmarcar `Request for quotation` e preencher os preços dele, ou deixar o pedido como está e introduzir a proposta dele como uma segunda requisição de compra. A segunda forma mantém o registo de ambos.

| Status | Quando |
|---|---|
| `Active` | Em aberto |
| `Accepted` | Foi criada uma ordem de compra ou uma fatura de compra a partir dela |
| `Cancelled` | Marcou `Cancelled` |

## Ordens de compra

Ative `Purchase Orders`. Clique em `New Purchase Order`, introduza o fornecedor e as linhas e envie-a ao fornecedor com `Email`, `PDF` ou `Print`.

| Coluna | Significado |
|---|---|
| `Order Amount` | O valor da ordem de compra |
| `Invoice Amount` | O total das faturas de compra ligadas a ela |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ou `Invoiced` |
| `Qty on order` | Para itens de inventário: o que ainda falta chegar |
| `Delivery Status` | `Pending` enquanto `Qty on order` não for zero, depois `Delivered` |

Uma ordem de compra de itens de inventário aumenta `Qty on order` desses itens, o que lhe mostra que há mercadoria a caminho antes de voltar a encomendar por engano.

As linhas de uma ordem de compra podem ter um `Project`. O separador [Projetos](/accountants/divisions-and-projects/) mostra as ordens de compra não faturadas como custos comprometidos.

Marque `Cancelled` numa ordem de compra que não vai ser satisfeita.

## Recibos de mercadorias

Um recibo de mercadorias regista que as mercadorias chegaram fisicamente. Tem quantidades e não tem preços.

### Preciso de recibos de mercadorias?

| A sua situação | Usar recibos de mercadorias? |
|---|---|
| Não tem inventário | Não |
| As mercadorias e a fatura chegam juntas, ou quase | Não. Marque `Also acts as goods receipt` nas faturas de compra |
| As mercadorias chegam antes ou depois da fatura, e precisa de saber o que ainda não chegou | Sim |
| Tem várias localizações e precisa de registar para onde foram as mercadorias | Sim |

::: warning Se compra itens de inventário, escolha uma das duas opções
Uma fatura de compra de itens de inventário torna as mercadorias suas no Manager, mas não as coloca na sua prateleira. Ficam à espera em `Qty to receive` até ser introduzido um recibo de mercadorias, ou até a fatura ter `Also acts as goods receipt` marcado.

Se não quer usar recibos de mercadorias, marque `Also acts as goods receipt` em `Form Defaults` para as faturas de compra.
:::

### Criar um recibo de mercadorias

Ative `Goods Receipts`. Copie a partir da ordem de compra ou da fatura, ou clique em `New Goods Receipt`.

| Campo | O que introduzir |
|---|---|
| `Date` | Quando as mercadorias chegaram |
| `Reference` | O seu número, ou o número da guia de entrega do fornecedor |
| `From` | O fornecedor |
| `To` | A localização de inventário onde as mercadorias deram entrada |
| Ligações à ordem e à fatura | A ordem de compra e a fatura de compra |
| Linhas | `Item`, `Qty` |

Aumenta `Qty on hand` e reduz `Qty to receive`. Consulte [As quantidades que o Manager acompanha](/inventory/quantities/).

## Entregas incompletas

O fornecedor envia 80 das 100 unidades encomendadas.

1. Recibo de mercadorias de 80. `Qty on hand` aumenta 80.
2. Se ele faturar as 100, `Qty to receive` mostra 20 até chegar o restante.
3. Se ele faturar apenas 80, a ordem de compra mostra `Partially Invoiced` e `Qty on order` mostra 20.
