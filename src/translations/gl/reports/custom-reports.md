---
title: "Informes personalizados e consultas avanzadas"
navTitle: "Informes personalizados"
description: "Constrúe o teu propio informe a partir do libro maior, ou a túa propia vista de calquera lista, escollendo columnas, filtros, ordenación e agrupación."
sourceHash: "1ab2f21e90d6"
---
Cando ningún informe integrado responde á túa pregunta, Manager ten dúas ferramentas que che permiten deseñar o teu. As dúas comparten os mesmos catro bloques de construción:

| Bloque | Decide |
|---|---|
| `Select` | Que columnas se mostran |
| `Where` | Que filas se inclúen |
| `Order by` | Como se ordena |
| `Group by` | Por que se totaliza |

`Select` está sempre presente. Os outros tres son cadros de verificación: marca un para engadir as súas liñas.

| | Informes personalizados | Consultas avanzadas |
|---|---|---|
| Traballan sobre | As transaccións do libro maior: todos os apuntamentos da empresa | As filas dunha pestana, como as facturas de venda ou os clientes |
| Están en | `Reports` → `Custom Reports` | A lista despregable que hai ao lado de `Search` en calquera lista |
| Serven para | «Gastos por provedor», «vendas por proxecto e mes» | «Facturas non pagadas de máis de 1,000», «clientes dunha cidade» |

## Consultas avanzadas

Unha consulta avanzada é unha vista gardada dunha lista.

### Crear unha

1. Abre a pestana, por exemplo `Sales Invoices`.
2. Abre a lista despregable que hai ao lado da caixa `Search` e fai clic en `New Advanced Query`.
3. Ponlle un nome en `Name`.
4. En `Select`, escolle as columnas.
5. Se queres, engade condicións, ordenación e agrupación.
6. Fai clic en `Create`.

A consulta queda gardada para esa pestana. Escóllea na mesma lista despregable sempre que a necesites.

### Condicións

Cada condición compara unha columna cun valor: é igual a, contén, é maior que, está baleiro, etc. Para que unha fila se mostre teñen que cumprirse todas as condicións.

### Agrupación

Agrupa por unha columna para obter unha fila por cada valor. As columnas numéricas totalízanse.

### Exemplos

| Pestana | Consulta | Configuración |
|---|---|---|
| `Sales Invoices` | Vencidas por cliente | Onde `Status` é `Overdue`. Agrupar por `Customer`. Seleccionar `Customer`, `Balance due` |
| `Sales Invoices` | As facturas deste mes | Onde `Issue date` está dentro do mes. Ordenar por `Issue date` |
| `Payments` | Pagamentos a un beneficiario | Onde `Payee` contén o nome |
| `Inventory Items` | Artigos que hai que repoñer | Onde `Qty to order` é maior que 0. Seleccionar `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Clientes que superan o seu límite | Onde `Available credit` é menor que 0 |

Os campos personalizados pódense usar como columnas, condicións e grupos. Esa é a razón principal para engadilos: consulta [Campos personalizados](/customize/custom-fields/).

Usa `Copy to clipboard` para levar o resultado a unha folla de cálculo.

## Informes personalizados

Un informe personalizado consulta o libro maior: todos os cargos e aboamentos que Manager deduce dos teus documentos.

### Crear un

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Introduce un nome en `Name` e o período en `From` e `To`.
3. Escolle a opción de `Accounting method`.
4. Constrúe a consulta con `Select` e, se queres, con condicións, orde e agrupación.
5. Fai clic en `Create`.

Cada liña de `Select` convértese nunha columna. Se o nome do campo é longo, escribe en `Alias` un título máis curto para ela. Se está marcado `Group by`, tamén podes marcar `Groups to collapse`, que mostra cada grupo como unha soa liña de total.

### Que podes preguntar

Cada apuntamento do libro maior coñece a súa data, a conta, o importe, o documento do que procede e, cando corresponde, o cliente, o provedor, o artigo de inventario, o proxecto, a división e o código de imposto. Así que podes preguntar cousas como:

| Pregunta | Agrupar por | Onde |
|---|---|---|
| Gastos por provedor | Provedor | A conta está nos teus grupos de gastos |
| Vendas por proxecto | Proxecto | A conta é a túa conta de vendas |
| Gasto por división e conta | División, conta | – |

Comeza cunha selección pequena e un período curto, mira o resultado e despois afínao.

Hai dúas cousas que adoitan confundir:

- **As filas son apuntamentos, non documentos.** Unha factura de venda dun artigo de inventario contabilízase en contas a cobrar, vendas, impostos, inventario e custo das vendas, así que sen unha condición aparece varias veces. Engade unha condición `Where` sobre a conta para quedar cos apuntamentos que queres.
- **As condicións únense con «e».** Un apuntamento ten que cumprilas todas. Non hai «ou»: para obter «isto ou aquilo», exclúe todo o demais.

Para facer unha variante dun informe, ábreo con `View`, fai clic en `Clone` e cambia a copia.

## Cando usar cada ferramenta

| Queres | Usa |
|---|---|
| Un conxunto distinto de columnas nunha lista | `Edit columns`: consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/) |
| Unha lista de documentos filtrada ou totalizada | Unha consulta avanzada |
| Totais de movementos de contas por algunha dimensión | Un informe personalizado |
| Estados estándar | Os [informes integrados](/reports/all-reports/) |
