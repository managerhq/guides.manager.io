---
title: "Divisións e proxectos"
description: "Dúas maneiras de ver o beneficio dunha parte da empresa. Divisións para as partes permanentes, como as sucursais; proxectos para os traballos con principio e fin."
sourceHash: "bb71ad9292a0"
---
Unha soa contabilidade pode responder igualmente a «como lle vai á sucursal de Sydney?» ou «gañamos diñeiro coa reforma dos Smith?». Manager ten dúas ferramentas para isto.

| | Divisións | Proxectos |
|---|---|---|
| Para | Partes permanentes da empresa: sucursais, departamentos, fondos, liñas de produto | Traballos con comezo e fin: un contrato de obra, un evento, un encargo dun cliente |
| Segue | Ingresos, gastos, e tamén activos e pasivos | Só ingresos e gastos |
| Configúrase en | `Settings` → `Divisions` | A pestana `Projects` |
| Dáche | Unha conta de perdas e ganancias e un balance de situación por división, lado a lado | Unha cifra de beneficio por proxecto |

Podes usar as dúas á vez.

## Divisións

### Crealas

`Settings` → `Divisions` → `New Division`. Introduce un `Name` e, opcionalmente, un `Code`.

Cando unha división pecha, edítaa e marca `Inactive`. Xa non se ofrece nas transaccións novas e segue nos informes de períodos anteriores.

### Etiquetar transaccións

Cando existe unha división, aparece un campo `Division` en dúas clases de sitios.

**Nas liñas das transaccións**, cando a conta da liña é unha conta de ingresos ou de gastos, unha conta de balance que creaches ti ou `Retained earnings`. Escolles a división para esa liña.

**Nos rexistros**, para as cousas que pertencen por enteiro a unha división. Fixas a división unha vez no rexistro e todas as súas transaccións a seguen:

- contas bancarias e de efectivo
- clientes e provedores
- empregados
- activos fixos e intanxibles
- artigos de inventario
- contas de capital e contas especiais
- pagadores de reclamacións de gastos

Un rexistro sen división pertence á empresa no seu conxunto. O seu saldo aparece nos estados de toda a empresa e non na columna de ningunha división.

Para repartir un custo entre divisións, introdúceo en varias liñas, unha por división, cada unha coa súa parte do importe.

::: tip Engadir divisións a unha empresa que xa existe
Non tes que comezar de novo. Crea as divisións e despois edita cada conta bancaria, cliente, provedor, activo e demais rexistros e escolle a súa división. As súas transaccións anteriores séguena.
:::

### Cando as divisións tratan entre elas

Se a conta bancaria dunha división paga un gasto doutra división, a primeira división prestoulle diñeiro á segunda. Manager mantén cada división cadrada levando a diferenza a unha conta chamada `Interdivisional loan`. Aparece no balance de situación de cada división e o seu saldo neto é cero no conxunto da empresa.

### Informes por división

En `Profit and Loss Statement`, `Balance Sheet` e `Trial Balance`, cada columna pódese fixar nunha división. Engade unha columna por división para comparalas lado a lado, e deixa `Division` baleiro nunha columna máis para mostrar toda a empresa. Consulta [Estados financeiros](/reports/financial-statements/).

A columna dunha división contén só o que está etiquetado con esa división. Os ingresos e gastos sen etiquetar aparecen unicamente na columna de toda a empresa, así que as columnas das divisións poden non sumar o mesmo ca ela.

`Reports` → `Division Exception Report` atopa o que esqueciches etiquetar. Para un período, enumera as contas de ingresos e gastos que teñen importes sen división. Fai clic nun importe para ver as transaccións, e abre cada unha con `Edit` para engadir a división. O informe só che pode dicir que falta unha división, non que a escollida sexa a correcta.

## Proxectos

### Crealos

Activa a pestana `Projects` con `Customize`. Fai clic en `New Project` e introduce un `Name`.

### Etiquetar transaccións

Aparece un campo `Project` nas liñas de recibos, pagamentos, facturas de venda e de compra, notas de crédito e de débito, asentos de diario, reclamacións de gastos, nóminas, baixas de inventario e ordes de compra. Ofrécese cando a liña é un ingreso ou un gasto. As liñas que só moven diñeiro entre contas de balance, como o pagamento dunha factura, non se etiquetan. O ingreso ou o gasto xa se etiquetou na factura, e etiquetar tamén o pagamento contaríao dúas veces.

Non engadas contas ao teu plan de contas para un proxecto. Os proxectos rematan, e as contas quedan nos teus estados financeiros para sempre.

### Ler a pestana Proxectos

| Columna | Significado |
|---|---|
| `Income` | Ingresos etiquetados co proxecto |
| `Expenses` | Gastos etiquetados co proxecto |
| `Profit` | Ingresos menos gastos. Fai clic nel para ver unha conta de perdas e ganancias do proxecto |
| `Purchase Orders` | Ordes de compra do proxecto que aínda non se facturaron: custos cos que xa te comprometiches |
| `Revised profit` | O beneficio menos eses compromisos |

Cando un proxecto remata, marca `Inactive` nel. Desaparece das listas e conserva o seu historial.

## Cal debo usar?

- Se algunha vez vas querer un **balance de situación** diso, ou vai existir mentres exista a empresa: unha división.
- Se remata, e só queres saber se deu diñeiro: un proxecto.
- Se só queres poñerlles unha etiqueta ás cousas, por exemplo que vendedor fixo unha venda, usa mellor un [campo personalizado](/customize/custom-fields/).
