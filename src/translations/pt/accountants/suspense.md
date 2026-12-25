---
title: "A conta Indefinido"
description: "O que é a conta Indefinido, o que faz com que nela entrem valores e como a saldar."
sourceHash: "a7119c5a9774"
---
`Suspense` é a conta onde o Manager coloca um valor quando não sabe a que conta ele pertence. Permite guardar trabalho por concluir sem que os livros fiquem desequilibrados.

Aparece no separador `Summary`, em `Equity`, apenas quando tem saldo. **Uma contabilidade concluída não tem a linha Indefinido.**

Não é possível criar, renomear, mover nem eliminar a conta `Suspense`, e ela não consta do plano de contas. Sempre que um formulário mostra `Suspense` na cor cinzenta num campo de conta vazio, é para aí que o valor irá até escolher alguma coisa.

## O que faz entrar valores na conta Indefinido

| Causa | Como corrigir |
|---|---|
| Uma linha de um recibo, pagamento ou fatura não tem nada no campo `Account` nem no campo `Item` | Abra o documento e escolha a conta |
| Transações bancárias importadas que ainda não foram categorizadas | Categorize-as: consulte [Importar extratos bancários](/banking/import-bank-statements/) |
| Uma linha utiliza uma conta de controlo, mas falta a subconta, por exemplo `Accounts receivable` sem cliente ou `Fixed assets, at cost` sem ativo | Escolha o cliente, o fornecedor, o ativo, o trabalhador ou outra subconta |
| Um movimento do diário cujos débitos e créditos diferem | Corrija o movimento |
| Um recibo ou pagamento com a opção `Fixed total` marcada, em que a soma das linhas não dá o total | Corrija as linhas ou o total |
| Um recibo ou pagamento sem conta bancária escolhida | Escolha a conta |
| Um item sem inventário que não tem conta definida | Defina a conta no item, em `Settings` → `Non-inventory Items` |
| Um item de recibo de vencimento que não tem conta definida | Defina a conta em `Settings` → `Payslip Items` |
| Um reembolso de despesa sem nada escolhido no campo `Paid by` | Abra o reembolso e escolha quem pagou |

## Saldá-la

1. No separador `Summary`, clique no saldo da conta `Suspense`.
2. O Manager enumera todas as transações que contribuem para ele.
3. Abra cada uma com o botão `Edit` e complete-a.

Quando a última estiver corrigida, a linha desaparece.

::: warning Não salde a conta Indefinido com um movimento do diário
Um movimento do diário que passa o saldo para outro lugar faz desaparecer a linha e deixa todas as transações com defeito tal como estavam. O balanço e a demonstração de resultados ficam então ambos errados, e os problemas tornam-se muito mais difíceis de encontrar. Corrija as próprias transações.
:::

::: tip Muitas de uma vez
Se dezenas de transações estiverem na conta Indefinido pelo mesmo motivo, por exemplo centenas de linhas bancárias importadas, não as corrija uma a uma. Utilize [regras bancárias](/banking/bank-rules/) para as linhas importadas, ou a função `Batch Update` para tudo o resto. Consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/).
:::

## Devo alguma vez lançar na conta Indefinido de propósito?

Por vezes, e por pouco tempo. Se entrar dinheiro e ainda não souber a que se refere, registá-lo sem conta é melhor do que adivinhar: ficará na conta `Suspense`, onde não o pode esquecer. Volte a ele e corrija-o assim que souber.

Não a utilize como destino permanente de coisa nenhuma e salde-a antes de produzir relatórios para uma declaração de impostos ou para o seu contabilista.
