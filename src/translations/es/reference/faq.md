---
title: "Preguntas y problemas frecuentes"
navTitle: "Preguntas frecuentes"
description: "Respuestas breves a las preguntas más habituales, cada una con un enlace a la guía completa."
sourceHash: "2faf14128f93"
---
## Primeros pasos

**¿De verdad es gratuita la edición de escritorio?** Sí. Tiene todas las funciones, sin límite de tiempo y sin registro. Consulte [¿Qué es Manager?](/start/what-is-manager/).

**¿Dónde están mis datos?** En un archivo por empresa, en la carpeta `Manager.io` dentro de su carpeta Documentos. Consulte [Trasladar una empresa](/admin/moving-data/).

**¿Dónde está el botón Guardar?** No hay ninguno para la empresa. Cada formulario se guarda cuando usted hace clic en `Create` o en `Update`.

**Solo veo cuatro pestañas.** Haga clic en `Customize`, debajo de las pestañas, y marque las que necesite. Consulte [Elija sus pestañas](/start/tabs/).

**No encuentro un campo que menciona una guía.** Los campos aparecen cuando se pueden usar. `Tax Code` requiere que exista un código de impuesto; `Currency` requiere una moneda extranjera; `Division` requiere una división; `Control account` requiere una cuenta de control personalizada. Otros están detrás de una casilla del formulario.

**¿Pueden dos personas usar la edición de escritorio al mismo tiempo?** No. Use la edición de servidor o la edición en la nube. Consulte [Usuarios y permisos](/admin/users-and-permissions/).

## La pestaña Resumen

**Hay una cuenta llamada Sin clasificar.** Algo está incompleto. Haga clic en el saldo y corrija cada transacción. Consulte [La cuenta Sin clasificar](/accountants/suspense/).

**La ganancia parece demasiado alta.** Compruebe, en este orden: que el período del Resumen no abarque más de un año ([La pestaña Resumen](/reports/summary/)); que no haya préstamos o dinero del propietario registrados como ingresos ([Ni ingreso ni gasto](/concepts/not-income-not-expense/)); que los pagos de clientes no estén registrados como ventas además de la factura ([Cobrar](/sales/getting-paid/)); que no haya artículos de inventario sin costo unitario ([Costeo del inventario](/inventory/costing/)).

**La ganancia parece demasiado baja.** Equipos o existencias registrados como gasto; pagos a proveedores registrados como gastos además de la factura de compra; pagos de salarios registrados como gasto además del recibo de nómina.

**El saldo de mi banco es correcto, pero la ganancia no coincide con lo que tengo en el banco.** Son cosas distintas. Consulte [La ganancia no es efectivo](/concepts/profit-vs-cash/).

**¿Cómo empiezo un nuevo ejercicio?** Cambie la fecha `From` en la pestaña `Summary`. No hace falta nada más. Consulte [Cierre del ejercicio](/accountants/year-end/).

**Ganancias retenidas cambia todos los días.** Incluye la ganancia acumulada hasta la fecha. Así funciona Manager. Consulte [Cierre del ejercicio](/accountants/year-end/).

**Hay un saldo en Transferencias entre Cuentas.** Falta un lado de una transferencia. Consulte [Transferencias entre cuentas](/banking/transfers/).

## Banco

**El saldo en Manager no coincide con el de mi banco.** Compare `Cleared balance`, y no `Actual balance`, con el extracto bancario, y luego concilie. Consulte [Conciliación bancaria](/banking/reconciliation/).

**Importé un extracto dos veces.** Las líneas con la misma fecha y el mismo importe que transacciones liquidadas ya existentes se omiten, de modo que normalmente no se duplica nada. Consulte [Importar extractos bancarios](/banking/import-bank-statements/).

**¿Cómo registro una tarjeta de crédito?** Como una cuenta bancaria asignada a una cuenta de control de pasivo. Consulte [Cuentas bancarias y de efectivo](/banking/bank-accounts/).

**¿Cómo registro un préstamo?** El dinero recibido va a una cuenta de pasivo, no a ingresos. Consulte [Cuentas especiales](/assets/special-accounts/).

## Ventas y compras

**Una factura sigue apareciendo como impaga después de registrar el pago.** Probablemente el recibo se registró en una cuenta de ingresos. Debe ir a `Accounts receivable` → el cliente. Consulte [Cobrar](/sales/getting-paid/).

**Un cliente pagó por adelantado.** Registre el recibo en `Accounts receivable` → el cliente. Se aplica a su próxima factura. Consulte [Cobrar](/sales/getting-paid/).

**¿Cómo le reembolso a un cliente?** Si la venta se facturó: una nota de crédito y luego un pago a `Accounts receivable`. Si fue una venta al contado registrada como recibo: un recibo negativo. Consulte [Notas de crédito y reembolsos](/sales/credit-notes/).

**¿Cómo consigo que las facturas se numeren automáticamente?** Marque `Automatic reference` y establézcalo en `Form Defaults` para que esté siempre activado. Consulte [Facturas de venta](/sales/sales-invoices/).

**El número automático de factura saltó a un número enorme.** Una factura anterior tiene una referencia con letras o signos de puntuación, como «INV2018-45». Manager lee solo los dígitos, así que la cuenta como 201845. Cambie esa referencia por un número simple. Consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).

