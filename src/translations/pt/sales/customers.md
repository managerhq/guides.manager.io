---
title: "Clientes"
description: "Adicione as pessoas e empresas a quem vende a crédito, veja quanto cada uma deve e envie extratos."
sourceHash: "810b109ce1fd"
---
No Manager, um cliente é alguém a quem envia faturas e que paga mais tarde. Não precisa de criar um cliente para quem paga no ato: lance um [recibo](/banking/receipts-and-payments/) e escreva o nome da pessoa.

Ative o separador `Customers` em `Customize`.

## Adicionar um cliente

Abra `Customers`, clique em `New Customer`, preencha o formulário e clique em `Create`.

| Campo | O que faz |
|---|---|
| `Name` | O nome do cliente, impresso nos documentos |
| `Code` | Opcional. Ao escolher o cliente, pode escrever o código em vez do nome |
| `Credit limit` | O máximo que aceita que o cliente lhe deva. O Manager mostra quanto crédito resta. Não o impede de faturar acima do limite |
| `Currency` | Aparece se tiver moedas estrangeiras. Todos os orçamentos, encomendas, faturas e notas de crédito deste cliente passam a ser nessa moeda |
| `Billing address` | Preenchido automaticamente nos orçamentos, encomendas, faturas e notas de crédito |
| `Delivery address` | Preenchido nas notas de entrega. Aparece se usar o separador `Delivery Notes` |
| `Email` | Usado quando envia um documento por e-mail ao cliente |
| `Division` | Aparece se usar divisões |
| `Control account` | Aparece se tiver criado contas de controlo personalizadas para clientes |
| `Autofill` → `Sales Invoice` → `Due date` | As suas condições de pagamento para este cliente, por exemplo `Net` 30 `Days`. As novas faturas do cliente começam com estas condições |
| `Autofill` → `Billable Time` → `Hourly rate` | Aparece se usar tempo faturável |
| `Inactive` | Oculta o cliente das listas. O histórico é mantido |

::: tip Para que servem os códigos
Um valor em `Code` distingue dois clientes com o mesmo nome. Permite também criar cada departamento ou filial de um grande cliente como um cliente à parte, cada um com as suas faturas e o seu saldo.
:::

Para qualquer outra informação que queira guardar sobre um cliente, como uma rota de entrega ou uma região de vendas, adicione um [campo personalizado](/customize/custom-fields/).

Um cliente novo não deve nada. Se um cliente já lhe devia dinheiro quando começou a usar o Manager, introduza as faturas dele por pagar: consulte [Saldos iniciais](/accountants/starting-balances/).

## Remover um cliente

Só pode eliminar um cliente enquanto nada lhe fizer referência: `Edit` e depois `Delete`. Assim que um cliente tem faturas ou outras transações, o Manager recusa e lista o que lhe faz referência. Marque antes `Inactive`. Desmarque essa opção se o cliente voltar.

## Ler a lista

Use `Edit columns` para escolher as colunas. As mais úteis:

| Coluna | Significado |
|---|---|
| `Accounts receivable` | O que o cliente lhe deve neste momento, na moeda dele. Clique para ver as transações que compõem o valor |
| `Status` | `Paid` quando o saldo é zero, `Unpaid` quando o cliente lhe deve, `Overpaid` quando é a sua empresa que deve ao cliente |
| `Available credit` | `Credit limit` menos `Accounts receivable`. Em branco se não houver limite definido |
| `Uninvoiced` | Tempo faturável e despesas faturáveis do cliente que ainda não faturou. Clique para os faturar |
| `Qty to deliver` | Mercadorias que já faturou ao cliente, mas ainda não entregou |
| `Qty to invoice` | Mercadorias que já entregou ao cliente, mas ainda não faturou |
| `Withholding tax receivable` | Imposto que o cliente reteve nos pagamentos e para o qual aguarda um comprovativo |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Quantos documentos de cada tipo o cliente tem. Clique num número para os ver |

O total da coluna `Accounts receivable` é a linha `Accounts receivable` do seu balanço.

## Um cliente com saldo credor

`Overpaid` e um valor negativo em `Accounts receivable` significam que deve dinheiro ao cliente. Isto acontece quando:

