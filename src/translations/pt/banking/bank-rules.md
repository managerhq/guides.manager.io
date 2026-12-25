---
title: "Regras bancárias"
description: "Ensine o Manager a categorizar por si as transações bancárias importadas, com base nas palavras das suas descrições."
sourceHash: "aab639849be3"
---
Uma regra bancária diz: “quando uma transação importada tiver este aspeto, categorize-a desta forma”. Depois de alguns meses a criar regras, a maior parte de cada importação categoriza-se sozinha.

As regras aplicam-se apenas a transações importadas e não categorizadas. Nunca alteram transações que introduziu à mão ou que já categorizou.

## Criar uma regra

A forma mais fácil é a partir da lista de transações não categorizadas: junto a uma transação sem regra correspondente, utilize o botão para criar uma regra. O Manager preenche a descrição por si.

Também pode ir a `Settings` → `Bank Rules`. Há duas listas: `Receipt Rules` para o dinheiro que entra e `Payment Rules` para o dinheiro que sai. Clique em `New Receipt Rule` ou em `New Payment Rule`.

### As condições

Para a regra corresponder, todas as condições têm de ser verdadeiras.

| Condição | Significado |
|---|---|
| `If bank account is:` | A regra aplica-se apenas a esta conta. Deixe vazio para qualquer conta |
| `... and amount is` | `Any amount`, `Exactly`, `More than` ou `Less than` um determinado valor |
| `... and description contains` | Uma ou mais palavras ou expressões. A descrição da transação tem de conter todas elas. Não se distinguem maiúsculas de minúsculas |

Uma regra precisa de pelo menos uma palavra da descrição. Uma regra sem nenhuma nunca corresponde.

### O resultado

| Campo | Significado |
|---|---|
| `Paid by` ou `Payee` | O cliente, o fornecedor ou outro nome a colocar na transação |
| Linhas | Uma ou mais linhas, cada uma com um valor em `Account` ou `Item` e, opcionalmente, `Description`, `Tax Code` e `Division` |

Para dividir uma transação, adicione mais de uma linha. Cada linha recebe um valor em `Exact amount` ou em `Percentage`. As percentagens aplicam-se ao que resta depois de retirados os valores exatos.

## Exemplos

**Aluguer pago a um senhorio**

- A descrição contém: `ACME PROPERTY`
- Linha: conta `Rent`

**Comissões bancárias, que são sempre pequenas**

- A descrição contém: `FEE`
- O valor é: `Less than` 50
- Linha: conta `Bank charges`

**Uma conta de telefone que é 30% particular**

- A descrição contém: `TELCO MOBILE`
- Linha 1: conta `Telephone`, `Percentage` 70
- Linha 2: conta `Capital Accounts` → proprietário → saques, `Percentage` 30

**Um cliente habitual que paga por transferência**

- A descrição contém: `BLUE HARBOUR CAFE`
- Pago com: cliente Blue Harbour Café
- Linha: conta `Accounts receivable` → Blue Harbour Café

O Manager aplica então o dinheiro à fatura por pagar mais antiga desse cliente. Consulte [Receber dos clientes](/sales/getting-paid/).

## Quando mais de uma regra corresponde

O Manager utiliza a mais específica: a regra cujas palavras da descrição são, no total, mais longas. Assim, uma regra para `FUEL STATION MAIN ST` prevalece sobre uma regra para `FUEL`.

## Aplicar as regras

1. Em `Bank and Cash Accounts`, clique no número que aparece em `Uncategorized Receipts` ou em `Uncategorized Payments`.
2. As linhas com uma regra correspondente mostram a conta sugerida.
3. Se uma sugestão estiver errada porque a regra está errada, clique em `Edit Bank Rule` na linha e corrija a regra.
4. Marque as linhas com que concorda, ou marque todas.
5. Clique em `Batch Update`.

As transações que categoriza à mão com `Edit` saem logo da lista, por isso o que marca é normalmente apenas aquilo a que as regras corresponderam.

## Conselhos para boas regras

- **Utilize o texto mais curto que seja único.** As descrições dos bancos contêm muitas vezes datas e números de referência que mudam. Faça corresponder `NETFLIX`, e não `NETFLIX.COM 0412 REF 88213`.
- **Utilize a condição do valor para distinguir** duas coisas do mesmo beneficiário, como uma assinatura mensal e uma anual.
- **Ponha o nome na regra.** As transações importadas chegam sem cliente nem fornecedor. Uma regra é a forma mais fácil de preencher `Paid by` ou `Payee`.
- **Deixe de fora os casos únicos.** Uma transação que não se vai repetir categoriza-se mais depressa com `Edit` do que com uma regra que nunca utilizará duas vezes.
- **Reveja as sugestões antes de as aplicar.** Uma regra que corresponde a `SHELL` também corresponderá a “SHELLEY CONSULTING”.
- **Faça uma limpeza.** Marque como inativas as regras de fornecedores a que já não recorre.
