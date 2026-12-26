---
title: "Configurar unha empresa de servizos dunha soa persoa"
navTitle: "Unha empresa de servizos dunha soa persoa"
description: "Unha configuración para autónomos, consultores, profesionais de oficios e outras persoas que traballan pola súa conta e venden o seu tempo. Que pestanas activar, que contas crear e que deixar fóra."
sourceHash: "dbb04d141310"
---
Esta configuración convénche se traballas pola túa conta e vendes servizos: un contable, un avogado, un consultor, un fontaneiro, un carpinteiro, un técnico de reparacións, un deseñador, un programador. Non tes existencias nin empregados, normalmente pagas as cousas no momento de compralas e non tes socios.

Queres facer orzamentos, facturar, rexistrar o tempo e os custos de cada traballo, cobrar impostos se estás obrigado e ver canto gañaches. Todo o que segue leva arredor de media hora.

## 1. Crear a empresa

Créaa e introduce os teus datos e o teu logotipo: consulta [Instalar e crear unha empresa](/start/install/).

## 2. Activar as pestanas

Fai clic en `Customize` e marca estas.

| Pestana | Por que |
|---|---|
| `Bank and Cash Accounts` | Toda empresa necesita polo menos un lugar onde está o diñeiro, aínda que sexa o teu propio peto |
| `Receipts`, `Payments` | O diñeiro que entra e o que sae |
| `Customers`, `Sales Invoices` | Para facturarlles aos clientes e ver quen che debe aínda |
| `Capital Accounts` | Para rexistrar o diñeiro que metes na empresa e o que sacas dela |

Engade estas só se che corresponden.

| Pestana ou opción | Engádea se |
|---|---|
| `Sales Quotes` (orzamentos de venda) | Os clientes esperan un orzamento, unha estimación ou unha proposta antes de que empeces |
| `Billable Time` | Cobras por horas. Consulta [Tempo facturable e gastos facturables](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Pagas materiais ou outros custos por conta dun cliente e despois repercútesllos |
| `Expense Claims` | Pagas a miúdo gastos da empresa con diñeiro persoal. Consulta [Reclamacións de gastos](/purchases/expense-claims/) |
| `Inter Account Transfers` | Tes máis dunha conta bancaria ou de efectivo e moves diñeiro entre elas |
| `Fixed Assets` | Tes equipamento, ferramentas ou un vehículo que deprecias. Consulta [Activos fixos](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Compras a crédito e pagas máis tarde as facturas dos provedores |

Se non estás seguro dunha pestana, déixaa desactivada. Podes engadila o día que a necesites.

## 3. Engadir a túa conta bancaria

Engade cada conta que usa a empresa: consulta [Contas bancarias e de efectivo](/banking/bank-accounts/). Unha tarxeta de crédito da empresa e unha caixa de efectivo para gastos menores engádense do mesmo xeito.

## 4. Crear as túas contas

Vai a `Settings` → `Chart of Accounts` e crea as contas de ingresos e de gastos que necesitas. Mantén a lista curta.

| Tipo | Exemplos |
|---|---|
| Ingresos | «Honorarios», ou «Traballo por horas» e «Traballo a prezo fixo» se queres velos por separado. «Outros ingresos» para o que xurda de cando en vez |
| Gastos | «Alugueiro», «Teléfono e Internet», «Viaxes», «Ferramentas e equipamento», «Seguros», «Honorarios profesionais», «Comisións bancarias» |

::: tip Axústate á túa declaración de impostos
Mira as categorías de gastos da declaración de impostos que presentas como traballador por conta propia, e ponlles ás túas contas de gastos eses mesmos nomes. Ao final do ano as cifras encaixan directamente.
:::

As contas que necesitan as pestanas engádeas Manager cando usas a pestana por primeira vez: `Accounts receivable` coa túa primeira factura, `Billable time` co teu primeiro rexistro de tempo. Podes cambiarlles o nome, pero non eliminalas mentres estean en uso. Para un único propietario, `Retained earnings` significa simplemente o beneficio que deixaches na empresa. Podes cambiarlle o nome por algo como «Patrimonio do propietario». Consulta [Plan de contas](/accountants/chart-of-accounts/).

## 5. Engadirte a ti como propietario

Abre `Capital Accounts` e engade unha conta de capital ao teu nome. O diñeiro que metes é un recibo a esa conta. O diñeiro que sacas para ti é un pagamento a ela. Ningún dos dous é un ingreso nin un gasto. Consulta [Contas de capital](/assets/capital-accounts/).

## 6. Impostos, se os cobras

Se tes que cobrar o imposto sobre as vendas, o IVE ou o GST polos teus servizos, crea os códigos de imposto en `Settings` → `Tax Codes` antes da túa primeira factura: consulta [Códigos de imposto](/tax/tax-codes/). Comproba primeiro `Extensions` na barra superior, por se existe unha configuración para o teu país. Se os teus servizos non están gravados, sáltate isto e os campos de impostos non che estorbarán.

## 7. Darlles bo aspecto ás facturas

- Establece a numeración automática das facturas e as túas condicións de pagamento habituais con `Form Defaults` na pestana `Sales Invoices`.
- Pon os teus datos bancarios e as instrucións de pagamento nun pé de páxina: consulta [Temas e pés de páxina](/customize/themes-and-footers/).
- Configura o [correo electrónico](/customize/email/) para poder enviar facturas desde Manager.

## O día a día

| O que ocorre | O que rexistras |
|---|---|
| Un cliente pide un prezo | Un orzamento de venda. Cando o acepte, usa `Copy to` para facer a factura |
| Traballas por horas | Tempo facturable, a medida que o fas. Factúrao cando lle factures ao cliente |
| Rematas un traballo | Unha factura de venda |
| O cliente paga | Un recibo contra a factura. Consulta [Cobrar](/sales/getting-paid/) |
| Compras algo para a empresa desde a conta da empresa | Un pagamento, á conta de gastos |
| Compras algo para a empresa co teu propio diñeiro | Unha reclamación de gastos contigo mesmo en `Paid by` |
| Compras materiais para o traballo dun cliente | Un pagamento a `Billable expenses`, co cliente escollido |
| Sacas diñeiro para ti | Un pagamento á túa conta de capital |

## Mantelo sinxelo

- Se todos os clientes pagan no momento e ninguén necesita factura, podes prescindir de `Customers` e `Sales Invoices` e rexistrar cada venda como un recibo.
- Se empezas a mediados dun ano, ou vés doutro programa, introduce a túa situación inicial: consulta [Configurar a empresa de verdade](/start/setup-checklist/).
- Non estás seguro de como se comportará algo? Próbao primeiro nunha [empresa de proba](/start/practice-business/).
