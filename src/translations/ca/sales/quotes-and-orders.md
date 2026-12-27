---
title: "Pressupostos de venda i comandes de venda"
navTitle: "Pressupostos i comandes"
description: "Envieu un pressupost, convertiu-lo en una comanda i després en una factura. Per a què serveix cada document i què vol dir el seu estat."
sourceHash: "543675053929"
---
Els pressupostos i les comandes van abans de la factura. Cap dels dos afecta els vostres comptes: registren intencions, no vendes. A la pantalla, Manager anomena el pressupost «Cotització» i la comanda «Ordre de venda».

| Document | Què diu | Afecta els comptes | Afecta les quantitats en existències |
|---|---|---|---|
| Pressupost de venda | «Això és el que costaria» | No | No |
| Comanda de venda | «El client ha acceptat comprar» | No | Reserva existències |
| Factura de venda | «El client ens deu diners» | Sí | Sí |
| Nota d'entrega | «La mercaderia s'ha lliurat» | No | Sí |

Feu servir només els que necessiteu. Moltes empreses van directament a la factura.

## La cadena

Cada document es pot convertir en el següent amb `Copy to` a la seva pantalla de visualització. Manager copia el client i les línies, i enllaça el document nou amb l'antic.

1. Creeu un pressupost. Envieu-lo.
2. El client l'accepta: obriu el pressupost, `Copy to` → `New Sales Order`.
3. Ja podeu facturar: obriu la comanda, `Copy to` → `New Sales Invoice`.
4. Feu l'enviament: obriu la factura o la comanda, `Copy to` → `New Delivery Note`.

Les dates i els números de referència no es copien, de manera que cada document té els seus. També us podeu saltar passos: un pressupost es pot copiar directament a una factura.

## Pressupostos de venda

Activeu `Sales Quotes`. Feu clic a `New Sales Quote`.

El formulari és com el d'una factura, amb aquestes diferències:

| Camp | Significat |
|---|---|
| `Valid for` … `Days` | Quant de temps es manté l'oferta. Passat aquest termini, el pressupost apareix com a caducat |
| `Cancelled` | Marqueu-ho per indicar un pressupost que el client ha rebutjat o que heu retirat |
| `Hide total amount` | Per a pressupostos que llisten preus per unitat sense un total general |

Usos més enllà d'una simple oferta de preu:

- **Un pressupost per a algú que encara no és client.** Deixeu buit el camp `Customer` i escriviu el nom i l'adreça a `Billing address`. S'imprimeixen al lloc habitual. Si el pressupost acaba en negoci, creeu aleshores el client. Fins que no ho feu, el nom no es trasllada quan copieu el pressupost a una comanda o a una factura.
- **Diverses opcions per triar.** Poseu cada opció en una línia pròpia i marqueu `Hide total amount`, perquè el pressupost no sumi alternatives de les quals el client només en triarà una.
- **Una factura proforma, una proposta o una llista de preus.** Marqueu `Custom title` i escriviu el nom que ha de portar el document.
- **Preus actualitzats per a una comanda repetida.** Obriu la factura anterior i feu `Copy to` → `New Sales Quote`.

### Estat del pressupost

L'estat el calcula Manager. No el definiu vosaltres.

| Estat | Quan |
|---|---|
| `Active` | El pressupost és obert i dins del període de validesa |
| `Accepted` | Se n'ha creat una comanda de venda o una factura de venda |
| `Expired` | El període de validesa ha passat sense cap comanda ni factura |
| `Cancelled` | Heu marcat `Cancelled` |

Un pressupost només passa a `Accepted` a través del seu enllaç amb una comanda o una factura. `Copy to` crea l'enllaç. Si escriviu la comanda o la factura vosaltres mateixos, trieu-hi el pressupost al camp `Sales Quote`.

Els pressupostos amb l'estat `Active` i `Expired` són els que esperen una decisió. Mantingueu la llista fidel a la realitat: quan un client diu que no, marqueu `Cancelled` en lloc d'esborrar el pressupost, i així conserveu el registre del que vau oferir.

