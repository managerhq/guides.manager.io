---
title: "Trabalhadores"
description: "Adicione as pessoas a quem paga e compreenda o saldo que o Manager mantém para cada uma."
sourceHash: "8b2e4ff1237c"
---
O separador `Employees` contém as pessoas da sua folha de salários. Para cada uma, o Manager mantém um saldo corrente: o que a empresa lhe deve, ou o que ela deve à empresa.

Ative `Employees` em `Customize`.

## Precisa deste separador?

::: note Quem conta como trabalhador
É a lei local que decide. Alguém que é pago regularmente pode, ainda assim, ser um sócio ou um empresário em nome individual, cuja remuneração são [saques](/assets/capital-accounts/), ou um subcontratado, que é um [fornecedor](/purchases/suppliers/). Introduza uma pessoa como trabalhador quando o que lhe paga é um salário.
:::

Se um serviço de processamento de salários ou o seu contabilista calcular as remunerações e mantiver os registos de cada pessoa, pode não precisar de `Employees` nem de `Payslips`. Em vez disso, registe cada processamento de salários como alguns valores globais, a partir dos números que o serviço lhe fornece: os salários pagos, e o imposto e os outros valores entregues. Esta é a opção mais simples onde as regras salariais são complicadas ou mudam com frequência.

Use os separadores quando quiser que o Manager produza recibos de vencimento e mantenha um saldo para cada pessoa.

## Adicionar um trabalhador

Abra `Employees`, clique em `New Employee`, preencha o formulário e clique em `Create`.

| Campo | O que faz |
|---|---|
| `Name` | Impresso nos recibos de vencimento |
| `Code` | Opcional: um número de trabalhador |
| `Address` | Impressa nos recibos de vencimento |
| `Email` | Usado quando envia recibos de vencimento por e-mail |
| `Currency` | Se o trabalhador for pago em moeda estrangeira |
| `Division` | Se utilizar divisões |
| `Control account` | Se tiver criado contas de controlo personalizadas para os trabalhadores |
| `Inactive` | Oculta alguém que saiu. O seu histórico mantém-se. Desmarque se a pessoa regressar |

Se devia salários a um trabalhador, ou se ele lhe devia dinheiro, no dia em que começou a usar o Manager, introduza esse valor em `Settings` → `Starting Balances` → `Employees`. Consulte [Saldos iniciais](/accountants/starting-balances/).

## O saldo do trabalhador

O saldo de cada trabalhador está numa conta chamada `Employee clearing account`, que aparece no seu balanço, no passivo.

| O que acontece | Efeito no saldo |
|---|---|
| Emite um recibo de vencimento | Aumenta no valor do salário líquido: fica a dever ao trabalhador |
| Paga-lhe o salário | Diminui |
| O trabalhador pede o reembolso de despesa que pagou | Aumenta |
| Dá-lhe um adiantamento | Diminui, possivelmente abaixo de zero: o trabalhador fica a dever-lhe |

A lista mostra o saldo e um estado:

| `Status` | Significado |
|---|---|
| `Paid` | O saldo é zero |
| `Unpaid` | Deve ao trabalhador |
| `Paid in advance` | O trabalhador deve-lhe, ou foi pago antes de um recibo de vencimento |

Clique num saldo para ver os recibos de vencimento e os pagamentos que lhe deram origem.

O botão `Amount to pay` lista todos os trabalhadores a quem deve dinheiro, o que dá jeito no dia de pagamento.

## A rotina habitual

1. **Crie um recibo de vencimento** para cada trabalhador relativo ao período de pagamento. Isto regista o custo salarial e o que deve. Consulte [Recibos de vencimento](/payroll/payslips/).
2. **Pague** a cada trabalhador. Registe um pagamento com `Employee clearing account` e o trabalhador na linha.
3. **Pague à autoridade tributária** e aos fundos de pensões os valores que deduziu.

## Adiantamentos e empréstimos ao pessoal

Para dar um adiantamento, registe um pagamento para `Employee clearing account` → o trabalhador. O seu estado passa a `Paid in advance`. O recibo de vencimento seguinte reduz o adiantamento.

Para um empréstimo mais longo, reembolsado ao longo de muitos meses, pode preferir uma conta de controlo personalizada separada para trabalhadores chamada, por exemplo, “Empréstimos ao pessoal”, para que os empréstimos não se misturem com os salários em dívida. Consulte [Contas de controlo](/accountants/control-accounts/).

Outra forma é manter o empréstimo fora do saldo do trabalhador e retirar os reembolsos do seu salário:

1. Crie uma conta de ativo no plano de contas, como “Empréstimos ao pessoal”.
2. Quando entregar o empréstimo, registe um pagamento para essa conta.
3. Crie um [item de recibo de vencimento](/payroll/payslips/) do tipo dedução, como “Reembolso de empréstimo”, com “Empréstimos ao pessoal” como conta.
4. Adicione a dedução a cada recibo de vencimento até o empréstimo estar reembolsado.

Cada recibo de vencimento reduz então o empréstimo e o salário líquido do trabalhador no mesmo valor. Uma conta simples guarda um único total para todo o pessoal, por isso esta forma é adequada a uma empresa com poucos empréstimos para acompanhar.

## Relatórios

| Relatório | Mostra |
|---|---|
| `Employee Summary` | Os totais dos recibos de vencimento de cada trabalhador num período |
| `Employee Statements (Transactions)` | Todos os recibos de vencimento e pagamentos de um trabalhador |
| `Payslip Summary` | Os totais de cada item de recibo de vencimento num período |
| `Payslip Totals per Item and Employee` | O mesmo, discriminado por trabalhador |
