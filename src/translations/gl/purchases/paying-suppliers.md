---
title: "Pagar aos provedores"
description: "Rexistra o pagamento das facturas dos provedores, os pagamentos parciais, os pagamentos por adiantado e as compensacións."
sourceHash: "f6985db32757"
---
Cando pagas a factura dun provedor, rexistras un pagamento a `Accounts payable`. O gasto xa se contou cando introduciches a factura de compra, así que o pagamento non debe ir outra vez a unha conta de gastos.

## O camiño rápido

1. Abre a factura de compra con `View`.
2. Fai clic en `Copy to` → `New Payment`.
3. Manager enche o provedor, a conta, a factura e o saldo pendente. Indica a `Date` e escolle a conta en `Paid from`.
4. Fai clic en `Create`.

## O camiño longo

Nun pagamento novo:

1. `Payee`: `Supplier`, e escolle o provedor.
2. Na liña, `Account`: `Accounts payable`. Despois escolle o `Supplier`, e a `Invoice` ou déixaa en `Automatic`.
3. Introduce o importe.

## Que fai

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a pagar (o provedor) | 550.00 | |
| Efectivo e equivalentes de efectivo (a conta bancaria) | | 550.00 |

## Varias facturas nun só pagamento

Engade unha liña por factura, ou usa unha soa liña con `Invoice` en `Automatic`. A asignación automática funciona igual que cos clientes: os cartos van ás facturas sen pagar do provedor por orde de data de vencemento. Consulta [Cobrar](/sales/getting-paid/) para ver a regra e un exemplo que podes probar.

Para pagar todo o que lle debes a un provedor, con cada factura indicada: abre `Reports` → `Supplier Statements (Unpaid Invoices)`, mira o extracto do provedor e fai clic en `Copy to` → `New Payment`. O pagamento ten unha liña por cada factura sen pagar. Elimina as liñas que non vaias pagar, escolle a conta en `Paid from` e fai clic en `Create`.

## Pagamentos parciais

Introduce o que pagaches. A factura conserva un `Balance due` polo resto.

## Pagar por adiantado

Algúns provedores queren un anticipo antes de entregar.

1. Rexistra un pagamento a `Accounts payable` → o provedor, sen factura.
2. O estado do provedor pasa a ser `Overpaid`: débeche as mercadorías ou os cartos.
3. Cando chegue a súa factura e a introduzas, o anticipo aplícaselle automaticamente.

No anticipo:

- Non escollas un `Item`, aínda que o anticipo sexa para existencias. Aínda non se comprou nada. As mercadorías rexístraas a factura de compra.
- Deixa `Tax Code` baleiro, agás que as túas normas fiscais consideren que o propio anticipo está suxeito a imposto. Pregúntalle ao teu contable se non estás seguro.

O mesmo tratamento vale para o depósito dun hotel, un pagamento anticipado a unha compañía de subministracións ou a fianza que un inquilino lle paga ao arrendador, sempre que o provedor che vaia facturar máis adiante. O anticipo só o consome unha factura de compra. Un simple pagamento a unha conta de gastos déixao aí parado.

## Descontos por pronto pagamento

Un provedor ofrece un 5% de desconto se pagas en 10 días. Ti acéptalo. O desconto é unha redución do prezo, e hai que dicirllo a Manager, ou a factura queda cun 5% sen pagar.

Unha factura por 300.00 máis un 10% de imposto son 330.00. Pagas 313.50. O desconto é de 16.50.

**Cunha nota de débito.** Introduce unha [nota de débito](/purchases/debit-notes/) para o provedor, coa factura escollida en `Purchase Invoice`:

- Liña: a mesma conta de gastos que a factura, ou unha conta propia como «Descontos recibidos» se queres ver canto aforras. `Unit price` 16.50, o mesmo `Tax Code`, e `Amounts are tax inclusive` marcado.

O saldo da factura baixa a 313.50. Paga ese importe.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a pagar (o provedor) | 16.50 | |
| A conta de gastos | | 15.00 |
| Impostos por pagar | | 1.50 |

**Sen nota de débito.** Pon o desconto no propio pagamento, como unha segunda liña cun importe negativo:

| Liña | Conta | Código de imposto | Importe |
|---|---|---|--:|
| 1 | `Accounts payable` → o provedor → a factura | | 330.00 |
| 2 | A conta de gastos | 10% | −16.50 |

O pagamento suma 313.50, a factura queda pagada por completo e os asentos son os mesmos.

Se a factura tiña liñas con tipos impositivos distintos, usa unha liña de desconto por cada tipo.

::: warning O desconto reduce o imposto?
Na maioría dos sitios un desconto por pronto pagamento baixa o prezo, así que tamén baixa o imposto que podes deducir, como se ve arriba. Nalgúns non é así. Nese caso, deixa a liña do desconto sen código de imposto. Comproba a norma do teu país.
:::

## Un provedor concédeche un aboamento

Se o provedor reduce o que lle debes, introduce unha [nota de débito](/purchases/debit-notes/). Se che devolve cartos, rexistra un recibo do provedor a `Accounts payable`.

## Compensar co saldo dun cliente

Cando a mesma parte é á vez cliente e provedor e acordades compensar os dous saldos, usa un asento de diario (en Manager, «Entrada do xornal»):

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a pagar → o provedor | 300.00 | |
| Contas a cobrar → o cliente | | 300.00 |

## Planificar que pagar

`Reports` → `Aged Payables` mostra as facturas sen pagar por antigüidade. Na pestana `Purchase Invoices`, ordena por `Due date` ou por `Days overdue`.

## Pagamentos que chegan nunha importación bancaria

Se pagas desde a banca electrónica e importas o extracto, o pagamento chega sen categorizar. Categorízao en `Accounts payable` → o provedor. Unha [regra bancaria](/banking/bank-rules/) pode facelo cos provedores aos que pagas con regularidade.
