---
title: "Nóminas"
description: "Configura os elementos de nómina, crea unha nómina, paga ao empregado e ingresa o que deduciches. Cun exemplo práctico."
sourceHash: "594e5123bd7a"
---
Unha nómina indica o que gañou un empregado nun período de pagamento, o que se lle descontou e o que cobra. Nos teus libros rexistra o custo salarial e o que lles debes ao empregado, á administración tributaria e a outros.

Unha nómina non move diñeiro. Pagar ao empregado é un paso á parte.

::: note Manager non calcula os impostos
Manager non coñece as táboas do imposto sobre a renda nin os tipos da seguridade social do teu país. As deducións calcúlalas ti, ou usas unha calculadora da túa administración tributaria, e introduces os importes. Mira en `Extensions`, na barra superior: algúns países teñen un complemento de nóminas.
:::

## 1. Configura os elementos de nómina

Os elementos de nómina son as pezas básicas: os tipos de retribucións (en Manager, «Gañancias»), deducións e contribucións que aparecen nas túas nóminas. Configúraos unha soa vez en `Settings` → `Payslip Items`.

| Tipo | Que é | Exemplos | Ti escolles |
|---|---|---|---|
| Gañancias | O que gaña o empregado | Salario, salario por horas, horas extra, gratificación, comisión | Unha conta de gasto, como «Salarios» |
| Deducións | O que se lle desconta do salario ao empregado | Retención do imposto sobre a renda, achega do empregado ao plan de pensións, devolución dun préstamo | Normalmente unha conta de pasivo, como «Retencións fiscais a pagar» |
| Contribucións | O que pagas ti ademais do salario do empregado | Achega da empresa ao plan de pensións, seguridade social a cargo da empresa | Unha conta de gasto e unha conta de pasivo |

Crea primeiro as contas no teu [plan de contas](/accountants/chart-of-accounts/). As habituais:

- Gastos: «Soldos e salarios», «Achegas da empresa a pensións»
- Pasivo: «Retencións fiscais a pagar», «Pensións a pagar»

Un elemento sen conta envía os seus importes a `Suspense`.

Algunhas cousas que axudan á hora de decidir os elementos e as contas:

