---
title: "Fecha de bloqueo"
description: "Impida que se añadan, cambien o eliminen transacciones de un período ya terminado."
sourceHash: "39a4e0c0ca23"
---
Como Manager calcula sus informes a partir de sus documentos, cambiar un documento antiguo cambia los informes antiguos. Eso es útil mientras un período está abierto y peligroso una vez que se ha informado. La fecha de bloqueo protege los períodos terminados.

## Establecerla

1. Vaya a `Settings` → `Lock Date`.
2. Marque `Lock accounting periods`.
3. Introduzca en `Until` el último día del período que quiere proteger.
4. Haga clic en `Update`.

Mientras hay una fecha de bloqueo establecida, aparece un candado en la parte superior de la empresa. Pase el cursor por encima para ver la fecha. Haga clic en él para ir directamente al formulario `Lock Date`.

## Qué bloquea

Las transacciones con fecha **igual o anterior** a la fecha de bloqueo no se pueden:

- crear,
- eliminar, ni
- editar de una manera que cambie las cuentas.

En una transacción bloqueada todavía puede corregir lo que no afecta a las cifras, como una descripción.

También bloquea:

- los tipos de cambio y los costos unitarios de inventario con fecha dentro del período bloqueado,
- el uso de `Batch Delete` sobre transacciones bloqueadas,
- las líneas de extractos bancarios importados con fecha igual o anterior a la fecha de bloqueo, que se omiten.

`Inventory Cost Correction` solo recalcula las fechas posteriores a la fecha de bloqueo.

## Cuándo moverla

| Cuándo | Fije la fecha de bloqueo en |
|---|---|
| Ha presentado una declaración de impuestos de un período | El último día de ese período |
| Su contador ha terminado las cuentas del ejercicio | La fecha de cierre del ejercicio |
| Ha terminado y revisado un mes | El último día de ese mes, si quiere un control mes a mes |

## Cambiar un período bloqueado

Si tiene que corregir algo en un período bloqueado:

1. Vaya a `Settings` → `Lock Date` y retrase la fecha, o desmarque la casilla.
2. Haga el cambio.
3. Vuelva a establecer la fecha de bloqueo.

Mientras el bloqueo está desactivado, el candado se muestra abierto, como recordatorio de que hay que volver a activarlo.

La fecha de bloqueo es una protección contra accidentes, no una barrera de seguridad: cualquiera que pueda abrir el ajuste `Lock Date` puede cambiarla. En las ediciones de servidor y en la nube, dé ese permiso solo a las personas que deban tenerlo. Consulte [Usuarios y permisos](/admin/users-and-permissions/).

::: warning Piénselo antes de desbloquear
Si las cifras del período ya se han enviado a una autoridad tributaria, a un banco o a los accionistas, un cambio significa que los libros ya no coinciden con lo que se informó. A menudo es mejor hacer la corrección en el período actual y anotar el motivo.
:::
