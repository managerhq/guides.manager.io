---
title: "Notas de débito"
description: "Registe uma redução do que deve a um fornecedor, em caso de devoluções, valores cobrados a mais e abatimentos."
sourceHash: "c7f8e7cf32bd"
---
A nota de débito é o equivalente da nota de crédito no lado das compras. Reduz o que deve a um fornecedor e reduz a despesa ou o inventário que tinha registado.

Os fornecedores costumam chamar “nota de crédito” ao documento que lhe enviam, porque, do lado deles, é isso mesmo. No Manager, esse documento é introduzido como nota de débito.

Use uma nota de débito quando:

- devolve mercadorias ao fornecedor,
- o fornecedor cobrou a mais e corrige o valor, ou
- o fornecedor concede um abatimento depois de ter faturado.

Ative `Debit Notes` em `Customize`.

## Criar uma nota de débito

A partir da fatura de compra: `Copy to` → `New Debit Note`. Remova as linhas que não são afetadas e ajuste as restantes.

Ou clique em `New Debit Note`.

| Campo | O que introduzir |
|---|---|
| `Issue date` | A data do crédito do fornecedor |
| `Reference` | O número do documento do fornecedor |
| `Supplier` | De quem é o documento |
| `Purchase Invoice` | A fatura a que diz respeito, ou deixe em `Automatic` |
| Linhas | Os mesmos itens ou contas da fatura, com as quantidades e os preços a anular |
| `Also acts as goods receipt` | Para itens de inventário devolvidos: as mercadorias saem do seu inventário com esta nota de débito |

Introduza números positivos.

Se usa recibos de mercadorias e as mercadorias devolvidas tinham dado entrada com um deles, pode, em alternativa, deixar `Also acts as goods receipt` desmarcado e registar a saída das mercadorias com um recibo de mercadorias de quantidade negativa.

A nota de débito serve para os seus próprios registos. Normalmente não é enviada ao fornecedor.

## O que faz

Uma nota de débito de 100 mais 10% de imposto:

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a pagar (o fornecedor) | 110.00 | |
| A conta de despesa, ou Inventário Atual | | 100.00 |
| Imposto a pagar | | 10.00 |

- Se a fatura não está paga, o saldo dela diminui.
- Se já tinha pago, é o fornecedor que lhe deve. O status dele passa a `Overpaid`. O crédito é usado pela próxima fatura dele.

Se escolheu uma fatura paga em `Purchase Invoice`, o crédito fica nessa fatura e é a própria fatura que mostra `Overpaid`. Deixe o campo em `Automatic` se quiser que o crédito passe para a próxima fatura. Consulte [Faturas de compra](/purchases/purchase-invoices/).

::: note Se a compra não foi feita com uma fatura
A nota de débito reduz `Accounts payable`. Se comprou com um simples pagamento, nada passou por `Accounts payable`, por isso não use uma nota de débito. Quando o dinheiro for devolvido, registe um recibo na mesma conta de despesa ou no mesmo item da compra.
:::

## Receber o dinheiro de volta

Se o fornecedor lhe devolve o dinheiro em vez de deixar um crédito:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, e escolha o fornecedor.
3. Linha: `Accounts payable` → o fornecedor. Valor: o montante devolvido.
