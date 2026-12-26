---
title: "Contas de capital"
description: "Leva a conta do que cada propietario achegou á empresa, do que retirou e do que gañou."
sourceHash: "7187821dab87"
---
Unha conta de capital rexistra a participación dun propietario na empresa. Úsaa para empresarios individuais, socios e membros de empresas semellantes dirixidas polos seus propietarios.

::: owner
A empresa e o seu propietario están separados na contabilidade, aínda que a lei os trate como un só. Cando pasas cartos teus á conta bancaria da empresa, a empresa non os gañou: débechos a ti. Cando retiras cartos para ti, a empresa non os gastou: devolveuche parte da túa participación. Unha conta de capital é o lugar onde se rexistran as dúas cousas.
:::

## Configuración

1. Activa `Capital Accounts` con `Customize`.
2. Fai clic en `New Capital Account` e introduce o nome do propietario. Engade unha por cada propietario.

Todas as contas de capital súmanse na liña `Capital Accounts`, dentro do patrimonio neto do balance de situación. O saldo de cada unha está na pestana `Capital Accounts`.

Cantas necesitas depende da empresa: unha para un empresario individual, unha por cada socio nunha sociedade de persoas, unha por cada beneficiario dun fideicomiso, unha por cada partícipe dun fondo.

Podes cambiarlle o nome á liña do balance de situación, por exemplo a «Patrimonio do propietario» para un empresario individual. Edita a conta en `Settings` → `Chart of Accounts`.

Cando un propietario marcha, a súa conta de capital non se pode eliminar, porque hai transaccións que se refiren a ela. Edítaa e marca `Inactive`.

## Rexistrar as transaccións do propietario

| Que pasou | Rexistra | Liña |
|---|---|---|
| O propietario mete cartos na empresa | Recibo | `Capital Accounts` → o propietario |
| O propietario retira cartos | Pagamento | `Capital Accounts` → o propietario |
| A empresa paga unha factura particular do propietario | Pagamento | `Capital Accounts` → o propietario |
| O propietario paga do seu peto un custo da empresa | [Reclamación de gastos](/purchases/expense-claims/) co propietario en `Paid by` | A conta de gastos |
| O propietario leva existencias para si | [Baixa de inventario](/inventory/locations-and-write-offs/) | Conta: `Capital Accounts` → o propietario |
| Un pagamento é en parte particular, como unha factura de teléfono | Pagamento con dúas liñas | A conta de gastos pola parte da empresa, `Capital Accounts` → o propietario polo resto |

Ningunha destas operacións é un ingreso nin un gasto, así que ningunha cambia o beneficio.

## Subcontas: ver de que está feito o saldo

O saldo dunha conta de capital é unha única cifra. Para ver como se compón, usa subcontas. Vai a `Settings` → `Capital subaccounts` e crea, por exemplo:

- Fondos achegados
- Retiradas
- Participación nos beneficios

As mesmas subcontas valen para todas as contas de capital. Cando fas unha anotación en `Capital Accounts`, escolles entón o propietario e a subconta.

`Reports` → `Capital Accounts Summary` mostra o saldo inicial de cada propietario, os movementos por subconta e o saldo final.

## Beneficio

O beneficio non se engade automaticamente ás contas de capital. Acumúlase en `Retained earnings`.

- **Empresario individual:** podes deixalo aí. O patrimonio neto é `Capital Accounts` máis `Retained earnings`, e as dúas cousas son túas.
- **Sociedade de persoas:** ao peche do exercicio, reparte o beneficio entre os socios cun asento de diario (en Manager, «Entrada do xornal»). Así evítase que o beneficio se amoree en `Retained earnings` ano tras ano, e vese que parte lle corresponde agora a cada socio.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Beneficios retidos | 60,000.00 | |
| Contas de capital → Socio A → Participación nos beneficios | | 36,000.00 |
| Contas de capital → Socio B → Participación nos beneficios | | 24,000.00 |

Consulta [Peche do exercicio](/accountants/year-end/).

## O salario do propietario

En moitos países un empresario individual ou un socio non pode ser empregado da súa propia empresa, e os cartos que retira son retiradas, non salario. Rexístraos na súa conta de capital. Un administrador dunha sociedade que está en nómina é un [empregado](/payroll/employees/). Pregúntalle ao teu contable cal é o teu caso.

## Sociedades de capital

O patrimonio neto dunha sociedade de capital adoita ser capital social e beneficios retidos, non contas de capital. Crea unha conta «Capital social» dentro de `Equity` no plan de contas. Para a conta de préstamo dun administrador ou dun accionista, usa unha [conta especial](/assets/special-accounts/) ou unha conta de pasivo.
