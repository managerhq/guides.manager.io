---
title: "Transferencias entre contas"
description: "Move diñeiro entre as túas propias contas bancarias e de efectivo sen que pareza un ingreso ou un gasto."
sourceHash: "5e8de1d3eefe"
---
Pasar diñeiro dunha das túas contas a outra non fai a empresa máis rica nin máis pobre. Non debe aparecer como ingreso nunha conta e como gasto na outra. Manager ten un documento para isto: a transferencia entre contas.

Transferencias típicas:

- Ingresar no banco o efectivo da caixa
- Repoñer a caixa pequena
- Pasar diñeiro a unha conta de aforro
- Pagar o saldo dunha tarxeta de crédito
- Mover fondos entre unha conta en moeda estranxeira e a túa conta principal

## Rexistrar unha transferencia

Activa `Inter Account Transfers` con `Customize`. Ábrea e fai clic en `New Inter Account Transfer`.

| Campo | Que introducir |
|---|---|
| `Date` | O día en que se moveu o diñeiro |
| `Reference` | Opcional |
| `Description` | Opcional |
| `Paid from` | A conta da que saíu o diñeiro |
| `Amount` | Canto |
| `Received in` | A conta á que chegou o diñeiro |

Se calquera das dúas contas pode ter transaccións pendentes, cada lado ten o seu propio campo `Cleared`, porque o diñeiro pode saír dun banco o luns e chegar ao outro o mércores.

Fai clic en `Create`. Unha conta baixa e a outra sobe no mesmo importe.

Unha transferencia non aparece nas pestanas `Receipts` nin `Payments`. Vela na pestana `Inter Account Transfers` e nas transaccións de cada unha das dúas contas.

Rexistrar unha transferencia non move ningún diñeiro. Segues tendo que facer a transferencia no banco, ou levar o efectivo.

## Transferencias entre moedas

Se as dúas contas están en moedas distintas, aparece un segundo campo `Amount` a carón de `Received in`. Introduce o que saíu da primeira conta e o que chegou á segunda. O tipo de cambio que che aplicou o banco dedúcese dos dous importes.

Se as dúas contas están en moedas estranxeiras, distintas entre si, aparece tamén un campo `Exchange rate` para que Manager poida valorar a transferencia na túa moeda base. Consulta [Transaccións en moeda estranxeira](/currencies/transactions/).

## As transferencias e os extractos bancarios importados

Cando importas extractos das dúas contas, unha transferencia aparece dúas veces: como pagamento no extracto dunha conta e como recibo no da outra. Se categorizases un como gasto e o outro como ingreso, os dous estarían mal.

Categoriza os dous na conta `Inter Account Transfers` e, en cada un, escolle a outra conta bancaria:

| Liña importada | Conta | Despois escolle |
|---|---|---|
| Pagamento de 2,000 desde a conta principal | `Inter Account Transfers` | Conta de aforro |
| Recibo de 2,000 na conta de aforro | `Inter Account Transfers` | Conta principal |

Os dous compénsanse entre si. `Inter Account Transfers` é unha conta de compensación: o diñeiro pasa por ela e debería rematar en cero.

Se só importas extractos dunha das dúas contas, rexistra a transferencia á man como transferencia entre contas e salta a liña importada, ou a outra conta nunca recibirá a súa parte.

::: warning Un saldo en Transferencias entre contas
Se `Inter Account Transfers` mostra un saldo na pestana `Summary`, falta un dos lados dunha transferencia: categorizouse alí un pagamento e non o recibo correspondente, ou os importes son distintos. Fai clic no saldo para ver as transaccións e atopar a que non ten parella.
:::

Unha [regra bancaria](/banking/bank-rules/) pode facelo por ti. Por exemplo: a descrición contén `TRANSFER TO SAVINGS`, conta `Inter Account Transfers`.
