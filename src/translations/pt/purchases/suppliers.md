---
title: "Fornecedores"
description: "Adicione as empresas a quem compra a crédito e acompanhe o que deve a cada uma."
---
No Manager, um fornecedor é alguém que lhe envia facturas que paga mais tarde. Não precisa de um registo de fornecedor para aquilo que paga no momento: registe um [pagamento](/banking/receipts-and-payments/) e escreva o nome.

Ative o separador `Suppliers` em `Customize`.

## Adicionar um fornecedor

Abra `Suppliers`, clique em `New Supplier`, preencha o formulário e clique em `Create`.

| Campo | O que faz |
|---|---|
| `Name` | O nome do fornecedor |
| `Code` | Opcional. Pode escrevê-lo em vez do nome |
| `Credit limit` | O máximo que o fornecedor o deixa dever. O Manager mostra quanto resta |
| `Currency` | Aparece se tem moedas estrangeiras. As ordens de compra, as facturas e as notas de débito do fornecedor ficam nessa moeda |
| `Address` | Impresso nas ordens de compra |
| `Email` | Usado quando envia uma ordem de compra por e-mail |
| `Division` | Aparece se usa divisões |
| `Control account` | Aparece se criou contas de controlo personalizadas para fornecedores |
| `Inactive` | Oculta o fornecedor das listas |

Um fornecedor com transações não pode ser eliminado, porque as transações ficariam sem fornecedor. Em vez disso, marque `Inactive`. Os fornecedores inativos ficam no fim da lista `Suppliers`, esbatidos, e aí pode editá-los e voltar a desmarcar a opção.

`Code` serve para mais do que a introdução rápida: distingue dois fornecedores com o mesmo nome, ou dois departamentos de encomendas de uma mesma empresa que configurou como fornecedores separados. Para registar qualquer outra informação sobre um fornecedor, como uma pessoa de contacto, adicione um [campo personalizado](/customize/custom-fields/).

## Ler a lista

| Coluna | Significado |
|---|---|
| `Accounts payable` | O que deve ao fornecedor neste momento, na moeda dele. Clique para ver as transações |
| `Status` | `Paid` quando o saldo é zero, `Unpaid` quando lhe deve, `Overpaid` quando é ele que lhe deve |
| `Available credit` | `Credit limit` menos `Accounts payable` |
| `Qty to receive` | Mercadorias que o fornecedor já facturou e que ainda não chegaram |
| `Withholding tax payable` | Imposto que reteve em pagamentos ao fornecedor e que ainda deve à autoridade tributária |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Quantos existem de cada. Clique para os ver |

O total da coluna `Accounts payable` é a linha `Accounts payable` do seu balanço.

## Extratos e antiguidade de saldos

| Relatório | O que mostra |
|---|---|
| `Aged Payables` | As facturas de fornecedores por pagar, segundo o tempo de atraso. Use-o para planear os pagamentos |
| `Supplier Summary` | Saldo de abertura, valor facturado, valor pago e saldo final de cada fornecedor num período |
| `Supplier Statements (Unpaid Invoices)` | As facturas por pagar de um fornecedor |
| `Supplier Statements (Transactions)` | Tudo o que houve com um fornecedor num período, para conferir com o extrato que ele lhe enviou |

Os extratos de fornecedores são para seu uso próprio. Raramente são enviados ao fornecedor.

Em `Supplier Statements (Transactions)`, os débitos e os créditos são vistos na perspetiva do que deve: uma factura é um crédito, porque aumenta a dívida, e um pagamento é um débito.

Num extrato só aparece o que passou por `Accounts payable`. Uma factura que pagou com um simples pagamento numa conta de despesa não aparece, mesmo que tenha escolhido o fornecedor em `Payee`.

## Quando não precisa de fornecedores de todo

Se paga cada factura assim que chega, pode dispensar `Suppliers` e `Purchase Invoices` e registar cada factura como um pagamento numa conta de despesa. Perde a possibilidade de ver o que deve, porque nunca fica a dever nada durante muito tempo.

Pode combinar as duas formas: facturas para os fornecedores que lhe dão crédito, simples pagamentos para a loja, os serviços públicos e tudo o que é comprado com cartão. Tenha em conta que um simples pagamento não consome um adiantamento nem um crédito que tenha junto de um fornecedor, e não faz parte do histórico desse fornecedor. Para isso, introduza uma factura de compra e pague-a.

Use fornecedores e facturas de compra quando:

- paga as facturas algum tempo depois de as receber,
- quer que as despesas contem no mês a que pertencem, e não no mês em que paga,
- compra mercadorias a crédito, ou
- precisa de uma lista do que deve.