## Comandes de venda

Activeu `Sales Orders`. Feu clic a `New Sales Order`, o copieu-la d'un pressupost.

Una comanda de venda deixa constància que el client s'ha compromès. És especialment útil quan passa un temps entre la comanda i la factura: mercaderia que s'ha de fabricar o comprar, o lliuraments per etapes.

### Columnes de les comandes

| Columna | Significat |
|---|---|
| `Order Amount` | El valor de la comanda |
| `Invoice Amount` | El total de les factures que hi estan enllaçades |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` o `Invoiced` |
| `Qty reserved` | Per als articles d'inventari: el que encara no s'ha facturat ni lliurat |
| `Status` | `Pending`, `Completed` o `Cancelled` |

`Status` us diu si la comanda encara demana atenció:

- `Pending` mentre algun article d'inventari de la comanda no s'hagi facturat ni lliurat.
- `Completed` quan cada article d'inventari de la comanda s'ha facturat o bé s'ha lliurat, el que passi primer.
- `Cancelled` si heu marcat `Cancelled`.

N'hi ha prou amb qualsevol de les dues coses, perquè a partir d'aquell moment Manager controla la mercaderia per al client, no per a la comanda. La mercaderia facturada però encara no lliurada es mostra a `Qty to deliver`. La mercaderia lliurada però encara no facturada es mostra a `Qty to invoice`. Totes dues són columnes de les pestanyes `Customers` i `Inventory Items`. Així, una comanda amb l'estat `Completed` encara pot tenir un lliurament o una factura per arribar, i és allà on ho heu de buscar. Per conèixer-ne els motius, vegeu [Per què funciona així](/inventory/quantities/#why-it-works-this-way).

Una comanda sense articles d'inventari passa a `Completed` quan les factures que hi estan enllaçades sumen el valor de `Order Amount`. Si una comanda té articles d'inventari i també altres línies, `Status` només segueix els articles d'inventari, de manera que convé mirar també `Invoice Status`.

Els estats de la comanda no diuen res del pagament: això es controla a la factura.

Marqueu `Cancelled` en una comanda que no tirarà endavant.

### Comandes i existències

Una comanda de venda d'articles d'inventari els reserva. El valor de `Qty reserved` de l'article puja i el de `Qty available` (lliure per prometre) baixa, i així podeu veure que les existències del prestatge ja estan compromeses. Quan factureu o lliureu contra la comanda, la reserva s'allibera, i la mercaderia passa a `Qty to deliver` o a `Qty to invoice`. Vegeu [Les quantitats que controla Manager](/inventory/quantities/).

### Facturar una part d'una comanda

Copieu la comanda a una factura i elimineu o reduïu les línies que encara no factureu. La comanda mostra `Partially Invoiced`. Repetiu-ho més endavant per a la resta. Cada factura ha de conservar el seu enllaç amb la comanda: el camp `Sales Order` de la factura.

`Invoice Status` compara imports, no línies. La comanda passa a `Invoiced` quan les factures que hi estan enllaçades sumen com a mínim el valor de `Order Amount`. Si acabeu facturant menys del que deia la comanda, per exemple després d'un canvi de preu, la comanda es queda en `Partially Invoiced` fins que l'editeu perquè coincideixi. Una factura escrita des de zero i no enllaçada amb la comanda no es compta de cap manera.

### Lliurar per etapes

Copieu la comanda a una nota d'entrega pel que envieu ara. Més endavant copieu cada nota d'entrega a una factura, o factureu la comanda sencera al final. Fins aleshores, el que heu lliurat es mostra a `Qty to invoice` del client.

## Consells

- Doneu als pressupostos, a les comandes i a les factures seqüències de numeració pròpies. Activeu `Automatic reference` a `Form Defaults` a cada pestanya.
- Un pressupost que voleu revisar: feu servir `Clone`, canvieu la còpia i marqueu `Cancelled` a l'original.
- Els pressupostos i les comandes poden ser recurrents. Vegeu [Transaccions recurrents](/customize/recurring-transactions/).
