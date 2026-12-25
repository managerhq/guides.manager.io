---
title: "La pestanya Resum"
description: "Com llegir la primera pantalla de cada empresa, definir el període que abasta i fer-la servir per trobar problemes."
sourceHash: "8e867a6b164a"
---
`Summary` és la primera pestanya de cada empresa. Mostra els vostres dos estats financers principals de costat, sempre al dia:

| Esquerra: `Balance Sheet` | Dreta: `Profit and Loss Statement` |
|---|---|
| El que l'empresa té i el que deu | El que ha guanyat i el que ha gastat |
| `Assets`, `Liabilities`, `Equity` | Ingressos, despeses, `Net profit (loss)` |
| Una situació en una data | Un total al llarg d'un període |

Els comptes i el seu ordre provenen del vostre [pla de comptes](/accountants/chart-of-accounts/).

## Com es llegeix

Comenceu per cinc xifres.

| Mireu | Què us diu |
|---|---|
| `Net profit (loss)` | Si l'empresa ha guanyat o ha perdut diners en el període |
| `Cash & cash equivalents` | Quants diners teniu |
| `Accounts receivable` | Quant us deuen els clients |
| `Accounts payable` | Quant deveu als proveïdors |
| El total de `Equity` | El que quedaria per als propietaris si es vengués tot i es paguessin tots els deutes al valor en llibres |

Dues comprovacions que la comptabilitat està en ordre:

- Actius = Passius + Patrimoni net. A Manager això es compleix sempre.
- No hi ha cap línia `Suspense`. Si n'hi ha, hi ha alguna cosa sense acabar: consulteu [El compte «Sense classificar»](/accountants/suspense/).

Si aquestes paraules us són noves, llegiu [La comptabilitat en deu minuts](/concepts/the-big-picture/).

## Cada xifra és un enllaç

Feu clic a qualsevol saldo per veure de què es compon.

- `Accounts receivable` → la llista de clients amb saldo → les factures i els pagaments d'un client → el document.
- Un compte de despeses → totes les transaccions que s'hi han anotat.
- `Retained earnings` → els apunts d'ingressos i de despeses que hi ha al darrere.

El botó `Transactions` mostra tots els apunts de l'empresa.

## Definir el període

Una empresa nova mostra tot el que s'hi ha introduït des del principi. Això va bé el primer any. Després, la part de pèrdues i guanys mostraria tots els anys sumats, i per això definiu un període.

1. A la pestanya `Summary`, feu clic a `Edit`, al costat del títol.
2. Marqueu `Show balances for specified period`.
3. Introduïu la data `From`: el primer dia del vostre exercici actual.
4. Deixeu `To` en el dia d'avui, o trieu una data. Amb el dia d'avui, la pantalla sempre està al dia, i les transaccions amb data futura queden fora fins que arriba el seu dia.
5. Feu clic a `Update`.

Aleshores el balanç general es mostra a la data `To`, i el compte de pèrdues i guanys abasta de `From` a `To`.

Al començament de cada exercici, torneu-hi i avanceu la data `From`. Això és tot el que cal per començar un any nou a Manager: consulteu [Tancament de l'exercici](/accountants/year-end/).

::: tip Veniu d'un altre sistema?
Si heu introduït factures antigues no pagades amb data anterior a la vostra data d'inici, definiu el període de seguida. Si no, els ingressos d'aquestes factures antigues s'inclouen en el benefici que es mostra.
:::

## Altres opcions del formulari Editar

| Opció | Què fa |
|---|---|
| `Show balances on cash basis` | Deixa fora les factures no pagades, de manera que els ingressos i les despeses compten quan es paguen. Només afecta la visualització. Consulteu [El benefici no és efectiu](/concepts/profit-vs-cash/) |
| `Show account codes` | Mostra el codi de cada compte al costat del nom |
| `Exclude zero balances` | Amaga els comptes que no tenen res |
| `Groups to collapse` | Mostra cadascun dels grups triats com una sola línia, per tenir una pantalla més curta |

## Resultats acumulats i benefici net

El compte `Retained earnings` de l'esquerra ja inclou l'import de `Net profit (loss)` que es mostra a la dreta. El benefici pertany als propietaris, de manera que forma part del patrimoni net des del moment en què s'obté. Manager no té cap pas que el «traspassi» al tancament de l'exercici.

## Resum no és un informe per enviar

És una pantalla de treball. Per obtenir un estat que pugueu imprimir, enviar per correu electrònic o lliurar a un banc, feu servir la pestanya `Reports`: consulteu [Estats financers](/reports/financial-statements/).

## Amagar les xifres

Dues icones petites a prop de la part superior de l'àrea de treball són útils quan algú mira per sobre de la vostra espatlla o quan compartiu la pantalla: una plega la llista de pestanyes i l'altra oculta les xifres financeres.
