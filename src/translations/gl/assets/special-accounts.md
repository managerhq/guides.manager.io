---
title: "Contas especiais"
description: "Un lugar flexible para préstamos, depósitos, retencións e calquera outra cousa para a que necesites moitos saldos separados."
sourceHash: "d98f10bb54f2"
---
Ás veces necesitas moitas contas do mesmo tipo, cada unha co seu propio saldo, que non son nin clientes, nin provedores, nin empregados, nin contas bancarias. Crear para cada unha unha conta separada no plan de contas enchería de máis o teu balance de situación. As contas especiais resolven isto.

Unha conta especial funciona como un cliente ou un provedor: ten o seu propio saldo, e todas as contas especiais dun mesmo tipo súmanse nunha soa liña do balance de situación.

## Para que serven

| Uso | Cada conta especial é | Conta de control dentro de |
|---|---|---|
| Préstamos que recibiches | Un préstamo | Pasivo |
| Préstamos que concediches | Un prestatario | Activo |
| Fianzas que gardas de clientes ou inquilinos | Un cliente ou un inquilino | Pasivo |
| Depósitos que pagaches | Un arrendador ou un provedor | Activo |
| Retencións de garantía en contratos | Un contrato | Activo ou pasivo |
| Diñeiro que custodias por conta de clientes | Un cliente | Pasivo |
| Contas de préstamo de administradores ou accionistas | Unha persoa | Pasivo ou activo |
| Tarxetas regalo e saldo de tenda | Unha tarxeta ou un cliente | Pasivo |

As contas especiais son só contas de balance. Non se poden usar para ingresos nin para gastos.

## Configuración

1. Activa `Special Accounts` con `Customize`.
2. Decide onde van no balance de situación. De forma predeterminada, todas as contas especiais se agrupan nunha liña chamada `Special Accounts` dentro do activo. Para o pasivo, ou para separar tipos distintos, crea contas de control personalizadas: `Settings` → `Control Accounts`, para contas especiais, `New Control Account`, cun nome como «Préstamos a pagar» e o grupo do balance de situación que corresponda. Consulta [Contas de control](/accountants/control-accounts/).
3. Fai clic en `New Special Account`.

| Campo | Que introducir |
|---|---|
| `Name` | Por exemplo «Préstamo de equipos, First Bank» |
| `Code` | Opcional |
| `Currency` | Se o saldo se leva nunha moeda estranxeira |
| `Tax Code` | Un código de imposto predeterminado para as transaccións da conta, se o hai |
| `Division` | Se usas divisións |
| `Control account` | A conta de control na que se agrupa |

## Como usala

En calquera liña dun recibo, dun pagamento, dunha factura ou dun asento de diario, escolle a conta de control (por exemplo «Préstamos a pagar») e despois a conta especial.

::: example Un préstamo
1. Conta de control «Préstamos a pagar» dentro do pasivo. Nela, a conta especial «Préstamo de equipos, First Bank».
2. Chega o préstamo: recibo de 30,000 en «Préstamos a pagar» → «Préstamo de equipos, First Bank».
3. Cada mes devolves 900, dos que 200 son xuros: pagamento con dúas liñas, 700 na conta especial e 200 nunha conta «Gastos por xuros».

A pestana `Special Accounts` mostra o saldo que aínda se debe.
:::

::: example A fianza dun cliente
1. Conta de control «Fianzas de clientes» dentro do pasivo. Unha conta especial por cliente.
2. Fianza recibida: recibo na conta especial.
3. Fianza devolta: pagamento na conta especial.
:::

::: example Diñeiro custodiado por conta doutros
Unha administradora de fincas cobra o alugueiro para os propietarios dos edificios que leva. Crea unha conta de control «Fondos de terceiros a pagar» dentro do pasivo e unha conta especial para cada inmoble. O alugueiro cobrado vai á conta especial do inmoble. Os cartos que se lle entregan ao propietario, ou que se gastan no inmoble, saen dela. O balance de situación mostra unha soa liña por moitos inmobles que administre, e a pestana `Special Accounts` mostra o que se custodia para cada un.
:::

::: example Saldo de tenda
1. Conta de control «Saldo de tenda» dentro do pasivo. Unha conta especial por cada tarxeta regalo ou cliente.
2. Véndese unha tarxeta regalo por 400: recibo na conta especial.
3. O cliente compra algo por 500 e usa a tarxeta: un recibo con dúas liñas, 500 na túa conta de vendas e −400 na conta especial. O cliente paga os 100 restantes.

A conta especial volve a cero, así que o mesmo saldo non se pode usar dúas veces. Podes consultar o saldo dun cliente na pestana `Special Accounts` aínda que esqueza a tarxeta.
:::

Cando unha conta especial xa non se vai usar máis, como un préstamo que xa se devolveu, edítaa e marca `Inactive`. Non se pode eliminar mentres haxa transaccións que se refiran a ela.

## Conta especial ou outra cousa?

| Necesitas | Usa |
|---|---|
| Un ou dous préstamos | Abonda cunha simple conta de pasivo no plan de contas |
| Moitos saldos do mesmo tipo | Contas especiais |
| Un saldo por propietario | [Contas de capital](/assets/capital-accounts/) |
| Un saldo por cliente por bens e servizos | [Clientes](/sales/customers/) |
| Un anticipo dun cliente a conta dunha factura | A propia conta do cliente: consulta [Cobrar](/sales/getting-paid/) |
