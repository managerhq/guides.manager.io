---
title: "Retenção na fonte"
description: "Quando os clientes têm de reter parte do que lhe devem e entregá-la ao Estado, ou quando tem de fazer o mesmo aos fornecedores."
sourceHash: "342a3184fd9f"
---
Em alguns países, quem paga uma fatura tem de reter uma percentagem e entregá-la à autoridade tributária em nome do fornecedor. O fornecedor recebe menos dinheiro e obtém um certificado para deduzir o imposto como crédito.

Isto é diferente do imposto sobre vendas, do IVA ou do GST, que são tratados com [códigos de imposto](/tax/tax-codes/). Se a retenção na fonte não existe onde está, ignore esta página.

Também é diferente do imposto descontado no salário dos trabalhadores, que é uma dedução no [recibo de vencimento](/payroll/payslips/).

O Manager trata os dois sentidos.

| Sentido | Quem retém | Opção |
|---|---|---|
| A receber | Os seus clientes retêm do que lhe pagam | `Withholding tax receivable` |
| A pagar | É a sua empresa que retém do que paga aos fornecedores | `Withholding tax payable` |

## Ativar

Vá a `Settings` → `Withholding tax` e marque uma ou ambas as opções. Cada uma acrescenta a sua conta do balanço e uma caixa de seleção `Withholding tax` nas faturas.

A retenção na fonte é registada apenas nas faturas. Um recibo ou pagamento não tem essa caixa de seleção, por isso uma venda com retenção tem de ser introduzida como fatura de venda, mesmo que seja paga no ato.

## Quando os clientes lhe fazem retenção

### Na fatura

Numa fatura de venda, marque `Withholding tax` e introduza uma `Rate` em percentagem ou um `Amount`.

Uma `Rate` é aplicada ao total da fatura, incluindo qualquer imposto sobre vendas, IVA ou GST que ela tenha. Se a sua regra for diferente, por exemplo uma percentagem do valor antes do imposto, ou taxas diferentes para linhas diferentes, calcule o valor por conta própria e introduza-o como `Amount`.

O total da fatura não se altera. A parte retida é retirada do que o cliente lhe deve e passada para um saldo separado, também por cliente: `Withholding tax receivable`.

::: example
Fatura de 1,000. O cliente tem de reter 10%.

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a receber (cliente) | 900.00 | |
| Retenção na fonte a Receber (cliente) | 100.00 | |
| Vendas | | 1,000.00 |

O cliente paga-lhe 900 e a fatura fica totalmente paga.
:::

O separador `Customers` tem uma coluna `Withholding tax receivable` que mostra o que cada cliente reteve e ainda não certificou.

Uma [nota de crédito](/sales/credit-notes/) tem a mesma caixa de seleção `Withholding tax`. Use-a quando creditar uma fatura que teve imposto retido, para que o valor retido também seja reduzido.

### Quando chega o certificado

O cliente entrega-lhe um certificado de que pagou os 100 à autoridade tributária.

A maneira mais rápida é a partir do separador `Customers`: clique no valor do cliente na coluna `Withholding tax receivable` e depois em `New Receipt`. O cliente já vem preenchido. Introduza a `Date`, o `Amount` e uma `Description`, como o número do certificado.

Ou então ative o separador `Withholding Tax Receipts` com `Customize` e clique em `New Withholding Tax Receipt`. O separador mostra todos os certificados que registou.

| Conta | Débito | Crédito |
|---|--:|--:|
| Retenção Imposto | 100.00 | |
| Retenção na fonte a Receber (cliente) | | 100.00 |

`Withholding tax` é um ativo: imposto já pago em seu nome, que pode abater ao seu próprio imposto a pagar. A conta aparece depois de registar o seu primeiro recibo de imposto retido na fonte.

### Quando usa o crédito na sua declaração de impostos

O crédito é reclamado na declaração de impostos, não no Manager. Depois disso, elimine o valor reclamado com um [movimento do diário](/accountants/journal-entries/) que credite `Withholding tax`. O que debitar depende de quem é o imposto que foi pago:

| O imposto é | Débito |
|---|---|
| Um imposto da empresa, como o imposto sobre o rendimento das empresas | A conta de despesa de imposto ou de passivo de imposto que ele reduz |
| O imposto sobre o rendimento pessoal do proprietário, como no caso de um empresário em nome individual ou de uma sociedade de pessoas | A conta de capital do proprietário, como saques |

| Conta | Débito | Crédito |
|---|--:|--:|
| Despesa de imposto sobre o rendimento | 100.00 | |
| Retenção Imposto | | 100.00 |

O seu contabilista dirá qual dos casos se aplica.

## Quando faz retenção aos fornecedores

### Na fatura de compra

Introduza a fatura de compra pelo custo total, com as contas e os códigos de imposto habituais. Depois marque `Withholding tax` e introduza a taxa ou o valor. A retenção não é uma despesa sua: a despesa mantém-se pelo valor total, e só diminui o que deve ao fornecedor.

::: example
Fatura de um fornecedor de 2,000. Tem de reter 5%.

| Conta | Débito | Crédito |
|---|--:|--:|
| Honorários de consultoria | 2,000.00 | |
| Contas a pagar (fornecedor) | | 1,900.00 |
| Imposto retido na fonte a pagar (fornecedor) | | 100.00 |

Paga 1,900 ao fornecedor.
:::

O separador `Suppliers` tem uma coluna `Withholding tax payable`.

### Entregar a retenção à autoridade tributária

No separador `Suppliers`, clique no valor do fornecedor na coluna `Withholding tax payable` e depois em `New Payment`. O pagamento abre com uma linha para `Withholding tax payable` e com o fornecedor e o valor em dívida já preenchidos. Escolha a conta bancária e guarde.

Também pode começar em `Payments`: na linha, escolha a conta `Withholding tax payable` e depois o fornecedor.

| Conta | Débito | Crédito |
|---|--:|--:|
| Imposto retido na fonte a pagar (fornecedor) | 100.00 | |
| Caixa e equivalentes de caixa | | 100.00 |

Isto não altera o que deve ao fornecedor. Pague-lhe os restantes 1,900 como habitualmente.

Se tiver de entregar um certificado aos fornecedores, ou de os listar numa declaração, a página por trás de cada valor da coluna `Withholding tax payable` mostra todos os valores retidos e pagos relativos a esse fornecedor.

## O que verificar localmente

As taxas, os pagamentos abrangidos, se a percentagem se aplica antes ou depois do imposto sobre vendas e o aspeto dos certificados dependem todos do seu país. Pergunte ao seu contabilista ou à autoridade tributária e introduza um `Amount` em vez de uma `Rate` quando o cálculo não for uma simples percentagem da fatura.
