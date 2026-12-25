---
title: "Llistes i eines massives"
description: "Trieu columnes, definiu valors per defecte per als registres nous, exporteu a un full de càlcul i creeu, canvieu o esborreu molts registres alhora."
sourceHash: "38eaa623057d"
---
Quatre botons petits a la part inferior dreta de cada llista fan molta feina: `Edit columns`, `Form Defaults`, `Batch Operations` i `Copy to clipboard`.

## Editeu columnes

Cada llista pot mostrar moltes més columnes de les que mostra al principi.

1. Feu clic a `Edit columns`.
2. Marqueu les columnes que voleu mostrar. Arrossegueu-les per canviar-ne l'ordre.
3. Feu clic a `Update`.

Els camps personalitzats s'ofereixen com a columnes. També s'ofereix una columna `Timestamp`, que mostra quan es va modificar cada registre per última vegada.

La tria es desa per a aquella pestanya.

## Cercar

El quadre `Search` amaga les files que no contenen el que escriviu. Busca en el text de totes les columnes que es mostren: noms, referències, descripcions, imports. Una línia sota la llista us diu quantes files hi ha amagades, amb un enllaç per esborrar la cerca.

Com fa les coincidències:

- Escriviu diverses paraules per afinar el resultat. Una fila les ha de contenir totes, en qualsevol ordre: tant «bob ware» com «ware bob» troben «Bob's Hardware».
- Les parts de paraules també coincideixen, i no es distingeix entre majúscules i minúscules.
- Els números i les dates es comparen com a text. «55» troba la factura 55, i també un saldo de 1,550.00.
- Les cometes no tenen cap significat especial. No en poseu.
- Es busca a tota la llista, no només a la pàgina on sou.
- Només es busca a les columnes que es mostren. Per cercar per una altra cosa, afegiu-ne primer la columna amb `Edit columns`.
- Els totals de les columnes, a la part inferior, passen a ser el total de les files trobades.

::: example
Un client pregunta per una cosa que va comprar a principis del 2015. A `Sales Invoices`, cerqueu el seu nom i «2015» alhora per veure només aquelles factures.
:::

## Ordenar

Feu clic a l'encapçalament d'una columna per ordenar la llista per aquella columna. Torneu-hi a fer clic per invertir l'ordre.

L'ordenació i la cerca funcionen juntes: ordeneu primer i cerqueu després, o a l'inrevés, i totes dues es mantenen. `Copy to clipboard` i les operacions per lots fan servir la llista tal com l'heu acotada.

## Passeu d'un registre a un altre

Quan obriu un registre amb `View` des d'una llista, unes fletxes a la part superior dreta de la pantalla de visualització us porten al primer registre, a l'anterior, al següent i a l'últim d'aquella llista, sense haver de tornar-hi. Entre les fletxes veieu on sou, per exemple 5 / 51.

Les fletxes segueixen la llista tal com era quan en vau sortir, amb la vostra cerca i el vostre ordre. Cerqueu un client a `Sales Invoices`, obriu la primera factura i aneu passant només per les factures d'aquell client.

Per a filtres més precisos, feu servir una [consulta avançada](/reports/custom-reports/).

## Valors per defecte del formulari

`Form Defaults` defineix amb què comença un registre nou d'aquella pestanya. Feu-hi clic, ompliu el formulari tal com ha de ser un registre nou i feu clic a `Update`. `Reset` esborra els valors per defecte.

Els valors per defecte més útils:

| Pestanya | Valor per defecte |
|---|---|
| `Sales Invoices` | `Automatic reference` marcada; el vostre termini habitual a `Due date`; un peu de pàgina amb les dades de pagament; `Also acts as delivery note` si no feu servir notes d'entrega |
| `Purchase Invoices` | `Also acts as goods receipt` si no feu servir rebuts de mercaderies |
| `Sales Quotes` | `Automatic reference`; els dies de `Valid for` |
| `Receipts`, `Payments` | El vostre compte bancari principal |
| Qualsevol document | Un tema a `Custom theme`; valors per als camps personalitzats |

Els valors per defecte només afecten els registres nous. Per canviar els existents, feu servir `Batch Update`.

Coses que cal saber:

- `Form Defaults` és tant a les llistes de registres com a les de documents: `Customers`, `Suppliers`, `Inventory Items`, etcètera.
- Una data no pot ser un valor per defecte. Els registres nous comencen amb la data d'avui.
- `Clone` i `Copy to` conserven el contingut del document original, que llavors ocupa el lloc dels valors per defecte.

