---
title: "Plan de contas"
description: "Como construír a túa lista de contas. Grupos, subtotais, as contas que Manager engade pola súa conta e como a estrutura determina os teus informes."
sourceHash: "ec0c81c82ef0"
---
O plan de contas é a lista de contas nas que se clasifican as túas transaccións. En Manager é tamén a estrutura da pestana `Summary`, do balance de situación e da conta de perdas e ganancias: a orde que fixas aquí é a orde na que se mostran.

Ábreo en `Settings` → `Chart of Accounts`.

## Dous lados

A pantalla ten dous paneis.

| Panel | Contén | Botóns |
|---|---|---|
| `Balance Sheet` | Tres títulos fixos: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Os teus grupos e contas de ingresos e gastos | `New Group`, `New Account`, `New Total` |

Cada fila ten un botón `Edit` e frechas para movela arriba ou abaixo.

Non hai ningún «tipo de conta» que escoller. Unha conta é un activo porque a pos baixo `Assets`. É un gasto porque a pos nun grupo de gastos.

`Assets` e `Liabilities` non se poden renomear. `Equity` si: fai clic en `Edit` ao seu lado para chamarlle, por exemplo, «Fondos dos socios» nun club ou «Fondos acumulados» nunha entidade benéfica.

## Planifica antes de construír

O plan de contas decide o que os teus informes che poden dicir, así que dedícalle uns minutos antes de introducir transaccións.

- **Parte dos impresos que tes que presentar.** Se a túa declaración de impostos pide por separado os gastos de vehículos e as viaxes, fai contas separadas. É moito máis doado contabilizar en contas que coinciden co impreso que repartir unha conta cando remata o prazo.
- **Pensa no que vas querer comparar.** Fai unha conta para cada cifra que queiras ver mes contra mes ou ano contra ano. Non recollas detalle que nunca vas usar.
- **Fai contas que duren.** Unha conta que ten transaccións non se pode eliminar. «Eventos» é unha boa conta. «Cea benéfica 2026» non o é: seguirá nos teus estados financeiros anos despois. Usa un [proxecto](/accountants/divisions-and-projects/) para os traballos puntuais, e nunca fagas unha conta por cliente.
- **Anota que vai onde.** Unha liña por conta, dicindo que transaccións lle corresponden, axuda a quen leve a contabilidade despois de ti.

::: tip Próbao nunha empresa de proba
Crea unha segunda empresa, constrúe alí o plan de contas e introduce unhas cantas transaccións típicas. Mira `Summary` e os informes. Desbotar unha empresa de proba é máis doado que reorganizar unha contabilidade real.
:::

## Engadir unha conta de ingresos ou de gastos

1. No lado `Profit and Loss Statement` fai clic en `New Account`.
2. Cobre o formulario e fai clic en `Create`.

| Campo | Que fai |
|---|---|
| `Name` | Como se chama a conta na pantalla e nos informes |
| `Code` | Opcional. Se usas códigos, a conta móstrase como «Código - Nome» nas listas |
| `Group` | En que grupo está. Unha conta sen grupo móstrase baixo `Uncategorized` |
| `Cash Flow Statement` | Se os movementos contan como actividades de operación, de investimento ou de financiamento |
| `Autofill` → `Line description` | Texto que se pon nunha liña cando se escolle esta conta |
| `Autofill` → `Tax Code` | Código de imposto que se pon nunha liña cando se escolle esta conta. Móstrase cando xa tes algún código de imposto |
| `Inactive` | Oculta a conta das listas sen tocar o seu historial |

::: tip Comeza con poucas contas
Crea unha conta cando queiras ver o seu total nun informe. «Costos dos vehículos de motor» é útil. Unha conta separada para cada vehículo raramente o é: para iso usa [proxectos ou divisións](/accountants/divisions-and-projects/) ou un campo personalizado.
:::

## Grupos e totais no lado de perdas e ganancias

Os grupos reúnen contas baixo un título cun subtotal. Cando creas un grupo indicas se é un `Income group`, un `Expense group` ou un `Subgroup of` doutro grupo.

`New Total` engade unha liña de total acumulado entre grupos. Así é como se consegue unha conta de perdas e ganancias graduada:

| Liña | Clase |
|---|---|
| Vendas | Grupo de ingresos |
| Custo de vendas | Grupo de gastos |
| **Beneficio bruto** | Total |
| Gastos de explotación | Grupo de gastos |
| **Beneficio de explotación** | Total |
| Outros ingresos | Grupo de ingresos |
| Gastos financeiros | Grupo de gastos |
| **Beneficio neto (pérdidas)** | O total final, que sempre está. Podes renomealo |

