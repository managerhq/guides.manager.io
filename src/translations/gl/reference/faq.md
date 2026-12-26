---
title: "Preguntas e problemas frecuentes"
navTitle: "Preguntas frecuentes"
description: "Respostas breves ás preguntas que máis se fan, cada unha cunha ligazón á guía completa."
sourceHash: "2faf14128f93"
---
## Primeiros pasos

**De verdade é gratuíta a edición de escritorio?** Si. Ten todas as funcións, sen límite de tempo e sen rexistro. Consulta [Que é Manager?](/start/what-is-manager/).

**Onde están os meus datos?** Nun ficheiro por empresa, no cartafol `Manager.io` dentro do teu cartafol Documentos. Consulta [Mover unha empresa](/admin/moving-data/).

**Onde está o botón de gardar?** Para a empresa non hai ningún. Cada formulario gárdase cando fas clic en `Create` ou `Update`.

**Só vexo catro pestanas.** Fai clic en `Customize` debaixo das pestanas e marca as que necesites. Consulta [Escolle as túas pestanas](/start/tabs/).

**Non atopo un campo que menciona unha guía.** Os campos aparecen cando se poden usar. `Tax Code` necesita que exista un código de imposto; `Currency` necesita unha moeda estranxeira; `Division` necesita unha división; `Control account` necesita unha conta de control personalizada. Outros están detrás dun cadro de verificación do formulario.

**Poden dúas persoas usar a edición de escritorio ao mesmo tempo?** Non. Usa a edición de servidor ou a edición na nube. Consulta [Usuarios e permisos](/admin/users-and-permissions/).

## A pestana Resumen

**Hai unha conta chamada Temporal.** Algo está incompleto. Fai clic no saldo e corrixe cada transacción. Consulta [A conta Temporal](/accountants/suspense/).

**O beneficio parece demasiado alto.** Comproba, por esta orde: se o período do Resumen abrangue máis dun ano ([A pestana Resumen](/reports/summary/)); se hai préstamos ou diñeiro do propietario rexistrados como ingresos ([Nin ingreso nin gasto](/concepts/not-income-not-expense/)); se hai pagamentos de clientes rexistrados como vendas ademais da factura ([Cobrar](/sales/getting-paid/)); se hai artigos de inventario sen custo unitario ([Cálculo do custo do inventario](/inventory/costing/)).

**O beneficio parece demasiado baixo.** Equipamento ou existencias rexistrados como gasto; pagamentos a provedores rexistrados como gastos ademais da factura de compra; pagamentos de salarios rexistrados como gasto ademais da nómina.

**O saldo do banco é correcto, pero o beneficio non coincide co que teño no banco.** Son cousas distintas. Consulta [O beneficio non é efectivo](/concepts/profit-vs-cash/).

**Como comezo un novo exercicio?** Cambia a data `From` na pestana `Summary`. Non fai falta nada máis. Consulta [Peche do exercicio](/accountants/year-end/).

**Beneficios retidos cambia todos os días.** Inclúe o beneficio ata a data. Así funciona Manager. Consulta [Peche do exercicio](/accountants/year-end/).

**Hai un saldo en Transferencias entre contas.** Falta un dos dous lados dunha transferencia. Consulta [Transferencias entre contas](/banking/transfers/).

## Banco

**O saldo de Manager non coincide co do meu banco.** Compara co extracto `Cleared balance`, non `Actual balance`, e despois fai a conciliación. Consulta [Conciliación bancaria](/banking/reconciliation/).

**Importei un extracto dúas veces.** As liñas coa mesma data e o mesmo importe que transaccións liquidadas xa existentes omítense, así que normalmente non se duplica nada. Consulta [Importar extractos bancarios](/banking/import-bank-statements/).

**Como rexistro unha tarxeta de crédito?** Como unha conta bancaria nunha conta de control de pasivo. Consulta [Contas bancarias e de efectivo](/banking/bank-accounts/).

**Como rexistro un préstamo?** O diñeiro recibido vai a unha conta de pasivo, non a ingresos. Consulta [Contas especiais](/assets/special-accounts/).

## Vendas e compras

**Unha factura segue aparecendo como non pagada despois de rexistrar o pagamento.** Probablemente o recibo rexistrouse nunha conta de ingresos. Debe ir a `Accounts receivable` → o cliente. Consulta [Cobrar](/sales/getting-paid/).

**Un cliente pagou por adiantado.** Rexistra o recibo en `Accounts receivable` → o cliente. Aplícase á súa seguinte factura. Consulta [Cobrar](/sales/getting-paid/).

**Como lle devolvo o diñeiro a un cliente?** Para unha venda facturada: unha nota de crédito e despois un pagamento a `Accounts receivable`. Para unha venda ao contado rexistrada como recibo: un recibo negativo. Consulta [Notas de crédito e reembolsos](/sales/credit-notes/).

**Como consigo números de factura automáticos?** Marca `Automatic reference` e configúraa en `Form Defaults` para que estea sempre activada. Consulta [Facturas de venda](/sales/sales-invoices/).

