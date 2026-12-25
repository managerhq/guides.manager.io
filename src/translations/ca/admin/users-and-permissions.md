---
title: "Usuaris i permisos"
description: "A les edicions de servidor i al núvol, doneu a cada persona el seu propi accés i decidiu què pot veure i què pot fer."
sourceHash: "51271923cc98"
---
L'edició d'escriptori té un sol usuari, que ho pot fer tot, i no cal iniciar cap sessió. Allà, la pestanya `Users` només us diu que l'accés multiusuari requereix l'edició de servidor o l'edició al núvol.

A les **edicions de servidor i al núvol**, cada persona té el seu propi nom d'usuari i la seva contrasenya, i vosaltres decidiu què pot veure cadascú.

## Dos rols

| Rol | Pot |
|---|---|
| `Administrator` | Veure totes les empreses. Afegir i eliminar empreses. Afegir, modificar i eliminar usuaris |
| `Restricted user` | Veure només les empreses que li assigneu i, dins de cadascuna, només el que li permeteu |

Mantingueu un nombre reduït d'administradors.

L'usuari amb el nom d'usuari «administrator» ve incorporat. Existeix sempre i sempre és administrador. Els altres administradors, que afegiu vosaltres mateixos, tenen les mateixes atribucions.

::: warning Els administradors veuen totes les empreses
Si porteu la comptabilitat de diversos clients sense relació entre ells en un mateix servidor o compte al núvol, no feu administradors els treballadors d'un client: veurien els vostres altres clients. Feu que la persona responsable d'una empresa sigui `Restricted user`, assigneu-li només aquesta empresa i doneu-li `Full access`.
:::

## Afegir un usuari