## Engadir unha conta de balance

Fai clic en `New Account` no lado `Balance Sheet`. Os campos son os mesmos. Usa contas de balance propias para as cousas para as que Manager non ten unha función específica, como un préstamo, gastos anticipados, gastos devindicados ou unha fianza entregada.

Usa `New Group` para facer títulos como «Activos correntes» e «Activos non correntes». Pode haber grupos dentro de grupos.

Antes de crear unha conta de balance, comproba que Manager non teña xa unha función para iso:

| Para | Usa isto en lugar dunha conta simple |
|---|---|
| Contas bancarias, efectivo, tarxetas de crédito | A pestana `Bank and Cash Accounts` |
| Diñeiro que deben os clientes | `Customers` e `Sales Invoices` |
| Diñeiro que lles debes aos provedores | `Suppliers` e `Purchase Invoices` |
| Equipos e vehículos | `Fixed Assets` |
| Existencias | `Inventory Items` |
| Achegas e retiradas dos propietarios | `Capital Accounts` |
| Moitos préstamos ou depósitos da mesma clase | `Special Accounts` |
| Salarios que se lle deben ao persoal | `Employees` e `Payslips` |

Cada unha delas leva un saldo por conta bancaria, cliente, activo ou persoa, cousa que unha conta simple non pode facer.

::: warning Non fagas a túa propia conta «Contas a cobrar»
Se creas unha conta simple con ese nome, Manager non pode vincular as facturas de venda cos clientes, clasificar por antigüidade o que se debe, nin aplicar un anticipo ou un pagamento en exceso a unha factura. O mesmo vale para unha «Contas a pagar» caseira. Engade un cliente ou un provedor e aparece a conta de verdade.
:::

## Contas que Manager engade por ti

Cando comezas a usar unha función, as contas que necesita aparecen no plan de contas. Podes renomealas, darlles un código e movelas a outro grupo. Non podes eliminalas mentres a función estea en uso. Unha conta integrada que renomeaches segue mostrando o seu nome orixinal, riscado, ao lado do novo nesta pantalla, así que sempre podes saber cal é. Exemplos:

| Conta | Aparece cando |
|---|---|
| `Retained earnings` | Sempre |
| `Cash & cash equivalents` | Engades unha conta bancaria ou de efectivo |
| `Accounts receivable` | Engades un cliente |
| `Accounts payable` | Engades un provedor |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Engades un artigo de inventario |
| `Tax payable` | Engades un código de imposto cun tipo |
| `Employee clearing account` | Engades un empregado |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Engades un activo fixo |
| `Capital Accounts` | Engades unha conta de capital |
| `Foreign exchange gains (losses)` | Engades unha moeda estranxeira |

A lista completa está en [Contas integradas](/reference/built-in-accounts/).

::: tip Ordena as contas integradas de antemán
Unha conta integrada só aparece cando a súa función ten algún rexistro. Para colocala, renomeala e darlle código antes de comezar, engade un rexistro agora: unha conta bancaria, un cliente, un activo fixo. A conta aparece e xa a podes ordenar.
:::

## Pon as cousas en orde

Usa as frechas de cada fila para mover contas e grupos. A orde de aquí é a orde en `Summary` e nos estados financeiros. O habitual é ordenar os activos de máis a menos líquidos (banco, contas a cobrar, inventario, activos fixos) e os pasivos do vencemento máis próximo ao máis afastado.

## Cambiar o plan de contas máis adiante

- **Renomear ou mover** unha conta é seguro en calquera momento. Os informes de períodos anteriores usan o nome e o lugar novos, porque o libro maior se calcula de novo cada vez.
- **Fusionar** dúas contas: non hai botón para fusionar. Usa `Batch Recode` nas pestanas que conteñen transaccións, ou unha busca con recodificación, para pasar as transaccións dunha conta á outra, e despois elimina a que quedou baleira. Consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).
- **Eliminar** unha conta só funciona cando nada a usa. Se non, márcaa como `Inactive`.

## Plans de contas xa feitos

Se prefires non comezar da nada, mira en `Extensions` na barra superior. Hai un construtor de plans de contas, e algúns paquetes de país inclúen un plan. Consulta [Extensións](/customize/extensions/).
