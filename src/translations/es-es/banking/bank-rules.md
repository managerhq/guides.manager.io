---
title: "Reglas bancarias"
description: "Enseña a Manager a categorizar por ti las transacciones bancarias importadas, buscando palabras en sus descripciones."
sourceHash: "aab639849be3"
---
Una regla bancaria dice: «cuando una transacción importada tenga este aspecto, categorízala así». Tras unos meses creando reglas, la mayor parte de cada importación se categoriza sola.

Las reglas solo se aplican a transacciones importadas y sin categorizar. Nunca cambian las transacciones que has introducido a mano ni las que ya has categorizado.

## Crear una regla

Lo más fácil es hacerlo desde la lista de transacciones sin categorizar: junto a una transacción a la que no corresponde ninguna regla, usa el botón para crear una regla. Manager rellena la descripción por ti.

También puedes ir a `Settings` → `Bank Rules`. Hay dos listas: `Receipt Rules` para el dinero que entra y `Payment Rules` para el dinero que sale. Haz clic en `New Receipt Rule` o en `New Payment Rule`.

### Las condiciones

Para que la regla se aplique, deben cumplirse todas las condiciones.

| Condición | Significado |
|---|---|
| `If bank account is:` | La regla se aplica solo a esta cuenta. Déjalo vacío para cualquier cuenta |
| `... and amount is` | `Any amount`, `Exactly`, `More than` o `Less than` una cifra |
| `... and description contains` | Una o varias palabras o frases. La descripción de la transacción debe contenerlas todas. No se distingue entre mayúsculas y minúsculas |

Una regla necesita al menos una palabra de la descripción. Una regla sin ninguna no se aplica nunca.

### El resultado

| Campo | Significado |
|---|---|
| `Paid by` o `Payee` | El cliente, el proveedor u otro nombre que poner en la transacción |
| Líneas | Una o varias líneas, cada una con `Account` o `Item` y, opcionalmente, `Description`, `Tax Code` y `Division` |

Para repartir una transacción, añade más de una línea. Cada línea lleva un `Exact amount` o un `Percentage`. Los porcentajes se aplican a lo que queda después de restar los importes exactos.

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
- Pagado por: cliente Blue Harbour Café
- Línea: cuenta `Accounts receivable` → Blue Harbour Café

Manager aplica entonces el dinero a la factura pendiente más antigua de ese cliente. Consulta [Cobrar](/sales/getting-paid/).

## Cuando corresponde más de una regla

Manager usa la más específica: la regla cuyas palabras de descripción suman más longitud. Así, una regla para `FUEL STATION MAIN ST` se impone a una regla para `FUEL`.

## Aplicar las reglas

1. En `Bank and Cash Accounts`, haz clic en el número que aparece en `Uncategorized Receipts` o en `Uncategorized Payments`.
2. Las filas a las que corresponde una regla muestran la cuenta sugerida.
3. Si una sugerencia es incorrecta porque la regla está mal, haz clic en `Edit Bank Rule` en la fila y corrige la regla.
4. Marca las filas con las que estés de acuerdo, o márcalas todas.
5. Haz clic en `Batch Update`.

Las transacciones que categorizas a mano con `Edit` salen de la lista de inmediato, así que lo que marcas suele ser solo lo que han encontrado las reglas.

## Consejos para crear buenas reglas

- **Usa el texto más corto que sea único.** Las descripciones del banco suelen contener fechas y números de referencia que cambian. Busca `NETFLIX`, no `NETFLIX.COM 0412 REF 88213`.
- **Usa la condición del importe para distinguir** dos cosas del mismo beneficiario, como una suscripción mensual y otra anual.
- **Pon el nombre en la regla.** Las transacciones importadas llegan sin cliente ni proveedor. Una regla es la forma más fácil de rellenar `Paid by` o `Payee`.
- **Deja fuera los casos únicos.** Una transacción que no se va a repetir se categoriza antes con `Edit` que con una regla que no vas a usar dos veces.
- **Revisa las sugerencias antes de aplicarlas.** Una regla que busca `SHELL` también encontrará «SHELLEY CONSULTING».
- **Haz limpieza.** Marca como inactivas las reglas de los proveedores con los que ya no trabajas.
