---
title: "Com funciona la multidivisa"
description: "Les idees que hi ha darrere de les monedes estrangeres a Manager, amb una factura en euros amb què podeu experimentar."
sourceHash: "e65e509fb28f"
---
Si només treballeu amb una moneda, salteu-vos aquesta secció. Si teniu un compte bancari en una altra moneda, o clients o proveïdors que facturen i paguen en una altra moneda, continueu llegint.

## Tres idees

### 1. Una sola moneda base

Els vostres llibres es porten en una sola moneda, la **moneda base**. Tots els informes són en aquesta moneda. Qualsevol import en una altra moneda es converteix a la moneda base per als llibres.

### 2. Saldos que viuen en una moneda estrangera

Algunes coses tenen un saldo que en realitat és en una altra moneda: un compte bancari en euros conté euros, i un client a qui factureu en euros us deu euros. Manager guarda l'**import en moneda estrangera** i el seu **valor en moneda base** l'un al costat de l'altre.

Poden ser en una moneda estrangera:

- els comptes bancaris i d'efectiu
- els clients
- els proveïdors
- els treballadors
- els comptes especials

Tota la resta és sempre en moneda base: els comptes d'ingressos i de despeses, l'inventari, els actius fixos, els comptes de capital i els altres comptes del balanç.

### 3. Els tipus de canvi varien, i per tant els valors també

Un euro que us deuen val un nombre diferent de dòlars cada dia. Per tant:

- Quan es produeix una transacció, es converteix al **tipus de canvi d'aquell dia** i el seu valor en moneda base queda fixat.
- Quan mireu un informe, qualsevol saldo en moneda estrangera que encara estigui obert es mostra a l'**últim tipus de canvi vigent en la data de l'informe**.
- La diferència és un **guany o una pèrdua per diferències de canvi**.

Manager fa aquesta revaloració tot sol, cada vegada que s'obre un informe. No l'heu de comptabilitzar mai.

## Proveu-ho

Els vostres llibres són en dòlars dels Estats Units. Factureu 1,000 euros a un client. L'exemple comença amb dos tipus de canvi: el del dia que factureu i el del dia que cobreu. Moveu-los.

Després, feu servir el botó «+ Afegeix» de la part superior de l'exemple per afegir-hi un informe de final de mes entremig i, a continuació, una factura que queda impagada.

<div data-widget="currency"></div>

Coses que podeu provar:

- Poseu els dos tipus de canvi iguals. No hi ha ni guany ni pèrdua.
- Apugeu el tipus de canvi del pagament. Els euros es converteixen en més dòlars dels que vau registrar com a vendes: un guany.
- Amb l'informe de final de mes afegit, apugeu el tipus de canvi de final de gener. El deute val més dòlars: apareix un guany al gener, tot i que no s'ha pagat res. És un guany **no realitzat**.
- Torneu a canviar el tipus de canvi del pagament. Un cop el client paga, el guany queda fixat pel que ha arribat realment. És un guany **realitzat**.
- Amb la factura impagada afegida, desmarqueu `The customer pays in February`. El deute continua obert i es continua revalorant.

## El mateix exemple en xifres

| Data | Esdeveniment | Tipus de canvi (1 EUR =) | Als llibres |
|---|---|--:|---|
| 10 de gener | Factura de 1,000 EUR | 1.10 USD | Compte per cobrar i vendes de 1,100 USD |
| 31 de gener | Final de mes | 1.12 USD | El compte per cobrar es mostra a 1,120 USD. Guany del gener: 20 |
| 15 de febrer | El client paga; el vostre banc ho converteix en 1,150 USD | 1.15 USD | El banc puja 1,150 USD. El compte per cobrar queda saldat. Guany del febrer: 30 |

Guany total: 50, que són els 1,150 rebuts menys els 1,100 registrats com a vendes.

## Què determina la moneda d'un document

A la majoria de documents no trieu cap moneda. Depèn de per a qui o per a què és el document.

| Document | La seva moneda és la de |
|---|---|
| Pressupost, comanda i factura de venda; nota de crèdit | El client |
| Pressupost, comanda i factura de compra; nota de dèbit | El proveïdor |
| Rebut, pagament | El compte bancari o d'efectiu |
| Rebut de sou | El treballador |
| Assentament comptable, declaració de despeses | La trieu al formulari |

Per tant, per facturar a algú en euros, feu que sigui un client en euros.

## On van a parar els guanys i les pèrdues

A un únic compte del compte de pèrdues i guanys: `Foreign exchange gains (losses)`. Manager l'afegeix quan creeu la primera moneda estrangera.

## Què heu de fer

1. Establiu la moneda base i afegiu-hi les monedes estrangeres. Vegeu [Configurar les monedes](/currencies/setup/).
2. Introduïu tipus de canvi amb regularitat: com a mínim a cada final de mes i a final d'any.
3. Indiqueu la moneda dels comptes bancaris, dels clients i dels proveïdors.
4. Introduïu les transaccions com sempre. Vegeu [Transaccions en moneda estrangera](/currencies/transactions/).

Per entendre les xifres de guanys i pèrdues, vegeu [Guanys i pèrdues per diferències de canvi](/currencies/gains-and-losses/).
