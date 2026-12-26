---
title: "Importar extractos bancarios"
description: "Descarga do teu banco un ficheiro de extracto, impórtao e converte as liñas en recibos e pagamentos categorizados."
sourceHash: "620e975c6a2b"
---
En vez de teclear cada recibo e cada pagamento, podes descargar un ficheiro do teu banco e deixar que Manager os cree. Despois dislle a Manager a que correspondía cada un.

## 1. Descarga un ficheiro do teu banco

Na túa banca en liña, busca «exportar» ou «descargar movementos». Escolle un destes formatos se che ofrecen algún:

| Formato | Extensión do ficheiro | Notas |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Fiable |
| QIF | `.qif` | Fiable |
| MT940 | `.sta`, `.swi`, `.940` | Fiable |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Fiable |
| IIF | `.iif` | Fiable |
| CSV | `.csv` | Funciona se o ficheiro ten unha fila de cabeceiras. Mira máis abaixo |

Os extractos en PDF non se poden importar.

### Se usas CSV

Un ficheiro CSV é unha simple táboa, e cada banco organiza a súa dunha maneira distinta. Manager necesita:

- Unha primeira fila coas cabeceiras das columnas.
- Unha columna de data, con cabeceira como ``Date`` ou ``Transaction Date``.
- Unha columna de importe, con cabeceira como ``Amount``. Ou dúas columnas, ``Debit`` e ``Credit``.
- Opcionalmente, ``Description``, ``Payee`` e ``Reference``.

Se o ficheiro do teu banco ten outras cabeceiras, ábreo nunha folla de cálculo, cámbialles o nome ás cabeceiras e gárdao outra vez como CSV.

Un ficheiro CSV non di se 03/04 é o 3 de abril ou o 4 de marzo. Manager dedúceo a partir de todas as datas do ficheiro. Un ficheiro que só abrangue os doce primeiros días dun mes non lle dá ningunha pista, así que comproba as datas despois de importar un así. Usa CSV só se o teu banco non ofrece ningún dos outros formatos.

## 2. Importa

1. Abre `Bank and Cash Accounts`.
2. Fai clic en `Import bank statement`.
3. Escolle a conta bancaria e o ficheiro. Fai clic en `Next`.
4. Manager mostra un resumo: o saldo de antes e o de despois, cantas transaccións se van importar e cantas recoñeceu como xa importadas.
5. Fai clic en `Import`.

Tamén podes comezar desde dentro dunha conta: fai clic no seu `Cleared balance` e despois en `Import bank statement`. Así a conta xa queda escollida.

O diñeiro que entra convértese nun recibo. O diñeiro que sae convértese nun pagamento. Cada un créase sen conta, así que queda **sen categorizar**.

Cada un leva a data, a descrición e a referencia do extracto, e queda liquidado na súa propia data. Quen pagou, ou a quen se lle pagou, queda baleiro, porque un extracto non di se un nome é un cliente, un provedor ou ningunha das dúas cousas. Establece `Paid by` ou `Payee` cunha regra bancaria, ou editando a transacción.

### Os extractos que se solapan non dan problemas

Se unha liña do ficheiro ten a mesma data e o mesmo importe ca unha transacción liquidada que xa está nesa conta bancaria, Manager considéraa xa importada e sáltaa. Así podes descargar «os últimos 30 días» todas as semanas sen crear duplicados.

Esa mesma comprobación pode, raras veces, saltar unha liña que non é un duplicado. Se dúas transaccións distintas do mesmo importe se liquidaron o mesmo día e xa introduciras unha delas á man, Manager non pode saber cal das dúas é cada liña do ficheiro. Comproba o número de transaccións recoñecidas como xa importadas antes de facer clic en `Import`, e despois compara `Cleared balance` co extracto.

### Data de bloqueo

As liñas con data igual ou anterior á [data de bloqueo](/accountants/lock-date/) sáltanse.

## 3. Categoriza

Despois dunha importación, a pestana `Bank and Cash Accounts` mostra o número de transaccións en `Uncategorized Receipts` e `Uncategorized Payments`. Mentres non te ocupes delas, os seus importes quedan na conta `Suspense`.

Fai clic nun dos números. Manager lista as transaccións sen categorizar desa conta.

Para cada liña hai tres posibilidades:

| Situación | Que facer |
|---|---|
| Coincide unha regra bancaria | Manager mostra a conta que suxire a regra. Marca a fila |
| Non coincide ningunha regra e este tipo de transacción vaise repetir | Crea unha regra a partir da fila. Xa vén cuberta coa descrición da liña. Consulta [Regras bancarias](/banking/bank-rules/) |
| Un caso illado | Abre a transacción con `Edit` e escolle a conta |

Cando teñas marcadas as filas cuxas suxestións son correctas, fai clic en `Batch Update`. Manager aplica as contas suxeridas a todas á vez.

Repite o proceso cos pagamentos.

## 4. Ocúpate das liñas especiais

Algunhas liñas non son simples ingresos ou gastos.

| Liña do extracto | Como categorizala |
|---|---|
| Un cliente que paga unha factura | `Accounts receivable` → o cliente. Deixa a factura en automático ou escóllea |
| Ti que pagas a factura dun provedor | `Accounts payable` → o provedor |
| Unha transferencia a outra das túas contas ou desde ela | `Inter Account Transfers`. Consulta [Transferencias entre contas](/banking/transfers/) |
| Salarios pagados | `Employee clearing account` → o empregado |
| Retiradas ou achegas do propietario | `Capital Accounts` → o propietario |
| Un ingreso que cobre varias facturas | Edita o recibo e engade unha liña por factura |

::: warning Non o rexistres dúas veces
Se xa introduciches á man un recibo polo pagamento dun cliente, e ese mesmo pagamento chega despois nunha importación con outra data, vas telo dúas veces. Para cada conta, ou ben introduces os pagamentos á man ou ben confías nas importacións. Se fas as dúas cousas, asegúrate de que a data de liquidación e o importe do que introduciches á man coincidan co extracto, para que Manager recoñeza a liña como xa importada.
:::

::: tip Importar aforra teclear, non comprobar
Repasa o que se importou e como se categorizou. Unha regra pode coincidir cunha transacción na que non pensabas cando a escribiches.
:::

## 5. Comproba o saldo

Despois de categorizar, compara o `Cleared balance` da conta co saldo final do teu extracto bancario. Deberían ser iguais. Despois déixao rexistrado formalmente cunha [conciliación bancaria](/banking/reconciliation/).

## Desfacer unha importación

Se importaches un ficheiro equivocado ou o importaches na conta equivocada, abre `History`, arriba á dereita da empresa, e desfai a importación desde alí. Ou usa `Batch Delete` nas pestanas `Receipts` e `Payments` para eliminar as transaccións que creou.
