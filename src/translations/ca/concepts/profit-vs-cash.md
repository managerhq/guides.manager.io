---
title: "El benefici no és efectiu"
description: "Per què una empresa rendible es pot quedar sense diners, què volen dir el criteri de meritació i el criteri de caixa, i com us deixa veure Manager totes dues coses."
sourceHash: "eaab2c916b02"
---
Els empresaris novells sovint miren el saldo del banc per jutjar com va l'empresa. No és el nombre adequat per a això. Una empresa pot ser rendible i anar curta d'efectiu, o perdre diners i tenir un bon saldo al banc.

## Per què són diferents

Hi ha quatre coses que mouen l'efectiu sense tocar el benefici, o el benefici sense tocar l'efectiu:

| Fet | Efectiu | Benefici |
|---|---|---|
| Factureu a un client que paga el mes següent | Encara no canvia | Puja ara |
| Un proveïdor us factura i pagueu el mes següent | Encara no canvia | Baixa ara |
| Compreu equips o existències | Baixa ara | Encara no canvia (es converteix en despesa més endavant, com a depreciació o quan les existències es venen) |
| Demaneu un préstec, torneu un préstec, o el propietari posa o treu diners | Canvia | No canvia mai |

## Dues maneres de comptar

**El criteri de meritació** compta els ingressos quan els guanyeu (la data de la factura) i les despeses quan hi incorreu (la data de la factura del proveïdor). És com els comptables mesuren el rendiment, i és com Manager us porta els llibres. Manager l'anomena «Base acumulativa».

**El criteri de caixa** compta els ingressos quan arriben els diners i les despeses quan els diners surten. Algunes administracions tributàries deixen que les petites empreses declarin d'aquesta manera. Manager l'anomena «Base d'efectiu».

L'exemple següent és la mateixa empresa comptada de les dues maneres. Comença amb una factura: canvieu el mes en què s'emet i el mes en què es paga. Després feu servir el botó «+ Afegeix» de la part superior per afegir pagaments parcials i, més endavant, una factura de proveïdor i el lloguer.

<div data-widget="cash-accrual"></div>

## El mateix exemple en una taula

A un client se li facturen 4,000 al gener, paga la meitat al febrer i la resta al març. Una factura de proveïdor de 1,500 té data de gener i es paga al febrer. El lloguer és de 500 al mes.

| Mes | Meritació: ingressos | Meritació: despeses | Meritació: benefici | Caixa: ingressos | Caixa: despeses | Caixa: benefici |
|---|--:|--:|--:|--:|--:|--:|
| Gener | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Febrer | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Març | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Abril | 0 | 500 | (500) | 0 | 500 | (500) |
| **Total** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Els totals coincideixen. Només canvia el moment.

## A Manager ho trieu a cada informe

No li dieu mai a Manager «aquesta empresa va pel criteri de caixa». Sempre introduïu les factures amb la data en què es van emetre i els rebuts amb la data en què van arribar els diners. Després, a cada informe, trieu una opció a `Accounting method`: `Accrual basis` o `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` i els informes d'impostos tenen tots aquesta opció.
- La pestanya `Summary` té una casella de selecció, `Show balances on cash basis`, al formulari `Edit`.

Amb el criteri de caixa, Manager compta cada factura en proporció a la part que se n'ha pagat. Una factura pagada a mitges mostra la meitat dels seus ingressos i la meitat del seu impost. Les factures impagades desapareixen de `Accounts receivable` i de `Accounts payable`.

::: tip Quin he de fer servir?
Feu servir el criteri de meritació per dirigir l'empresa: us diu si realment esteu guanyant diners. Feu servir el criteri de caixa només on les vostres normes fiscals ho demanin. Si no esteu segurs de quin us correspon, pregunteu-ho al vostre comptable o a l'administració tributària.
:::

## Vigileu l'efectiu

Per veure on ha anat l'efectiu, feu servir això:

- La pestanya `Bank and Cash Accounts` mostra el saldo de cada compte.
- L'informe `Cash Flow Statement` explica la variació de l'efectiu durant un període, repartida en activitats d'explotació, d'inversió i de finançament.
- L'informe `Aged Receivables` mostra qui us deu diners i des de quan. Les factures impagades són un benefici que encara no podeu gastar.

Més informació a [Estats financers](/reports/financial-statements/).
