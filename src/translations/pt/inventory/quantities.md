---
title: "As quantidades que o Manager acompanha"
navTitle: "Tipos de quantidade"
description: "Quantidade existente, Quantidade em estoque, Qtde a entregar, Qnt a facturar, Qtde a receber, Qty reservada e as restantes. O que cada uma significa, o que a altera e um simulador para experimentar."
sourceHash: "41f0388ef16c"
---
A maioria dos sistemas de inventário guarda um número por item: quantos existem. O Manager guarda vários, porque a pergunta “quantos temos?” tem mais de uma resposta honesta.

Suponha que ontem faturou 10 cadeiras a um cliente e que as cadeiras ainda estão no seu armazém à espera da transportadora. Quantas cadeiras tem? Estão lá dez. Nenhuma delas é sua. O Manager mostra os dois factos.

## Duas perguntas

**De quem é?** A propriedade muda com as **faturas**. Uma fatura de compra torna as mercadorias suas. Uma fatura de venda torna-as do cliente. A propriedade é o que interessa às suas contas: o valor do inventário no seu balanço é o valor do que lhe pertence.

**Onde está?** O local muda com os **recibos de mercadorias e as notas de entrega**. Um recibo de mercadorias coloca as mercadorias na sua prateleira. Uma nota de entrega retira-as de lá. Estes documentos não envolvem dinheiro e nunca afetam as suas contas.

A diferença entre as duas perguntas dá origem a mais dois números: mercadorias que lhe pertencem e ainda não chegaram, e mercadorias na sua prateleira que já não são suas.

A diferença também pode ser no sentido contrário, quando as mercadorias se movimentam antes da fatura: mercadorias na sua prateleira que ainda não são suas, e mercadorias que já saíram mas continuam a ser suas. Daí resultam mais dois.

## As colunas de quantidades

No separador `Inventory Items`, clique em `Edit columns` para as mostrar.

| Coluna | Significado | Como é calculada |
|---|---|---|
| `Qty on hand` | Fisicamente na sua posse | Mercadorias recebidas menos mercadorias entregues |
| `Qty to receive` | Já lhe foi faturado, mas as mercadorias ainda não chegaram | Faturas de compra menos recibos de mercadorias |
| `Qty awaiting invoice` | As mercadorias já chegaram, mas o fornecedor ainda não lhas faturou | Recibos de mercadorias menos faturas de compra |
| `Qty to deliver` | Já faturou, mas ainda não entregou as mercadorias | Faturas de venda menos notas de entrega |
| `Qty to invoice` | Já entregou as mercadorias, mas ainda não faturou | Notas de entrega menos faturas de venda |
| `Qty owned` | O que lhe pertence | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Prometido em encomendas de vendas ainda não faturadas nem entregues | Das encomendas de vendas |
| `Qty available` | O que ainda poderia prometer a um novo cliente | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Em ordens de compra ainda não faturadas nem recebidas | Das ordens de compra |
| `Qty to be available` | O que poderá vender quando tudo o que está a caminho tiver chegado | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | O nível de inventário que pretende manter | O ponto de reordenação definido no item |
| `Qty to order` | Quantas unidades comprar para voltar ao nível desejado | `Qty desired` − `Qty to be available`, quando o resultado é superior a zero |

`Qty to deliver` e `Qty to invoice` são os dois lados de um mesmo saldo, mantido para cada cliente: faturas de venda menos notas de entrega. Quando faturou a um cliente mais do que entregou, a diferença é `Qty to deliver`. Quando entregou mais do que faturou, é `Qty to invoice`. Um cliente nunca tem as duas para o mesmo item.

`Qty to receive` e `Qty awaiting invoice` funcionam da mesma forma para cada fornecedor.

Como o saldo é mantido para cada cliente e para cada fornecedor, um não anula o outro. Se deve 10 cadeiras a um cliente e entregou 4 cadeiras a outro sem faturar, o item mostra 10 em `Qty to deliver` e 4 em `Qty to invoice`.

A que deve fixar, quando a fatura vem sempre primeiro:

**Quantidade em estoque = Quantidade existente + Qtde a receber − Qtde a entregar**

A versão completa, para quando as mercadorias também se movimentam antes da fatura:

**Quantidade em estoque = Quantidade existente + Qtde a receber − Qtde a aguardar fatura − Qtde a entregar + Qnt a facturar**

## Experimente

Registe documentos para um item e observe os números.

O exemplo começa com os quatro documentos e as quatro quantidades mais importantes. Clique numa fatura de compra, num recibo de mercadorias, numa fatura de venda e numa nota de entrega e, depois, experimente-os fora de ordem: entregue antes de faturar, ou receba mercadorias antes de o fornecedor lhas faturar. `Qty to invoice` e `Qty awaiting invoice` aparecem no exemplo na primeira vez em que precisar delas.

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

### Quando as mercadorias se movimentam antes da fatura

A tabela acima parte do princípio de que a fatura vem primeiro. Quando as mercadorias se movimentam primeiro, altera-se a outra quantidade do par:

| Documento | O que se altera |
|---|---|
| Nota de entrega de mercadorias ainda não faturadas | `Qty to invoice` +q, e `Qty to deliver` não se altera |
| Fatura de venda de mercadorias já entregues | `Qty to invoice` −q, e `Qty to deliver` não se altera |
| Recibo de mercadorias de mercadorias ainda não faturadas | `Qty awaiting invoice` +q, e `Qty to receive` não se altera |
| Fatura de compra de mercadorias já recebidas | `Qty awaiting invoice` −q, e `Qty to receive` não se altera |

