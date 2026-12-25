---
title: "Localizações, transferências e eliminações"
description: "Acompanhe o inventário em mais de um local, mova-o entre locais e registe o inventário perdido, danificado ou consumido."
sourceHash: "83c1ffe0bb75"
---
## Localizações de inventário

Se guarda mercadorias em mais de um local, como um armazém e uma loja, dois armazéns ou um furgão, o Manager pode acompanhar a quantidade existente em cada um.

### Configurar as localizações

Vá a `Settings` → `Inventory Locations`. Existe sempre uma localização incorporada, a predefinida, cujo nome pode alterar. Clique em `New Inventory Location` para adicionar outras. Cada uma tem `Name` e, opcionalmente, `Code`.

Quando adiciona as suas primeiras localizações, tudo o que já possui está na localização predefinida. Conte o que está em cada local e depois mova-o com [transferências de inventário](#inventory-transfers).

Quando deixar de usar uma localização, edite-a e marque `Inactive`. Ela desaparece das listas e o seu histórico mantém-se.

### Utilizá-las

Quando tem mais de uma localização, os documentos que movimentam fisicamente as mercadorias perguntam onde:

| Documento | Campo |
|---|---|
| Recibo de mercadorias | `To` |
| Nota de entrega | `From` |
| Fatura de venda com `Also acts as delivery note` | `Inventory Location` |
| Fatura de compra com `Also acts as goods receipt` | `Inventory Location` |
| Recibo, pagamento ou reembolso de despesa com um item de inventário | `Inventory Location` |
| Eliminação de inventário, ordem de produção | `Inventory Location` |

Se deixar o campo em branco, é usada a localização predefinida.

### Ver as quantidades por localização

- Clique no valor de `Qty on hand` de um item no separador `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

As localizações aplicam-se apenas a `Qty on hand`. A propriedade e o custo são acompanhados para o item como um todo: o custo médio é o mesmo onde quer que o item esteja.

## Transferências de inventário

Uma transferência move mercadorias de uma localização para outra. Não altera a quantidade que lhe pertence nem o seu valor, e não afeta as suas contas.

Ative `Inventory Transfers` em `Customize`. Clique em `New Inventory Transfer`.

| Campo | O que introduzir |
|---|---|
| `Date` | Quando as mercadorias foram movidas |
| `Reference` | Opcional |
| `From` | A localização de onde saíram |
| `To` | A localização para onde foram |
| Linhas | `Item`, `Qty` |

O valor de `Qty on hand` diminui numa localização e aumenta na outra. O total não se altera.

Uma transferência move o que lá estiver fisicamente, quer ainda lhe pertença, quer já o tenha faturado a um cliente.

## Eliminações de inventário

Uma eliminação retira mercadorias que deixaram de existir por um motivo que não é uma venda:

- mercadorias danificadas, fora de prazo ou roubadas,
- uma falta detetada numa contagem de inventário,
- mercadorias consumidas pela própria empresa ou oferecidas como amostras.

Ative `Inventory Write-offs`. Clique em `New Write-off`.

| Campo | O que introduzir |
|---|---|
| `Date` | Quando a perda aconteceu ou foi detetada |
| `Reference` | Opcional |
| `Inventory Location` | Onde estavam as mercadorias |
| `Description` | O motivo |
| Linhas | `Inventory Item`, `Qty` |
| `Account` | A conta de despesa que recebe o custo. Mantenha a predefinida para as perdas correntes |
| `Tax Code` | Se as suas regras fiscais exigirem imposto sobre as mercadorias retiradas para uso próprio |
| `Project`, `Division` | Se os utilizar |

### O que faz

Os valores de `Qty on hand` e de `Qty owned` diminuem. O custo dos itens, ao seu custo unitário nessa data, sai de `Inventory on hand`.

Eliminação de 3 unidades com um custo unitário de 6.00:

| Conta | Débito | Crédito |
|---|--:|--:|
| Eliminações de Inventario | 18.00 | |
| Inventário Atual | | 18.00 |

### Escolher uma conta diferente

| Situação | Conta |
|---|---|
| Amostras oferecidas | Uma conta de despesa de marketing |
| Mercadorias consumidas no escritório | A conta de despesa correspondente |
| Mercadorias transformadas em equipamento da empresa | `Fixed assets, at cost` e depois o ativo |
| Mercadorias retiradas pelo proprietário | `Capital Accounts` → o proprietário, como saques |

## Inventário que encontra: dar entrada

Por vezes tem mais do que os seus registos indicam: uma contagem encontra unidades a mais, um fornecedor entregou mais do que faturou, ou mercadorias que tinha eliminado voltam a aparecer. Não existe um separador para dar entrada destas quantidades. Use um movimento do diário.

1. `Journal Entries` → `New Journal Entry`.
2. Marque `Column` → `Item` e `Column` → `Qty`.
3. Na primeira linha, escolha o item de inventário. A conta passa a ser `Inventory on hand`. Introduza em `Qty` a quantidade encontrada e, em `Debit`, o valor dessas unidades.
4. Na segunda linha, credite o mesmo valor na conta que usa para os ajustes de inventário. A conta para onde vão as suas eliminações é a escolha habitual, para que os ganhos e as perdas das contagens se compensem num só lugar.

O Manager não calcula o valor por si. A escolha é sua:

| Situação | Valor a usar |
|---|---|
| Unidades a mais encontradas numa contagem | Quantidade × o `Average cost` atual do item. A média mantém-se |
| Mercadorias eliminadas anteriormente que voltaram a aparecer | O valor da eliminação original, para que seja anulada com exatidão |
| Um item que não é comprado há muito tempo | Quantidade × um preço atual de fornecedor, se as suas regras contabilísticas o permitirem |

Dar entrada de 2 candeeiros a um custo médio de 196.06:

| Conta | Débito | Crédito |
|---|--:|--:|
| Inventário Atual (Candeeiro de mesa, Qt. 2) | 392.12 | |
| Eliminações de Inventario | | 392.12 |

Um único movimento do diário pode dar entrada de vários itens: adicione uma linha a débito para cada um e uma linha a crédito pelo total.

## Contagens de inventário

Conte o seu inventário regularmente: pelo menos no final do ano.

1. Adicione a coluna `Qty on hand` à lista de `Inventory Items` e clique em `Copy to clipboard` para a colar numa folha de cálculo que sirva de folha de contagem.
2. Conte.
3. Para cada item em que a contagem seja **inferior** ao valor do Manager, introduza uma eliminação pela diferença.
4. Para cada item em que a contagem seja **superior**, descubra primeiro o motivo. Normalmente, uma compra ou um recibo de mercadorias não foi introduzido, ou uma venda foi introduzida duas vezes. Corrija isso. Se não encontrar nenhuma causa, dê entrada do excedente. Consulte [Inventário que encontra: dar entrada](#stock-you-find-writing-on).
5. Execute `Inventory Cost Correction`.

Para introduzir muitas linhas de eliminação de uma só vez, use `Batch Create`. Consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).
