---
title: "La comptabilitat en deu minuts"
navTitle: "La comptabilitat en deu minuts"
description: "Tota la idea de la comptabilitat en una pàgina, per a qui no l'ha estudiada mai. Amb un petit forn de pa que podeu portar vosaltres mateixos."
sourceHash: "d15c51860822"
---
No cal ser comptable per fer servir Manager. Sí que cal tenir una idea aproximada del que volen dir els nombres de la pantalla, perquè Manager us els mostra des del primer dia. Aquesta pàgina us dona aquesta idea.

## A què respon la comptabilitat

Portar els llibres respon a dues preguntes:

1. **En quina situació es troba l'empresa ara mateix?** Què té, i qui hi té drets?
2. **Com li ha anat durant un període?** Ha guanyat més del que ha consumit?

Cada pregunta té el seu informe. El primer és el **balanç general**. El segon és el **compte de pèrdues i guanys**. A Manager tots dos són a la primera pantalla que veieu, la pestanya `Summary`, l'un al costat de l'altre.

## Cinc menes de comptes

Tot el que registreu es classifica en **comptes**. Un compte és simplement una pila amb nom, com ara «diners al banc» o «lloguer». Cada compte pertany a una de cinc menes:

| Mena | Què conté | Exemples | Informe |
|---|---|---|---|
| **Actius** | El que l'empresa té | Diners al banc, diners que us deuen els clients, existències, equips | Balanç general |
| **Passius** | El que l'empresa deu a altres | Factures de proveïdors pendents de pagament, préstecs, impostos recaptats per a l'Administració | Balanç general |
| **Patrimoni net** | El que queda per als propietaris | Diners que hi han posat els propietaris, més el benefici que s'ha quedat a l'empresa | Balanç general |
| **Ingressos** | El que l'empresa ha guanyat | Vendes, interessos rebuts | Pèrdues i guanys |
| **Despeses** | El que l'empresa ha consumit per guanyar-ho | Lloguer, sous, el cost de les mercaderies que ha venut | Pèrdues i guanys |

## L'única regla

Tot el que l'empresa té ha vingut d'algun lloc. O bé algú ho ha prestat, o bé ho han aportat els propietaris, o bé l'empresa ho ha guanyat. Per tant, això sempre és cert:

**Actius = Passius + Patrimoni net**

Aquesta frase s'anomena equació comptable. És el motiu pel qual un balanç general «quadra». No és una cosa que hàgiu de fer que sigui certa: si cada fet es registra correctament, no pot ser falsa.

El benefici pertany als propietaris, i per tant **el benefici forma part del patrimoni net**. Quan l'empresa guanya 100, els seus actius creixen en 100 i el patrimoni net també. Aquest és el lligam entre els dos informes.

## Cada fet toca dos comptes

Com que l'equació ha de continuar sent certa, res pot canviar en un sol lloc. Si entren diners al banc, sempre hi ha un motiu: un client ha pagat, ha arribat un préstec, el propietari hi ha posat fons. Registrar els dos costats de cada fet s'anomena **comptabilitat per partida doble**.

Els dos costats tenen uns noms estranys, **deure** i **haver** (a les pantalles de Manager, dèbit i crèdit). De moment, tracteu-los com a «costat esquerre» i «costat dret». La guia següent, [El deure i l'haver](/concepts/debits-and-credits/), els explica com cal.

## Proveu-ho: porteu un forn de pa

Feu clic als fets de sota en l'ordre que vulgueu. Fixeu-vos en dues coses: l'assentament que es registra i les dues barres, que sempre tenen la mateixa llargada.

L'exemple comença amb poc, amb cinc fets. Quan ho tingueu clar, feu servir el botó «+ Afegeix» de la part superior per incorporar-hi els dos informes, després la venda a crèdit i els préstecs, i després les existències.

<div data-widget="ledger"></div>

Coses que val la pena provar:

A la versió senzilla:

- Feu clic a `Owner puts in 10,000`. L'efectiu és 10,000 i no s'ha guanyat res. **Que entrin diners no és el mateix que tenir ingressos.**
- Feu clic a `Buy an oven for 3,000`. Les barres no canvien de llargada. **Comprar una cosa que dura no és una despesa.** Canvia un actiu per un altre.
- Feu clic a `Sell 400 of bread for cash` i després a `Pay 600 rent`. Un ingrés fa créixer el costat dels propietaris, una despesa el fa minvar.

Després d'afegir els dos informes, repetiu aquests clics i observeu a quin informe va a parar cada fet.

Després d'afegir el crèdit i els préstecs:

- Feu clic a `Borrow 5,000 from the bank`. L'efectiu puja i el benefici no. Demanar un préstec tampoc és un ingrés.
- Feu clic a `Invoice a café 1,200 for cakes`. El benefici puja encara que no hagin arribat diners. **Obteniu l'ingrés quan feu la venda, no quan cobreu.**
- Feu clic a `The café pays 1,200`. L'efectiu puja. El benefici no canvia.
- Feu clic a `Owner takes out 500`. L'efectiu baixa. El benefici no canvia. **Els diners que el propietari s'emporta no són una despesa.**

Després d'afegir les existències:

- Feu clic a `Buy 800 of flour on credit`. Encara no hi ha cap despesa: la farina és un actiu que teniu al prestatge.
- Feu clic a `Invoice a café 1,200 for cakes`. Aquesta vegada la venda també passa 500 d'ingredients del prestatge a una despesa, i per això el benefici puja 700, no 1,200.

::: manager Com es veu això a Manager
No escriviu mai assentaments com els d'aquí dalt. Ompliu un rebut, un pagament, una factura de venda o una factura de compra, i Manager fa l'assentament. Els comptes `Cash & cash equivalents`, `Accounts receivable` i `Accounts payable` del forn de pa són comptes que Manager crea per vosaltres. Vegeu [Com us porta Manager la comptabilitat](/concepts/documents-not-journals/).
:::

## El mateix exemple en una taula

Si us estimeu més llegir que fer clic, aquí teniu un recorregut pel mes del forn de pa.

| Fet | Actius | Passius | Patrimoni net | Benefici fins ara |
|---|--:|--:|--:|--:|
| El propietari hi posa 10,000 | 10,000 | 0 | 10,000 | 0 |
| Demaneu un préstec de 5,000 al banc | 15,000 | 5,000 | 10,000 | 0 |
| Compreu un forn per 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Compreu 800 de farina a crèdit | 15,800 | 5,800 | 10,000 | 0 |
| Factureu 1,200 a una cafeteria (els pastissos costen 500) | 16,500 | 5,800 | 10,700 | 700 |
| La cafeteria paga 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Pagueu 600 de lloguer | 15,900 | 5,800 | 10,100 | 100 |

A cada fila, els actius són iguals als passius més el patrimoni net.

## Què heu de recordar

- El **balanç general** és una fotografia en una data. El **compte de pèrdues i guanys** és una pel·lícula d'un període.
- Actius = Passius + Patrimoni net, sempre.
- El benefici és el creixement del patrimoni net que l'empresa ha guanyat per si mateixa.
- L'efectiu i el benefici són coses diferents. [El benefici no és efectiu](/concepts/profit-vs-cash/) explica per què.
