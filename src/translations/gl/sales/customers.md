---
title: "Clientes"
description: "Engade as persoas e empresas ás que vendes a crédito, consulta o que debe cada unha e envía extractos de conta."
sourceHash: "810b109ce1fd"
---
Un cliente en Manager é alguén a quen lle envías facturas e que paga máis tarde. Non precisas unha ficha de cliente para quen paga no momento: rexistra un [recibo](/banking/receipts-and-payments/) e escribe o seu nome.

Activa a pestana `Customers` con `Customize`.

## Engadir un cliente

Abre `Customers`, fai clic en `New Customer`, enche o formulario e fai clic en `Create`.

| Campo | Para que serve |
|---|---|
| `Name` | O nome do cliente, que se imprime nos documentos |
| `Code` | Opcional. Podes escribir o código en vez do nome ao escoller o cliente |
| `Credit limit` | O máximo que estás disposto a que che deban. Manager amosa canto crédito queda. Non che impide facturar por riba do límite |
| `Currency` | Aparece se tes moedas estranxeiras. Todos os orzamentos, pedidos, facturas e notas de crédito deste cliente estarán entón nesa moeda |
| `Billing address` | Énchese automaticamente nos orzamentos, pedidos, facturas e notas de crédito |
| `Delivery address` | Énchese nas notas de entrega. Aparece se usas a pestana `Delivery Notes` |
| `Email` | Úsase cando lle envías un documento ao cliente por correo electrónico |
| `Division` | Aparece se usas divisións |
| `Control account` | Aparece se creaches contas de control personalizadas para clientes |
| `Autofill` → `Sales Invoice` → `Due date` | As túas condicións de pagamento para este cliente, por exemplo `Net` 30 `Days`. As novas facturas do cliente comezan con estas condicións |
| `Autofill` → `Billable Time` → `Hourly rate` | Aparece se usas o tempo facturable |
| `Inactive` | Oculta o cliente das listas. O historial consérvase |

::: tip Para que serven os códigos
O campo `Code` permite distinguir dous clientes co mesmo nome. Tamén che permite dar de alta cada departamento ou sucursal dun cliente grande como un cliente de seu, cada un coas súas facturas e o seu saldo.
:::

Para calquera outro dato que queiras gardar dun cliente, como unha ruta de repartición ou unha zona de vendas, engade un [campo personalizado](/customize/custom-fields/).

Un cliente novo non debe nada. Se un cliente xa che debía cartos cando comezaches a usar Manager, introduce as súas facturas sen pagar: consulta [Saldos iniciais](/accountants/starting-balances/).

## Eliminar un cliente

Só podes borrar un cliente mentres nada faga referencia a el: `Edit` e despois `Delete`. En canto un cliente ten facturas ou outras transaccións, Manager négase e enumera o que fai referencia a el. Nese caso, marca `Inactive`. Desmárcao se o cliente volve.

## Ler a lista

Usa `Edit columns` para escoller as columnas. As máis útiles:

| Columna | Significado |
|---|---|
| `Accounts receivable` | O que che debe o cliente agora, na súa moeda. Fai clic para ver as transaccións que o compoñen |
| `Status` | `Paid` cando o saldo é cero, `Unpaid` cando che debe, `Overpaid` cando es ti quen lle debe |
| `Available credit` | `Credit limit` menos `Accounts receivable`. Baleiro se non hai límite fixado |
| `Uninvoiced` | O tempo facturable e os gastos facturables do cliente que aínda non facturaches. Fai clic para facturalos |
| `Qty to deliver` | A mercadoría que lle facturaches ao cliente pero que aínda non entregaches |
| `Qty to invoice` | A mercadoría que lle entregaches ao cliente pero que aínda non facturaches |
| `Withholding tax receivable` | O imposto que o cliente reteu nos pagamentos e polo que estás á espera dun certificado |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Cantos documentos de cada tipo ten o cliente (as «Notas de venta» son os orzamentos). Fai clic nun número para velos |

O total da columna `Accounts receivable` é a liña `Accounts receivable` do teu balance de situación.

## Un cliente con saldo ao seu favor

`Overpaid` e un valor negativo en `Accounts receivable` significan que lle debes cartos ao cliente. Isto ocorre cando:

