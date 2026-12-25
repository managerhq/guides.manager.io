---
title: "Configurar una empresa de serveis unipersonal"
navTitle: "Una empresa de serveis unipersonal"
description: "Una configuració per a professionals independents, consultors, gent d'ofici i altres autònoms que venen el seu temps. Quines pestanyes heu d'activar, quins comptes heu de crear i què podeu deixar de banda."
sourceHash: "dbb04d141310"
---
Aquesta configuració us va bé si treballeu pel vostre compte i veneu serveis: un comptable, un advocat, un consultor, un lampista, un fuster, un tècnic de reparacions, un dissenyador, un programador. No teniu existències ni treballadors, normalment pagueu les coses quan les compreu i no teniu socis.

Voleu fer pressupostos, facturar, registrar el temps i els costos de cada feina, cobrar impostos si us toca i veure què heu guanyat. Tot el que hi ha a continuació demana més o menys mitja hora.

## 1. Creeu l'empresa

Creeu-la i introduïu-hi les vostres dades i el logotip: vegeu [Instal·lar i crear una empresa](/start/install/).

## 2. Activeu les pestanyes

Feu clic a `Customize` i marqueu aquestes.

| Pestanya | Per què |
|---|---|
| `Bank and Cash Accounts` | Tota empresa necessita almenys un lloc on hi hagi els diners, encara que sigui la vostra butxaca |
| `Receipts`, `Payments` | Diners que entren i diners que surten |
| `Customers`, `Sales Invoices` | Per facturar als clients i veure qui encara us deu diners |
| `Capital Accounts` | Per registrar els diners que poseu a l'empresa i els que en traieu |

Afegiu aquestes només si us fan falta.

| Pestanya o opció | Afegiu-la si |
|---|---|
| `Sales Quotes` | Els clients esperen un pressupost, una estimació o una proposta abans que comenceu |
| `Billable Time` | Cobreu per hores. Vegeu [Temps facturable i despeses facturables](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Pagueu materials o altres costos per compte d'un client i els hi repercutiu |
| `Expense Claims` | Sovint pagueu costos de l'empresa amb diners personals. Vegeu [Declaracions de despeses](/purchases/expense-claims/) |
| `Inter Account Transfers` | Teniu més d'un compte bancari o d'efectiu i moveu diners de l'un a l'altre |
| `Fixed Assets` | Teniu equips, eines o un vehicle que es deprecien. Vegeu [Actius fixos](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Compreu a crèdit i pagueu les factures dels proveïdors més endavant |

Si no esteu segurs d'una pestanya, deixeu-la desactivada. La podeu afegir el dia que us faci falta.

## 3. Afegiu el vostre compte bancari

Afegiu tots els comptes que l'empresa fa servir: vegeu [Comptes bancaris i d'efectiu](/banking/bank-accounts/). Una targeta de crèdit de l'empresa i una caixa de diners per a despeses menors s'afegeixen de la mateixa manera.

## 4. Creeu els vostres comptes

Aneu a `Settings` → `Chart of Accounts` i creeu els comptes d'ingressos i de despeses que necessiteu. Feu que la llista sigui curta.

| Mena | Exemples |
|---|---|
| Ingressos | «Honoraris», o bé «Feina per hores» i «Feina a preu tancat» si els voleu veure per separat. «Altres ingressos» per a alguna partida esporàdica |
| Despeses | «Lloguer», «Telèfon i Internet», «Desplaçaments», «Eines i equips», «Assegurances», «Honoraris professionals», «Comissions bancàries» |

::: tip Feu-ho coincidir amb la declaració d'impostos
Mireu les categories de despeses de la declaració d'impostos que presenteu com a autònom i poseu als comptes de despeses els mateixos noms. A final d'any, les xifres s'hi traslladen directament.
:::

Els comptes que les pestanyes necessiten els afegeix Manager quan feu servir la pestanya per primera vegada: `Accounts receivable` amb la primera factura, `Billable time` amb el primer registre de temps. Podeu canviar-ne el nom, però no els podeu esborrar mentre s'estiguin fent servir. Per a un propietari únic, `Retained earnings` vol dir simplement el benefici que heu deixat a l'empresa. El podeu reanomenar amb un nom com ara «Patrimoni del propietari». Vegeu [Pla de comptes](/accountants/chart-of-accounts/).

## 5. Afegiu-vos com a propietari

Obriu `Capital Accounts` i afegiu-hi un compte de capital a nom vostre. Els diners que hi poseu són un rebut en aquest compte. Els diners que en traieu per a vosaltres són un pagament des d'aquest compte. Cap dels dos és un ingrés ni una despesa. Vegeu [Comptes de capital](/assets/capital-accounts/).

## 6. Els impostos, si en cobreu

Si heu de cobrar un impost sobre les vendes, IVA o GST pels vostres serveis, creeu els codis d'impost a `Settings` → `Tax Codes` abans de la primera factura: vegeu [Codis d'impost](/tax/tax-codes/). Mireu abans `Extensions` a la barra superior, per si hi ha una configuració per al vostre país. Si els vostres serveis no estan gravats, salteu-vos aquest pas i els camps d'impostos no us faran nosa.

## 7. Feu que les factures tinguin bon aspecte

- Definiu la numeració automàtica de les factures i les vostres condicions de pagament habituals amb `Form Defaults` a la pestanya `Sales Invoices`.
- Poseu les vostres dades bancàries i les instruccions de pagament en un peu de pàgina: vegeu [Temes i peus de pàgina](/customize/themes-and-footers/).
- Configureu el [correu electrònic](/customize/email/) per poder enviar factures des de Manager.

## El dia a dia

| Què passa | Què registreu |
|---|---|
| Un client us demana un preu | Un pressupost de venda. Quan l'accepti, feu servir `Copy to` per fer-ne la factura |
| Treballeu per hores | Temps facturable, a mesura que el feu. Factureu-lo quan passeu el compte al client |
| Acabeu una feina | Una factura de venda |
| El client paga | Un rebut contra la factura. Vegeu [Cobrar](/sales/getting-paid/) |
| Compreu alguna cosa per a l'empresa des del compte de l'empresa | Un pagament, al compte de despeses |
| Compreu alguna cosa per a l'empresa amb diners vostres | Una declaració de despeses amb vosaltres mateixos a `Paid by` |
| Compreu materials per a la feina d'un client | Un pagament a `Billable expenses`, amb el client triat |
| Agafeu diners per a vosaltres | Un pagament al vostre compte de capital |

## Que sigui senzill

- Si tots els clients paguen al moment i ningú necessita factura, podeu prescindir de `Customers` i de `Sales Invoices` i registrar cada venda com un rebut.
- Si comenceu a mig any, o veniu d'un altre programa, introduïu la vostra situació inicial: vegeu [Configurar l'empresa de debò](/start/setup-checklist/).
- No sabeu del cert com es comportarà alguna cosa? Proveu-la primer en una [empresa de prova](/start/practice-business/).
