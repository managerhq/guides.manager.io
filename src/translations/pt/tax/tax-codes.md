---
title: "Códigos de imposto"
description: "Configure o imposto sobre vendas, o IVA ou o GST. Taxas, impostos compostos, cobrança reversa e a conta em que o imposto se acumula."
sourceHash: "c373a0837853"
---
Se cobra imposto sobre vendas, IVA ou GST, ou se pode recuperar o imposto sobre aquilo que compra, é com códigos de imposto que informa o Manager disso. Um código de imposto é uma taxa com nome que se coloca numa linha de uma transação. O Manager calcula então o imposto e mantém um total corrente do que deve à autoridade tributária.

Se não está registado para nenhum imposto deste tipo, ignore esta secção. Sem códigos de imposto, os campos de imposto não aparecem.

::: tip Verifique primeiro se há uma configuração pronta
Abra `Extensions` na barra superior. Muitos países têm um pacote que cria por si os códigos de imposto corretos e, por vezes, relatórios para a declaração de impostos. Consulte [Extensões](/customize/extensions/).
:::

## Como o imposto funciona na sua contabilidade

O imposto que cobra aos clientes não é receita sua. É cobrado por conta do Estado. O imposto que paga aos fornecedores, se puder recuperá-lo, não é despesa sua. Ambos vão para uma única conta do balanço, `Tax payable`:

- O imposto sobre as vendas aumenta o que deve.
- O imposto sobre as compras diminui-o.
- O saldo é o que tem de pagar à autoridade tributária ou o que esta tem de lhe reembolsar.

## Criar um código de imposto

Vá a `Settings` → `Tax Codes` e clique em `New Tax Code`.

| Campo | O que introduzir |
|---|---|
| `Name` | O que verá ao escolhê-lo, por exemplo “GST 10%” ou “IVA 20% taxa normal” |
| `Label` | Opcional. O que é impresso nos documentos em vez do nome |
| Taxa de imposto | `Zero (0%)`, `Pass-through (100%)` ou `Custom %` |
| `Rate` | Para `Custom %`: a percentagem |
| `Account` | Para onde vai o imposto. Deixe `Tax payable`, a menos que precise de contas separadas |
| `Reverse charged` | Veja mais abaixo |
| `Custom sales invoice title`, `Custom credit note title` | Se as faturas que usam este código tiverem de ter como título “Fatura fiscal”, por exemplo |
| `Inactive` | Oculta um código que já não usa |

### De que códigos preciso?

Crie um para cada tratamento que a sua declaração de impostos pede que seja declarado em separado. Um conjunto típico:

| Código | Taxa | Para |
|---|---|---|
| Taxa normal | A taxa do seu país | A maior parte das vendas e compras |
| Taxa reduzida | Uma taxa mais baixa | Bens e serviços tributados a uma taxa reduzida |
| Taxa zero | `Zero (0%)` | Tributável a 0%, como as exportações. Continua a ser declarado |
| Isento | `Zero (0%)` | Operações isentas, se a sua declaração pedir o respetivo total |

Um código de taxa zero não calcula imposto, mas a transação aparece nos relatórios de impostos. Uma linha sem qualquer código de imposto fica fora dos relatórios de impostos. É essa a diferença entre “tributável a 0%” e “nada tem a ver com imposto”.

## Várias taxas num só código

Em alguns lugares são cobrados dois impostos sobre a mesma venda, como um imposto federal e um estadual. Escolha `Custom %`, depois `Multiple rates`, e adicione uma linha para cada componente, com o seu `Name`, a sua `Rate` e a sua `Account`. As taxas somam-se, e os relatórios mostram cada componente.

Cada componente é calculado isoladamente sobre o valor da linha. Se um imposto for cobrado em cima de outro, introduza a taxa efetiva desse componente.

Se os componentes forem pagos a autoridades diferentes, ou em datas diferentes, dê a cada componente a sua própria conta de passivo. `Summary` mostra então o que deve a cada autoridade, e cada uma é paga com um pagamento para a respetiva conta.

::: example Imposto estadual, do condado e de transportes
Uma venda é tributada em 4% pelo estado, 1.5% pelo condado e 0.75% por um distrito de transportes. Um só código, “Imposto sobre vendas 6.25%”, tem três componentes, lançados em “Imposto estadual sobre vendas a pagar”, “Imposto do condado sobre vendas a pagar” e “Imposto de transportes a pagar”.

