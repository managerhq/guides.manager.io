---
title: "Copias de seguridad y restauración"
description: "Haga una copia de una empresa que pueda restaurar después de un error, una avería de la computadora o un robo. Con qué frecuencia, dónde guardarla y cómo recuperarla."
sourceHash: "2274e2bbb696"
---
Una copia de seguridad es una copia de una empresa en un solo archivo. Con ella puede recuperar su contabilidad después de un fallo del disco, del robo de una computadora portátil o de un error que no se puede deshacer. Sin ella puede perderlo todo.

En las ediciones de escritorio y de servidor, **las copias de seguridad son responsabilidad suya**. Nada las hace por usted.

## Hacer una copia de seguridad

1. Abra la empresa.
2. Haga clic en `Backup`, arriba a la derecha.
3. Elija las opciones:

| Opción | Qué hace |
|---|---|
| `Timestamp` | Añade la fecha de hoy al nombre del archivo, por ejemplo `Northwind (2026-03-31).manager`. Márquela para que las copias de seguridad no se sobrescriban entre sí |
| `Attachments` | Incluye los archivos que adjuntó a los registros. La copia de seguridad es entonces un archivo `.tar` que contiene la empresa y sus archivos adjuntos |

4. Guarde el archivo.

Una copia de seguridad contiene una sola empresa. Si lleva varias empresas, haga una copia de cada una.

::: warning Los archivos adjuntos van aparte
El archivo `.manager` contiene todos sus datos contables: transacciones, configuración, historial y el registro de los correos electrónicos enviados. **No** contiene los archivos adjuntos, como las facturas escaneadas. Si usa archivos adjuntos, marque `Attachments`; de lo contrario, no estarán en su copia de seguridad.
:::

## Dónde guardar las copias de seguridad

Una copia de seguridad en el mismo disco que el original le protege de los errores, pero no de la pérdida de la computadora. Guarde copias en otro lugar:

- una unidad externa que desconecte después,
- un servicio de almacenamiento en la nube,
- otra computadora.

Conserve más de una. Si algo salió mal hace tres semanas y no se ha dado cuenta hasta hoy, la copia de ayer tiene el mismo problema.

## Con qué frecuencia

La prueba es sencilla: haga copias de seguridad con la frecuencia suficiente para que esté dispuesto a volver a introducir, y pueda hacerlo, todo lo registrado desde la última copia.

| Actividad | Haga una copia |
|---|---|
| Uso diario | Cada día que introduzca datos, o al menos una vez por semana |
| Antes de una operación en lote o de una importación bancaria | Siempre |
| Antes de actualizar Manager | Siempre |
| Después de terminar un mes o un año | Conserve esa copia de forma permanente |

Una rutina sencilla: marque `Timestamp` y, al final de cada jornada de trabajo, haga una copia de seguridad en una carpeta que su servicio de almacenamiento en la nube sincronice.

## Restaurar una copia de seguridad

Restaurar significa importar la copia de seguridad como una empresa.

1. Vaya a la pantalla `Businesses`.
2. Haga clic en `Add Business` → `Import Business`.
3. Elija el archivo de la copia de seguridad: un archivo `.manager`, o un archivo `.tar` si incluye archivos adjuntos.
4. Haga clic en `Import Business`.

La importación **nunca sobrescribe** una empresa existente. Si ya existe una empresa con el mismo nombre, la importada se añade con un número después del nombre, por ejemplo «Northwind(1)». Compruebe que es la que quiere; después elimine la antigua y cambie el nombre de la nueva.

La empresa importada recibe el nombre del archivo. Por eso, una copia de seguridad hecha con `Timestamp` llega con la fecha en el nombre, por ejemplo «Northwind (2026-03-31)», lo que le indica qué copia tiene delante. Para quitar la fecha, cambie el nombre del archivo antes de importarlo o use `Rename` después. El nombre impreso en sus documentos no se ve afectado: ese es `Business Name`, en `Settings` → `Business Details`.

Abra la empresa importada y mire `Summary` antes de confiar en ella. Después asegúrese de que solo se use una copia. Dos empresas con casi el mismo nombre invitan a introducir datos en la equivocada.

Practique una restauración una vez, antes de necesitarla.

Una copia de seguridad hecha con una versión más reciente de Manager no se puede abrir con una versión anterior. Actualice Manager primero.

## Deshacer sin una copia de seguridad

Para un solo error puede que no necesite ninguna copia de seguridad:

- **Edite o elimine** la transacción equivocada. Los informes se corrigen solos.
- **El historial**, arriba a la derecha de la empresa, enumera todos los cambios con quién los hizo y cuándo, y muestra cómo era un registro antes. Consulte [Historial, actualizaciones y mantenimiento](/admin/history-and-updates/).
- **Una empresa eliminada** no se borra. Va a una papelera, desde la que puede restaurarla.

## Eliminar una empresa

En la pantalla `Businesses`, haga clic en `Remove Business`, elija la empresa y confirme. La empresa pasa a la papelera.

Haga clic en el icono de la papelera para ver las empresas eliminadas. Desde allí puede usar `Restore Business`. El borrado definitivo solo es posible cuando una empresa lleva más de 30 días en la papelera.

## La edición en la nube

En la edición en la nube, el servicio guarda copias de seguridad por usted. Aun así puede descargar las suyas con `Backup`, y conviene hacerlo en cada cierre de ejercicio.

## Escritorio: una copia automática fuera de su computadora

La edición de escritorio guarda todas las empresas en una sola carpeta de datos. Si traslada esa carpeta al interior de una carpeta sincronizada por un servicio de almacenamiento en la nube, cada cambio se copia automáticamente fuera de su computadora: consulte [Trasladar una empresa](/admin/moving-data/). Es un complemento útil, pero no sustituye a las copias de seguridad con fecha, porque un error también se sincroniza.
