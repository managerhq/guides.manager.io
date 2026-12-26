---
title: "Cobrar"
description: "Rexistra o pagamento dun cliente contra unha factura. Pagamentos parciais, un pagamento para varias facturas, anticipos e como Manager asigna os pagamentos por si só."
sourceHash: "1d26f8855b38"
---
Cando un cliente paga unha factura, rexistras un recibo. O recibo vai a `Accounts receivable`, non a unha conta de vendas: a venda xa se contou cando emitiches a factura. Rexistralo outra vez como venda sería contala dúas veces.

## O xeito rápido

1. Abre a factura con `View`.
2. Fai clic en `Copy to` → `New Receipt`.
3. Manager enche o cliente, a conta, a factura e o saldo pendente. Indica a data en `Date`, escolle a conta en `Received in` e cambia o importe se é un pagamento parcial.
4. Fai clic en `Create`.

## O xeito longo

Nun recibo novo:

1. `Paid by`: `Customer`, e escolle o cliente.
2. Na liña, `Account`: `Accounts receivable`.
3. Aparecen dous campos máis. `Customer`: escólleo. `Invoice`: escolle a factura ou déixao en `Automatic`.
4. Indica o importe.

## Que efecto ten nas túas contas

| Conta | Cargo | Crédito |
|---|--:|--:|
| Efectivo e equivalentes de efectivo (a conta bancaria) | 1,100.00 | |
| Contas a cobrar (o cliente) | | 1,100.00 |

O beneficio non se ve afectado.

## Pagamentos parciais

Indica o importe realmente recibido. A factura segue en `Coming due` ou `Overdue`, cun valor menor en `Balance due`. Rexistra o seguinte pagamento do mesmo xeito.

## Un pagamento para varias facturas

Unha de dúas:

- engade unha liña por cada factura, cada unha con `Accounts receivable`, o cliente, a factura e o importe correspondente a esa factura; ou
- usa unha soa liña, deixa `Invoice` en `Automatic` e deixa que Manager reparta os cartos.

Desde un informe `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` crea un recibo cunha liña por cada factura sen pagar.

## Asignación automática

Cando se lle aboan cartos a un cliente sen indicar unha factura, Manager aplícaos por ti:

1. Toma as facturas sen pagar do cliente por orde de **data de vencemento**, comezando pola máis antiga. As facturas que vencen o mesmo día van por orde de referencia.
2. Salda a primeira e leva o que sobra á seguinte.
3. O que sobre cando todas as facturas estean pagadas queda na conta do cliente como saldo ao seu favor, e úsao a súa seguinte factura.

Indicar unha factura na liña anula este comportamento para ese importe.

Próbao. O cliente de abaixo ten tres facturas sen pagar. Indica un importe recibido e mira a onde vai. Despois usa o botón «+ Engadir» da parte superior para indicar unha factura na liña do recibo.

<div data-widget="allocation"></div>

A mesma asignación aplícase ás notas de crédito sen factura escollida e, no lado das compras, aos pagamentos que lles fas aos provedores.

::: tip Cando indicar a factura
Déixao en automático cando o cliente simplemente paga o que debe, comezando polo máis antigo. Indica a factura cando o cliente che di cal está a pagar, sobre todo se discute unha anterior.
:::

## Anticipos e pagamentos por adiantado

Un cliente paga antes de que facturases.

1. Rexistra o recibo a `Accounts receivable` → o cliente. Non hai ningunha factura que escoller.
2. O valor de `Status` do cliente pasa a ser `Overpaid` e o seu saldo é negativo: débeslle mercadoría ou a devolución dos seus cartos.
3. Cando emites a factura, o anticipo aplícaselle automaticamente.

Ata entón os cartos non son ingresos. Están na túa conta bancaria, pero débesllos ao cliente.

Cousas ás que hai que prestar atención:

- **Non escollas nada en `Item`** na liña do anticipo, aínda que o anticipo sexa por mercadoría. Un artigo rexistraría unha venda. A venda rexístraa máis tarde a factura.
- **Impostos.** Un anticipo normalmente non leva `Tax Code`, porque aínda non se subministrou nada. Algunhas autoridades fiscais si gravan os anticipos no momento do cobramento. Comproba a norma que se aplica onde estás.
- **O anticipo págao outra persoa.** Pon `Paid by` en `Other` e escribe o nome do pagador. Na liña de `Accounts receivable` poderás entón escoller calquera cliente.
- **O anticipo só o usa unha factura.** Se máis tarde rexistras a venda como un simple recibo a unha conta de ingresos, o anticipo queda intacto na conta do cliente. Emite unha factura pola venda e rexistra un recibo contra ela pola parte que o anticipo non cubriu.
- **O cliente ten facturas anteriores sen pagar.** Un anticipo rexistrado deste xeito aplícase primeiro a esas facturas, comezando pola de vencemento máis antigo, e pode que iso non sexa o que acordastes. Para evitalo, mantén o anticipo fóra de `Accounts receivable`, como se describe a continuación.

### Manter un anticipo á parte

Se un anticipo non debe quedar absorbido por outras facturas, ou se queres que os anticipos aparezan como unha cifra propia no balance de situación, gárdao nunha [conta especial](/assets/special-accounts/).

