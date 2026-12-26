---
title: "Regras bancarias"
description: "Ensínalle a Manager a categorizar por ti as transaccións bancarias importadas, a partir das palabras das súas descricións."
sourceHash: "aab639849be3"
---
Unha regra bancaria di: «cando unha transacción importada teña este aspecto, categorízaa así». Despois duns meses creando regras, a maior parte de cada importación categorízase soa.

As regras só se aplican a transaccións importadas e sen categorizar. Nunca cambian as transaccións que introduciches á man ou que xa categorizaches.

## Crear unha regra

O máis doado é facelo desde a lista de transaccións sen categorizar: a carón dunha transacción que non ten ningunha regra que coincida, usa o botón para crear unha regra. Manager enche a descrición por ti.

Tamén podes ir a `Settings` → `Bank Rules`. Hai dúas listas: `Receipt Rules` para o diñeiro que entra e `Payment Rules` para o diñeiro que sae. Fai clic en `New Receipt Rule` ou en `New Payment Rule`.

### As condicións

Teñen que cumprirse todas as condicións para que a regra coincida.

| Condición | Significado |
|---|---|
| `If bank account is:` | A regra aplícase só a esta conta. Déixao baleiro para calquera conta |
| `... and amount is` | `Any amount`, `Exactly`, `More than` ou `Less than` unha cifra |
| `... and description contains` | Unha ou máis palabras ou frases. A descrición da transacción ten que contelas todas. Non importan as maiúsculas nin as minúsculas |

Unha regra necesita polo menos unha palabra da descrición. Unha regra sen ningunha non coincide nunca.

### O resultado

| Campo | Significado |
|---|---|
| `Paid by` ou `Payee` | O cliente, o provedor ou outro nome que se porá na transacción |
| Liñas | Unha ou máis liñas, cada unha cun valor en `Account` ou en `Item` e, opcionalmente, en `Description`, `Tax Code` e `Division` |

Para repartir unha transacción, engade máis dunha liña. Cada liña leva ou ben un valor en `Exact amount` ou ben un en `Percentage`. As porcentaxes aplícanse ao que queda despois de restar os importes exactos.

## Exemplos

**O alugueiro que se lle paga a un arrendador**

- A descrición contén: `ACME PROPERTY`
- Liña: conta `Rent`

**Comisións bancarias, que sempre son pequenas**

- A descrición contén: `FEE`
- O importe é: `Less than` 50
- Liña: conta `Bank charges`

**Unha factura de teléfono que é privada nun 30%**

- A descrición contén: `TELCO MOBILE`
- Liña 1: conta `Telephone`, `Percentage` 70
- Liña 2: conta `Capital Accounts` → propietario → retiradas, `Percentage` 30

**Un cliente habitual que paga por transferencia**

- A descrición contén: `BLUE HARBOUR CAFE`
- Pagado por: cliente Blue Harbour Café
- Liña: conta `Accounts receivable` → Blue Harbour Café

Manager aplica entón o diñeiro á factura sen pagar máis antiga dese cliente. Consulta [Cobrar](/sales/getting-paid/).

## Cando coincide máis dunha regra

Manager usa a máis específica: a regra cuxas palabras da descrición suman máis caracteres en total. Así, unha regra para `FUEL STATION MAIN ST` gáñalle a unha regra para `FUEL`.

## Aplicar as regras

1. En `Bank and Cash Accounts`, fai clic no número que aparece en `Uncategorized Receipts` ou `Uncategorized Payments`.
2. As filas que teñen unha regra que coincide mostran a conta suxerida.
3. Se unha suxestión é incorrecta porque a regra está mal, fai clic en `Edit Bank Rule` na fila e corrixe a regra.
4. Marca as filas coas que esteas de acordo, ou márcaas todas.
5. Fai clic en `Batch Update`.

As transaccións que categorizas á man con `Edit` saen da lista de inmediato, así que normalmente o que marcas é só o que coincidiu coas regras.

## Consellos para facer boas regras

- **Usa o texto máis curto que sexa único.** As descricións dos bancos adoitan conter datas e números de referencia que cambian. Fai que coincida con `NETFLIX`, non con `NETFLIX.COM 0412 REF 88213`.
- **Usa a condición do importe para distinguir** dúas cousas do mesmo beneficiario, como unha subscrición mensual e outra anual.
- **Pon o nome na regra.** As transaccións importadas chegan sen cliente nin provedor. Unha regra é a maneira máis doada de encher `Paid by` ou `Payee`.
- **Deixa fóra os casos illados.** Unha transacción que non se vai repetir categorízase máis rápido con `Edit` que cunha regra que nunca vas usar dúas veces.
- **Revisa as suxestións antes de aplicalas.** Unha regra que coincide con `SHELL` tamén coincidirá con «SHELLEY CONSULTING».
- **Fai limpeza.** Marca como inactivas as regras de provedores cos que xa non traballas.