1. Feu clic a `Users` a la barra superior.
2. Feu clic a `New User`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Name` | El nom de la persona |
| `Email address` | Cal per restablir la contrasenya per correu electrònic |
| `Username` | El que escriu per iniciar la sessió. Es desa en minúscules |
| `Password` | La seva primera contrasenya. La pot canviar |
| `Role` | `Administrator` o `Restricted user` |
| `Businesses` | Per a un usuari restringit: quines empreses pot obrir |
| `Enforce multi-factor authentication` | Exigeix un codi d'una aplicació d'autenticació en iniciar la sessió |

3. Feu clic a `Create`.

Un usuari restringit al qual s'ha assignat una empresa la pot obrir, però no hi veu res a dins fins que no li definiu els permisos.

Un usuari no ha de ser necessàriament una sola persona. Un equip que comparteix tasques pot compartir un mateix accés, però llavors `History` no us pot dir quin d'ells ha fet un canvi.

## Definir els permisos

A la pantalla `Users`, feu clic en una empresa sota el nom de l'usuari. O bé, dins de l'empresa, aneu a `Settings` → `User Permissions`.

Trieu `Access type`:

| Tipus d'accés | Dona |
|---|---|
| `Full access` | Tot el que hi ha en aquella empresa, incloent-hi `Backup`, `History`, `Rename` i `Customize` |
| `Custom access` | Només el que marqueu |

Amb `Custom access` marqueu **pestanyes**, **informes** i **paràmetres de configuració** un per un. Per a cada pestanya trieu un nivell:

| Nivell | L'usuari pot |
|---|---|
| `View` | Mirar |
| `View, Create` | Mirar i afegir |
| `View, Create, Update` | Mirar, afegir i modificar |
| `View, Create, Update, Delete` | Tot el que hi ha en aquella pestanya |

Si doneu accés a `Bank and Cash Accounts`, també podeu limitar l'usuari a uns comptes concrets.

### Qui pot definir els permisos

Els administradors i qualsevol usuari restringit que tingui `Full access` a l'empresa. Un usuari així gestiona l'empresa completament, inclosos els permisos dels altres usuaris, a `Settings` → `User Permissions`: feu clic a `New User Permissions` i escriviu-hi exactament el valor del camp `Username` de la persona. El que no pot fer és crear usuaris ni assignar-los empreses. Això només ho pot fer un administrador.

Els permisos es desen dins de l'empresa, vinculats al nom d'usuari. Els podeu preparar abans que l'usuari tingui l'empresa assignada. Tenen efecte quan un administrador l'hi assigna.

Un usuari amb `Custom access` no pot obrir `User Permissions`. Si un usuari amb accés total canvia el seu propi accés a `Custom access`, no el pot tornar a canviar. Ho ha de fer un administrador.

### Exemples

| Persona | Permisos |
|---|---|
| Un auxiliar de vendes que emet factures | `Customers`: Veure, Crear, Actualitzar. `Sales Invoices` i `Sales Quotes`: Veure, Crear, Actualitzar. Res més |
| Un treballador del magatzem | `Inventory Items`: Veure. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Veure, Crear |
| Un cap de producció | `Inventory Items`: Veure. `Production Orders`: Veure, Crear |
| Un gestor de cobraments que reclama els pagaments | `Customers` i `Sales Invoices`: Veure. `Receipts`: Veure, Crear. `Credit Notes` i `Late Payment Fees`: Veure, Crear, Actualitzar. L'informe d'antiguitat dels comptes per cobrar. Sense `Summary` |
| Algú que s'ocupa dels expedients del personal | Només `Employees` |
| Un auxiliar comptable | La majoria de pestanyes amb Veure, Crear, Actualitzar, Esborrar. Informes. Sense `Settings` → `Lock Date` |
| El vostre comptable | `Full access` |
| Un propietari que només vol mirar | `Summary` i informes: Veure |

`View, Create` sense `Update` va bé per als registres que no s'haurien de modificar un cop introduïts, com ara els rebuts: la persona en pot afegir un, però ha de demanar a algú altre que el corregeixi. Les pestanyes delicades, com ara `Capital Accounts` i `Payslips`, es poden deixar per als propietaris.

Una persona que no té accés a una pestanya no la veu. Una persona sense accés a `Summary` ni als informes no pot veure el vostre benefici.

## Comprovar què veu un usuari

A la pantalla `Users`, `Impersonate` us inicia la sessió com aquell usuari, de manera que veieu exactament el que veu ell. Tanqueu la sessió per tornar al vostre compte.

## Iniciar la sessió

Els usuaris van a l'adreça del vostre servidor o compte al núvol, introdueixen el nom d'usuari, fan clic a `Next`, després introdueixen la contrasenya i fan clic a `Login`.

### Autenticació de múltiples factors

Amb `Enforce multi-factor authentication` marcat, a l'usuari se li mostra un codi QR la propera vegada que inicia la sessió. L'escaneja amb una aplicació d'autenticació al telèfon. A partir d'aleshores, per iniciar la sessió també cal el codi de sis dígits de l'aplicació.

Activeu-la com a mínim per als administradors.

### Contrasenyes

- Els usuaris canvien la seva pròpia contrasenya fent clic al seu nom a la barra superior.
- Un administrador pot definir una contrasenya nova per a qualsevol persona a la pantalla `Users`.
- A l'edició de servidor, a la pantalla d'inici de sessió apareix l'enllaç `Forgot password?` si el servidor s'ha configurat per enviar correu electrònic. Vegeu [Edició de servidor](/admin/server-edition/).

## Quan algú plega

Esborreu el seu usuari a la pantalla `Users`, o canvieu-li la contrasenya. El que va introduir es conserva, i `History` continua mostrant-hi el seu nom.

## Qui ha fet què

`History`, a dalt a la dreta de cada empresa, registra cada creació, modificació i esborrament amb el nom de l'usuari i l'hora. Vegeu [Historial, actualitzacions i manteniment](/admin/history-and-updates/).

## El vostre logotip a la pantalla d'inici de sessió

A la pantalla `Users`, el botó amb una imatge que hi ha al costat de `New User` us permet pujar un logotip que es mostra a la pàgina d'inici de sessió. El fitxer ha de ser un PNG de menys d'1 MB.

Hi ha un sol logotip d'inici de sessió per a tota la instal·lació. El veuen tots els usuaris de totes les empreses, de manera que una gestoria comptable que allotja els seus clients hi pot mostrar el seu propi logotip. No té res a veure amb el logotip que s'imprimeix als documents d'una empresa, que es defineix a `Settings` → `Business Details`.

## Clients que consulten les seves pròpies factures

Això és una funció diferent: un portal del client. Vegeu [Clients](/sales/customers/).