### Números de referència

El camp `Reference` d'un document admet qualsevol text: el vostre propi número, un número de xec, el número de factura del proveïdor. Si en lloc d'això marqueu `Automatic reference`, Manager omple el número quan feu clic a `Create`.

El número automàtic és el número més alt ja utilitzat en aquell tipus de document, més un. Per trobar el més alt, Manager només mira les xifres de cada referència existent i no té en compte les lletres ni la puntuació.

::: warning Els prefixos i els números automàtics no lliguen
Si l'última factura es va escriure com a «INV2018-45», Manager ho llegeix com a 201845, i el número automàtic següent és 201846. Feu servir números sols en qualsevol tipus de document que numereu automàticament.
:::

Cada tipus de document té la seva pròpia seqüència. Podeu numerar automàticament les factures de venda i continuar escrivint els números dels proveïdors a les factures de compra.

Per començar una seqüència en un número concret, escriviu aquest número al primer document i marqueu `Automatic reference` a partir del segon.

## Copiar al porta-retalls

`Copy to clipboard` copia la llista tal com es mostra, amb les vostres columnes, la cerca i l'ordenació, perquè la pugueu enganxar en un full de càlcul. Així és com s'exporta des de Manager. Funciona a totes les llistes i a tots els informes.

## Operacions per lots

La llista desplegable `Batch Operations` ofereix:

| Operació | Què fa |
|---|---|
| `Batch Create` | Crea molts registres a partir de files d'un full de càlcul |
| `Batch Update` | Canvia molts registres existents a partir de files d'un full de càlcul |
| `Batch Recode` | Canvia un camp al mateix valor en molts registres. Per passar línies de rebuts i pagaments a un altre compte, consulteu `Find & recode` a [Rebuts i pagaments](/banking/receipts-and-payments/) |
| `Batch Delete` | Esborra els registres que marqueu |
| `Batch View` | Mostra molts documents en una sola pàgina, per imprimir-los |

::: warning Feu primer una còpia de seguretat
Les operacions per lots canvien moltes coses de cop i no hi ha una única acció de desfer. Feu una [còpia de seguretat](/admin/backup/) abans d'un lot gran.
:::

### Crear lots

Feu-ho servir per importar clients, proveïdors, articles d'inventari, factures inicials o qualsevol altra cosa que tingueu en un full de càlcul.

1. A la pestanya, trieu `Batch Operations` → `Batch Create`.
2. Feu clic a `Copy to clipboard`. Això copia els **encapçalaments de columna** que Manager espera.
3. Enganxeu-ho en un full de càlcul. Obteniu un encapçalament per camp.
4. Ompliu una fila per registre. Deixeu buides les columnes que no necessiteu.
5. Seleccioneu els encapçalaments i les vostres files, copieu-ho i enganxeu-ho al quadre de Manager.
6. Feu clic a `Next`. Manager mostra el que ha entès.
7. Reviseu-ho i després feu clic a `Batch Create`.

Consells:

- Quan una columna fa referència a un altre registre, com ara el client d'una factura, podeu escriure el **nom o el codi** del registre.
- No sabeu què espera una columna? Creeu un registre a mà amb tot omplert, després obriu `Batch Update` i copieu-lo. Aquella fila és el vostre model.
- Deixeu la fila d'encapçalaments exactament tal com us l'ha donat Manager.
- Proveu-ho primer amb tres files.
- Les dates i els números han d'estar en el format definit a `Settings` → `Date & Number Format`.

### Actualitzar lots

El mateix viatge d'anada i tornada, però partint de dades existents.

1. Trieu `Batch Update`. Si només voleu alguns registres, acoteu primer la llista amb `Search` o amb una consulta avançada.
2. `Copy to clipboard` copia els registres amb tots els seus camps, inclosa una columna clau que identifica cada registre.
3. Enganxeu-ho en un full de càlcul i canvieu el que necessiteu. **No canvieu ni esborreu la columna clau**, i conserveu totes les altres columnes, fins i tot les que no modifiqueu. Podeu esborrar les files que no vulgueu canviar.
4. Torneu-ho a copiar tot, `Next`, reviseu-ho, `Batch Update`.

Usos habituals: preus de venda nous per a tots els articles; un compte de control per a molts clients; marcar `Also acts as delivery note` a totes les factures anteriors.

`Batch Update` no pot afegir registres, perquè una fila nova no té clau. Per a això, feu servir `Batch Create`.

### Recodificació per lots

