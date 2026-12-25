---
title: "Orienteu-vos pel programa"
description: "Les parts de la pantalla i els botons que funcionen igual a totes les pestanyes."
sourceHash: "026399421cb0"
---
Manager té el mateix aspecte a totes les pantalles. Quan sabeu com funciona una pestanya, les sabeu fer servir totes.

## La pantalla Empreses

És la primera pantalla. Hi surt la llista de les vostres empreses. Feu clic en un nom per obrir-ne una.

A la part superior:

| Element | Per a què serveix |
|---|---|
| `Businesses` | Torna a la llista d'empreses |
| `Users` | Les persones que poden iniciar sessió (edicions de servidor i al núvol) |
| `Extensions` | Complements, incloses les configuracions fiscals de cada país |
| `Support` | On podeu trobar ajuda |

La barra superior també té un selector d'idioma i un commutador de mode fosc. A les edicions de servidor i al núvol hi surten el vostre nom i `Logout`.

## Dins d'una empresa

| Part de la pantalla | Què hi ha |
|---|---|
| A dalt a l'esquerra | El nom de l'empresa, amb `Rename` |
| A dalt a la dreta | `Backup`, `History`, `Emails` i, quan en tingueu, `Attachments` |
| Costat esquerre | Les pestanyes. El nombre que hi ha al costat d'una pestanya indica quants registres conté |
| Sota les pestanyes | `Customize`, que activa i desactiva pestanyes |
| Costat dret | La pestanya en què esteu treballant |
| A baix de cada pantalla | La versió de Manager que feu servir, en gris |

A la línia de sobre de la pestanya en què esteu treballant hi ha dues icones petites:

| Icona | Què fa |
|---|---|
| Tres barres | Redueix les pestanyes de l'esquerra a icones, per deixar més espai en una pantalla petita. Poseu el punter sobre una icona per veure el nom de la pestanya. Torneu a fer clic a les barres per recuperar els noms |
| Màscara | Difumina les xifres de `Summary` i de les llistes, per a quan algú us pot veure la pantalla: un client al taulell, una visita a la vostra taula. Un avís diu `Obscure mode is on. Financial figures are concealed.` Poseu el punter sobre una xifra per llegir només aquella. Els formularis, les vistes i els informes no es difuminen |

Totes dues opcions les recorda el vostre navegador, no es desen a l'empresa.

## Una pestanya és una llista

Feu clic en una pestanya com ara `Customers` i obtindreu una llista. Totes les llistes funcionen igual.

| Control | On | Què fa |
|---|---|---|
| `New Customer`, `New Receipt`, … | A dalt a la dreta, en blau | Obre un formulari buit per afegir un registre |
| `Search` | A dalt a la dreta | Amaga les files que no contenen el que escriviu |
| `Edit` | Al començament de cada fila | Obre el formulari per modificar el registre |
| `View` | Al començament de cada fila | Mostra el document acabat, a punt per imprimir-lo o enviar-lo per correu electrònic |
| Capçaleres de columna | A dalt de la llista | Feu-hi clic per ordenar |
| Xifres en blau | Dins de la llista | Feu-hi clic per veure de què es componen |
| `Edit columns` | A baix a la dreta | Trieu quines columnes mostra la llista i en quin ordre |
| `Form Defaults` | A baix a la dreta | Definiu els valors amb què han de començar els registres nous |
| `Batch Operations` | A baix a la dreta | Creeu, modifiqueu o esborreu molts registres alhora |
| `Copy to clipboard` | A baix a la dreta | Copieu la llista per poder-la enganxar en un full de càlcul |

Els quatre últims s'expliquen a [Llistes i eines massives](/customize/lists-and-bulk-tools/).

## Un formulari crea o modifica un registre

Els formularis tenen camps de dalt a baix i botons a la part inferior.

| Botó | Què fa |
|---|---|
| `Create` | Desa un registre nou |
| `Create & add another` | El desa i obre un formulari buit per al següent |
| `Update` | Desa els canvis en un registre existent |
| `Delete` | Elimina el registre. Abans, Manager pregunta `Are you sure?` |

Coses que convé saber sobre els formularis:

- **Les caselles de selecció mostren més camps.** Moltes funcions opcionals són una casella de selecció. Marqueu-la i apareixeran els camps d'aquella funció. Si no trobeu un camp descrit en una guia, busqueu una casella de selecció amb aquell nom.
- **Els camps només apareixen quan es poden fer servir.** `Tax Code` només es mostra després d'haver creat un codi d'impost. `Currency` només es mostra després d'haver afegit una moneda estrangera. `Division` només es mostra després d'haver creat una divisió.
- **Línies.** Els documents com ara les factures tenen línies. Feu clic a `Add line` per tenir-ne una altra.
- **No podeu esborrar una cosa que s'està fent servir.** Si proveu d'esborrar un client que té factures, Manager s'hi nega i us mostra la llista de les factures.

## Una vista mostra el document acabat

Feu clic a `View` en una fila per veure el document tal com el veuria el vostre client. Els botons de la part superior:

| Botó | Què fa |
|---|---|
| `Edit` | Torna al formulari |
| `Clone` | Comença un document nou del mateix tipus amb el mateix contingut |
| `Copy to` | Comença un document d'un altre tipus a partir d'aquest. Per exemple, un pressupost de venda es converteix en una comanda de venda i després en una factura de venda |
| `Print` | L'imprimeix |
| `PDF` | El baixa com a fitxer PDF |
| `Email` | L'envia per correu electrònic com a PDF. Es mostra després de configurar el [correu electrònic](/customize/email/) |

Manager fa el document tan senzill com el que heu introduït. Una columna que cap línia fa servir se suprimeix: una factura amb línies que no tenen `Qty` s'imprimeix sense les columnes de quantitat i de preu unitari.

Podeu adjuntar fitxers, com ara la factura escanejada d'un proveïdor, a qualsevol registre des de la seva pantalla de vista. El botó petit `History`, a la part inferior d'una vista, mostra tots els canvis fets en aquell registre. Vegeu [Historial i actualitzacions](/admin/history-and-updates/).

## Els nombres en blau són enllaços

Gairebé tots els totals de Manager es poden clicar. A la pestanya `Summary`, feu clic en un saldo per veure les transaccions que conté. A la pestanya `Customers`, feu clic a la xifra `Accounts receivable` d'un client per veure'n les factures i els pagaments. Això s'anomena aprofundir en el detall, i és la manera més ràpida de respondre la pregunta «d'on surt aquest nombre?».

## Configuració

La pestanya `Settings` és un conjunt de requadres en ordre alfabètic. Els que ja feu servir són a dalt. Els que encara no heu fet servir estan atenuats, sota una línia. Alguns requadres només apareixen després d'activar la pestanya a la qual pertanyen: `Inventory Kits`, per exemple, necessita la pestanya `Inventory Items`. La llista completa és a [Totes les opcions de configuració](/reference/settings/).

## Com podeu obtenir ajuda

- Cerqueu en aquestes guies amb el quadre que hi ha a dalt d'aquesta pàgina.
- Pregunteu al [fòrum](https://forum.manager.io).
