---
title: "Orçamentos de vendas e encomendas de vendas"
navTitle: "Orçamentos e encomendas"
description: "Envie um orçamento, transforme-o numa encomenda e depois numa fatura. Para que serve cada documento e o que significa o seu estado."
sourceHash: "a3e31f9e1ec4"
---
Os orçamentos e as encomendas vêm antes da fatura. Nenhum deles afeta as suas contas: indicam intenções, não vendas.

| Documento | Diz | Afeta as contas | Afeta as quantidades em inventário |
|---|---|---|---|
| Orçamento de vendas | “É isto que custaria” | Não | Não |
| Encomenda de vendas | “O cliente aceitou comprar” | Não | Reserva inventário |
| Fatura de venda | “O cliente deve-nos” | Sim | Sim |
| Nota de entrega | “As mercadorias foram entregues” | Não | Sim |

Use apenas os que lhe fazem falta. Muitas empresas passam diretamente à fatura.

## A cadeia

Cada documento pode ser transformado no seguinte com `Copy to` no respetivo ecrã de visualização. O Manager copia o cliente e as linhas e liga o novo documento ao anterior.

1. Crie um orçamento. Envie-o.
2. O cliente aceita: abra o orçamento, `Copy to` → `New Sales Order`.
3. Está na altura de faturar: abra a encomenda, `Copy to` → `New Sales Invoice`.
4. Envia as mercadorias: abra a fatura ou a encomenda, `Copy to` → `New Delivery Note`.

As datas e os números de referência não são copiados, por isso cada documento recebe os seus. Também pode saltar passos: um orçamento pode ser copiado diretamente para uma fatura.

## Orçamentos de vendas

Ative `Sales Quotes`. Clique em `New Sales Quote`.

O formulário é parecido com o de uma fatura, com estas diferenças:

| Campo | Significado |
|---|---|
| `Valid for` … `Days` | Durante quanto tempo a oferta se mantém. Depois disso, o orçamento aparece como expirado |
| `Cancelled` | Marque para assinalar um orçamento que o cliente recusou ou que foi retirado |
| `Hide total amount` | Para orçamentos que listam preços por unidade sem um total geral |

Outras utilizações além de uma simples proposta de preço:

- **Um orçamento para quem ainda não é cliente.** Deixe `Customer` em branco e escreva o nome e o endereço em `Billing address`. São impressos no lugar habitual. Se o orçamento der em negócio, crie o cliente nessa altura. Até lá, o nome não é transportado quando copia o orçamento para uma encomenda ou fatura.
- **Uma escolha entre opções.** Coloque cada opção numa linha própria e marque `Hide total amount`, para que o orçamento não some alternativas das quais o cliente só vai escolher uma.
- **Uma fatura pró-forma, uma proposta ou uma lista de preços.** Marque `Custom title` e escreva o nome que o documento deve ter.
- **Preços atualizados para uma encomenda repetida.** Abra a fatura anterior e use `Copy to` → `New Sales Quote`.

### Estado do orçamento

O Manager determina o estado. Não é definido à mão.

| Estado | Quando |
|---|---|
| `Active` | O orçamento está em aberto e dentro da validade |
| `Accepted` | Foi criada a partir dele uma encomenda de vendas ou uma fatura de venda |
| `Expired` | O prazo de validade passou sem encomenda nem fatura |
| `Cancelled` | Marcou `Cancelled` |

Um orçamento só passa a `Accepted` através da ligação a uma encomenda ou fatura. `Copy to` cria essa ligação. Se escrever a encomenda ou a fatura manualmente, escolha o orçamento no campo `Sales Quote` desse documento.

Os orçamentos `Active` e `Expired` são os que estão à espera de uma decisão. Mantenha a lista fiel à realidade: quando um cliente diz que não, marque `Cancelled` em vez de eliminar o orçamento, para conservar o histórico do que ofereceu.

## Encomendas de vendas

Ative `Sales Orders`. Clique em `New Sales Order`, ou copie a partir de um orçamento.

Uma encomenda de vendas indica que o cliente se comprometeu. É mais útil quando há um intervalo entre a encomenda e a fatura: mercadorias a fabricar ou a comprar, ou entrega por fases.

### Colunas das encomendas

| Coluna | Significado |
|---|---|
| `Order Amount` | O valor da encomenda |
| `Invoice Amount` | O total das faturas ligadas a ela |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ou `Invoiced` |
| `Delivery Status` | Para encomendas com itens de inventário: `Pending` até tudo ter sido faturado ou entregue, depois `Delivered` |

Uma encomenda está concluída quando está `Invoiced` e `Delivered`. Os estados da encomenda não dizem nada sobre o pagamento: esse é acompanhado na fatura.

Marque `Cancelled` numa encomenda que não vai avançar.

### Encomendas e inventário

Uma encomenda de vendas de itens de inventário reserva-os. `Qty reserved` do item sobe e `Qty available` desce, e assim vê que as mercadorias na prateleira já estão prometidas. Quando fatura ou entrega com base na encomenda, a reserva é libertada. Consulte [As quantidades que o Manager acompanha](/inventory/quantities/).

### Faturar parte de uma encomenda

Copie a encomenda para uma fatura e remova ou reduza as linhas que ainda não vai faturar. A encomenda mostra `Partially Invoiced`. Repita mais tarde para o resto. Cada fatura tem de manter a ligação à encomenda: o campo `Sales Order` da fatura.

`Invoice Status` compara valores, não linhas. A encomenda fica `Invoiced` quando as faturas ligadas a ela somam pelo menos o valor de `Order Amount`. Se acabar por faturar menos do que a encomenda indicava, por exemplo depois de uma alteração de preço, a encomenda continua `Partially Invoiced` até a editar para que os valores coincidam. Uma fatura escrita de raiz e não ligada à encomenda não é contada de todo.

### Entregar por fases

Copie a encomenda para uma nota de entrega com o que envia agora. Mais tarde, copie cada nota de entrega para uma fatura, ou fature a encomenda inteira no fim.

## Dicas

- Dê aos orçamentos, às encomendas e às faturas sequências de numeração próprias. Ative `Automatic reference` em `Form Defaults` em cada separador.
- Um orçamento que quer rever: use `Clone`, altere a cópia e marque `Cancelled` no original.
- Os orçamentos e as encomendas podem ser recorrentes. Consulte [Transações recorrentes](/customize/recurring-transactions/).
