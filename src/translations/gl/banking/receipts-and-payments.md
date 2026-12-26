---
title: "Recibos e pagamentos"
description: "Rexistra o diñeiro que entra e o que sae. Todos os campos dos formularios, cos casos máis habituais resoltos paso a paso."
sourceHash: "1afc8d0c0824"
---
Un **recibo** rexistra diñeiro que chega a unha conta bancaria ou de efectivo. Un **pagamento** rexistra diñeiro que sae dunha. Entre os dous cobren a maior parte do que rexistra unha pequena empresa.

Os dous formularios son simétricos, así que esta guía describe o recibo e sinala en que se diferencia o pagamento.

## Rexistrar un recibo

Abre `Receipts` e fai clic en `New Receipt`.

| Campo | Que introducir |
|---|---|
| `Date` | O día en que se recibiu o diñeiro |
| `Reference` | Opcional: un número de recibo, ou a referencia do extracto bancario |
| `Paid by` | Quen pagou: `Customer`, `Supplier` ou `Other`. Con `Other` podes escribir calquera nome |
| `Received in` | A conta bancaria ou de efectivo na que entrou o diñeiro |
| `Cleared` | Só para contas que poden ter transaccións pendentes. Consulta [Contas bancarias e de efectivo](/banking/bank-accounts/) |
| `Description` | Resumo opcional de todo o recibo |

Despois veñen as liñas. Cada liña di a que correspondía cada parte do diñeiro.

| Columna | Que introducir |
|---|---|
| `Item` | Opcional. Un artigo de inventario ou un artigo non inventariado. Enche o resto da liña |
| `Account` | A que correspondía o diñeiro |
| `Description` | Detalle opcional |
| `Qty` (unidades), `Unit price` | Aparecen se activas esas columnas. Se non, hai só unha columna `Amount` (o importe). Manager dálles en galego o mesmo nome, «Cantidade», ás dúas |
| `Tax Code` | Aparece cando xa tes códigos de imposto |
| `Project`, `Division` | Aparecen se os usas e a conta os admite |

Fai clic en `Add line` para repartir un recibo entre varias contas. Fai clic en `Create` cando remates.

Nun **pagamento**, `Paid by` pasa a ser `Payee` e `Received in` pasa a ser `Paid from`. Todo o demais é igual.

## Escoller a conta

A conta responde á pregunta «a que correspondía este diñeiro?».

| Situación | Conta que escoller |
|---|---|
| Unha venda ao contado | A túa conta de ingresos por vendas, ou escolle o artigo de inventario |
| Un cliente que paga unha factura | `Accounts receivable`, despois o cliente e despois a factura |
| Pagar a factura dun provedor | `Accounts payable`, despois o provedor e despois a factura |
| Pagar un gasto que nunca introduciches como factura | A conta de gastos: alugueiro, electricidade, combustible |
| O propietario que achega diñeiro ou o retira | `Capital Accounts`, despois o propietario |
| Pagar o salario dun empregado | `Employee clearing account`, despois o empregado |
| Comprar equipamento | `Fixed assets, at cost`, despois o activo |
| Pagarlle impostos á Administración | `Tax payable` |
| Un préstamo recibido ou devolto | A conta do préstamo |
| Xuros bancarios cobrados, comisións bancarias pagadas | Unha conta de ingresos, unha conta de gastos |

Se non tes claro se algo é sequera un ingreso ou un gasto, le [Cousas que non son ingresos nin gastos](/concepts/not-income-not-expense/).

Se deixas `Account` baleiro, o importe vai a `Suspense` ata que volvas e escollas unha conta.

## Os impostos nos recibos e nos pagamentos

Os importes dos recibos e dos pagamentos trátanse como importes **con impostos incluídos**, a non ser que indiques o contrario. Se recibiches 110 e o código de imposto é do 10%, introduce 110 e Manager calcula que 100 son ingresos e 10 son impostos.

Marca `Amounts are tax exclusive` se os importes que escribes son sen impostos.

É o contrario do que pasa nas facturas, onde os importes non inclúen os impostos a non ser que marques `Amounts are tax inclusive`. Consulta [O imposto nas transaccións](/tax/tax-on-transactions/).

## Opcións debaixo das liñas

| Opción | Que fai |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Engade esas columnas ás liñas |
| `Amounts are tax exclusive` | Os impostos súmanse aos importes |
| `Fixed total` | Introduces o total que se moveu realmente no banco. Se as liñas suman outra cifra, a diferenza vai a `Suspense`. É útil cando coñeces o total pero aínda non calculaches a repartición |
| `Custom title` | Cambia o título do documento impreso |
| `Footers` | Engade texto ao pé do documento impreso |

## Exemplos resoltos

### Unha venda ao contado

