---
title: "Contas bancarias e de efectivo"
description: "Engade as túas contas bancarias, caixas de efectivo e tarxetas de crédito, e entende os saldos que Manager mostra para cada unha."
sourceHash: "cf1b30d7cb99"
---
En Manager, unha conta bancaria ou de efectivo é calquera lugar onde a empresa garda diñeiro: unha conta corrente, unha conta de aforro, unha caixa rexistradora, a caixa pequena, un servizo de pagamento como PayPal ou unha tarxeta de crédito. Manager trátaas todas do mesmo xeito.

Se aínda non o fixeches, activa a pestana `Bank and Cash Accounts` con `Customize`.

## Engadir unha conta

1. Abre `Bank and Cash Accounts` e fai clic en `New Bank or Cash Account`.
2. Enche o formulario e fai clic en `Create`.

| Campo | Que introducir |
|---|---|
| `Name` | O nome que lle dás á conta, por exemplo «Conta de empresa ANZ» ou «Caixa da tenda» |
| `Code` | Código curto opcional |
| `Currency` | Só aparece se tes moedas estranxeiras. Déixao baleiro para a túa moeda base |
| `Division` | Só aparece se usas divisións |
| `Control account` | Só aparece se creaches contas de control personalizadas para contas bancarias. Úsao para mostrar unha tarxeta de crédito como pasivo: consulta [Contas de control](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Márcao para rexistrar o IBAN |
| `Can have pending transactions` | Márcao nas contas en que un pagamento se pode rexistrar antes de que o banco o procese. Explícase máis abaixo |
| `Credit limit` | Márcao para rexistrar o límite dun descuberto ou dunha tarxeta |
| `Inactive` | Oculta das listas unha conta pechada |

Unha conta nova ten saldo cero. Para introducir o diñeiro que xa hai nela, vai a `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Consulta [Saldos iniciais](/accountants/starting-balances/).

::: note Engade só contas que pertenzan á empresa
Non engadas unha conta bancaria persoal nin unha tarxeta persoal que só se use para a empresa de cando en vez. O que se comprou con ela rexístrao como unha [reclamación de gastos](/purchases/expense-claims/).
:::

Ao engadir a túa primeira conta créanse dúas contas no teu plan de contas: `Cash & cash equivalents`, que suma todas as túas contas bancarias e de efectivo no balance de situación, e `Inter Account Transfers`, que se explica en [Transferencias entre contas](/banking/transfers/).

## Diñeiro que entra, diñeiro que sae

Hai tres pestanas que rexistran os movementos dunha conta bancaria ou de efectivo:

| Pestana | Que rexistra |
|---|---|
| `Receipts` | Diñeiro recibido |
| `Payments` | Diñeiro pagado |
| `Inter Account Transfers` | Diñeiro que pasa dunha das túas contas a outra |

Consulta [Recibos e pagamentos](/banking/receipts-and-payments/).

## As columnas

| Columna | Significado |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Transaccións importadas ás que aínda lles falta unha conta. Fai clic no número para ocuparte delas |
| `Cleared balance` | O total das transaccións que o banco xa procesou. Debería coincidir co teu extracto bancario |
| `Pending deposits` | Diñeiro que rexistraches como recibido e que o banco aínda non procesou |
| `Pending withdrawals` | Pagamentos que rexistraches e que o banco aínda non procesou |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. O que haberá na conta cando todo estea procesado. Este é o saldo dos teus libros |
| `Last Bank Reconciliation` | A data da última conciliación da conta |

Usa `Edit columns` para escoller cales se mostran.

## Pendentes e liquidadas

Algunhas transaccións levan o seu tempo. Estendes un cheque o día 28 e o provedor ingrésao o día 4. Cobras con tarxeta o venres e o diñeiro chega á túa conta o luns.

Se na conta está marcado `Can have pending transactions`, cada recibo, pagamento e transferencia dela ten un campo `Cleared`:

| Opción | Significado |
|---|---|
| `On the same date` | O banco procesouna na data da transacción |
| `On a later date` | Introduce a data en que apareceu no extracto bancario. Deixa a data baleira mentres sigas agardando: a transacción queda entón como `Pending` |

Nos teus libros a transacción conta desde a súa propia data. Para cadrala co extracto bancario conta desde a data en que se liquidou. Esa diferenza é a que fai que a [conciliación bancaria](/banking/reconciliation/) funcione.

Para unha caixa de efectivo, deixa `Can have pending transactions` sen marcar. O efectivo nunca está pendente. Tamén o podes deixar sen marcar nunha conta bancaria que só alimentas importando extractos: as transaccións importadas sempre quedan liquidadas na súa propia data.

### Cando se liquida unha transacción pendente

Na pestana `Bank and Cash Accounts`, fai clic na cifra que aparece en `Pending deposits` ou `Pending withdrawals` para a conta. Manager lista as transaccións que seguen á espera. Fai clic en `Edit` na que xa chegou ao banco e introduce a data do extracto.

## Contas de efectivo

Crea unha conta de efectivo para cada lugar onde teñas diñeiro en man: «Caixa da tenda», «Caixa pequena». Rexistra as vendas ao contado como recibos na caixa, e o ingreso da recadación no banco como unha transferencia entre contas da caixa á conta bancaria.

Conta o efectivo con regularidade e compárao co saldo de Manager. Se non coinciden, rexistra un pagamento (falta efectivo) ou un recibo (sobra efectivo) contra unha conta como «Diferenzas de caixa».

## Tarxetas de crédito

Unha tarxeta de crédito que pertence á empresa é unha conta bancaria con saldo negativo. As compras son pagamentos feitos coa tarxeta, así que o saldo baixa. As devolucións e o pagamento da liquidación da tarxeta fano subir de novo.

1. Engade a tarxeta como conta bancaria. Marca `Credit limit` para rexistrar o límite da tarxeta.
2. Rexistra cada compra como un pagamento desde a tarxeta.
3. Rexistra o pagamento da liquidación da tarxeta como unha transferencia entre contas da túa conta bancaria á tarxeta.

Se xa debías diñeiro na tarxeta cando comezaches a usar Manager, introduce o seu saldo inicial como un importe negativo.

Podes mostrar a tarxeta no balance de situación de dúas maneiras. As dúas son correctas.

| Onde aparece a tarxeta | Como | Útil para |
|---|---|---|
| Dentro de `Cash & cash equivalents`, reducíndoo | Non fagas nada. É a opción predeterminada | Ver dunha ollada canto diñeiro che queda unha vez pagada a tarxeta |
| Como pasivo | Crea unha conta de control personalizada para contas bancarias dentro do pasivo, chamada por exemplo «Tarxetas de crédito», e escóllea en `Control account` na tarxeta. Consulta [Contas de control](/accountants/control-accounts/) | Ver por separado o que tes e o que debes. É mellor se non saldas a tarxeta todos os meses |

Na pestana `Bank and Cash Accounts` o saldo da tarxeta é negativo en calquera dos dous casos. Dentro do pasivo, na pestana `Summary`, o mesmo saldo móstrase como un importe positivo que se debe.

## Importar extractos en vez de teclear

Se o teu banco che permite descargar extractos, podes importalos e categorizar as liñas, en vez de introducir cada recibo e cada pagamento á man. Consulta [Importar extractos bancarios](/banking/import-bank-statements/).
