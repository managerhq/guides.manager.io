---
title: "Contas de controlo"
description: "As linhas do balanço que totalizam os seus clientes, fornecedores, contas bancárias e outros razões auxiliares, e como dividi-las."
sourceHash: "9ddcd3f29660"
---
Uma conta de controlo é uma linha do balanço que representa muitos saldos individuais.

::: owner
A conta `Accounts receivable` do seu balanço diz que os clientes lhe devem 12,400 no total. Não diz quem. O separador `Customers` diz: cada cliente tem o seu próprio saldo, e os saldos somam 12,400. A linha do balanço é a conta de controlo. A lista de clientes que está por trás dela chama-se razão auxiliar.
:::

## As contas de controlo que o Manager cria

| Razão auxiliar (separador) | Conta de controlo predefinida | Onde fica |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Ativos |
| `Customers` | `Accounts receivable` | Ativos |
| `Suppliers` | `Accounts payable` | Passivos |
| `Inventory Items` | `Inventory on hand` | Ativos |
| `Fixed Assets` | `Fixed assets, at cost` e `Fixed assets, accumulated depreciation` | Ativos |
| `Intangible Assets` | `Intangible assets, at cost` e `Intangible assets, accumulated amortization` | Ativos |
| `Investments` | `Investments` | Ativos |
| `Employees` | `Employee clearing account` | Passivos |
| `Capital Accounts` | `Capital Accounts` | Capital próprio |
| `Special Accounts` | `Special Accounts` | Ativos |

Cada uma aparece quando adiciona o primeiro registo no respetivo separador.

## Utilizar uma conta de controlo numa transação

Quando escolhe uma conta de controlo numa linha, o Manager pergunta a que subconta se refere:

- A conta `Accounts receivable` pede o campo `Customer` e, opcionalmente, o campo `Invoice`.
- A conta `Accounts payable` pede o campo `Supplier` e, opcionalmente, o campo `Invoice`.
- A conta `Fixed assets, at cost` pede o campo `Fixed asset`.
- A conta `Capital Accounts` pede a conta de capital.
- A conta `Employee clearing account` pede o campo `Employee`.

Se deixar a subconta vazia, o Manager não consegue saber de quem é o saldo a alterar e lança o valor na conta `Suspense`.

## Porque poderá querer mais de uma

A predefinição dá-lhe uma linha por razão auxiliar. Por vezes, isso não chega:

| Situação | Contas de controlo personalizadas a criar |
|---|---|
| Um cartão de crédito é uma dívida, não um ativo | Uma conta de controlo de passivo “Cartões de crédito” para contas bancárias |
| Pretende cada banco apresentado na sua própria linha | Uma conta de controlo por banco |
| Empréstimos a partes relacionadas e de partes relacionadas, mantidos como contas especiais | “Empréstimos a receber” nos ativos e “Empréstimos a pagar” nos passivos |
| Veículos e máquinas apresentados em separado | “Veículos, ao custo”, “Máquinas, ao custo” e as correspondentes contas de depreciação acumulada |
| Matérias-primas e produtos acabados apresentados em separado | Duas contas de controlo de inventário |
| Contas a receber comerciais e não comerciais | Duas contas de controlo de clientes |
| Salários a pagar e empréstimos ao pessoal | Duas contas de controlo de trabalhadores |

## Criar uma conta de controlo personalizada

1. Vá a `Settings` → `Control Accounts`.
2. Escolha o tipo de razão auxiliar a que se destina.
3. Clique em `New Control Account`.
4. Introduza um nome no campo `Name`, opcionalmente um código no campo `Code`, e escolha no campo `Group` o grupo do balanço a que ela pertence. Clique em `Create`.

## Atribuir-lhe registos

Assim que existir pelo menos uma conta de controlo personalizada para um razão auxiliar, todos os registos desse razão auxiliar passam a ter no formulário um campo `Control account`.

1. Abra o registo com o botão `Edit`: a conta bancária, o cliente, o ativo fixo e assim por diante.
2. Escolha a conta de controlo no campo `Control account`.
3. Clique em `Update`.

Deixar o campo vazio mantém o registo na conta de controlo predefinida. Os ativos fixos têm dois campos, um para o custo e outro para a depreciação acumulada.

Todas as transações do registo, passadas e futuras, passam de imediato para a nova conta de controlo. Se nenhum registo utilizar já a conta de controlo predefinida, ela desaparece do plano de contas. Continua a ser a predefinida: um novo registo com o campo `Control account` vazio volta a fazê-la aparecer.

::: example Ativos fixos por categoria
Uma empresa pretende terrenos e edifícios, veículos e mobiliário em linhas separadas, cada uma com a sua própria depreciação acumulada.

1. Em `Settings` → `Control Accounts`, crie três contas de controlo para ativos fixos ao custo: “Terrenos e edifícios”, “Veículos” e “Mobiliário”.
2. Crie mais três para a depreciação acumulada: “Terrenos e edifícios, depreciação acumulada” e o mesmo para as outras duas.
3. Coloque as seis no mesmo grupo do balanço, para que cada linha de custo fique junto da respetiva linha de depreciação.
4. Edite cada ativo no separador `Fixed Assets` e escolha as suas duas contas de controlo.
:::

::: example Um cartão de crédito
1. `Settings` → `Control Accounts`, tipo contas bancárias, `New Control Account`, nome “Cartões de crédito”, grupo `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nome “Visa da empresa”, `Control account` “Cartões de crédito”.
3. Registe as compras com o cartão como pagamentos a partir de “Visa da empresa”. Registe a liquidação do cartão como uma transferência entre contas da sua conta bancária para “Visa da empresa”.

O saldo do cartão aparece agora nos passivos.
:::

## Quando já não precisar de uma

Abra a conta de controlo com o botão `Edit` e marque a opção `Inactive`. Fica oculta das listas de seleção e mantém o seu histórico. Só as contas de controlo criadas por si podem ser tornadas inativas, não as incorporadas.
