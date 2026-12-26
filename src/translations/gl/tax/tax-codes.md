---
title: "Códigos de imposto"
description: "Configura o imposto sobre as vendas, o IVE ou o GST. Tipos, impostos compostos, inversión do suxeito pasivo e a conta na que se acumula o imposto."
sourceHash: "c373a0837853"
---
Se cobras imposto sobre as vendas, IVE ou GST, ou podes deducir o imposto do que compras, indícasllo a Manager cos códigos de imposto. Un código de imposto é un tipo impositivo cun nome, que pos nunha liña dunha transacción. Manager calcula entón o imposto e leva a conta do que lle debes á administración tributaria.

Se non estás rexistrado para ningún imposto destes, sáltate esta sección. Sen códigos de imposto, os campos de impostos non aparecen.

::: tip Mira primeiro se hai unha configuración xa feita
Abre `Extensions` na barra superior. Moitos países teñen un paquete que crea por ti os códigos de imposto correctos e, ás veces, os informes para a declaración. Consulta [Extensións](/customize/extensions/).
:::

## Como funciona o imposto nos teus libros

O imposto que lles cobras aos clientes non é un ingreso teu. Recádalo para o Estado. O imposto que lles pagas aos provedores, se o podes deducir, non é un gasto teu. Os dous van a unha única conta do balance de situación, `Tax payable`:

- O imposto das vendas aumenta o que debes.
- O imposto das compras redúceo.
- O saldo é o que tes que pagarlle á administración tributaria, ou o que ela che ten que devolver.

## Crear un código de imposto

Vai a `Settings` → `Tax Codes` e fai clic en `New Tax Code`.

| Campo | Que introducir |
|---|---|
| `Name` | O que vas ver ao escollelo, por exemplo «GST 10%» ou «IVE 20% xeral» |
| `Label` | Opcional. O que se imprime nos documentos en vez do nome |
| Tipo impositivo | `Zero (0%)`, `Pass-through (100%)` ou `Custom %` |
| `Rate` | Para `Custom %`: a porcentaxe |
| `Account` | Onde vai o imposto. Déixaa en `Tax payable` salvo que precises contas separadas |
| `Reverse charged` | Véxase máis abaixo |
| `Custom sales invoice title`, `Custom credit note title` | Se as facturas que usan este código teñen que titularse «Factura fiscal», por exemplo |
| `Inactive` | Oculta un código que xa non usas |

### Que códigos preciso?

Crea un para cada tratamento que a túa declaración che pida informar por separado. Un conxunto típico:

| Código | Tipo | Para |
|---|---|---|
| Tipo xeral | O tipo do teu país | A maioría das vendas e compras |
| Tipo reducido | Un tipo máis baixo | Bens e servizos gravados a un tipo reducido |
| Tipo cero | `Zero (0%)` | Operacións suxeitas ao 0%, como as exportacións. Decláranse igualmente |
| Exento | `Zero (0%)` | Operacións exentas, se a túa declaración pide o seu total |

Un código de tipo cero non calcula ningún imposto, pero a transacción aparece nos informes de impostos. Unha liña sen ningún código de imposto queda fóra dos informes de impostos. Esa é a diferenza entre «suxeito ao 0%» e «non ten nada que ver co imposto».

## Varios tipos nun só código

Nalgúns lugares cóbranse dous impostos sobre a mesma venda, como un imposto federal e outro estatal. Escolle `Custom %`, despois `Multiple rates`, e engade unha liña por cada compoñente, cos seus campos `Name`, `Rate` e `Account`. Os tipos súmanse, e os informes amosan cada compoñente.

Cada compoñente calcúlase por separado sobre o importe da liña. Se un imposto se cobra por riba doutro, introduce o tipo efectivo dese compoñente.

Se os compoñentes se lles pagan a administracións distintas, ou en datas distintas, dálle a cada compoñente a súa propia conta de pasivo. `Summary` amosa entón o que lle debes a cada administración, e a cada unha págaslle cun pagamento á súa propia conta.

::: example Imposto estatal, do condado e de transporte
Unha venda está gravada cun 4% polo estado, cun 1.5% polo condado e cun 0.75% por un distrito de transporte. Un código, «Imposto sobre as vendas 6.25%», ten tres compoñentes, que se contabilizan en «Imposto estatal sobre as vendas por pagar», «Imposto do condado sobre as vendas por pagar» e «Imposto de transporte por pagar».

As vendas que se entregan fóra do condado non levan o imposto do condado. Para esas, crea un segundo código, «Imposto sobre as vendas 4.75%», só cos compoñentes do estado e do transporte, que se contabilizan nas mesmas dúas contas.
:::

