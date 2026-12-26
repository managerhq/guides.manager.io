---
title: "Empregados"
description: "Engade as persoas ás que lles pagas e entende o saldo que Manager leva de cada unha."
sourceHash: "8b2e4ff1237c"
---
A pestana `Employees` recolle as persoas que tes en nómina. De cada unha, Manager leva un saldo acumulado: o que a empresa lle debe, ou o que ela lle debe á empresa.

Activa `Employees` con `Customize`.

## Necesitas esta pestana?

::: note Quen conta como empregado
Decídeo a lexislación local. Alguén que cobra con regularidade pode ser aínda así un socio ou un empresario individual, e o que cobra son [retiradas](/assets/capital-accounts/), ou un subcontratista, que é un [provedor](/purchases/suppliers/). Introduce unha persoa como empregado cando o que lle pagas é un salario.
:::

Se un servizo de xestión de nóminas ou o teu contable calcula os salarios e leva os rexistros de cada persoa, pode que non necesites para nada `Employees` nin `Payslips`. En lugar diso, rexistra cada pagamento de nóminas como uns poucos importes globais, a partir das cifras que che dea o servizo: os salarios pagados, e os impostos e demais importes ingresados a terceiros. É a opción máis sinxela cando as normas das nóminas son complicadas ou cambian a miúdo.

Usa as pestanas cando queiras que Manager xere as nóminas e leve un saldo de cada persoa.

## Engade un empregado

Abre `Employees`, fai clic en `New Employee`, cobre o formulario e fai clic en `Create`.

| Campo | Para que serve |
|---|---|
| `Name` | Imprímese nas nóminas |
| `Code` | Opcional: un número de empregado |
| `Address` | Imprímese nas nóminas |
| `Email` | Úsase cando envías as nóminas por correo electrónico |
| `Currency` | Se o empregado cobra nunha moeda estranxeira |
| `Division` | Se usas divisións |
| `Control account` | Se creaches contas de control personalizadas para os empregados |
| `Inactive` | Oculta a alguén que marchou. O seu historial consérvase. Desmárcao se volve |

Se o día que empezaches a usar Manager lle debías salarios a un empregado, ou el che debía diñeiro a ti, introdúceo en `Settings` → `Starting Balances` → `Employees`. Consulta [Saldos iniciais](/accountants/starting-balances/).

## O saldo do empregado

O saldo de cada empregado está nunha conta chamada `Employee clearing account`, que aparece no teu balance de situación dentro do pasivo.

| Que ocorre | Efecto no saldo |
|---|---|
| Emites unha nómina | Sobe no salario neto: débeslle |
| Págaslle o salario | Baixa |
| Reclama gastos que pagou do seu peto | Sobe |
| Dáslle un anticipo | Baixa, e pode quedar por debaixo de cero: débeche |

A lista mostra o saldo e un estado:

| `Status` | Significado |
|---|---|
| `Paid` | O saldo é cero |
| `Unpaid` | Débeslle ao empregado |
| `Paid in advance` | O empregado débeche a ti, ou cobrou antes de ter unha nómina |

Fai clic nun saldo para ver as nóminas e os pagamentos que hai detrás del.

O botón `Amount to pay` enumera todos os empregados aos que lles debes diñeiro, o que vén ben o día de pagamento.

## A rutina habitual

1. **Crea unha nómina** para cada empregado polo período de pagamento. Así se rexistra o custo salarial e o que debes. Consulta [Nóminas](/payroll/payslips/).
2. **Paga** a cada empregado. Rexistra un pagamento con `Employee clearing account` e o empregado na liña.
3. **Paga á administración tributaria** e aos fondos de pensións os importes que deduciches.

## Anticipos e préstamos ao persoal

Para dar un anticipo, rexistra un pagamento a `Employee clearing account` → o empregado. O seu estado pasa a ser `Paid in advance`. A seguinte nómina redúceo.

Para un préstamo máis longo que se devolve ao longo de moitos meses, pode que prefiras unha conta de control personalizada para empregados á parte, chamada, por exemplo, «Préstamos ao persoal», para que os préstamos non se mesturen cos salarios pendentes. Consulta [Contas de control](/accountants/control-accounts/).

Outra maneira é deixar o préstamo fóra do saldo do empregado e descontar as devolucións do seu salario:

1. Crea unha conta de activo no plan de contas, como «Préstamos ao persoal».
2. Cando entregues o préstamo, rexistra un pagamento a esa conta.
3. Crea un [elemento de nómina](/payroll/payslips/) de dedución, como «Devolución de préstamo», con «Préstamos ao persoal» como conta.
4. Engade a dedución a cada nómina ata que o préstamo estea devolto.

Cada nómina reduce entón o préstamo e o salario neto do empregado no mesmo importe. Unha conta normal leva un só total para todo o persoal, así que isto encaixa nunha empresa que só ten uns poucos préstamos que seguir.

## Informes

| Informe | Que mostra |
|---|---|
| `Employee Summary` | Os totais das nóminas de cada empregado ao longo dun período |
| `Employee Statements (Transactions)` | Todas as nóminas e todos os pagamentos dun empregado |
| `Payslip Summary` | Os totais de cada elemento de nómina ao longo dun período |
| `Payslip Totals per Item and Employee` | O mesmo desagregado por empregado |
