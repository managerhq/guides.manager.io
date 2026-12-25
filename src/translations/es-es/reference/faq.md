---
title: "Preguntas y problemas frecuentes"
navTitle: "Preguntas frecuentes"
description: "Respuestas breves a las preguntas más habituales, cada una con un enlace a la guía completa."
sourceHash: "2faf14128f93"
---
## Primeros pasos

**¿De verdad es gratuita la edición de escritorio?** Sí. Tiene todas las funciones, sin límite de tiempo y sin registro. Consulta [¿Qué es Manager?](/start/what-is-manager/).

**¿Dónde están mis datos?** En un archivo por empresa, en la carpeta `Manager.io` dentro de tu carpeta Documentos. Consulta [Trasladar una empresa](/admin/moving-data/).

**¿Dónde está el botón Guardar?** No hay ninguno para la empresa. Cada formulario se guarda cuando haces clic en `Create` o en `Update`.

**Solo veo cuatro pestañas.** Haz clic en `Customize`, debajo de las pestañas, y marca las que necesites. Consulta [Elige tus pestañas](/start/tabs/).

**No encuentro un campo que menciona una guía.** Los campos aparecen cuando se pueden usar. `Tax Code` necesita que exista un código de impuesto; `Currency` necesita una moneda extranjera; `Division` necesita una división; `Control account` necesita una cuenta de control personalizada. Otros están detrás de una casilla del formulario.

**¿Pueden dos personas usar la edición de escritorio a la vez?** No. Usa la edición de servidor o la edición en la nube. Consulta [Usuarios y permisos](/admin/users-and-permissions/).

## La pestaña Informe (el resumen)

**Hay una cuenta llamada «Sin clasificar».** Algo está incompleto. Haz clic en el saldo y corrige cada transacción. Consulta [La cuenta «Sin clasificar»](/accountants/suspense/).

**El beneficio parece demasiado alto.** Comprueba, por este orden: que el periodo de la pestaña Informe no abarque más de un año ([La pestaña Informe](/reports/summary/)); que no haya préstamos o dinero del propietario registrados como ingresos ([Ni ingreso ni gasto](/concepts/not-income-not-expense/)); que los pagos de clientes no estén registrados como ventas además de la factura ([Cobrar](/sales/getting-paid/)); que no haya artículos de existencias sin coste por unidad ([Cálculo del coste de las existencias](/inventory/costing/)).

**El beneficio parece demasiado bajo.** Equipos o existencias registrados como gasto; pagos a proveedores registrados como gasto además de la factura de compra; pagos de salarios registrados como gasto además del recibo de nómina.

**El saldo del banco es correcto, pero el beneficio no coincide con lo que tengo en el banco.** Son cosas distintas. Consulta [El beneficio no es efectivo](/concepts/profit-vs-cash/).

**¿Cómo empiezo un nuevo ejercicio?** Cambia la fecha `From` en la pestaña `Summary`. No hace falta nada más. Consulta [Cierre del ejercicio](/accountants/year-end/).

**Reservas cambia cada día.** Incluye el beneficio obtenido hasta la fecha. Así funciona Manager. Consulta [Cierre del ejercicio](/accountants/year-end/).

**Hay un saldo en Transferencias.** Falta un lado de una transferencia. Consulta [Transferencias entre cuentas](/banking/transfers/).

## Banco

**El saldo de Manager no coincide con el de mi banco.** Compara con el extracto `Cleared balance`, no `Actual balance`, y después haz la conciliación. Consulta [Conciliación bancaria](/banking/reconciliation/).

**He importado un extracto dos veces.** Las líneas con la misma fecha y el mismo importe que una transacción ya existente y compensada (procesada por el banco) se omiten, así que normalmente no se duplica nada. Consulta [Importar extractos bancarios](/banking/import-bank-statements/).

**¿Cómo registro una tarjeta de crédito?** Como una cuenta bancaria asignada a una cuenta de control de pasivo. Consulta [Cuentas bancarias y de efectivo](/banking/bank-accounts/).

**¿Cómo registro un préstamo?** El dinero recibido va a una cuenta de pasivo, no a ingresos. Consulta [Cuentas especiales](/assets/special-accounts/).

## Ventas y compras

**Una factura sigue apareciendo como pendiente después de registrar el pago.** Probablemente el cobro se registró en una cuenta de ingresos. Debe ir a `Accounts receivable` → el cliente. Consulta [Cobrar](/sales/getting-paid/).

**Un cliente ha pagado por adelantado.** Registra el cobro en `Accounts receivable` → el cliente. Se aplica a su siguiente factura. Consulta [Cobrar](/sales/getting-paid/).

**¿Cómo devuelvo el dinero a un cliente?** Si la venta se facturó: una nota de crédito y después un pago a `Accounts receivable`. Si fue una venta al contado registrada como cobro: un cobro negativo. Consulta [Notas de crédito y reembolsos](/sales/credit-notes/).

**¿Cómo consigo que las facturas se numeren solas?** Marca `Automatic reference` y fíjalo en `Form Defaults` para que esté siempre activado. Consulta [Facturas de venta](/sales/sales-invoices/).

**El número automático de factura ha saltado a un número enorme.** Una factura anterior tiene una referencia con letras o signos de puntuación, como «INV2018-45». Manager lee solo las cifras, así que la cuenta como 201845. Cambia esa referencia por un número sin más. Consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).