Crea un código para cada combinación de compoñentes que se poida dar. Cando cambie o tipo dun compoñente, crea códigos novos co tipo novo e mantén as mesmas contas.

## Paso a través (100%)

Con `Pass-through (100%)` todo o importe da liña é imposto. Úsao cando pagas o imposto só, sen importe neto, como o IVE á importación que se lle paga á alfándega ou a un transitario.

## Inversión do suxeito pasivo

Coa inversión do suxeito pasivo compras algo sen que che cobren o imposto e tes que declaralo ti, coma se foses á vez vendedor e comprador. É habitual nos servizos comprados no estranxeiro.

Marca `Reverse charged` nun código `Custom %`. Manager calcula entón o imposto e contabilízao dúas veces, unha como imposto debido e outra como imposto deducible. Os dous importes anúlanse en `Tax payable`, o que lle pagas ao provedor non cambia, e as dúas cifras aparecen nos teus informes de impostos.

::: example Software comprado no estranxeiro por 1,000, cunha inversión do suxeito pasivo do 5%
| Conta | Cargo | Crédito |
|---|--:|--:|
| Gastos informáticos | 1,000.00 | |
| Impostos por pagar | 50.00 | |
| Impostos por pagar | | 50.00 |
| Contas a pagar | | 1,000.00 |

Págaslle 1,000 ao provedor. Os 50 infórmanse, para este código, tanto como imposto das vendas como imposto das compras.
:::

Un código de tipo cero deixaría o mesmo saldo, pero as declaracións adoitan pedir as dúas cifras. Para iso serve un código de inversión do suxeito pasivo.

## Réximes de tipo fixo

Nun réxime de tipo fixo cóbraslles aos clientes o tipo xeral pero págaslle á administración tributaria unha porcentaxe máis baixa, e non deduces o imposto das compras. A diferenza quédache como ingreso.

Configúrao como un código `Multiple rates` con dous compoñentes:

| Compoñente | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| O imposto que ve o cliente | Por exemplo «GST» | 10 | A túa conta de impostos |
| A parte que che queda | Déixao baleiro | -3 | A mesma conta de impostos |

Ao cliente cóbraselle o 10%. Na conta de impostos só queda o 7%. O outro 3% súmase á conta de ingresos da liña.

::: example Unha venda de 100 con este código
| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a cobrar | 110.00 | |
| Ventas | | 103.00 |
| Impostos por pagar | | 7.00 |
:::

Os dous compoñentes calcúlanse sobre o importe antes de impostos. Se o teu réxime expresa a súa porcentaxe como unha parte do total con impostos incluídos, convértea primeiro. Nun réxime así, non uses código de imposto nas compras: introdúceas co imposto incluído no custo.

## Contas de impostos separadas

De forma predeterminada, todos os códigos se contabilizan en `Tax payable`. Se precisas saldos separados, por exemplo para dous impostos distintos que se lles pagan a dúas administracións, crea contas de pasivo no teu [plan de contas](/accountants/chart-of-accounts/) e escólleas en `Account` no código de imposto.

## Fai que os códigos de imposto se poñan sós

Raras veces vas querer escoller á man un código de imposto en cada liña.

| Define o valor predeterminado en | Onde | Efecto |
|---|---|---|
| Unha conta | `Settings` → `Chart of Accounts` → a conta → `Autofill` → `Tax Code` | Ao escoller a conta nunha liña ponse o código |
| Un artigo de inventario ou non inventariado | O artigo → `Autofill` → `Tax Code` | Ao escoller o artigo ponse o código |

## Cambiar un tipo

Cando o Goberno cambie un tipo, **crea un código de imposto novo** para o tipo novo e marca o antigo como `Inactive`. Non edites o tipo no código existente: iso recalcularía o imposto en todas as transaccións pasadas que o usaron.

Un código inactivo deixa de ofrecerse cando escolles un código de imposto nunha liña. As transaccións pasadas consérvano, e podes desmarcar `Inactive` se o código volve usarse. Un código que xa se usou non se pode eliminar. Cambiarlle o nome ao código antigo, por exemplo a «GST 10% (ata 2025)», fai que os informes antigos sexan máis fáciles de ler.

## A continuación

- [O imposto nas transaccións](/tax/tax-on-transactions/): importes con impostos incluídos e sen impostos.
- [Informes de impostos](/tax/tax-reports/): as cifras para a túa declaración e o pagamento do imposto.