- **Os elementos son o que ve o empregado. As contas son o que ves ti.** Varios elementos poden compartir unha conta. «Salario ordinario», «Paga de vacacións» e «Horas extra» poden ir todos a «Soldos e salarios», ou cada un á súa propia conta se queres velos por separado na conta de perdas e ganancias. Comproba se a túa administración tributaria pide que algúns tipos de retribución se declaren por separado.
- **Escolle a conta dunha dedución preguntándote quen recibe o diñeiro.** Os impostos van para a administración tributaria e as cotas sindicais para o sindicato, así que esas son contas de pasivo. Unha dedución que queda na propia empresa, como a devolución dun préstamo ao persoal, vai á conta de activo que recolle o préstamo. Consulta [Anticipos e préstamos ao persoal](/payroll/employees/#advances-and-loans-to-staff).
- **Unha contribución é á vez un custo e unha débeda.** Págala ademais do salario do empregado, así que é un gasto. Aínda non a ingresaches, así que tamén é un pasivo. Por iso un elemento de contribución ten dúas contas. As achegas da empresa e as do empregado ao plan de pensións poden compartir unha conta de pasivo, xa que as dúas van ao mesmo fondo.
- **Elementos antigos.** Marca `Inactive` nun elemento que xa non uses. Segue nas nóminas pasadas.

## 2. Crea unha nómina

Activa `Payslips` con `Customize`. Fai clic en `New Payslip`.

| Campo | Que introducir |
|---|---|
| `Date` | A data de pagamento, ou o último día do período de pagamento |
| `Reference` | Opcional |
| `Employee` | Para quen é |
| `Description` | Por exemplo «Salario de marzo» |
| Liñas de `Earnings` | `Item`, `Description` opcional, `Units` e tarifa (por exemplo horas × prezo da hora; para un salario mensual, 1 × o importe) |
| Liñas de `Deductions` | `Item`, `Amount` |
| Liñas de `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Imprime na nómina os totais acumulados do ano. Introduce a data desde a que empezan os totais |

Fai clic en `Create`. A nómina mostra `Gross pay`, `Deduction`, `Net pay` e `Contribution`.

- **Salario bruto** = total de retribucións
- **Salario neto** (en Manager, «Pago Neto») = salario bruto − deducións. É o que cobra o empregado.
- **As contribucións** non cambian o salario neto.

## 3. Exemplo práctico

Maria gaña 3,000 ao mes. Reteslle 450 de imposto sobre a renda e 150 para a súa pensión. Ademais, ti achegas 240 á súa pensión.

| | Importe |
|---|--:|
| Gañancias: Salario | 3,000.00 |
| Dedución: Imposto sobre a renda | 450.00 |
| Dedución: Pensión (empregado) | 150.00 |
| **Salario neto** | **2,400.00** |
| Contribución: Pensión (empresa) | 240.00 |

O que lles fai a nómina ás túas contas:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Soldos e salarios | 3,000.00 | |
| Achegas da empresa a pensións | 240.00 | |
| Retencións fiscais a pagar | | 450.00 |
| Pensións a pagar | | 390.00 |
| Conta de compensación de empregado (Maria) | | 2,400.00 |

O teu custo salarial do mes é 3,240. Débeslle 2,400 a Maria, 450 á administración tributaria e 390 ao fondo de pensións.

## 4. Paga ao empregado

Hai tres maneiras de iniciar o pagamento. Todas rematan no mesmo asento.

| Situación | Fai isto |
|---|---|
| Unha nómina dun empregado | Abre a nómina e fai clic en `Copy to` → `New Payment`. A liña énchese con `Employee clearing account`, o empregado e o salario neto. Escolle a conta bancaria en `Paid from` |
| Todos á vez, o día de pagamento | Na pestana `Employees` abre `Amount to pay` e fai clic en `New Payment`. O pagamento ten unha liña por cada empregado ao que lle debes, co importe debido. En `Payee`, introduce algo como «Nóminas» |
| Á man | `Payments` → `New Payment`. `Paid from`: a túa conta bancaria. Liña: `Account` `Employee clearing account` e despois o empregado. Importe: o que pagas |

Se lle debes a un empregado máis dunha nómina, ou tamén reclamacións de gastos, paga todo o seu saldo nunha soa liña. Fai clic no saldo na pestana `Employees` para ver de que se compón.

Rexistrar un pagamento non envía diñeiro. Fai ademais as transferencias bancarias, escribe os cheques ou enche os sobres da paga.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Conta de compensación de empregado (Maria) | 2,400.00 | |
| Efectivo e equivalentes de efectivo | | 2,400.00 |

O saldo de Maria volve estar a cero.

::: warning Non rexistres os salarios pagados como gasto
O gasto xa o rexistrou a nómina. Se o pagamento tamén vai a «Salarios», o teu custo salarial duplícase e `Employee clearing account` non para de medrar. Os pagamentos ao persoal van a `Employee clearing account`.
:::

## 5. Ingresa as deducións

Cando pagues á administración tributaria, rexistra un pagamento a «Retencións fiscais a pagar». Cando pagues ao fondo de pensións, rexistra un pagamento a «Pensións a pagar». Esas contas deberían volver a cero despois de cada pagamento.

## Nóminas que se repiten

Para o persoal con salario fixo, que ten a mesma nómina cada mes, configura unha nómina recorrente en `Settings` → `Recurring Transactions`. Consulta [Transaccións recorrentes](/customize/recurring-transactions/).

## Enviar as nóminas

Desde a pantalla de visualización dunha nómina usa `Print`, `PDF` ou `Email`. Para imprimir dunha vez todas as nóminas dun período de pagamento, usa `Batch View` na pestana `Payslips`.

## Proxectos e divisións

As liñas de retribucións poden levar un `Project` e unha `Division`, de modo que o custo salarial se poida imputar a un traballo ou a un departamento.

## Preguntas frecuentes

**A un empregado pagóuselle un importe incorrecto.** Edita a nómina. O seu saldo mostra a diferenza, que liquidas co seguinte pagamento.

**Paga de vacacións, baixa por enfermidade, complementos.** Crea un elemento de retribución para cada tipo que queiras ver por separado nas nóminas e en `Payslip Summary`.

**Retribucións en especie que tributan pero non se pagan en diñeiro.** Engádeas como un elemento de retribución e desconta o mesmo importe cun elemento de dedución, de modo que o salario neto non cambie e os totais para os impostos sexan correctos.

**Contratistas.** Un contratista que che factura é un provedor, non un empregado.
