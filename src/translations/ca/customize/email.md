---
title: "Correu electrònic"
description: "Envieu factures, estats de compte i rebuts de sou directament des de Manager. Configuració del servidor de correu i redacció de plantilles."
sourceHash: "ade6c2793dca"
---
Un cop configurat el correu electrònic, als documents i als informes apareix un botó `Email`. En fer-hi clic s'obre un missatge amb el document adjunt en PDF, a punt per enviar.

## Configuració

Aneu a `Settings` → `Email Settings` → `SMTP server`.

Trieu una opció a `Protocol`:

### SMTP

Fa servir el servidor de correu de sortida del vostre proveïdor de correu electrònic. Els missatges surten de la vostra pròpia adreça.

| Camp | Què s'hi ha d'introduir |
|---|---|
| Servidor | El servidor de correu de sortida del vostre proveïdor, per exemple `smtp.gmail.com` |
| `Port` | 465, 587 o 25, segons el que indiqui el vostre proveïdor |
| `Username` | Normalment, la vostra adreça de correu electrònic completa |
| `Password` | La contrasenya del vostre correu, o una contrasenya d'aplicació |
| `Email address` | Només si el vostre nom d'usuari no és una adreça de correu electrònic |

Les pàgines d'ajuda del vostre proveïdor de correu indiquen aquestes dades a l'apartat de «configuració SMTP».

Opcions:

- `Send a copy of every email to this address`: us deixa constància a la vostra pròpia bústia.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: només per a un servidor de correu propi amb un certificat autosignat. Deixeu-ho desmarcat per a Gmail, Outlook i altres proveïdors.

El vostre proveïdor pot limitar el nombre de missatges que podeu enviar cada dia. Si n'envieu molts, o voleu mantenir les factures separades del vostre correu personal, feu servir per a Manager una bústia separada o un servei de retransmissió de correu.

::: warning Gmail, Yahoo, Outlook i l'inici de sessió en dos passos
Els proveïdors que fan servir la verificació en dos passos no acceptaran aquí la vostra contrasenya normal. Creeu una **contrasenya d'aplicació** a la configuració de seguretat del vostre compte de correu i feu servir aquesta.
:::

### HTTP

Envia a través d'un servei de retransmissió per web en lloc del vostre propi servidor de correu. Introduïu l'adreça del servei i una adreça a `Reply-to` perquè les respostes us arribin. Manager manté un servei públic gratuït a `email.manager.io`. És útil quan la vostra xarxa bloqueja l'SMTP, o quan no voleu configurar una bústia.

### Proveu-ho

Feu servir `Test email settings` abans de fer clic a `Update`. Si la prova falla, el missatge normalment en diu el motiu: contrasenya incorrecta, port incorrecte o el proveïdor que rebutja l'inici de sessió.

## Envieu un document

1. Obriu el document o l'informe amb `View`.
2. Feu clic a `Email`.
3. El camp `To` s'omple amb el camp `Email` del client, del proveïdor o del treballador. Per enviar-ho a diverses persones, separeu les adreces amb comes o punts i coma.
4. Reviseu el camp `Subject` i el missatge. Podeu canviar tots dos per a aquest correu concret.
5. Feu clic a `Send`.

El document s'adjunta en PDF. Al costat del missatge es mostra una previsualització del PDF, de manera que veieu exactament el que rep el destinatari.

El missatge s'envia com a text amb format. Els salts de línia es conserven, i el Markdown senzill funciona: `**bold**` s'envia en negreta.

### Envieu-hi fitxers de suport

Els fitxers adjunts al registre poden anar al mateix correu. Adjunteu-los primer, a la pantalla de visualització del document: consulteu [Llistes i eines massives](/customize/lists-and-bulk-tools/). La pantalla del correu mostra llavors cada fitxer amb una casella de verificació al costat del PDF. Marqueu els que vulgueu incloure.

::: example
Envieu per correu electrònic un pressupost per a una instal·lació d'enllumenat. El plànol i les condicions del contracte estan adjunts al pressupost, de manera que els marqueu tots dos, i el client rep tres fitxers: el pressupost, el plànol i les condicions.
:::

## Plantilles

Per no haver d'escriure el mateix missatge cada vegada, definiu un assumpte i un missatge per defecte per a cada tipus de document.

Aneu a `Settings` → `Email Settings` → `Email Templates`. Hi ha una plantilla per a pressupostos de venda, comandes de venda i factures de venda, notes de crèdit, notes d'entrega, estats de compte de clients, pressupostos de compra, comandes de compra i factures de compra, notes de dèbit, rebuts, pagaments i rebuts de sou. Cadascuna apareix a la llista quan la seva pestanya està activada.

Cada plantilla té els camps `Subject` i `Message body`. Encara podeu canviar tots dos a cada correu abans d'enviar-lo.

Hi ha un marcador que se substitueix quan es crea el correu: `{{reference}}`, el número de referència del document. Escriviu-lo exactament així, sense espais dins de les claus. Funciona a l'assumpte i al missatge.

::: example Una plantilla de factura de venda
**Assumpte:** Factura {{reference}} de Northwind Traders

**Missatge:**
Benvolgut client,

Us adjuntem la factura. Les dades de pagament són a la part inferior de la factura.

Gràcies per la vostra confiança.
:::

No hi ha marcadors per al nom del client ni per a l'import. Feu servir una redacció general, o afegiu-hi el nom a mà abans d'enviar.

Tot el que no té plantilla, com ara un informe financer, comença amb el seu títol com a assumpte i amb el missatge buit.

## El registre de correus enviats

Cada missatge enviat queda registrat. Obriu `Emails`, a la part superior dreta de l'empresa, per veure què s'ha enviat, a qui i quan. Si diversos usuaris envien correus, una llista desplegable filtra la llista per usuari. `View` mostra el missatge tal com es va enviar. Els correus enviats no es poden editar.

El registre mostra que Manager ha lliurat el missatge al servidor de correu. No us diu si el destinatari l'ha obert.

## Enviar-ne molts alhora

No hi ha cap botó per enviar totes les factures per correu de cop. Per enviar estats de compte a tots els clients, obriu cada estat de compte i envieu-lo. Per imprimir en massa, `Batch View` mostra molts documents en una sola pàgina: consulteu [Llistes i eines massives](/customize/lists-and-bulk-tools/).

## Si els correus no arriben

| Símptoma | Comproveu |
|---|---|
| La prova falla amb un error d'inici de sessió | El nom d'usuari, la contrasenya, la contrasenya d'aplicació |
| La prova falla amb un error de connexió | El nom del servidor i el port. La vostra xarxa o el vostre proveïdor d'internet poden bloquejar el port: proveu el 587 |
| S'envia, però els clients no el reben | La seva carpeta de correu brossa. Enviar des d'una adreça del vostre propi domini a través del vostre propi proveïdor dona el millor lliurament |
| No hi ha el botó `Email` | La configuració del correu encara no s'ha desat |