As vendas entregues fora do condado não têm o imposto do condado. Para essas, crie um segundo código, “Imposto sobre vendas 4.75%”, apenas com os componentes do estado e dos transportes, lançados nas mesmas duas contas.
:::

Crie um código para cada combinação de componentes que possa aplicar-se. Quando a taxa de um componente mudar, crie novos códigos com a nova taxa e mantenha as mesmas contas.

## Passagem (100%)

Com `Pass-through (100%)`, todo o valor da linha é imposto. Use-o quando paga o imposto isoladamente, sem valor líquido, como o IVA de importação pago à alfândega ou a um transitário.

## Cobrança reversa

Numa cobrança reversa, compra algo sem que lhe seja cobrado imposto e tem de apurar o imposto por conta própria, como se fosse ao mesmo tempo vendedor e comprador. É comum nos serviços comprados ao estrangeiro.

Marque `Reverse charged` num código `Custom %`. O Manager calcula então o imposto e lança-o duas vezes, uma como imposto devido e outra como imposto recuperável. Os dois anulam-se em `Tax payable`, o valor que paga ao fornecedor não se altera, e ambos os valores aparecem nos seus relatórios de impostos.

::: example Software comprado ao estrangeiro por 1,000, com cobrança reversa de 5%
| Conta | Débito | Crédito |
|---|--:|--:|
| Despesas de informática | 1,000.00 | |
| Imposto a pagar | 50.00 | |
| Imposto a pagar | | 50.00 |
| Contas a pagar | | 1,000.00 |

Paga 1,000 ao fornecedor. Os 50 são declarados, para este código, tanto como imposto sobre vendas como imposto sobre compras.
:::

Um código de taxa zero deixaria o mesmo saldo, mas as declarações de impostos costumam pedir ambos os valores. É para isso que serve um código de cobrança reversa.

## Regimes de taxa fixa

Num regime de taxa fixa, cobra aos clientes a taxa normal, mas paga à autoridade tributária uma percentagem mais baixa e não recupera o imposto sobre as compras. A diferença fica para si, como receita.

Configure isto como um código `Multiple rates` com dois componentes:

| Componente | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| O imposto que o cliente vê | Por exemplo “GST” | 10 | A sua conta de imposto |
| A parte com que fica | Deixe vazio | -3 | A mesma conta de imposto |

Ao cliente são cobrados 10%. Só 7% ficam na conta de imposto. Os outros 3% são somados à conta de receita da linha.

::: example Uma venda de 100 com este código
| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a receber | 110.00 | |
| Vendas | | 103.00 |
| Imposto a pagar | | 7.00 |
:::

Ambos os componentes são calculados sobre o valor antes do imposto. Se o seu regime indicar a percentagem como uma parte do total com imposto incluído, converta-a primeiro. Num regime destes, não use um código de imposto nas compras: introduza-as com o imposto incluído no custo.

## Contas de imposto separadas

Por predefinição, todos os códigos são lançados em `Tax payable`. Se precisar de saldos separados, por exemplo para dois impostos diferentes pagos a duas autoridades, crie contas de passivo no seu [plano de contas](/accountants/chart-of-accounts/) e escolha-as em `Account` no código de imposto.

## Fazer com que os códigos de imposto se preencham sozinhos

Raramente vai querer escolher um código de imposto à mão em cada linha.

| Definir o valor predefinido em | Onde | Efeito |
|---|---|---|
| Uma conta | `Settings` → `Chart of Accounts` → a conta → `Autofill` → `Tax Code` | Escolher a conta numa linha preenche o código |
| Um item de inventário ou sem inventário | O item → `Autofill` → `Tax Code` | Escolher o item preenche o código |

## Alterar uma taxa

Quando o governo altera uma taxa, **crie um novo código de imposto** para a nova taxa e marque o antigo como `Inactive`. Não edite a taxa no código existente: isso recalcularia o imposto em todas as transações anteriores que o usaram.

Um código inativo deixa de ser oferecido quando escolhe um código de imposto numa linha. As transações anteriores mantêm-no, e pode desmarcar `Inactive` se o código voltar a ser usado. Um código que já foi usado não pode ser eliminado. Mudar o nome do código antigo, por exemplo para “GST 10% (até 2025)”, torna os relatórios antigos mais fáceis de ler.

## A seguir

- [Imposto nas transações](/tax/tax-on-transactions/): valores com e sem imposto incluído.
- [Relatórios de impostos](/tax/tax-reports/): os valores para a sua declaração e o pagamento do imposto.
