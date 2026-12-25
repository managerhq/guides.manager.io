---
title: "Transaccións recorrentes"
description: "Configura facturas de venda e de compra, recibos de salario e asentos de diario que se repiten, e créaos cada período cuns poucos clics."
---
Algunhas transaccións son iguais todos os meses: o alugueiro, a factura dunha iguala, un salario, a cota dun préstamo. Unha transacción recorrente é un modelo cun calendario. Cando lle chega a data a unha, Manager avísate e crea o documento por ti.

## Que pode ser recorrente

Orzamentos de venda (que Manager chama «Notas de venta»), pedidos de venda, facturas de venda, ordes de compra, facturas de compra, recibos, pagamentos, transferencias entre contas, recibos de salario e asentos de diario (en Manager, «Entrada do xornal»). Cada un está dispoñible cando a súa pestana está activada.

## Crear unha

**A partir dun documento existente** (o máis fácil): abre o documento con `View`, fai clic en `Copy to` e escolle `New Recurring Sales Invoice` ou o equivalente. Manager copia o contido; ti engades o calendario.

**Desde cero:** vai a `Settings` → `Recurring Transactions`, escolle a clase e fai clic no botón `New Recurring …`.

### O calendario

| Campo | Significado |
|---|---|
| Data de emisión seguinte | A data que debe levar o seguinte documento |
| `Every` | Con que frecuencia: un número de meses, semanas ou días. Para unha frecuencia anual, usa 12 meses |
| Día do mes | Para calendarios mensuais: o mesmo día de cada mes, ou o último día |
| Remata | `Until further notice`, ou nunha data |

O resto do formulario é igual ca o do documento ordinario: cliente ou provedor, liñas, importes, códigos de imposto. As facturas de venda recorrentes teñen ademais o prazo de pagamento en días.

## Como se crean

As transaccións recorrentes **non se crean en silencio**. Manager agarda a que confirmes, para que nada se contabilice nos teus libros nin se lle envíe a un cliente sen que ti o saibas.

1. Cando chega a data seguinte dun modelo, aparece un contador ao lado da pestana correspondente, e a pestana amosa un aviso de que hai transaccións recorrentes pendentes.
2. Fai clic no aviso para ver a lista de pendentes.
3. Marca as que queiras crear e fai clic en `Batch Create`.

Cada documento:

- leva a data que tiña programada,
- recibe o seguinte número de referencia automático, e
- é un documento ordinario desde ese momento. Editalo non cambia o modelo.

A data seguinte do modelo avanza entón un intervalo.

::: tip Poñerse ao día
Se levas tres meses sen abrir Manager, un modelo mensual vai tres períodos atrasado. Cada `Batch Create` crea un período, así que repíteo ata que non quede nada pendente.
:::

## Cambiar ou deter

Vai a `Settings` → `Recurring Transactions`, abre o modelo e edítao. Os cambios aplícanse aos documentos que se creen desde ese momento. Para detelo, ponlle unha data de fin ou elimina o modelo. Os documentos xa creados non se ven afectados.

Para saltar un período, por exemplo cando un cliente suspende unha subscrición durante un mes, edita o modelo e adianta a data de emisión seguinte ata a próxima data na que si queiras un documento.

Para cambiar un só documento, créao primeiro e despois edita o documento.

## Cousas que varían un pouco

Se o importe cambia cada vez, como nunha factura da electricidade, unha transacción recorrente aforra traballo igualmente: créaa desde a lista de pendentes e despois edita o importe no documento.

## Ideas

| Recorrente | Para |
|---|---|
| Factura de venda | Alugueiros cobrados a inquilinos, igualas, subscricións, contratos de mantemento |
| Factura de compra | Alugueiros, arrendamentos, prazos de seguros, subscricións de software |
| Pagamento | Cotas de préstamos, ordes permanentes |
| Recibo de salario | Persoal con salario fixo |
| Asento de diario | Imputar mes a mes un gasto anticipado, unha periodificación mensual |
| Transferencia entre contas | Unha transferencia periódica a unha conta de aforro ou de reserva para impostos |