- pagou un anticipo antes de que facturases,
- pagou dúas veces ou pagou de máis, ou
- emitiches unha nota de crédito despois de que pagase.

O saldo a favor consómese automaticamente coa súa seguinte factura. Se prefires devolverlle os cartos, consulta [Notas de crédito e reembolsos](/sales/credit-notes/).

## Extractos de conta

Un extracto de conta é un resumo que lle envías a un cliente para lembrarlle o que debe. Hai dous tipos, os dous en `Reports`:

| Informe | Amosa | Úsao |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Cada factura sen pagar, coa súa data de vencemento e o seu saldo | Para reclamar o pagamento |
| `Customer Statements (Transactions)` | Todas as facturas, notas de crédito e pagamentos dun período, cun saldo acumulado | Cando un cliente quere contrastar os seus rexistros cos teus |

Fai clic no informe, despois en `New Report`, escolle o cliente e as datas, e fai clic en `Create`. Desde o extracto de conta podes usar `Print`, xerar un `PDF` ou envialo con `Email`.

Un extracto de conta non ten ningún efecto nas túas contas. Nun extracto de conta de transaccións, as facturas son cargos (o cliente debe máis) e os pagamentos son aboamentos (o cliente debe menos).

::: note As vendas ao contado non aparecen nos extractos de conta
Un extracto de conta amosa o que pasou polo saldo de `Accounts receivable` do cliente. Unha venda rexistrada só como un recibo a unha conta de ingresos nunca tocou ese saldo, así que non aparece, aínda que escolleses o cliente en `Paid by`.
:::

## Quen che debe e con canto atraso

`Reports` → `Aged Receivables` enumera as facturas sen pagar segundo o atraso que levan. Consúltao cada semana. Consulta [Todos os informes](/reports/all-reports/).

## Portal do cliente

Nas edicións de servidor e na nube podes deixar que un cliente consulte en liña os seus propios documentos.

### Crear un portal

Vai a `Settings` → `Customer Portals`, fai clic en `New Customer Portal`, escolle o cliente e marca o que pode ver: orzamentos, pedidos de venda, facturas de venda, notas de crédito, notas de entrega.

### Darlle acceso ao cliente

Non hai nome de usuario nin contrasinal. O portal é un enderezo web que contén un identificador longo e aleatorio, e quen teña o enderezo pode abrilo.

1. En `Settings` → `Customer Portals`, fai clic en `View` no portal.
2. O campo `Customer Portal` amosa unha ligazón, `Go to Customer Portal`. Copia o enderezo da ligazón.
3. Envíalle o enderezo ao cliente.

### Que ve o cliente

- Unha páxina `Summary` co seu nome, o enderezo de facturación, o enderezo de entrega e o correo electrónico tal como os tes rexistrados.
- Unha lista por cada tipo de documento que marcaches. A lista de facturas amosa o total de cada factura, o saldo pendente e se está pagada.
- Cada documento pódese abrir e imprimir.

O portal é só de lectura. O cliente non pode cambiar nada, e non pode ver recibos, extractos de conta nin informes. Le os teus datos en tempo real, así que unha factura nova ou editada aparece a próxima vez que o consulte.

### Cousas que convén saber

- O navegador do cliente ten que poder acceder ao teu Manager. Na edición na nube é sempre así. Na edición de servidor, o teu servidor ten que ser accesible desde internet. Na edición de escritorio, a ligazón só se abre no teu propio ordenador.
- Para cambiar o que ve o cliente, edita o portal e marca ou desmarca tipos de documento.
- Para pechar o portal, edítao e fai clic en `Delete`. O enderezo deixa de funcionar de inmediato.

::: warning Trata a ligazón coma unha chave
Calquera que consiga o enderezo ve os mesmos documentos, cos teus prezos. Non se pode adiviñar, pero pódese reenviar. Marca só os tipos de documento que o cliente precisa e borra o portal se o enderezo acaba en mans equivocadas.
:::

## Un provedor que tamén é cliente

Créao unha vez en cada pestana. Desde a pantalla `View` dun cliente, `Copy to` → `New Supplier` copia os datos. Os seus dous saldos lévanse por separado. Para compensar un co outro, consulta [Pagar aos provedores](/purchases/paying-suppliers/).
