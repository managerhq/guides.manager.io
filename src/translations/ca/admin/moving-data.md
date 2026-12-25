---
title: "Moure una empresa, i on són les vostres dades"
navTitle: "Moure una empresa"
description: "On desa Manager les vostres dades, com es mou una empresa a un altre ordinador o a una altra edició, i com es comparteix amb el vostre comptable."
sourceHash: "5a6219c20207"
---
## On són les vostres dades

Cada empresa és un sol fitxer amb l'extensió `.manager`, que porta el nom de l'empresa. Totes les edicions fan servir el mateix format.

A les edicions d'escriptori i de servidor, els fitxers són en una **carpeta de dades**. Per defecte és una carpeta anomenada `Manager.io` dins de la vostra carpeta Documents.

| Dins de la carpeta de dades | Conté |
|---|---|
| ``Businesses`` | Un fitxer `.manager` per empresa |
| ``Blobs``, ``Packs`` | El contingut dels annexos |
| ``Trash`` | Les empreses que heu eliminat |
| ``Users`` | Els comptes d'usuari (edició de servidor) |

La pantalla `Businesses` mostra els fitxers `.manager` que troba a la carpeta ``Businesses`` cada vegada que s'obre. Al programa mateix no s'hi desa res de la vostra comptabilitat.

Les instal·lacions de versions anteriors poden tenir les dades a la carpeta de dades d'aplicacions del vostre sistema. Manager continua fent servir aquella carpeta si hi troba les vostres empreses.

### Canviar la carpeta de dades (escriptori)

Feu servir el menú: `File` → `Change Data Folder...`. Trieu la carpeta i reinicieu Manager. `File` → `Reset Data Folder` torna a la carpeta per defecte.

Canviar la carpeta no mou els vostres fitxers. Copieu vosaltres mateixos el contingut de la carpeta antiga a la nova, amb Manager tancat.

Motius per canviar-la: posar les dades en una altra unitat, o dins d'una carpeta sincronitzada per un servei d'emmagatzematge al núvol.

::: warning Un sol ordinador alhora
Sincronitzar la carpeta de dades us dona una còpia en un altre lloc. No converteix Manager en multiusuari. No obriu mai la mateixa empresa en dos ordinadors alhora: obtindreu còpies en conflicte. Perquè diverses persones treballin al mateix temps, feu servir l'edició de servidor o l'edició al núvol.
:::

## Moure una empresa a un altre ordinador

1. A l'ordinador antic: obriu l'empresa, feu clic a `Backup`, marqueu `Attachments` si en feu servir i deseu el fitxer.
2. Porteu el fitxer a l'ordinador nou.
3. A l'ordinador nou: instal·leu Manager, després `Add Business` → `Import Business`, i trieu el fitxer.

Funciona entre Windows, macOS i Linux.

El Manager de l'ordinador nou ha de ser de la mateixa versió o d'una de més nova. En cas de dubte, instal·leu-hi primer l'última versió.

## Moure entre edicions

Els mateixos dos passos mouen una empresa entre les edicions d'escriptori, de servidor i al núvol en qualsevol sentit:

1. `Backup` allà on és ara l'empresa.
2. `Add Business` → `Import Business` allà on ha d'anar.

| De → a | Notes |
|---|---|
| Escriptori → Núvol o Servidor | Després afegiu usuaris per al vostre equip. Deixeu de fer servir la còpia d'escriptori, o elimineu-la, perquè ningú no introdueixi dades al lloc equivocat |
| Núvol o Servidor → Escriptori | Els comptes d'usuari no formen part del fitxer d'una empresa, i a l'edició d'escriptori no hi ha inici de sessió |
| Servidor → Núvol, o d'un servidor → a un altre | Els comptes d'usuari no viatgen: torneu-los a crear. Els permisos definits per a cada nom d'usuari es desen a l'empresa, de manera que tornen a aplicar-se quan s'assigna l'empresa a un usuari amb el mateix nom d'usuari |

## Treballar amb el vostre comptable

| Situació | Com |
|---|---|
| Tots dos feu servir l'edició d'escriptori | Envieu una còpia de seguretat. El vostre comptable la importa, hi treballa i us retorna una còpia de seguretat, que vosaltres importeu. **Durant aquest temps només un dels dos pot introduir dades**, perquè les dues còpies no es poden fusionar |
| Feu servir el núvol o el servidor | Afegiu el vostre comptable com a usuari. Tots dos treballeu a la mateixa empresa, al mateix temps si voleu |
| El vostre comptable només ha de mirar | Envieu una còpia de seguretat. La importa per revisar-la i us envia una llista dels canvis que cal fer |

Per trobar un comptable que conegui Manager, consulteu el directori a [www.manager.io](https://www.manager.io/accountants/).

## Copiar una empresa

Per provar alguna cosa arriscada, o per començar una empresa nova amb la mateixa configuració que una d'existent:

1. Feu una còpia de seguretat.
2. Importeu-la. Arriba com a segona empresa, amb un número darrere del nom.
3. Canvieu-li el nom: obriu-la i feu clic a `Rename` al costat del nom, a la part superior.

A `Extensions` també hi ha una eina per copiar la configuració, sense transaccions, d'una empresa a una altra.

## Canviar el nom d'una empresa

Obriu-la i feu clic a `Rename` al costat del nom. El fitxer del disc també canvia de nom.

Això només canvia el nom a la llista `Businesses`. El nom que s'imprimeix a les factures i als informes és `Business Name`, a `Settings` → `Business Details`, i és allà on es canvia. Cap dels dos canvis no toca les vostres dades comptables ni les còpies de seguretat que hàgiu fet abans.

## Un fitxer que no s'obre

| Missatge | Significat | Què cal fer |
|---|---|---|
| Cal una versió més nova | El fitxer es va desar per última vegada amb un Manager més nou que el que feu servir | Actualitzeu Manager |
| La base de dades està corrupta | El fitxer està malmès, normalment per un problema de disc o una sincronització interrompuda | Restaureu la vostra última còpia de seguretat. El missatge també explica un procediment de recuperació per a usuaris tècnics |
