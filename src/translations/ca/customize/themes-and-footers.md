---
title: "Temes i peus de pàgina"
description: "Canvieu l'aspecte de les factures i altres documents, i afegiu-hi a la part inferior text com ara les dades bancàries i les condicions."
sourceHash: "6bffc3093548"
---
Tres coses determinen l'aspecte d'un document imprès:

| Què | Determina | Esforç |
|---|---|---|
| Dades de l'empresa | El vostre nom, l'adreça i el logotip a la part superior | Un minut |
| Peus de pàgina | Text a la part inferior: dades de pagament, condicions, notes | Uns minuts |
| Temes | Tot el disseny | Més. Cal saber HTML o tenir ajuda |

La majoria d'empreses només necessiten les dues primeres.

## Dades de l'empresa

`Settings` → `Business Details`. Introduïu el nom i l'adreça, i afegiu el logotip a `Image`. Apareixen a tots els documents.

## Peus de pàgina

Un peu de pàgina és un bloc de text que s'imprimeix a la part inferior d'un document. Peus de pàgina habituals:

- Les dades del compte bancari per al pagament
- Les condicions de pagament i la política de recàrrecs per demora
- Una nota d'agraïment
- El text legal que el vostre país exigeix a les factures

### Creeu un peu de pàgina

1. Aneu a `Settings` → `Footers`.
2. Trieu el tipus de document: factures de venda, pressupostos, comandes de compra, rebuts de sou, etcètera. Cada tipus té la seva pròpia llista.
3. Feu clic a `New Footer`.
4. Introduïu un nom a `Name`, per a la vostra pròpia referència, i el text a `Content`.

`Content` pot ser text pla o HTML. El formulari mostra les etiquetes de fusió que hi podeu inserir: marcadors que se substitueixen per valors del document quan s'imprimeix.

El text pla conserva els salts de línia. L'HTML us dona control sobre l'aspecte:

| Voleu | Contingut |
|---|---|
| Les condicions en lletra petita i grisa | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Un requadre buit per a una signatura | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Feu servir un peu de pàgina per al text que és igual a tots els documents, com ara les dades bancàries i les condicions. Feu servir un [camp personalitzat](/customize/custom-fields/) per al que canvia d'un document a un altre. El text amb format poseu-lo en un peu de pàgina, no en una descripció ni en un camp personalitzat de text: aquests s'imprimeixen tal com s'han escrit, i l'HTML hi sortiria com a codi.

### Feu servir un peu de pàgina

En un document, trieu-lo al camp `Footers`. En podeu triar més d'un: s'imprimeixen l'un darrere l'altre.


Per tenir un peu de pàgina a tots els documents nous d'aquell tipus, definiu-lo a `Form Defaults` de la pestanya: obriu `Sales Invoices`, feu clic a `Form Defaults`, trieu el peu de pàgina i feu clic a `Update`.

### Imatges als peus de pàgina

Per incloure-hi una imatge, com ara una signatura o un codi QR de pagament, ha d'estar incrustada a l'HTML del peu de pàgina com una etiqueta `<img>` en Base64.

## Títols

Cada tipus de document té una casella `Custom title`. Marqueu-la per substituir l'encapçalament per defecte: «Factura fiscal» en lloc de «Factura», «Proforma» per a un pressupost.

## Temes

Un tema substitueix el disseny estàndard dels documents pel vostre propi disseny.

### Aconseguiu un tema ja fet

Obriu `Extensions` a la barra superior i busqueu-hi l'extensió de temes. Ofereix dissenys que podeu instal·lar sense escriure res. Consulteu [Extensions](/customize/extensions/).

### Creeu el vostre

1. Aneu a `Settings` → `Themes` i feu clic a `New Theme`.
2. Poseu-li un nom a `Name`.
3. El camp `Template` conté el disseny. Un tema nou comença amb un esquelet que ja funciona.

Un tema és una pàgina HTML completa amb els seus propis estils i el seu script. Quan es mostra un document, la pàgina carrega les dades del document i les distribueix. Els comentaris de l'esquelet descriuen les dades i suggereixen passar l'esquelet a un assistent d'IA juntament amb una descripció del disseny que voleu, cosa que és una manera pràctica d'aconseguir un tema sense aprendre HTML.

Els temes de versions anteriors, escrits en el llenguatge de plantilles Liquid (es reconeixen per etiquetes com `{{ business.name }}`), encara funcionen, però els temes nous han de fer servir el format actual.

### Apliqueu un tema

- En un sol document: marqueu `Custom theme` i trieu-lo.
- En tots els documents nous d'un tipus: definiu-lo a `Form Defaults` d'aquella pestanya.

Un tema no té previsualització pròpia. Tingueu obert en una segona pestanya del navegador un document que faci servir el tema i actualitzeu-la després de cada canvi.

## Què apareix al document

Moltes coses d'un document imprès es controlen amb caselles de verificació del mateix document, no amb el tema:

| Casella | Efecte |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Mostra aquestes columnes |
| `Show tax amount column` | Mostra l'impost de cada línia |
| `Show item images` | Mostra la imatge de l'article a cada línia |
| `Hide` → `Due date`, `Balance due` | Les deixa fora |
| `Total amount in base currency` | Afegeix un total en la vostra moneda a les factures en moneda estrangera |
| `Hide item name on printed documents` (a l'article) | Imprimeix només el codi de l'article |

Les que vulgueu sempre, definiu-les a `Form Defaults`.

Els formats de data i de número venen de `Settings` → `Date & Number Format`.