Posa un camp a un mateix valor en tots els registres que seleccioneu. Ús habitual: passar transaccions d'un compte a un altre quan fusioneu dos comptes.

### Esborrar lots

Marqueu els registres i confirmeu. Els registres protegits per la [data de bloqueig](/accountants/lock-date/), i els registres dels quals depenen altres registres, no es poden esborrar.

Usos habituals: treure un extracte bancari que s'ha importat dues vegades o al compte equivocat, i netejar registres de mostra. Feu servir primer `Search` perquè només surtin a la llista les files que voleu esborrar.

### Vista de lots

Mostra els documents seleccionats l'un darrere l'altre en una sola pàgina. Imprimiu la pàgina per imprimir-los tots: les factures d'un mes, els rebuts de sou d'un pagament de nòmines, les notes d'entrega del dia. Per obtenir-ho tot en un sol PDF, imprimiu i trieu la impressora «Desa com a PDF» del vostre ordinador.

::: example
Un client ha deixat de pagar. A `Sales Invoices`, cerqueu el seu nom, trieu `Batch View`, marqueu les factures vençudes i imprimiu un joc de còpies per enviar-lo amb el vostre recordatori.
:::

## Clonar i Copiar a

A la pantalla de visualització d'un document:

- `Clone` comença un document nou del mateix tipus amb el mateix contingut.
- `Copy to` comença, a partir d'aquest, un document d'un altre tipus: de pressupost a comanda, de comanda a factura, de factura a nota de crèdit, de factura a rebut, de qualsevol document a transacció recurrent.

Cap dels dos desa res fins que feu clic a `Create`, de manera que abans podeu canviar el document nou.

Un clon ho copia tot excepte la referència. La referència comença buida, o amb `Automatic reference` si aquest és el vostre valor per defecte del formulari, de manera que un clon no repeteix mai el número de l'original. Comproveu la data abans de desar.

`Copy to` només mostra els tipus de document que tenen la pestanya activada. Quan es copien articles d'un document de venda a un de compra, o a l'inrevés, comproveu els preus i els comptes del document nou.

Els informes també tenen `Clone`. Copia la configuració de l'informe, no les seves xifres: cloneu l'informe del període anterior i canvieu-ne les dates.

## Càlculs als camps numèrics

Els camps numèrics dels formularis, com ara `Qty`, `Unit price` i `Amount`, accepten un càlcul en lloc d'un número. Escriviu `3*12.5`, `1200/12` o `(40+25)*2` i Manager en fa servir el resultat. Feu servir `+`, `-`, `*`, `/` i parèntesis, sense signe d'igual.

Els totals del formulari s'actualitzen mentre escriviu. Si el càlcul no és complet o no és vàlid, el camp es marca com a error fins que el corregiu. Només es desa el resultat: quan editeu el registre més endavant veureu el número, no el càlcul.

## Annexos

A la pantalla de visualització d'un document, i de registres com ara clients, proveïdors i articles d'inventari, podeu adjuntar fitxers: una factura escanejada, un contracte signat, la foto d'un tiquet.

- Per afegir-ne un, feu clic a `New Attachment` a la part inferior de la pantalla de visualització i trieu el fitxer, o arrossegueu el fitxer fins a aquella zona.
- Feu clic al nom d'un fitxer adjunt per obrir-lo. Treure'l del registre no toca el fitxer original del vostre ordinador.
- `Attachments`, a la part superior dreta de l'empresa, mostra tots els fitxers adjunts amb el registre al qual pertanyen. Feu-hi servir `Edit` per canviar el nom d'un fitxer.
- Quan envieu un document per [correu electrònic](/customize/email/), podeu enviar-hi els seus fitxers adjunts.

Els fitxers adjunts es desen a part de la resta de dades de la vostra empresa. Marqueu `Attachments` quan feu una [còpia de seguretat](/admin/backup/); si no, en queden fora.

## Carpetes

Alguns fitxers no pertanyen a cap transacció concreta: la declaració d'impostos de l'any, un contracte d'arrendament, una pòlissa d'assegurança. Una carpeta és un lloc on adjuntar-los.

Activeu la pestanya `Folders` amb `Customize`, feu clic a `New Folder` i poseu-hi una descripció a `Description`, com ara «Documents fiscals 2025». Després obriu la carpeta amb `View` i adjunteu-hi fitxers com en qualsevol altre registre.

Una carpeta no té cap efecte en els vostres comptes. Per anotar més coses de cada carpeta, afegiu un [camp personalitzat](/customize/custom-fields/) posat a les carpetes i mostreu-lo com a columna.
