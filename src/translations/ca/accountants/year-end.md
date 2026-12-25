---
title: "Tancament de l'exercici i resultats acumulats"
description: "Manager no té assentament de tancament. Com funcionen els resultats acumulats, què cal fer al final d'un exercici i una llista de verificació."
navTitle: "Tancament de l'exercici"
sourceHash: "44fa56712d7b"
---
En molts sistemes de comptabilitat es «tanca l'exercici»: un procés traspassa el benefici de l'exercici als resultats acumulats i posa a zero els comptes d'ingressos i de despeses. Manager no té cap procés d'aquesta mena, perquè no li cal.

## Com funciona

Cada import anotat en un compte d'ingressos o de despeses es compta també, en el mateix moment, a `Retained earnings` al balanç general.

Per tant:

- **El balanç general sempre inclou el benefici fins a la data.** En qualsevol data, el compte `Retained earnings` conté totes les pèrdues i tots els guanys registrats fins a aquella data, més tot el que s'hagi anotat directament a `Retained earnings`.
- **El compte de pèrdues i guanys només suma un interval de dates.** De l'1 de gener al 31 de desembre mostra aquell exercici. Un exercici nou comença de zero perquè demaneu unes dates diferents.

::: owner
Penseu en un cotxe. El comptaquilòmetres total mostra tots els quilòmetres que ha fet: això són els resultats acumulats. El comptaquilòmetres parcial mostra els quilòmetres des de l'última vegada que vau decidir començar a comptar: això és el compte de pèrdues i guanys. Començar un exercici nou és prémer el botó del comptaquilòmetres parcial. Al comptaquilòmetres total no li passa res.
:::

A la pestanya `Summary`, la línia `Net profit (loss)` de la dreta ja és dins de `Retained earnings`, a l'esquerra.

## Què vol dir «passar a l'exercici següent» a Manager

Una sola cosa: canviar les dates que mireu.

1. A la pestanya `Summary`, feu clic a `Edit`.
2. Marqueu la casella `Show balances for specified period`.
3. Poseu al camp `From` el primer dia del nou exercici.
4. Feu clic a `Update`.

Per als informes, creeu un informe nou, o cloneu el de l'exercici anterior i canvieu-ne les dates.

## Veure el benefici de l'exercici separat del d'exercicis anteriors

El balanç general mostra una sola xifra de `Retained earnings`. Per veure com es compon, feu servir `Reports` → `Statement of Changes in Equity`. Per als resultats acumulats mostra el saldo a l'inici del període, el benefici o la pèrdua del període, els altres moviments i el saldo al final.

## Traspassar el benefici als propietaris

Què es fa amb el benefici depèn de la mena d'empresa. Res d'això no és automàtic.

| Empresa | Què se sol fer | Com |
|---|---|---|
| Empresari individual | El benefici és del propietari. Molts el deixen a `Retained earnings`; alguns el traspassen al compte de capital del propietari | Assentament comptable: càrrec a `Retained earnings`, abonament a `Capital Accounts` → propietari |
| Societat de persones | El benefici es reparteix entre els socis segons el contracte | Assentament comptable: càrrec a `Retained earnings`, abonament al compte de capital de cada soci |
| Societat de capital | El benefici es queda a `Retained earnings` fins que s'acorda un dividend | Assentament comptable: càrrec a `Retained earnings`, abonament a un compte «Dividends a pagar» |

Trobareu exemples pràctics a [Assentaments comptables](/accountants/journal-entries/).

## Una configuració més senzilla per a empresaris individuals

Si sou l'únic propietari, tot el benefici és vostre i també tot el que hi ha a `Retained earnings`. Aleshores podeu prescindir del tot dels comptes de capital i dels traspassos de final d'exercici.

1. Aneu a `Settings` → `Chart of Accounts`, feu clic a `Edit` al costat de `Retained earnings` i reanomeneu el compte, per exemple «Patrimoni del propietari».
2. Quan poseu diners a l'empresa, registreu el rebut contra aquest compte. Quan en traieu, registreu el pagament contra aquest compte.
3. Poseu a aquestes línies una descripció sempre igual, com ara «Retirades» i «Aportacions».

El balanç general té aleshores una sola línia de patrimoni net. Per veure quant heu retirat aquest exercici, creeu un informe `Statement of Changes in Equity` de l'exercici: els moviments del compte es totalitzen per descripció, de manera que totes les línies amb la descripció «Retirades» apareixen com una sola xifra al costat del benefici de l'exercici.

Això només convé a una empresa amb un sol propietari. Amb socis o accionistes heu de saber la part de cadascú, i per a això hi ha els [comptes de capital](/assets/capital-accounts/).

## Llista de verificació del tancament de l'exercici

| Pas | Guia |
|---|---|
| Concilieu cada compte bancari amb el seu extracte a la data de tancament de l'exercici | [Conciliació bancària](/banking/reconciliation/) |
| Buideu el compte `Suspense` i les transaccions bancàries sense categoritzar | [El compte «Sense classificar»](/accountants/suspense/) |
| Reviseu l'informe `Aged Receivables`. Doneu de baixa els deutes que no es cobraran | [Clients](/sales/customers/) |
| Reviseu l'informe `Aged Payables`. Comproveu si hi ha factures de proveïdors encara no introduïdes | [Proveïdors](/purchases/suppliers/) |
| Feu el recompte d'existències. Doneu de baixa les faltes. Executeu `Inventory Cost Correction` | [Càlcul del cost de l'inventari](/inventory/costing/) |
| Introduïu la depreciació de l'exercici | [Actius fixos i depreciació](/assets/fixed-assets/) |
| Introduïu les despeses meritades i els pagaments anticipats | [Assentaments comptables](/accountants/journal-entries/) |
| Introduïu els tipus de canvi de la data de tancament de l'exercici, si teniu monedes estrangeres | [Configurar les monedes](/currencies/setup/) |
| Comproveu el compte `Tax payable` amb les vostres declaracions d'impostos | [Informes d'impostos](/tax/tax-reports/) |
| Genereu el compte de pèrdues i guanys, el balanç general i el balanç de comprovació | [Estats financers](/reports/financial-statements/) |
| Feu una còpia de seguretat i conserveu-la | [Còpies de seguretat i restauració](/admin/backup/) |
| Poseu la data de bloqueig a la data de tancament de l'exercici | [Data de bloqueig](/accountants/lock-date/) |
| Passeu el període de la pestanya `Summary` al nou exercici | Més amunt |
