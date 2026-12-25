---
title: "Regles bancàries"
description: "Ensenyeu a Manager a categoritzar per vosaltres les transaccions bancàries importades, a partir de les paraules que apareixen a la descripció."
sourceHash: "aab639849be3"
---
Una regla bancària diu: «quan una transacció importada tingui aquest aspecte, categoritza-la així». Després d'uns quants mesos creant regles, la major part de cada importació es categoritza sola.

Les regles només s'apliquen a transaccions importades i sense categoritzar. No modifiquen mai les transaccions que heu introduït a mà o que ja heu categoritzat.

## Crear una regla

La manera més fàcil és fer-ho des de la llista de transaccions sense categoritzar: al costat d'una transacció que no coincideix amb cap regla, feu servir el botó per crear-ne una. Manager omple la descripció per vosaltres.

També podeu anar a `Settings` → `Bank Rules`. Hi ha dues llistes: `Receipt Rules` per als diners que entren i `Payment Rules` per als diners que surten. Feu clic a `New Receipt Rule` o a `New Payment Rule`.

### Les condicions

Perquè la regla coincideixi, s'han de complir totes les condicions.

| Condició | Significat |
|---|---|
| `If bank account is:` | La regla només s'aplica a aquest compte. Deixeu-ho buit per a qualsevol compte |
| `... and amount is` | `Any amount`, `Exactly`, `More than` o `Less than` una xifra |
| `... and description contains` | Una o més paraules o frases. La descripció de la transacció les ha de contenir totes. No es distingeix entre majúscules i minúscules |

Una regla necessita com a mínim una paraula de la descripció. Una regla que no en té cap no coincideix mai.

### El resultat

| Camp | Significat |
|---|---|
| `Paid by` o `Payee` | El client, el proveïdor o un altre nom que s'ha de posar a la transacció |
| Línies | Una o més línies, cadascuna amb un `Account` o un `Item` i, opcionalment, `Description`, `Tax Code` i `Division` |

Per repartir una transacció, afegiu-hi més d'una línia. Cada línia té un `Exact amount` o bé un `Percentage`. Els percentatges s'apliquen al que queda després de restar-ne els imports exactes.

## Exemples

**El lloguer que es paga a un propietari**

- La descripció conté: `ACME PROPERTY`
- Línia: compte `Rent`

**Comissions bancàries, que sempre són petites**

- La descripció conté: `FEE`
- L'import és: `Less than` 50
- Línia: compte `Bank charges`

**Una factura de telèfon que és privada en un 30%**

- La descripció conté: `TELCO MOBILE`
- Línia 1: compte `Telephone`, `Percentage` 70
- Línia 2: compte `Capital Accounts` → propietari → retirades («Girs» a Manager), `Percentage` 30

**Un client habitual que paga per transferència**

- La descripció conté: `BLUE HARBOUR CAFE`
- Pagat per: el client Blue Harbour Café
- Línia: compte `Accounts receivable` → Blue Harbour Café

Manager aplica aleshores els diners a la factura impagada més antiga d'aquest client. Vegeu [Cobrar](/sales/getting-paid/).

## Quan coincideix més d'una regla

Manager fa servir la més específica: la regla en què les paraules de la descripció sumen més caràcters. Així, una regla per a `FUEL STATION MAIN ST` guanya a una regla per a `FUEL`.

## Aplicar les regles

1. A `Bank and Cash Accounts`, feu clic al nombre que hi ha a `Uncategorized Receipts` o a `Uncategorized Payments`.
2. Les files que coincideixen amb una regla mostren el compte suggerit.
3. Si un suggeriment és erroni perquè la regla és errònia, feu clic a `Edit Bank Rule` a la fila i corregiu la regla.
4. Marqueu les files amb què esteu d'acord, o marqueu-les totes.
5. Feu clic a `Batch Update`.

Les transaccions que categoritzeu a mà amb `Edit` surten de la llista de seguida, de manera que el que marqueu normalment és només allò que han trobat les regles.

## Consells per fer bones regles

- **Feu servir el text més curt que sigui únic.** Les descripcions del banc sovint contenen dates i números de referència que canvien. Feu servir `NETFLIX`, no `NETFLIX.COM 0412 REF 88213`.
- **Feu servir la condició de l'import per distingir** dues coses del mateix beneficiari, com ara una subscripció mensual i una d'anual.
- **Poseu el nom a la regla.** Les transaccions importades arriben sense client ni proveïdor. Una regla és la manera més fàcil d'omplir `Paid by` o `Payee`.
- **Deixeu fora els casos únics.** Una transacció que no es repetirà es categoritza més de pressa amb `Edit` que amb una regla que no fareu servir mai més.
- **Reviseu els suggeriments abans d'aplicar-los.** Una regla que coincideix amb `SHELL` també coincidirà amb «SHELLEY CONSULTING».
- **Feu neteja.** Marqueu com a inactives les regles dels proveïdors amb qui ja no treballeu.