**¿Cómo pongo mis datos bancarios en las facturas?** Con un pie de página. Consulte [Temas y pies de página](/customize/themes-and-footers/).

**¿Puedo enviar otros archivos junto con una factura enviada por correo electrónico?** Sí. Adjúntelos primero a la factura y luego márquelos en la pantalla del correo. Consulte [Correo electrónico](/customize/email/).

**¿Puedo saber si el cliente abrió mi correo?** No. `Emails` muestra qué se envió, a quién y cuándo.

**¿Puedo poner el nombre del cliente en una plantilla de correo electrónico?** No. El único marcador es `{{reference}}`, el número del documento. Consulte [Correo electrónico](/customize/email/).

**¿Cómo doy de baja una deuda incobrable?** Consulte [Asientos de diario](/accountants/journal-entries/).

**¿Cómo registro un descuento?** En la factura, active la columna de descuento. Después de facturar, emita una nota de crédito.

## Inventario

**Cantidad disponible nunca cambia.** Marque `Also acts as delivery note` en las facturas de venta y `Also acts as goods receipt` en las facturas de compra, o use notas de entrega y recibos de bienes. Consulte [Las cantidades que Manager controla](/inventory/quantities/).

**El costo de ventas es cero.** Ejecute `Inventory Cost Correction`. Consulte [Costeo del inventario](/inventory/costing/).

**Hay un saldo en Liquidación negativa de inventario.** Consulte [Problemas de inventario](/inventory/troubleshooting/).

**¿Cuál es la diferencia entre Cantidad disponible y Cantidad adquirida?** La disponible es la que usted tiene físicamente. La adquirida es la que le pertenece. Consulte [Las cantidades que Manager controla](/inventory/quantities/).

## Impuestos

**Se está sumando el impuesto cuando mis precios ya lo incluyen.** Marque `Amounts are tax inclusive` en la factura. Consulte [Impuestos en las transacciones](/tax/tax-on-transactions/).

**¿Cómo registro el pago de mis impuestos?** Un pago a `Tax payable`, sin código de impuesto. Consulte [Informes de impuestos](/tax/tax-reports/).

**Cambió la tasa del impuesto.** Cree un código de impuesto nuevo. No edite el anterior. Consulte [Códigos de impuestos](/tax/tax-codes/).

**Una parte de un gasto es personal.** Divídalo en dos líneas: la parte de la empresa con el código de impuesto y la parte personal sin ninguno, registrada a cargo del propietario. Consulte [Impuestos en las transacciones](/tax/tax-on-transactions/).

**Compro en el extranjero y debo declarar el impuesto yo mismo.** Use un código de impuesto con `Reverse charged` marcado. Consulte [Códigos de impuestos](/tax/tax-codes/).

**Un cliente pagó menos porque retuvo impuesto.** Registre la retención en la factura de venta, no en el recibo. Consulte [Retención de impuestos](/tax/withholding-tax/).

## Nómina

**Cuenta de compensación de empleados no deja de crecer.** Probablemente los pagos de salarios están yendo a una cuenta de gastos. Deben ir a `Employee clearing account` → el empleado. Consulte [Recibos de nómina](/payroll/payslips/).

**¿Manager calcula los impuestos sobre la nómina?** No. Usted introduce los importes. Consulte [Recibos de nómina](/payroll/payslips/).

## Monedas

**Un saldo en moneda extranjera muestra una ganancia o pérdida enorme.** Falta un tipo de cambio o está invertido. Consulte [Ganancias y pérdidas por diferencias de cambio](/currencies/gains-and-losses/).

**¿Cómo facturo en otra moneda?** Establezca el campo `Currency` del cliente. Consulte [Configurar las monedas](/currencies/setup/).

## Datos

**¿Cómo hago una copia de seguridad?** Con `Backup`, arriba a la derecha de la empresa. Consulte [Copias de seguridad y restauración](/admin/backup/).

**Eliminé algo por error.** Busque en `History`. Consulte [Historial y actualizaciones](/admin/history-and-updates/).

**¿Cómo envío mi contabilidad a mi contador?** Con un archivo de copia de seguridad, o añádalo como usuario. Consulte [Trasladar una empresa](/admin/moving-data/).

**¿Puedo importar datos desde una hoja de cálculo?** Sí, con `Batch Create`. Consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).

**¿Puedo exportar a una hoja de cálculo?** Sí: con `Copy to clipboard` en cualquier lista o informe.

**¿Puedo escribir una operación en un campo de importe?** Sí. Escriba `1200/12` o `(40+25)*2` y Manager usa el resultado. Consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).

**La búsqueda no encuentra nada, pero sé que el registro está ahí.** La búsqueda solo mira en las columnas que se muestran. Añada la columna con `Edit columns`. Consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).


**Manager dice que se requiere una versión más reciente.** El archivo fue guardado por una versión más reciente. Actualice. Consulte [Historial y actualizaciones](/admin/history-and-updates/).

## ¿Sigue sin resolverlo?

Busque en estas guías con el cuadro que está en la parte superior de la página, o pregunte en el [foro](https://forum.manager.io).