As quantidades em estoque e existente alteram-se como na tabela acima.

O Manager faz corresponder faturas e movimentos por cliente e item, ou por fornecedor e item, e não documento a documento. A fatura de venda não tem de indicar a nota de entrega, e nenhuma das duas tem de estar ligada a uma encomenda de vendas.

Um documento pode fazer um pouco de cada coisa. Se faturou a um cliente 6 cadeiras que ainda estão consigo e entrega 10, `Qty to deliver` desce 6 e `Qty to invoice` sobe 4.

### Como as encomendas são libertadas

Uma linha de encomenda deixa de contar como reservada, ou como em pedido, assim que é faturada **ou** entregue, o que acontecer primeiro. A partir daí, a quantidade é acompanhada para o cliente ou para o fornecedor, e não para a encomenda, ou simplesmente desaparece:

| O que aconteceu primeiro | Para onde vai a quantidade |
|---|---|
| Fatura de venda | `Qty to deliver`, até entregar |
| Nota de entrega | `Qty to invoice`, até faturar |
| Fatura de compra | `Qty to receive`, até as mercadorias chegarem |
| Recibo de mercadorias | `Qty awaiting invoice`, até o fornecedor lhe faturar |

É por isso que qualquer um dos dois basta para dar a encomenda por concluída. Seja qual for a metade que ainda falta, há uma quantidade que continua a lembrá-lo dela.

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

A mesma venda com as mercadorias a saírem primeiro. Os passos 1 a 4 são como acima.

| Passo | Documento | Existente | A entregar | A facturar | Em estoque | Reservada |
|---|---|--:|--:|--:|--:|--:|
| 4 | Encomenda de vendas de 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Nota de entrega de 8, ligada à encomenda | 12 | 0 | 8 | 20 | 0 |
| 6 | Fatura de venda de 8 | 12 | 0 | 0 | 12 | 0 |

Depois do passo 5, as cadeiras já saíram, a encomenda já não reserva nada e continuam a pertencer-lhe 20: as oito em `Qty to invoice` são suas até as faturar.

## Ver o detalhe

Cada quantidade é uma ligação.

| Clique em | Para ver |
|---|---|
| `Qty on hand` | A quantidade em cada localização de inventário e, depois, as transações |
| `Qty owned` | Todas as transações do item, com um total acumulado |
| `Qty to deliver` | Que clientes estão à espera |
| `Qty to invoice` | Que clientes têm mercadorias que ainda não faturou |
| `Qty to receive` | Que fornecedores ainda têm de entregar |
| `Qty awaiting invoice` | Que fornecedores ainda têm de lhe faturar |
| `Qty reserved` | As encomendas de vendas |
| `Qty on order` | As ordens de compra |

## Reordenação

Marque `Reorder point` num item e introduza o valor de `Qty desired`. Adicione a coluna `Qty to order` à lista. Ordene por ela e fica com uma lista de compras que já tem em conta as mercadorias a caminho e as mercadorias já prometidas.

## Porque funciona assim

Há três escolhas na forma como o Manager conta cujas razões vale a pena conhecer.

### Uma encomenda só precisa de um dos dois

Pode parecer que uma encomenda deveria ficar em aberto até estar faturada e também entregue. O Manager liberta-a depois do primeiro dos dois, por estas razões:

- **Nem todos usam os dois documentos.** Se marcar `Also acts as delivery note`, ou se não acompanhar de todo as entregas, uma regra que esperasse pelos dois deixaria todas as encomendas em aberto para sempre.
- **Só um documento tem de estar ligado à encomenda.** A segunda metade é encontrada por cliente e item, pelo que é contada mesmo que ninguém tenha escolhido a encomenda nela.
- **Nada se perde.** A metade que ainda falta não é esquecida, é transferida: para `Qty to deliver` ou `Qty to invoice` numa venda, para `Qty to receive` ou `Qty awaiting invoice` numa compra. Esses valores mantêm-se até o segundo documento ser introduzido.

Assim, uma encomenda responde a uma pergunta: há nela alguma coisa sobre a qual ainda ninguém agiu? O que ainda deve a um cliente, ou o que um cliente ainda lhe deve, é uma pergunta sobre o cliente, e é aí que o Manager lhe responde.

### As faturas e as entregas são correspondidas por item, e não uma a uma

Dez cadeiras do mesmo tipo são intermutáveis. Se entregou 10 a um cliente em três viagens e as fatura de uma só vez no fim do mês, não importa que linha da fatura cobre que viagem: 10 entregues e 10 faturadas não deixam nada pendente.

É por isso que uma fatura de venda não tem de indicar as suas notas de entrega, e que faturar em conjunto muitas entregas pequenas funciona sem passos adicionais.

### Cada cliente e cada fornecedor é contado em separado

As mercadorias que deve a um cliente não ficam cobertas pelas mercadorias que entregou a outro. Se os dois valores fossem somados, 10 cadeiras ainda devidas a um cliente e 10 entregues sem fatura a outro apareceriam como nada por fazer, quando há duas coisas por fazer. O mesmo se aplica aos fornecedores.

## Uma Quantidade existente negativa

O Manager permite que o valor de `Qty on hand` desça abaixo de zero e mostra-o a vermelho. Significa que saiu mais do que entrou, de acordo com o que introduziu. Causas habituais: um recibo de mercadorias que não foi introduzido, uma compra introduzida depois da venda, ou uma fatura de compra sem `Also acts as goods receipt`. Consulte [Problemas de inventário](/inventory/troubleshooting/).
