---
title: "L'API i els tokens d'accés"
navTitle: "L'API"
description: "Permeteu que altres programes llegeixin i escriguin les vostres dades de Manager. Què pot fer l'API, com inicia la sessió un programa i on és la referència."
sourceHash: "71ce3c43e84a"
---
Manager té una interfície de programació, una API, que permet que altres programes treballin amb les vostres dades: una botiga en línia que crea factures, un script que importa transaccions, una eina d'informes que llegeix saldos.

Només necessiteu l'API si vosaltres, o un desenvolupador que treballa per a vosaltres, connecteu Manager amb alguna altra cosa. És sobretot útil a les edicions de servidor i al núvol, a les quals altres programes poden accedir per la xarxa.

## Què pot fer

Gairebé tot el que poden fer els formularis:

- **Llegir** llistes i registres individuals: clients, factures, rebuts, articles d'inventari, configuració.
- **Crear-los, actualitzar-los i esborrar-los**.
- **Llegir informes** i vistes.
- **Pujar annexos**.

Un programa que ha iniciat la sessió com a usuari pot fer el que aquell usuari té permès: un usuari que no pot suprimir rebuts a la pantalla tampoc no els pot suprimir a través de l'API.

La data de bloqueig és diferent. La comproven els formularis de la pantalla, no l'API, de manera que un programa encara pot escriure en un període bloquejat. Si això us importa, incorporeu aquesta comprovació al vostre programa.

## Com són les peticions

Les peticions són peticions HTTPS corrents que envien i reben JSON. Els registres s'identifiquen amb una clau, i els camps que fan referència a altres registres, com ara el client d'una factura, contenen la clau d'aquell registre.

A grans trets:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Inici de sessió.** A les edicions de servidor i al núvol, envieu amb cada petició el nom d'usuari i la contrasenya d'un usuari de Manager, mitjançant l'autenticació HTTP Basic. Creeu un usuari per al programa i doneu-li només l'accés que necessita. L'edició d'escriptori no té usuaris i no cal iniciar-hi cap sessió.
- **Tria de l'empresa.** Indiqueu el nom de l'empresa al paràmetre de consulta ``business`` o a la capçalera ``Manager-Business``. ``GET /api4/businesses`` dona la llista de les empreses, i no cal indicar-n'hi cap.

Si envieu peticions més de pressa del que el servidor accepta, respon amb l'estat 429 i us demana que ho torneu a provar al cap d'un segon.

## La referència

Cada operació té la seva pròpia especificació, amb la llista dels camps que té cada registre, en el format OpenAPI, que la majoria d'eines per a desenvolupadors saben llegir. Les especificacions es publiquen a [www.manager.io](https://www.manager.io/extend/).

La vostra pròpia instal·lació ofereix les mateixes especificacions per a la versió que feu servir, a ``/openapi/<operation>.json``. Consulteu-les per saber els camins i els noms de camp exactes: es generen a partir del programa mateix i sempre estan al dia.

## Tokens d'accés

Un token d'accés és una manera més antiga d'iniciar la sessió per a un programa: un secret que pertany a una sola empresa i que fa la funció d'un nom d'usuari i una contrasenya. L'API actual, a ``/api4``, no accepta tokens d'accés. Per a projectes nous, feu servir un nom d'usuari i una contrasenya.

Si teniu un programa que ja fa servir un token:

1. Obriu l'empresa i aneu a `Settings` → `Access Tokens`.
2. Feu clic a `New Access Token` i doneu-li un nom que digui per a què serveix, com ara «Botiga web».
3. Obriu el token. La pantalla mostra l'adreça on s'han d'enviar les peticions i el secret. El secret només es mostra una vegada: copieu-lo ara i deseu-lo en un lloc segur.

Doneu a cada programa el seu propi token, de manera que en pugueu retirar un sense afectar els altres. Per retirar l'accés, esborreu el token.

::: warning Tracteu un token com una contrasenya
Qualsevol persona que tingui el secret pot llegir i modificar la vostra comptabilitat. No l'envieu per correu electrònic, no el poseu en una pàgina web i no el pugeu a un repositori de codi. El mateix val per a la contrasenya d'un usuari que hàgiu creat per a un programa.
:::

## Consells per a desenvolupadors

- **Desenvolupeu sobre una còpia.** Importeu una còpia de seguretat com a segona empresa i feu que el vostre programa hi apunti mentre desenvolupeu.
- **Mireu primer un registre real.** Creeu-ne un a la pantalla, llegiu-lo a través de l'API i feu servir el resultat com a plantilla del que envieu.
- **Noms i codis.** Poseu un `Code` als clients, als articles i als comptes si necessiteu un identificador estable propi per cercar-los.
- **No feu assentaments al llibre major.** Creeu documents: una factura de venda, un rebut. Manager en deriva la comptabilitat, exactament igual que amb els documents introduïts a mà. Vegeu [Què comptabilitza cada transacció](/reference/postings/).
- **Importacions per lots sense codi.** Si es tracta d'una importació puntual, potser en teniu prou amb `Batch Create` a partir d'un full de càlcul: vegeu [Llistes i eines massives](/customize/lists-and-bulk-tools/).

## Les extensions fan servir la mateixa API

Una [extensió](/customize/extensions/) és una pàgina web que es mostra dins de Manager i que crida l'API ``/api4`` com a l'usuari que ha iniciat la sessió. Si el que voleu és una eina per a les persones que fan servir Manager, i no una connexió amb un altre sistema, escriviu una extensió.

## Aquestes guies estan a disposició dels agents d'IA

Totes les guies d'aquest lloc web també es publiquen en Markdown pla, amb un índex a [/llms.txt](/llms.txt) i tot el contingut en un sol fitxer a [/llms-full.txt](/llms-full.txt). Un assistent d'IA que us ajudi amb Manager, o que escrigui una integració, les pot llegir.
