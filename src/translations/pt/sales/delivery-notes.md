---
title: "Notas de entrega"
description: "Lance a saída de mercadorias das suas instalações separadamente da faturação."
sourceHash: "e7ca13e9f2eb"
---
Uma nota de entrega lista as mercadorias entregues a um cliente. Tem quantidades e não tem preços. Acompanha as mercadorias, e o cliente assina-a.

No Manager, uma nota de entrega altera apenas as quantidades em inventário. Nunca mexe nas suas contas.

## Preciso de notas de entrega?

| A sua situação | Usar notas de entrega? |
|---|---|
| Vende serviços | Não |
| As mercadorias saem quando fatura, ou quase ao mesmo tempo | Não. Marque antes `Also acts as delivery note` nas suas faturas |
| Envia antes ou depois de faturar e precisa de saber o que ainda falta entregar | Sim |
| Tem vários armazéns e precisa de indicar de qual saíram as mercadorias | Sim |

::: warning Se vende itens de inventário, escolha uma das duas opções
No Manager, uma fatura de itens de inventário não retira, por si só, as mercadorias da sua prateleira. Indica que deve mercadorias ao cliente (`Qty to deliver`). As mercadorias saem de `Qty on hand` quando lança uma nota de entrega, ou quando a fatura tem `Also acts as delivery note` marcado.

Se não fizer nem uma coisa nem outra, `Qty on hand` nunca desce. Se não quer notas de entrega, marque `Also acts as delivery note` em `Form Defaults` das faturas de venda, para que fique ativo em todas as novas faturas.
:::

## Criar uma nota de entrega

Ative `Delivery Notes`. O caminho habitual é a partir da fatura ou da encomenda de vendas: abra-a e use `Copy to` → `New Delivery Note`.

| Campo | O que indicar |
|---|---|
| `Delivery date` | Quando as mercadorias saíram |
| `Reference` | O número da nota de entrega |
| `From` | A localização de inventário de onde as mercadorias saíram |
| `To` | O cliente |
| `Order number`, `Invoice number` | Ligações à encomenda de vendas e à fatura de venda |
| `Delivery address` | Da ficha do cliente |
| Linhas | `Item`, `Description`, `Qty` |

O que convém saber sobre o formulário:

- `Delivery address` só é preenchido se o cliente tiver um valor em `Delivery address` na ficha dele. O Manager não recorre ao endereço de cobrança, por isso escreva o endereço se o campo estiver vazio.
- Uma nota de entrega retira mercadorias de uma única localização de inventário. Mercadorias que saem de duas localizações precisam de duas notas de entrega.
- É a ligação à encomenda de vendas que permite ao Manager libertar o valor de `Qty reserved` da encomenda e determinar o respetivo `Status`. `Copy to` preenche as ligações por si. Se escrever uma nota de entrega de raiz, escolha a encomenda e a fatura manualmente.
- `Custom title` muda o nome do documento, por exemplo para “Lista de embalagem”.
- Mercadorias devolvidas pelo cliente: lance uma nota de entrega com `Qty` negativa para acompanhar a [nota de crédito](/sales/credit-notes/), a não ser que a nota de crédito tenha `Also acts as delivery note` marcado.

## O que faz

Para cada item de inventário da nota:

- `Qty on hand` desce.
- `Qty to deliver` desce, se as mercadorias já tiverem sido faturadas ao cliente.
- `Qty to invoice` sobe, se não tiverem sido. Volta a descer quando as faturar.

`Qty owned` não se altera: a propriedade passa para o cliente com a fatura, e não com a entrega. Isto é explicado com um exemplo interativo em [As quantidades que o Manager acompanha](/inventory/quantities/).

## Ver o que ainda falta entregar

- Separador `Customers`, coluna `Qty to deliver`: clique num número para ver os itens.
- Separador `Inventory Items`, coluna `Qty to deliver`: clique num número para ver os clientes.
- Separador `Sales Orders`, coluna `Qty reserved`: mercadorias em encomendas que não foram faturadas nem entregues.

## Ver o que ainda falta faturar

As mercadorias que entregou antes de faturar são fáceis de esquecer. O Manager mantém-nas à vista:

- Separador `Customers`, coluna `Qty to invoice`: clique num número para ver os itens.
- Separador `Inventory Items`, coluna `Qty to invoice`: clique num número para ver os clientes.
