---
title: "Peche do exercicio e beneficios retidos"
description: "Manager non ten asento de peche. Como funcionan os beneficios retidos, que facer ao final dun exercicio e unha lista de comprobación."
navTitle: "Peche do exercicio"
sourceHash: "44fa56712d7b"
---
En moitos sistemas contables «péchase o ano»: un proceso leva o beneficio do ano aos beneficios retidos e pon a cero as contas de ingresos e gastos. Manager non ten ese proceso, porque non o necesita.

## Como funciona

Cada importe contabilizado nunha conta de ingresos ou de gastos cóntase tamén, no mesmo momento, en `Retained earnings` no balance de situación.

Así:

- **O balance de situación sempre inclúe o beneficio ata a data.** En calquera data, `Retained earnings` é todo o resultado rexistrado ata esa data, máis calquera cousa contabilizada directamente en `Retained earnings`.
- **A conta de perdas e ganancias só suma un intervalo de datas.** Do 1 de xaneiro ao 31 de decembro mostra ese ano. Un ano novo comeza de cero porque pides datas diferentes.

::: owner
Pensa nun coche. O contaquilómetros total mostra todos os quilómetros percorridos desde sempre: iso son os beneficios retidos. O contaquilómetros parcial mostra os quilómetros desde a última vez que decidiches comezar a contar: iso é a conta de perdas e ganancias. Comezar un ano novo é premer o botón do contaquilómetros parcial. Ao contaquilómetros total non lle pasa nada.
:::

Na pestana `Summary`, `Net profit (loss)`, á dereita, xa está dentro de `Retained earnings`, á esquerda.

## Que significa «pasar de ano» en Manager

Unha soa cousa: cambiar as datas que miras.

1. Na pestana `Summary` fai clic en `Edit`.
2. Marca `Show balances for specified period`.
3. Fixa `From` no primeiro día do novo exercicio.
4. Fai clic en `Update`.

Para os informes, crea un informe novo, ou clona o do ano pasado e cámbialle as datas.

## Ver o beneficio do ano separado do de anos anteriores

O balance de situación mostra unha única cifra de `Retained earnings`. Para ver como se compón, usa `Reports` → `Statement of Changes in Equity`. Para os beneficios retidos mostra o saldo ao comezo do período, o beneficio ou a perda do período, outros movementos e o saldo ao final.

## Pasar o beneficio aos propietarios

O que ocorre co beneficio depende da clase de empresa. Nada disto é automático.

| Empresa | Que ocorre normalmente | Como |
|---|---|---|
| Empresario individual | O beneficio é do propietario. Moitos déixano en `Retained earnings`; algúns pásano á conta de capital do propietario | Asento de diario: cargo en `Retained earnings`, aboamento en `Capital Accounts` → propietario |
| Sociedade de persoas | O beneficio repártese entre os socios segundo o acordo | Asento de diario: cargo en `Retained earnings`, aboamento na conta de capital de cada socio |
| Sociedade de capital | O beneficio queda en `Retained earnings` ata que se acorda un dividendo | Asento de diario: cargo en `Retained earnings`, aboamento nunha conta «Dividendos a pagar» |

Hai exemplos prácticos en [Asentos de diario](/accountants/journal-entries/).

## Unha configuración máis sinxela para empresarios individuais

Se es o único propietario, todo o beneficio é teu, e tamén todo o que hai en `Retained earnings`. Daquela podes prescindir por completo das contas de capital e dos traspasos de peche de exercicio.

1. Vai a `Settings` → `Chart of Accounts`, fai clic en `Edit` ao lado de `Retained earnings` e cámbialle o nome, por exemplo a «Patrimonio do propietario».
2. Cando metas diñeiro na empresa, rexistra o recibo contra esa conta. Cando saques diñeiro, rexistra o pagamento contra ela.
3. Dálles a esas liñas unha descrición uniforme, como «Retiradas» e «Fondos aportados».

O balance de situación ten entón unha única liña de patrimonio neto. Para ver canto retiraches este ano, crea un `Statement of Changes in Equity` para o ano: os movementos da conta totalízanse por descrición, así que todas as liñas coa descrición «Retiradas» aparecen como unha soa cifra ao lado do beneficio do ano.

Isto só lle serve a unha empresa cun único propietario. Con socios ou accionistas necesitas saber a parte de cada persoa, e para iso están as [contas de capital](/assets/capital-accounts/).

## Lista de comprobación do peche do exercicio

| Paso | Guía |
|---|---|
| Concilia cada conta bancaria co seu extracto á data de peche do exercicio | [Conciliación bancaria](/banking/reconciliation/) |
| Baleira `Suspense` e as transaccións bancarias sen categorizar | [A conta Temporal](/accountants/suspense/) |
| Revisa `Aged Receivables`. Dá de baixa as débedas que non se van cobrar | [Clientes](/sales/customers/) |
| Revisa `Aged Payables`. Comproba se hai facturas de provedores aínda sen introducir | [Provedores](/purchases/suppliers/) |
| Conta as existencias. Dá de baixa as faltas. Executa `Inventory Cost Correction` | [Cálculo do custo do inventario](/inventory/costing/) |
| Introduce a depreciación do ano | [Activos fixos e depreciación](/assets/fixed-assets/) |
| Introduce os gastos devindicados e os gastos anticipados | [Asentos de diario](/accountants/journal-entries/) |
| Introduce os tipos de cambio da data de peche do exercicio, se tes moedas estranxeiras | [Configurar as moedas](/currencies/setup/) |
| Comproba `Tax payable` coas túas declaracións de impostos | [Informes de impostos](/tax/tax-reports/) |
| Xera a conta de perdas e ganancias, o balance de situación e o balance de comprobación | [Estados financeiros](/reports/financial-statements/) |
| Fai unha copia de seguridade e consérvaa | [Copias de seguridade e restauración](/admin/backup/) |
| Fixa a data de bloqueo na data de peche do exercicio | [Data de bloqueo](/accountants/lock-date/) |
| Pasa o período de `Summary` ao novo ano | Arriba |