**¿Cómo pongo mis datos bancarios en las facturas?** Con un pie de página. Consulta [Temas y pies de página](/customize/themes-and-footers/).

**¿Puedo enviar otros archivos con una factura por correo electrónico?** Sí. Primero adjúntalos a la factura y después márcalos en la pantalla del correo. Consulta [Correo electrónico](/customize/email/).

**¿Puedo ver si el cliente ha abierto mi correo?** No. `Emails` muestra qué se envió, a quién y cuándo.

**¿Puedo poner el nombre del cliente en una plantilla de correo?** No. El único marcador es `{{reference}}`, el número del documento. Consulta [Correo electrónico](/customize/email/).

**¿Cómo doy de baja una deuda incobrable?** Consulta [Asientos del diario](/accountants/journal-entries/).

**¿Cómo registro un descuento?** En la factura, activa la columna de descuento. Si la factura ya está emitida, emite una nota de crédito.

## Existencias

**La «Cantidad disponible» física no cambia nunca.** Marca `Also acts as delivery note` en las facturas de venta y `Also acts as goods receipt` en las facturas de compra, o usa albaranes de entrega y entradas de materiales. Consulta [Las cantidades que controla Manager](/inventory/quantities/).

**El coste de ventas es cero.** Ejecuta `Inventory Cost Correction`. Consulta [Cálculo del coste de las existencias](/inventory/costing/).

**Hay un saldo en Liquidación de inventario negativo.** Consulta [Problemas con las existencias](/inventory/troubleshooting/).

**¿Qué diferencia hay entre la «Cantidad disponible» física y «Cant. poseída»?** La primera es lo que tienes físicamente contigo. La segunda es lo que te pertenece. Consulta [Las cantidades que controla Manager](/inventory/quantities/).

## Impuestos

**Se está añadiendo impuesto cuando mis precios ya lo incluyen.** Marca `Amounts are tax inclusive` en la factura. Consulta [Impuestos en las transacciones](/tax/tax-on-transactions/).

**¿Cómo registro el pago de mi liquidación de impuestos?** Un pago a `Tax payable`, sin código de impuesto. Consulta [Informes de impuestos](/tax/tax-reports/).

**Ha cambiado el tipo impositivo.** Crea un código de impuesto nuevo. No edites el antiguo. Consulta [Códigos de impuestos](/tax/tax-codes/).

**Parte de un gasto es particular.** Divídelo en dos líneas: la parte de la empresa con el código de impuesto y la parte particular sin ninguno, llevada a la cuenta del propietario. Consulta [Impuestos en las transacciones](/tax/tax-on-transactions/).

**Compro en el extranjero y tengo que liquidar yo el impuesto.** Usa un código de impuesto con `Reverse charged` marcado. Consulta [Códigos de impuestos](/tax/tax-codes/).

**Un cliente ha pagado menos porque ha practicado una retención.** Registra la retención en la factura de venta, no en el cobro. Consulta [Retenciones](/tax/withholding-tax/).

## Nóminas

**La Cuenta de compensación de empleados no deja de crecer.** Probablemente los pagos de salarios están yendo a una cuenta de gastos. Deben ir a `Employee clearing account` → el trabajador. Consulta [Recibos de nómina](/payroll/payslips/).

**¿Calcula Manager los impuestos y cotizaciones de la nómina?** No. Los importes los introduces tú. Consulta [Recibos de nómina](/payroll/payslips/).

## Monedas

**Un saldo en moneda extranjera muestra una ganancia o una pérdida enorme.** Falta un tipo de cambio o está introducido al revés. Consulta [Ganancias y pérdidas por tipo de cambio](/currencies/gains-and-losses/).

**¿Cómo facturo en otra moneda?** Indica la moneda del cliente en `Currency`. Consulta [Configurar las monedas](/currencies/setup/).

## Datos

**¿Cómo hago una copia de seguridad?** Con `Backup`, arriba a la derecha de la empresa. Consulta [Copias de seguridad y restauración](/admin/backup/).

**He eliminado algo por error.** Mira en `History`. Consulta [Historial y actualizaciones](/admin/history-and-updates/).

**¿Cómo envío mi contabilidad a mi asesor contable?** Con un archivo de copia de seguridad, o añádelo como usuario. Consulta [Trasladar una empresa](/admin/moving-data/).

**¿Puedo importar datos desde una hoja de cálculo?** Sí, con `Batch Create`. Consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).

**¿Puedo exportar a una hoja de cálculo?** Sí: con `Copy to clipboard` en cualquier lista o informe.

**¿Puedo escribir una operación en un campo de importe?** Sí. Escribe `1200/12` o `(40+25)*2` y Manager usa el resultado. Consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).

**La búsqueda no encuentra nada, pero sé que el registro está ahí.** La búsqueda mira solo en las columnas que se muestran. Añade la columna con `Edit columns`. Consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).


**Manager dice que hace falta una versión más reciente.** El archivo se guardó con una versión más reciente. Actualiza. Consulta [Historial y actualizaciones](/admin/history-and-updates/).

## ¿Sigues sin encontrar la respuesta?

Busca en estas guías con el cuadro de la parte superior de la página, o pregunta en el [foro](https://forum.manager.io).