1. Crea unha conta especial para o anticipo do cliente, nunha conta de control do pasivo como «Anticipos de clientes».
2. Rexistra o recibo a esa conta especial en vez de a `Accounts receivable`. As facturas do cliente seguen sen pagar e a conta especial amosa o que tes en depósito.
3. Cando factures o traballo, engade á factura unha liña para a mesma conta especial co anticipo como importe negativo. O total da factura é o que o cliente aínda ten que pagar, e a conta especial volve a cero.

::: example
Un cliente con dúas facturas sen pagar paga 5,000 como anticipo dun novo pedido. Rexistrados en `Accounts receivable`, os 5,000 saldarían as dúas facturas antigas. Rexistrados na conta especial, as facturas antigas seguen pendentes. O pedido factúrase máis tarde por 12,000 cunha segunda liña de −5,000 á conta especial, de xeito que a factura reclama 7,000.
:::

Isto é opcional. Para a maioría das empresas abonda co xeito sinxelo de arriba.

## Pagamentos en exceso

Se un cliente paga máis do que debe, rexistra o que recibiches. O sobrante queda como saldo ao seu favor na súa conta. Déixao para a seguinte factura ou [reembólsao](/sales/credit-notes/).

## Cando a asignación te sorprende

### Unha factura nova xa está pagada en parte

Creas unha factura e o seu `Balance due` é desde o primeiro momento menor ca o total. O cliente tiña un saldo ao seu favor na súa conta, e Manager usouno. Normalmente é o correcto: non lle debes pedir a un cliente cartos que xa tes.

Se non esperabas ese saldo a favor, busca de onde veu:

1. Fai clic no `Balance due` da factura. A lista amosa que recibo ou nota de crédito se aplicou.
2. Para ver o conxunto, fai clic na cifra de `Accounts receivable` do cliente na pestana `Customers`, ou crea para el un informe `Customer Statements (Transactions)`.

As causas habituais:

| Causa | Solución |
|---|---|
| O cliente realmente pagou de máis ou por adiantado | Ningunha. É correcto |
| Rexistrouse un recibo contra o cliente equivocado | Edita o recibo e escolle o cliente correcto |
| Un recibo ou unha nota de crédito destinados a unha factura quedaron en `Automatic`, e esa factura non era a máis antiga | Edítao e escolle a factura |

### Unha factura amosa `Overpaid`

Aplicóuselle á factura máis ca o seu total, así que o seu `Balance due` é negativo. Fai clic no `Balance due` para ver todo o que se lle aplicou e despois edita a transacción que está mal.

| Causa | Solución |
|---|---|
| O cliente pagou máis ca o importe da factura | Edita o recibo e divídeo en dúas liñas: o importe da factura coa factura escollida, e o resto con `Invoice` en `Automatic`. O resto vai ás súas outras facturas sen pagar ou queda como saldo ao seu favor |
| Un recibo indica a factura equivocada | Edita o recibo e escolle a correcta |
| Unha nota de crédito indica unha factura que xa estaba pagada | O saldo do cliente está ben. Para que o aboamento poida pasar a outras facturas, edita a nota de crédito e baleira `Sales Invoice` |
| Indicaches unha factura nun recibo e o cliente referíase a outra | Mira o exemplo |

::: example Indicar a factura equivocada
Un cliente ten dúas facturas sen pagar: unha máis antiga de 5,000 e outra máis recente de 150.

1. Paga 150 sen dicir a que corresponden. Ti rexístralos contra a factura máis antiga, que agora amosa 4,850 pendentes.
2. Paga 5,000 e di que son para a factura máis antiga. Ti rexístralos así.

A factura máis antiga está agora en `Overpaid` por 150 e a máis recente segue amosando 150 pendentes, aínda que o cliente non debe nada. O erro foi o primeiro recibo. Edítao e baleira o campo `Invoice`. Manager leva os 150 á factura que aínda os precisa, e as dúas amosan `Paid in full`.
:::

Unha factura en `Overpaid` non significa que o total do cliente estea mal. O valor de `Accounts receivable` do cliente é o mesmo nos dous casos. Significa que os cartos están asignados ao documento equivocado. Aclara estes casos antes de enviar extractos de conta.

## Pagamento con algo que non son cartos

| Situación | Como rexistralo |
|---|---|
| O cliente devolveu mercadoría ou acordastes unha rebaixa | Unha [nota de crédito](/sales/credit-notes/) |
| O cliente reteu impostos no pagamento | [Retencións fiscais](/tax/withholding-tax/) |
| Débeslle cartos á mesma parte como provedor e acordades compensalos | Un asento de diario (que Manager chama «Entrada do xornal»): cargo en `Accounts payable` → provedor, aboamento en `Accounts receivable` → cliente |
| A débeda non se vai pagar nunca | Dála de baixa: consulta [Asentos de diario](/accountants/journal-entries/) |
| O banco descontou unha comisión do pagamento | Dúas liñas no recibo: `Accounts receivable` polo importe total da factura, e unha liña negativa a unha conta de gastos por comisións bancarias pola comisión |

## Pagamentos que chegan nunha importación bancaria

Cando importas un extracto bancario, o pagamento dun cliente chega como un recibo sen categorizar. Categorízao en `Accounts receivable` → o cliente. Unha [regra bancaria](/banking/bank-rules/) pode facelo cos clientes que pagan con regularidade.

## Comprobar quen pagou

- Pestana `Sales Invoices`: ordena por `Status` ou por `Days overdue`.
- Pestana `Customers`: a columna `Accounts receivable`.
- `Reports` → `Aged Receivables`.
