---
title: "Relatórios de impostos e pagamento do imposto"
navTitle: "Relatórios de impostos"
description: "Obtenha os valores para a sua declaração de impostos, verifique-os e registe o pagamento à autoridade tributária."
sourceHash: "b35b156167b0"
---
No fim de cada período de imposto são precisas duas coisas: os valores a colocar na declaração e um registo do pagamento ou do reembolso.

## Os relatórios

Estão no separador `Reports`, sob o título `Tax Codes`, assim que tiver um código de imposto.

| Relatório | Mostra | Use-o para |
|---|---|---|
| `Tax Summary` | Para cada código de imposto: imposto cobrado nas vendas, imposto pago nas compras e o valor líquido | Os valores principais para a declaração |
| `Tax Audit` | Para cada código de imposto: vendas e compras líquidas e o imposto, com detalhe até cada transação | Verificar os valores e responder a perguntas sobre eles |
| `Tax Totals` | Para cada código de imposto e componente: total antes do imposto, imposto, total com imposto incluído | Declarações que pedem o volume de negócios tributável |
| `Tax Transactions` | Todas as linhas com imposto no período | Uma listagem completa, para revisão ou exportação |
| `Tax Reconciliation` | As contas de imposto: saldo de abertura, imposto resultante dos códigos de imposto, pagamentos e reembolsos, saldo final | Comprovar que o balanço está de acordo com as suas declarações |
| `Taxable Sales per Customer` | Vendas tributáveis agrupadas por cliente | Declarações que listam clientes |
| `Taxable Purchases per Supplier` | Compras tributáveis agrupadas por fornecedor | Declarações que listam fornecedores |

## Criar um relatório

1. Clique no nome do relatório e depois em `New Report`.
2. Introduza o período em `From` e `To`.
3. Escolha o `Accounting method`:
   - `Accrual basis`: o imposto conta na data da fatura.
   - `Cash basis`: o imposto conta quando a fatura é paga, na proporção do valor pago.
4. Clique em `Create`.

Os relatórios ficam guardados. No período seguinte, abra o relatório do período anterior, clique em `Clone` e altere as datas.

## Verificar antes de entregar

1. **Deixe a conta `Suspense` com saldo zero** e categorize todas as transações bancárias importadas. O que não está categorizado não tem código de imposto.
2. **Abra `Tax Audit`** e percorra as transações de cada código. Procure compras com um código próprio de vendas e valores elevados ou fora do habitual.
3. **Procure códigos em falta.** Clique no saldo de uma conta de receita em `Summary` e verifique se todas as linhas que devem ter imposto o têm.
4. **Reconcilie.** Em `Tax Reconciliation`, o saldo final de `Tax payable` deve ser o valor que está prestes a pagar, mais o que tiver ficado por pagar de períodos anteriores.

## Registar o pagamento

Quando pagar à autoridade tributária:

1. `Payments` → `New Payment`.
2. `Paid from`: a sua conta bancária. `Payee`: `Other`, a autoridade tributária.
3. Linha: `Account` `Tax payable`. Valor: o que pagou. **Sem código de imposto.**

| Conta | Débito | Crédito |
|---|--:|--:|
| Imposto a pagar | 1,850.00 | |
| Caixa e equivalentes de caixa | | 1,850.00 |

Um reembolso da autoridade tributária é, da mesma maneira, um recibo para `Tax payable`.

Depois do pagamento, `Tax payable` deve mostrar apenas o imposto gerado desde o fim do período que pagou.

## Arredondamentos e ajustes

As declarações são muitas vezes arredondadas para unidades inteiras. Se pagar 1,850 e a contabilidade indicar 1,850.37, os 0.37 ficam em `Tax payable`. Elimine-os com um pequeno movimento do diário para uma conta de despesa ou de receitas.

As multas e os juros cobrados pela autoridade tributária não são imposto: registe-os numa conta de despesa, não em `Tax payable`.

## Bloquear o período

Depois de entregar a declaração, defina a [data de bloqueio](/accountants/lock-date/) para o último dia do período, para que os valores declarados não possam mudar.

## Declarações específicas de cada país

As declarações de alguns países têm campos que não correspondem um a um aos códigos de imposto. Veja em `Extensions`, na barra superior, o que há para o seu país: várias extensões fornecem uma folha de trabalho ou uma declaração no formato oficial. Consulte [Extensões](/customize/extensions/).
