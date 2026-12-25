---
title: "Fecha de bloqueo"
description: "Impide que se añadan, modifiquen o borren transacciones de un periodo ya terminado."
sourceHash: "39a4e0c0ca23"
---
Como Manager calcula sus informes a partir de tus documentos, cambiar un documento antiguo cambia los informes antiguos. Eso es útil mientras un periodo está abierto y peligroso una vez que se ha presentado. La fecha de bloqueo protege los periodos terminados.

## Fijarla

1. Ve a `Settings` → `Lock Date`.
2. Marca `Lock accounting periods`.
3. Introduce en `Until` el último día del periodo que quieres proteger.
4. Haz clic en `Update`.

Mientras hay una fecha de bloqueo fijada aparece un candado en la parte superior de la empresa. Pasa el cursor por encima para ver la fecha. Haz clic en él para ir directamente al formulario `Lock Date`.

## Qué bloquea

Las transacciones con fecha **igual o anterior** a la fecha de bloqueo no se pueden:

- crear,
- borrar, ni
- editar de un modo que cambie las cuentas.

En una transacción bloqueada todavía puedes corregir lo que no afecta a las cifras, como una descripción.

También bloquea:

- los tipos de cambio y los costes unitarios de existencias con fecha dentro del periodo bloqueado,
- `Batch Delete` de transacciones bloqueadas,
- las líneas de extractos bancarios importados con fecha igual o anterior a la fecha de bloqueo, que se omiten.

`Inventory Cost Correction` solo recalcula las fechas posteriores a la fecha de bloqueo.

## Cuándo moverla

| Cuándo | Fija la fecha de bloqueo en |
|---|---|
| Has presentado una declaración de impuestos de un periodo | El último día de ese periodo |
| Tu contable ha terminado las cuentas del año | La fecha de cierre del ejercicio |
| Has terminado y revisado un mes | El último día de ese mes, si quieres un control mes a mes |

## Cambiar un periodo bloqueado

Si tienes que corregir algo en un periodo bloqueado:

1. Ve a `Settings` → `Lock Date` y retrasa la fecha, o desmarca la casilla.
2. Haz el cambio.
3. Vuelve a fijar la fecha de bloqueo.

Mientras el bloqueo está desactivado, el candado se muestra abierto, como recordatorio de que hay que volver a activarlo.

La fecha de bloqueo es una protección contra los descuidos, no una barrera de seguridad: cualquiera que pueda abrir el ajuste `Lock Date` puede cambiarla. En las ediciones de servidor y en la nube, da ese permiso solo a quienes deban tenerlo. Consulta [Usuarios y permisos](/admin/users-and-permissions/).

::: warning Piénsalo antes de desbloquear
Si las cifras del periodo ya se han enviado a la administración tributaria, a un banco o a los socios, un cambio significa que la contabilidad deja de coincidir con lo presentado. A menudo es mejor hacer la corrección en el periodo actual y anotar el motivo.
:::