Un cliente compra mercadoría por 55.00, co 10% de impostos incluído, e paga en efectivo.

- `Received in`: Caixa da tenda. `Paid by`: `Other`.
- Liña: `Account` Vendas, `Tax Code` 10%, importe 55.00.

Manager rexistra 50.00 de vendas e 5.00 de impostos que se deben.

Unha venda ao contado non ten por que pagarse con billetes e moedas. É calquera venda na que o cliente paga no momento, de maneira que non fai falta factura. Unha tenda con moitas vendas pequenas pode introducir un só recibo pola recadación de todo o día, en vez dun por cada venda.

::: note O que deixa fóra unha venda ao contado
Un recibo que vai directamente a unha conta de ingresos ou a un artigo nunca pasa por `Accounts receivable`. Por iso non consome un saldo a favor que o cliente teña contigo, e non aparece no extracto de conta do cliente, aínda que escollas o cliente en `Paid by`. Se necesitas calquera das dúas cousas, emite unha factura de venda e rexistra o recibo contra ela. O mesmo vale cando lle compras a un provedor cun simple pagamento.
:::

### Un cliente paga unha factura

O camiño rápido: abre a factura, fai clic en `Copy to` → `New Receipt`, escolle a conta bancaria e fai clic en `Create`. Consulta [Cobrar](/sales/getting-paid/).

### Un pagamento que cobre varias cousas

Págaslle 1,340 a unha ferraxaría: 900 de materiais para un traballo, 240 de ferramentas e 200 de produtos de limpeza.

- Tres liñas, cada unha coa súa conta e o seu importe.

O extracto bancario mostra unha soa retirada de 1,340 e Manager tamén, mentres que os teus gastos quedan repartidos correctamente.

### Unha devolución dun provedor

- `Paid by`: `Supplier`, e escolle o provedor.
- Liña: a mesma conta de gastos á que foi a compra orixinal. A devolución reduce ese gasto.

Se a compra orixinal era unha factura de compra cunha nota de débito, usa `Accounts payable` e o provedor. Consulta [Notas de débito](/purchases/debit-notes/).

### Un pagamento que vén devolto

O cheque dun cliente devólvese sen pagar, ou o banco retira un ingreso. Consulta [Pagamentos devoltos e anulados](/banking/bounced-payments/).

## As listas

As listas `Receipts` e `Payments` mostran a data, cando se liquidou a transacción, a referencia, quen pagou ou a quen se lle pagou, a conta bancaria, a descrición, as contas usadas e o importe. Usa `Search` para atopar unha transacción polo importe, polo nome ou pola referencia.

As transferencias entre contas non están nestas listas. Teñen a súa propia pestana. Os tres tipos aparecen xuntos cando fas clic no saldo dunha conta na pestana `Bank and Cash Accounts`.

## Pasar moitas liñas a outra conta

`Find & recode`, na parte inferior das pestanas `Receipts` e `Payments`, cambia a conta ou o código de imposto de moitas liñas á vez.

1. Fai clic en `Find & recode`. Manager lista as liñas dos recibos (ou dos pagamentos), unha fila por liña, de maneira que se pode cambiar unha liña dunha transacción repartida sen tocar as outras.
2. Escribe na caixa de busca para acurtar a lista. Busca na data, na conta bancaria, na descrición, na conta e no código de imposto.
3. Marca as liñas que queres cambiar.
4. Na parte inferior, escolle o novo valor de `Account`, o novo código de imposto ou as dúas cousas. O que deixes baleiro queda como está.
5. Fai clic en `Bulk Update`.

As liñas que teñen un artigo non aparecen na lista, porque é o artigo o que decide a súa conta.

::: example Dividir unha conta de ingresos en tres
Unha empresaria de catering rexistrou todas as vendas nunha única conta «Vendas». Agora quere ver por separado as vodas e os eventos privados. Cámbialle o nome a «Vendas» por «Catering para empresas», engade dúas contas de ingresos, busca os recibos das vodas en `Find & recode`, márcaos e pásaos a «Vodas». Despois fai o mesmo cos eventos privados.
:::

Tamén é o arranxo rápido cando unha [regra bancaria](/banking/bank-rules/) mandou liñas importadas á conta equivocada, ou cando o teu contable decide ao peche do exercicio que todo un grupo de pagamentos debe ir noutra conta de gastos.

## Recibos e pagamentos que non tecleas

- **Os extractos bancarios importados** crean recibos e pagamentos por ti. Consulta [Importar extractos bancarios](/banking/import-bank-statements/).
- **Os recibos e pagamentos recorrentes**, como o alugueiro, pódense configurar unha soa vez. Consulta [Transaccións recorrentes](/customize/recurring-transactions/).
- **Copiar a**, desde unha factura, enche un recibo ou un pagamento para ela.
