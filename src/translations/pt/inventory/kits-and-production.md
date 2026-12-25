---
title: "Kits e ordens de produção"
description: "Venda vários itens como um único conjunto e transforme materiais em produtos acabados."
sourceHash: "874ed90b192b"
---
Há duas funcionalidades para itens compostos por outros itens. Diferem num ponto: um **kit** nunca está, ele próprio, em inventário, enquanto uma **ordem de produção** cria um novo item que está.

| | Kit de inventário | Ordem de produção |
|---|---|---|
| O que é | Um conjunto vendido numa única linha | Um registo de que algo foi fabricado |
| Tem quantidade própria em inventário | Não | Sim: o item acabado |
| Quando os componentes saem do inventário | No momento da venda | No momento da produção |
| Indicado para | Conjuntos de oferta, pacotes iniciais, conjuntos montados no momento da venda | Fabrico, montagem para inventário, reembalagem |

## Kits de inventário

### Criar um kit

Vá a `Settings` → `Inventory Kits` e clique em `New Inventory Kit`.

| Campo | O que introduzir |
|---|---|
| `Item code`, `Item name` | Como o kit aparece nos documentos |
| `Unit Name` | Opcional |
| `Bill of materials` | Os itens de inventário que compõem um kit e a quantidade de cada um |
| Campos de `Autofill` | Descrição, preço de venda e código de imposto predefinidos |
| `Custom income account` | Se as vendas do kit deverem ir para uma conta diferente de `Inventory - sales` |

### Vender um kit

Escolha o kit em `Item` numa fatura de venda, numa encomenda ou num orçamento. O cliente vê uma linha com um preço.

Nos bastidores, a quantidade de cada componente diminui na sua quantidade por kit multiplicada pelo número de kits vendidos, e o custo de cada componente vai para o custo de vendas.

::: example
Um “Kit inicial de café” contém 1 moinho e 2 sacos de grãos, e vende-se por 90. Vende 3 kits.

- Receita: 270.
- Inventário: menos 3 moinhos, menos 6 sacos de grãos.
- Custo de vendas: 3 × o custo unitário do moinho + 6 × o custo unitário dos grãos.
:::

Não há nenhuma etapa de montagem e não há nada a contar para o kit em si.

## Ordens de produção

Uma ordem de produção diz: “nesta data utilizámos estes materiais e fabricámos esta quantidade daquele item”.

### Configuração

1. Crie itens de inventário para os materiais e para o produto acabado.
2. Ative `Production Orders` em `Customize`.

### Registar a produção

Clique em `New Production Order`.

| Campo | O que introduzir |
|---|---|
| `Date` | Quando a produção foi concluída |
| `Reference` | Opcional |
| `Inventory Location` | Onde aconteceu. Os materiais são retirados desta localização e os produtos acabados são nela colocados |
| `Description` | Opcional |
| `Finished item`, `Qty` | O que fabricou e em que quantidade |
| `Bill of materials` | Cada material e a quantidade **total** utilizada em todo o lote, e não por unidade |
| `Add non-inventory cost into production` | Marque para acrescentar custos que não são materiais. Cada linha tem `Account` e `Amount` |

### O que faz

- A quantidade de cada material diminui.
- A quantidade do item acabado aumenta.
- O custo dos materiais, aos seus custos unitários nessa data, mais quaisquer custos que tenha acrescentado, torna-se o custo dos produtos acabados.

::: example
Fabrica 100 frascos de compota a partir de 40 kg de fruta (custo unitário 2.00), 30 kg de açúcar (custo unitário 1.00) e 100 frascos (custo unitário 0.50). Acrescenta 60 de mão de obra.

| | Qt. | Custo unitário | Custo |
|---|--:|--:|--:|
| Fruta | 40 | 2.00 | 80.00 |
| Açúcar | 30 | 1.00 | 30.00 |
| Frascos | 100 | 0.50 | 50.00 |
| Mão de obra (custo acrescentado) | | | 60.00 |
| **100 frascos de compota** | | | **220.00** |

Cada frasco de compota custa 2.20.
:::

### Acrescentar mão de obra e gastos gerais

`Add non-inventory cost into production` retira um valor de outra conta e coloca-o no custo dos produtos acabados. No exemplo, 60 são creditados na conta que escolher, normalmente a sua conta de despesa com salários, e passam a fazer parte de `Inventory on hand`. Esse custo salarial chega depois à demonstração de resultados como custo de vendas quando a compota é vendida, e não como salários quando foi pago.

### Execute a Correção de Custo de Inventário a seguir

O custo de um item acabado depende dos custos unitários dos seus materiais, e o custo unitário do próprio item acabado é definido por `Inventory Cost Correction`. Execute-a depois de introduzir ordens de produção. Ela trata das cadeias, em que o produto de uma ordem de produção é material de outra. Consulte [Custeio do inventário](/inventory/costing/).

### Reparações e melhorias num item em inventário

Uma ordem de produção também pode acrescentar custo a um item que já possui, sem fabricar mais unidades. Introduza o item como `Finished item` com `Qty` igual a 0. Indique as peças utilizadas em `Bill of materials` e acrescente a mão de obra com `Add non-inventory cost into production`.

As peças saem do inventário. O seu custo e a mão de obra são acrescentados ao valor do item acabado. A quantidade deste mantém-se, por isso o seu custo médio sobe.

::: example
Um vendedor de automóveis mantém cada carro para venda como um item de inventário, e as peças de substituição também como itens de inventário. Antes de vender um carro usado, a oficina monta dois pneus novos retirados do inventário e gasta 80 de mão de obra. A ordem de produção tem o carro como item acabado com quantidade 0, dois pneus na lista de materiais e 80 de custo acrescentado. Os pneus saem do inventário e o custo do carro aumenta no custo dos pneus mais 80. Quando o carro é vendido, esse custo total torna-se custo de vendas.
:::

### O que convém saber

- A produção é registada num único passo. Não existe uma fase separada de “produção em curso”: introduza a ordem de produção quando os produtos estiverem acabados.
- Se os materiais efetivamente utilizados diferirem da receita, introduza o que foi realmente utilizado.
- Para reembalar, por exemplo para dividir uma saca de 25 kg em sacos de 1 kg, use uma ordem de produção: o material é 1 saca e o item acabado são 25 sacos.

## Qual devo usar?

- Mantém os produtos acabados na prateleira e quer saber quantos tem: ordem de produção.
- Só monta o conjunto quando é encomendado: kit.