**O número de factura automático saltou a un número enorme.** Unha factura anterior ten unha referencia con letras ou signos de puntuación, como «INV2018-45». Manager só le os díxitos, así que conta como 201845. Cambia esa referencia por un número simple. Consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).

**Como poño os meus datos bancarios nas facturas?** Cun pé de páxina. Consulta [Temas e pés de páxina](/customize/themes-and-footers/).

**Podo enviar outros ficheiros cunha factura por correo electrónico?** Si. Primeiro anéxaos á factura e despois márcaos na pantalla do correo. Consulta [Correo electrónico](/customize/email/).

**Podo ver se o cliente abriu o meu correo?** Non. `Emails` mostra o que se enviou, a quen e cando.

**Podo poñer o nome do cliente nun modelo de correo?** Non. O único marcador de posición é `{{reference}}`, o número do documento. Consulta [Correo electrónico](/customize/email/).

**Como dou de baixa unha débeda incobrable?** Consulta [Asentos de diario](/accountants/journal-entries/).

**Como rexistro un desconto?** Na factura, activa a columna de desconto. Despois de facturar, emite unha nota de crédito.

## Inventario

**A cantidade en existencia (en Manager, «Cantidade dispoñible») nunca cambia.** Marca `Also acts as delivery note` nas facturas de venda e `Also acts as goods receipt` nas facturas de compra, ou usa notas de entrega e recibos de mercadorías. Consulta [As cantidades que controla Manager](/inventory/quantities/).

**O custo das vendas é cero.** Executa `Inventory Cost Correction`. Consulta [Cálculo do custo do inventario](/inventory/costing/).

**Hai un saldo en Liquidación negativa de inventario.** Consulta [Problemas de inventario](/inventory/troubleshooting/).

**Que diferenza hai entre a cantidade en existencia e a cantidade en propiedade?** A que está en existencia é a que tes fisicamente contigo. A que está en propiedade é a que che pertence. Consulta [As cantidades que controla Manager](/inventory/quantities/).

## Impostos

**Engádese o imposto cando os meus prezos xa o inclúen.** Marca `Amounts are tax inclusive` na factura. Consulta [O imposto nas transaccións](/tax/tax-on-transactions/).

**Como rexistro o pagamento da miña débeda tributaria?** Un pagamento a `Tax payable`, sen código de imposto. Consulta [Informes de impostos](/tax/tax-reports/).

**Cambiou o tipo do imposto.** Crea un código de imposto novo. Non edites o antigo. Consulta [Códigos de imposto](/tax/tax-codes/).

**Parte dun gasto é privada.** Divídeo en dúas liñas: a parte da empresa co código de imposto e a parte privada sen ningún, contabilizada ao propietario. Consulta [O imposto nas transaccións](/tax/tax-on-transactions/).

**Compro no estranxeiro e teño que declarar o imposto eu.** Usa un código de imposto que teña marcado `Reverse charged`. Consulta [Códigos de imposto](/tax/tax-codes/).

**Un cliente pagou menos porque reteu imposto.** Rexistra a retención na factura de venda, non no recibo. Consulta [Retencións fiscais](/tax/withholding-tax/).

## Nóminas

**Conta de compensación de empregado non para de medrar.** Probablemente os pagamentos de salarios van a unha conta de gastos. Deben ir a `Employee clearing account` → o empregado. Consulta [Nóminas](/payroll/payslips/).

**Calcula Manager os impostos sobre os salarios?** Non. Os importes introdúcelos ti. Consulta [Nóminas](/payroll/payslips/).

## Moedas

**Un saldo en moeda estranxeira mostra unha ganancia ou unha perda enorme.** Falta un tipo de cambio ou está invertido. Consulta [Ganancias e perdas por diferenzas de cambio](/currencies/gains-and-losses/).

**Como facturo noutra moeda?** Establece `Currency` no cliente. Consulta [Configurar as moedas](/currencies/setup/).

## Datos

**Como fago unha copia de seguridade?** `Backup`, na parte superior dereita da empresa. Consulta [Copias de seguridade e restauración](/admin/backup/).

**Eliminei algo por erro.** Mira en `History`. Consulta [Historial e actualizacións](/admin/history-and-updates/).

**Como lle envío a miña contabilidade ao meu contable?** Cun ficheiro de copia de seguridade, ou engadíndoo como usuario. Consulta [Mover unha empresa](/admin/moving-data/).

**Podo importar datos desde unha folla de cálculo?** Si, con `Batch Create`. Consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).

**Podo exportar a unha folla de cálculo?** Si: `Copy to clipboard` en calquera lista ou informe.

**Podo escribir unha operación nun campo de importe?** Si. Escribe `1200/12` ou `(40+25)*2` e Manager usa o resultado. Consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).

**A busca non atopa nada, pero sei que o rexistro está aí.** A busca só mira nas columnas que se mostran. Engade a columna con `Edit columns`. Consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).


**Manager di que se necesita unha versión máis recente.** O ficheiro gardouse cunha versión máis recente. Actualiza. Consulta [Historial e actualizacións](/admin/history-and-updates/).

## Segues sen atopar a solución?

Busca nestas guías coa caixa da parte superior da páxina, ou pregunta no [foro](https://forum.manager.io).
