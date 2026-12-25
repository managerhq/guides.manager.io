---
title: "Reglas bancarias"
description: "Enseñe a Manager a categorizar por usted las transacciones bancarias importadas, a partir de palabras de sus descripciones."
sourceHash: "aab639849be3"
---
Una regla bancaria dice: «cuando una transacción importada tenga este aspecto, categorízala de esta manera». Tras unos meses creando reglas, la mayor parte de cada importación se categoriza sola.

Las reglas se aplican únicamente a las transacciones importadas y sin categorizar. Nunca modifican las transacciones que usted introdujo a mano ni las que ya ha categorizado.

## Crear una regla

La forma más fácil es desde la lista de transacciones sin categorizar: junto a una transacción que no tiene ninguna regla coincidente, use el botón para crear una regla. Manager rellena la descripción por usted.

También puede ir a `Settings` → `Bank Rules`. Hay dos listas: `Receipt Rules` para las entradas de dinero y `Payment Rules` para las salidas. Haga clic en `New Receipt Rule` o en `New Payment Rule`.

### Las condiciones

Para que la regla coincida, deben cumplirse todas las condiciones.

| Condición | Significado |
|---|---|
| `If bank account is:` | La regla se aplica solo a esta cuenta. Déjelo vacío para cualquier cuenta |
| `... and amount is` | `Any amount`, `Exactly`, `More than` o `Less than` respecto a una cifra |
| `... and description contains` | Una o varias palabras o frases. La descripción de la transacción debe contenerlas todas. No se distingue entre mayúsculas y minúsculas |

Una regla necesita al menos una palabra de descripción. Una regla sin ninguna no coincide nunca.

### El resultado

| Campo | Significado |
|---|---|
| `Paid by` o `Payee` | El cliente, el proveedor u otro nombre que se pondrá en la transacción |
| Líneas | Una o varias líneas, cada una con `Account` o `Item` y, opcionalmente, `Description`, `Tax Code` y `Division` |

Para dividir una transacción, añada más de una línea. Cada línea lleva un `Exact amount` o un `Percentage`. Los porcentajes se aplican a lo que queda después de restar los importes exactos.

## Ejemplos

**Alquiler a un arrendador**

- La descripción contiene: `ACME PROPERTY`
- Línea: cuenta `Rent`

**Comisiones bancarias, que siempre son pequeñas**

- La descripción contiene: `FEE`
- El importe es: `Less than` 50
- Línea: cuenta `Bank charges`

**Una factura de teléfono que es privada en un 30%**

- La descripción contiene: `TELCO MOBILE`
- Línea 1: cuenta `Telephone`, `Percentage` 70
- Línea 2: cuenta `Capital Accounts` → propietario → retiros, `Percentage` 30

**Un cliente habitual que paga por transferencia**

- La descripción contiene: `BLUE HARBOUR CAFE`
- Pagado por: el cliente Blue Harbour Café
- Línea: cuenta `Accounts receivable` → Blue Harbour Café

Manager aplica entonces el dinero a la factura pendiente de pago más antigua de ese cliente. Consulte [Cobrar](/sales/getting-paid/).

## Cuando coincide más de una regla

Manager usa la más específica: la regla cuyas palabras de descripción suman más caracteres. Así, una regla para `FUEL STATION MAIN ST` prevalece sobre una regla para `FUEL`.

## Aplicar las reglas

1. En `Bank and Cash Accounts`, haga clic en el número que aparece bajo `Uncategorized Receipts` o `Uncategorized Payments`.
2. Las filas con una regla coincidente muestran la cuenta sugerida.
3. Si una sugerencia es incorrecta porque la regla está mal, haga clic en `Edit Bank Rule` en la fila y corrija la regla.
4. Marque las filas con las que esté de acuerdo, o márquelas todas.
5. Haga clic en `Batch Update`.

Las transacciones que usted categoriza a mano con `Edit` salen de la lista de inmediato, así que lo que marca es normalmente solo lo que las reglas han reconocido.

## Consejos para crear buenas reglas

- **Use el texto más corto que sea único.** Las descripciones bancarias suelen contener fechas y números de referencia que cambian. Busque la coincidencia con `NETFLIX`, no con `NETFLIX.COM 0412 REF 88213`.
- **Use la condición del importe para distinguir** dos cosas del mismo beneficiario, como una suscripción mensual y otra anual.
- **Ponga el nombre en la regla.** Las transacciones importadas llegan sin cliente ni proveedor. Una regla es la forma más fácil de rellenar `Paid by` o `Payee`.
- **Deje fuera los casos únicos.** Una transacción que no se va a repetir se categoriza más rápido con `Edit` que con una regla que nunca volverá a usar.
- **Revise las sugerencias antes de aplicarlas.** Una regla que coincide con `SHELL` también coincidirá con «SHELLEY CONSULTING».
- **Haga limpieza.** Marque como inactivas las reglas de los proveedores con los que ya no trabaja.
