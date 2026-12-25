---
title: "Copias de seguridad y restauración"
description: "Haz una copia de una empresa que puedas restaurar después de un error, una avería del ordenador o un robo. Con qué frecuencia, dónde guardarla y cómo recuperarla."
sourceHash: "2274e2bbb696"
---
Una copia de seguridad es una copia de una empresa en un solo archivo. Con ella puedes recuperar tu contabilidad después de un fallo del disco, del robo de un portátil o de un error que no puedes deshacer. Sin ella puedes perderlo todo.

En las ediciones de escritorio y de servidor, **las copias de seguridad son responsabilidad tuya**. Nadie las hace por ti.

## Hacer una copia de seguridad

1. Abre la empresa.
2. Haz clic en `Backup`, arriba a la derecha.
3. Elige las opciones:

| Opción | Qué hace |
|---|---|
| `Timestamp` | Añade la fecha de hoy al nombre del archivo, por ejemplo `Northwind (2026-03-31).manager`. Márcala para que las copias de seguridad no se sobrescriban unas a otras |
| `Attachments` | Incluye los archivos que has adjuntado a los registros. La copia de seguridad es entonces un archivo `.tar` que contiene la empresa y sus adjuntos |

4. Guarda el archivo.

Una copia de seguridad contiene una sola empresa. Si llevas varias empresas, haz una copia de cada una.

::: warning Los adjuntos van aparte
El archivo `.manager` contiene todos tus datos contables: transacciones, configuración, historial y el registro de los correos enviados. **No** contiene los archivos adjuntos, como las facturas escaneadas. Si usas adjuntos, marca `Attachments`; de lo contrario, no estarán en tu copia de seguridad.
:::

## Dónde guardar las copias de seguridad

Una copia de seguridad en el mismo disco que el original te protege de los errores, pero no de la pérdida del ordenador. Guarda copias en otro lugar:

- un disco externo que desconectes después,
- un servicio de almacenamiento en la nube,
- otro ordenador.

Guarda más de una. Si algo salió mal hace tres semanas y no te has dado cuenta hasta hoy, la copia de ayer tiene el mismo problema.

## Con qué frecuencia

La prueba es sencilla: haz copias con la frecuencia suficiente para que estés dispuesto a volver a introducir, y seas capaz de hacerlo, todo lo registrado desde la última copia.

| Actividad | Haz una copia |
|---|---|
| Uso diario | Cada día que introduzcas datos o, como mínimo, cada semana |
| Antes de una operación por lotes o de una importación bancaria | Siempre |
| Antes de actualizar Manager | Siempre |
| Después de terminar un mes o un año | Conserva esa copia para siempre |

Una rutina sencilla: marca `Timestamp` y haz una copia al final de cada jornada en una carpeta que tu servicio de almacenamiento en la nube sincronice.

## Restaurar una copia de seguridad

Restaurar significa importar la copia de seguridad como una empresa.

1. Ve a la pantalla `Businesses`.
2. Haz clic en `Add Business` → `Import Business`.
3. Elige el archivo de la copia de seguridad: un archivo `.manager`, o un archivo `.tar` si incluye adjuntos.
4. Haz clic en `Import Business`.

La importación **nunca sobrescribe** una empresa existente. Si ya existe una empresa con el mismo nombre, la importada se añade con un número detrás del nombre, como «Northwind(1)». Comprueba que es la que quieres; después elimina la antigua y cambia el nombre de la nueva.

La empresa importada toma el nombre del archivo. Por eso, una copia de seguridad hecha con `Timestamp` llega con la fecha en el nombre, como «Northwind (2026-03-31)», lo que te indica qué copia tienes delante. Para quitar la fecha, cambia el nombre del archivo antes de importarlo o usa `Rename` después. El nombre impreso en tus documentos no se ve afectado: ese es `Business Name`, en `Settings` → `Business Details`.

Abre la empresa importada y revisa la pantalla `Summary` (el resumen) antes de fiarte de ella. Después asegúrate de que solo haya una copia en uso. Dos empresas con casi el mismo nombre invitan a introducir datos en la que no es.

Ensaya una restauración una vez, antes de necesitarla.

Una copia de seguridad hecha con una versión más reciente de Manager no se puede abrir con una versión anterior. Actualiza Manager primero.

## Deshacer sin una copia de seguridad

Para un único error quizá no necesites ninguna copia de seguridad:

- **Edita o elimina** la transacción errónea. Los informes se corrigen solos.
- **Historial**, arriba a la derecha de la empresa, enumera todos los cambios con quién los hizo y cuándo, y muestra cómo era un registro antes. Consulta [Historial, actualizaciones y mantenimiento](/admin/history-and-updates/).
- **Una empresa eliminada** no se borra. Va a una papelera, desde la que puedes restaurarla.

## Eliminar una empresa

En la pantalla `Businesses`, haz clic en `Remove Business`, elige la empresa y confirma. Pasa a la papelera.

Haz clic en el icono de la papelera para ver las empresas eliminadas. Desde allí puedes usar `Restore Business`. El borrado definitivo solo es posible cuando una empresa lleva más de 30 días en la papelera.

## La edición en la nube

En la edición en la nube, el servicio guarda copias de seguridad por ti. Aun así puedes descargar las tuyas con `Backup`, y es prudente hacerlo en cada cierre de ejercicio.

## Escritorio: una copia automática fuera del ordenador

La edición de escritorio guarda todas las empresas en una única carpeta de datos. Si trasladas esa carpeta al interior de una carpeta sincronizada por un servicio de almacenamiento en la nube, cada cambio se copia automáticamente fuera de tu ordenador: consulta [Trasladar una empresa](/admin/moving-data/). Es un complemento útil, no un sustituto de las copias de seguridad con fecha, porque un error también se sincroniza.
