---
title: "Notas de crédito e reembolsos"
description: "Reduce o que che debe un cliente por devolucións, erros ou descontos, e devólvelle cartos."
sourceHash: "d6652e82c708"
---
Unha nota de crédito é o contrario dunha factura. Reduce o que che debe o cliente e reduce os teus ingresos no mesmo importe. Úsaa cando:

- o cliente devolve mercadoría,
- cobraches de máis,
- acordas un desconto despois de facturar, ou
- emitiuse unha factura que non se debería ter emitido e o cliente xa a ten.

Activa `Credit Notes` con `Customize`.

## Crear unha nota de crédito

O xeito máis rápido é partir da factura: ábrea e usa `Copy to` → `New Credit Note`. Manager copia o cliente e as liñas e vincula a nota de crédito coa factura. Elimina as liñas que non se van aboar e axusta as cantidades ou os prezos.

Ou fai clic en `New Credit Note` na pestana `Credit Notes`.

| Campo | Que indicar |
|---|---|
| `Issue date` | A data do aboamento |
| `Reference` | O número da nota de crédito |
| `Customer` | A quen se lle fai o aboamento |
| `Sales Invoice` | A factura á que corresponde. Déixao en `Automatic` para que Manager aplique o aboamento ás facturas máis antigas do cliente |
| Liñas | O que se aboa: o mesmo artigo ou conta, a mesma cantidade e o mesmo prezo que na factura |
| `Amounts are tax inclusive` | Igual que na factura |
| `Also acts as delivery note` | Para artigos de inventario devoltos: a mercadoría volve ás existencias con esta nota de crédito |

Indica as cantidades e os importes como números positivos. Unha nota de crédito xa significa «menos».

::: tip Unha rebaixa do prezo sen devolución
Se fas unha rebaixa nun artigo de inventario e o cliente queda coa mercadoría, deixa `Qty` baleiro nesa liña e indica o importe da rebaixa en `Unit price`. Sen cantidade, a nota de crédito reduce os ingresos e non toca as existencias.
:::

Se usas notas de entrega e non marcas `Also acts as delivery note`, rexistra a mercadoría que volve cunha [nota de entrega](/sales/delivery-notes/) que teña un valor negativo en `Qty`.

## Que efecto ten

Unha nota de crédito de 200 máis un 10% de imposto:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Ventas | 200.00 | |
| Impostos por pagar | 20.00 | |
| Contas a cobrar (o cliente) | | 220.00 |

- Se a factura está sen pagar, o seu saldo pendente baixa en 220.
- Se a factura xa estaba pagada, o cliente ten agora un saldo ao seu favor de 220 na súa conta. O seu estado pasa a ser `Overpaid`.

No caso dos artigos de inventario, a mercadoría devolta volve a `Inventory on hand` e o custo das vendas revértese.

## Devolver os cartos

Se o cliente ten un saldo ao seu favor e quere un reembolso en vez de gardalo para a próxima vez, rexistra un pagamento:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, e escolle o cliente.
3. Liña: en `Account`, `Accounts receivable`, e despois o cliente. Importe: o do reembolso.
4. `Create`.

O saldo do cliente volve a cero. Indica o importe como un número positivo. Se o reembolso corresponde a unha soa factura, escóllea en `Invoice`; se non, déixao en `Automatic`.

::: warning O pagamento só move cartos
Un pagamento de reembolso a `Accounts receivable` non reduce os teus ingresos nin os teus impostos, nin devolve mercadoría ás existencias. Iso faino a nota de crédito. Se ao cliente lle corresponde un reembolso por unha devolución ou por un cobramento excesivo, emite primeiro a nota de crédito e despois paga o saldo a favor que esta crea.
:::

## Reembolsar unha venda ao contado

Unha venda rexistrada cun recibo e sen factura nunca pasou por `Accounts receivable`, así que unha nota de crédito non ten nada que reducir. Reverte a venda do mesmo xeito no que se rexistrou: cun recibo, usando números negativos.

1. Abre o recibo orixinal e fai clic en `Clone`, ou comeza cun `New Receipt`.
2. Conserva unha liña por cada cousa que se reembolsa, co mesmo valor en `Item` ou `Account` e o mesmo `Tax Code` que na venda.
3. Pon en negativo `Qty` para a mercadoría que volve. Se non hai columna `Qty`, marca `Column` → `Qty`. Para unha rebaixa sen devolución, deixa `Qty` baleiro e indica o importe como un número negativo.
4. `Create`. O recibo ten un total negativo: saen cartos da conta bancaria, e os ingresos e os impostos baixan.

::: warning Non reembolses vendas de artigos cun pagamento
Nun pagamento, un artigo de inventario significa que o estás a mercar. Un reembolso rexistrado así trátase como unha compra: non reverte a venda nin o seu custo, e cambia o custo medio do artigo. Un recibo cunha cantidade negativa trátase como unha venda á inversa. A mercadoría volve a `Inventory on hand` e o custo das vendas anúlase.
:::

Se o comprador ao contado tamén está dado de alta como cliente e prefire ter un saldo ao seu favor na súa conta antes que recuperar os cartos, podes emitir unha nota de crédito no seu lugar.

## Cal usar

| Situación | Que facer |
|---|---|
| A factura ten un erro e aínda non se enviou | Edita a factura |
| A factura enviouse e hai que anular unha parte | Nota de crédito por esa parte |
| A factura enviouse e está toda mal | Nota de crédito polo importe total e despois unha nova factura correcta |
| Reembólsase unha venda ao contado sen factura | Un recibo negativo. Consulta [Reembolsar unha venda ao contado](#refunding-a-cash-sale) |
| O cliente pagou de máis por erro | Ningunha nota de crédito. O exceso xa é un saldo ao seu favor. Reembólsao cun pagamento ou déixao para a próxima factura |
| Un cliente non vai pagar nunca | Nota de crédito se as túas normas fiscais che permiten recuperar o imposto; se non, un [asento de diario](/accountants/journal-entries/) por débeda incobrable |
