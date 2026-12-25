---
title: "Contas de capital"
description: "Acompanhe o que cada proprietário colocou na empresa, o que retirou e o que ganhou."
sourceHash: "7187821dab87"
---
Uma conta de capital regista a participação de um proprietário na empresa. Use-a para empresários individuais, sócios e membros de empresas semelhantes geridas pelos próprios donos.

::: owner
A empresa e o seu proprietário estão separados na contabilidade, mesmo que a lei os trate como um só. Quando transfere dinheiro seu para a conta bancária da empresa, a empresa não o ganhou: passa a dever-lhe esse dinheiro. Quando retira dinheiro para si, a empresa não o gastou: devolveu-lhe parte da sua participação. A conta de capital é onde as duas coisas ficam registadas.
:::

## Configurar

1. Ative `Capital Accounts` em `Customize`.
2. Clique em `New Capital Account` e introduza o nome do proprietário. Adicione uma para cada proprietário.

Todas as contas de capital somam-se na linha `Capital Accounts`, no capital próprio do balanço. O saldo de cada uma está no separador `Capital Accounts`.

O número de contas de que precisa depende da empresa: uma para um empresário individual, uma para cada sócio numa sociedade de pessoas, uma para cada beneficiário de um trust, uma para cada participante de um fundo.

Pode mudar o nome da linha do balanço, por exemplo para “Capital do proprietário” no caso de um empresário individual. Edite a conta em `Settings` → `Chart of Accounts`.

Quando um proprietário sai, a conta de capital dele não pode ser eliminada, porque há transações que a referem. Edite-a e marque `Inactive`.

## Registar transações do proprietário

| O que aconteceu | Registo | Linha |
|---|---|---|
| O proprietário coloca dinheiro na empresa | Recibo | `Capital Accounts` → o proprietário |
| O proprietário retira dinheiro | Pagamento | `Capital Accounts` → o proprietário |
| A empresa paga uma conta particular do proprietário | Pagamento | `Capital Accounts` → o proprietário |
| O proprietário paga do seu bolso um custo da empresa | [Reembolso de despesa](/purchases/expense-claims/) com o proprietário em `Paid by` | A conta de despesa |
| O proprietário leva mercadorias do inventário para si | [Eliminação de inventário](/inventory/locations-and-write-offs/) | Conta: `Capital Accounts` → o proprietário |
| Um pagamento é em parte particular, como uma conta de telefone | Pagamento com duas linhas | A conta de despesa para a parte da empresa, `Capital Accounts` → o proprietário para o restante |

Nenhuma destas transações é receita ou despesa, por isso nenhuma altera o lucro.

## Subcontas: ver de que é feito o saldo

O saldo de uma conta de capital é um único valor. Para ver como se compõe, use subcontas. Vá a `Settings` → `Capital subaccounts` e crie, por exemplo:

- Fundos contribuídos
- Saques
- Comparticipação do lucro

As mesmas subcontas aplicam-se a todas as contas de capital. Quando lança em `Capital Accounts`, escolhe então o proprietário e a subconta.

`Reports` → `Capital Accounts Summary` mostra, para cada proprietário, o saldo de abertura, os movimentos por subconta e o saldo final.

## Lucro

O lucro não é acrescentado automaticamente às contas de capital. Acumula-se em `Retained earnings`.

- **Empresário individual:** pode deixá-lo lá. O capital próprio é `Capital Accounts` mais `Retained earnings`, e ambos lhe pertencem.
- **Sociedade de pessoas:** no fim do exercício, reparta o lucro pelos sócios com um movimento do diário. Assim o lucro não se acumula em `Retained earnings` ano após ano, e mostra quanto dele pertence agora a cada sócio.

| Conta | Débito | Crédito |
|---|--:|--:|
| Lucros acumulados | 60,000.00 | |
| Contas de Capital → Sócio A → Comparticipação do lucro | | 36,000.00 |
| Contas de Capital → Sócio B → Comparticipação do lucro | | 24,000.00 |

Consulte [Fim de exercício](/accountants/year-end/).

## Salário do proprietário

Em muitos países, um empresário individual ou um sócio não pode ser trabalhador da sua própria empresa, e o dinheiro que retira é um saque, não um salário. Registe-o na conta de capital dele. Um administrador de uma sociedade que consta da folha de salários é um [trabalhador](/payroll/employees/). Pergunte ao seu contabilista qual é o seu caso.

## Sociedades de capitais

O capital próprio de uma sociedade de capitais é normalmente composto por capital social e lucros acumulados, e não por contas de capital. Crie uma conta “Capital social” em `Equity`, no plano de contas. Para a conta de empréstimo de um administrador ou de um acionista, use uma [conta especial](/assets/special-accounts/) ou uma conta de passivo.