- o cliente pagou um adiantamento antes de ser faturado,
- pagou duas vezes ou pagou a mais, ou
- foi emitida uma nota de crédito depois de o cliente ter pago.

O crédito é consumido automaticamente pela próxima fatura do cliente. Para devolver o dinheiro em vez disso, consulte [Notas de crédito e reembolsos](/sales/credit-notes/).

## Extratos

Um extrato é um resumo que envia a um cliente para lhe lembrar o que deve. Há dois tipos, ambos em `Reports`:

| Relatório | Mostra | Use-o |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Cada fatura por pagar, com a data de vencimento e o saldo | Para cobrar pagamentos |
| `Customer Statements (Transactions)` | Todas as faturas, notas de crédito e pagamentos de um período, com saldo acumulado | Quando um cliente quer conferir os dados dele com os seus |

Clique no relatório, depois em `New Report`, escolha o cliente e as datas, e clique em `Create`. A partir do extrato pode usar `Print`, gerar um `PDF` ou enviá-lo com `Email`.

Um extrato não tem qualquer efeito nas suas contas. Num extrato de transações, as faturas são débitos (o cliente deve mais) e os pagamentos são créditos (o cliente deve menos).

::: note As vendas a pronto pagamento não aparecem nos extratos
Um extrato mostra o que passou pelo saldo de `Accounts receivable` do cliente. Uma venda lançada apenas como recibo para uma conta de receita nunca tocou nesse saldo, por isso não aparece, mesmo que tenha escolhido o cliente em `Paid by`.
:::

## Quem lhe deve, e com quanto atraso

`Reports` → `Aged Receivables` lista as faturas por pagar segundo o tempo de atraso. Consulte-o todas as semanas. Consulte [Todos os relatórios](/reports/all-reports/).

## Portal do cliente

Nas edições de servidor e na nuvem, pode deixar um cliente consultar online os documentos dele.

### Criar um portal

Vá a `Settings` → `Customer Portals`, clique em `New Customer Portal`, escolha o cliente e marque o que ele pode ver: orçamentos de vendas, encomendas de vendas, faturas de venda, notas de crédito, notas de entrega.

### Dar acesso ao cliente

Não há nome de utilizador nem palavra-passe. O portal é um endereço web que contém um identificador aleatório longo, e quem tiver o endereço pode abri-lo.

1. Em `Settings` → `Customer Portals`, clique em `View` no portal.
2. O campo `Customer Portal` mostra uma ligação, `Go to Customer Portal`. Copie o endereço da ligação.
3. Envie o endereço ao cliente.

### O que o cliente vê

- Uma página `Summary` com o nome, o endereço de cobrança, o endereço de entrega e o e-mail dele, tal como constam na ficha.
- Uma lista para cada tipo de documento que marcou. A lista de faturas mostra o total de cada fatura, o saldo devedor e se está paga.
- Cada documento pode ser aberto e impresso.

O portal é só de leitura. O cliente não pode alterar nada e não vê recibos, extratos nem relatórios. O portal lê os seus dados em tempo real, por isso uma fatura nova ou editada aparece na próxima vez que o cliente consultar.

### O que convém saber

- O navegador do cliente tem de conseguir chegar ao seu Manager. Na edição na nuvem é sempre o caso. Na edição de servidor, o seu servidor tem de estar acessível a partir da internet. Na edição para desktop, a ligação só abre no seu próprio computador.
- Para alterar o que o cliente vê, edite o portal e marque ou desmarque tipos de documento.
- Para fechar o portal, edite-o e clique em `Delete`. O endereço deixa de funcionar de imediato.

::: warning Trate a ligação como uma chave
Qualquer pessoa que obtenha o endereço vê os mesmos documentos, com os seus preços. Não é possível adivinhá-lo, mas é possível reencaminhá-lo. Marque apenas os tipos de documento de que o cliente precisa e elimine o portal se o endereço for parar às mãos erradas.
:::

## Um fornecedor que também é cliente

Crie-o uma vez em cada separador. No ecrã `View` de um cliente, `Copy to` → `New Supplier` copia os dados. Os dois saldos são mantidos em separado. Para compensar um com o outro, consulte [Pagar a fornecedores](/purchases/paying-suppliers/).
