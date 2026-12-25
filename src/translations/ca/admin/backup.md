---
title: "Còpies de seguretat i restauració"
description: "Feu una còpia d'una empresa que pugueu restaurar després d'un error, d'una avaria de l'ordinador o d'un robatori. Amb quina freqüència, on guardar-la i com recuperar-la."
sourceHash: "2274e2bbb696"
---
Una còpia de seguretat és una còpia d'una empresa en un sol fitxer. Amb ella podeu recuperar la comptabilitat després d'una fallada del disc, del robatori d'un portàtil o d'un error que no podeu desfer. Sense ella ho podeu perdre tot.

A les edicions d'escriptori i de servidor, **les còpies de seguretat són responsabilitat vostra**. Res no les fa per vosaltres.

## Fer una còpia de seguretat

1. Obriu l'empresa.
2. Feu clic a `Backup` a dalt a la dreta.
3. Trieu les opcions:

| Opció | Què fa |
|---|---|
| `Timestamp` | Afegeix la data d'avui al nom del fitxer, per exemple `Northwind (2026-03-31).manager`. Marqueu-la perquè les còpies de seguretat no se sobreescriguin les unes a les altres |
| `Attachments` | Inclou els fitxers que heu adjuntat als registres. La còpia de seguretat és llavors un fitxer `.tar` que conté l'empresa i els seus annexos |

4. Deseu el fitxer.

Una còpia de seguretat conté una sola empresa. Si porteu diverses empreses, feu una còpia de cadascuna.

::: warning Els annexos van a part
El fitxer `.manager` conté totes les dades comptables: transaccions, configuració, historial i el registre dels correus enviats. **No** conté els fitxers adjunts, com ara factures escanejades. Si feu servir annexos, marqueu `Attachments`; si no, no seran a la còpia de seguretat.
:::

## On guardar les còpies de seguretat

Una còpia de seguretat al mateix disc que l'original us protegeix dels errors, però no de la pèrdua de l'ordinador. Guardeu-ne còpies en un altre lloc:

- un disc extern que desconnecteu després,
- un servei d'emmagatzematge al núvol,
- un altre ordinador.

Guardeu-ne més d'una. Si alguna cosa va anar malament fa tres setmanes i no us n'heu adonat fins avui, la còpia d'ahir té el mateix problema.

## Amb quina freqüència

La prova és senzilla: feu còpies prou sovint perquè estigueu disposats a tornar a introduir, i en sigueu capaços, tot el que s'ha registrat des de l'última còpia.

| Activitat | Feu la còpia |
|---|---|
| Ús diari | Cada dia que introduïu dades, o com a mínim cada setmana |
| Abans d'una operació per lots o d'una importació bancària | Cada vegada |
| Abans d'actualitzar Manager | Cada vegada |
| Després de tancar un mes o un any | Conserveu aquesta còpia per sempre |

Una rutina senzilla: marqueu `Timestamp` i, al final de cada jornada, feu una còpia de seguretat en una carpeta que el vostre servei d'emmagatzematge al núvol sincronitzi.

## Restaurar una còpia de seguretat

Restaurar vol dir importar la còpia de seguretat com a empresa.

1. Aneu a la pantalla `Businesses`.
2. Feu clic a `Add Business` → `Import Business`.
3. Trieu el fitxer de la còpia de seguretat: un fitxer `.manager`, o un fitxer `.tar` si inclou annexos.
4. Feu clic a `Import Business`.

La importació **no sobreescriu mai** una empresa existent. Si ja hi ha una empresa amb el mateix nom, la importada s'afegeix amb un número darrere del nom, com ara «Northwind(1)». Comproveu que és la que voleu; després elimineu l'antiga i canvieu el nom de la nova.

L'empresa importada pren el nom del fitxer. Per tant, una còpia de seguretat feta amb `Timestamp` arriba amb la data al nom, com ara «Northwind (2026-03-31)», cosa que us indica quina còpia teniu al davant. Per treure la data, canvieu el nom del fitxer abans d'importar-lo, o feu servir `Rename` després. El nom que s'imprimeix als vostres documents no en queda afectat: és `Business Name`, a `Settings` → `Business Details`.

Obriu l'empresa importada i mireu la pestanya `Summary` abans de refiar-vos-en. Després assegureu-vos que només hi ha una còpia en ús. Dues empreses amb un nom gairebé igual conviden a fer anotacions a la que no toca.

Practiqueu una restauració una vegada, abans de necessitar-la.

Una còpia de seguretat feta amb una versió més nova de Manager no es pot obrir amb una versió més antiga. Actualitzeu primer Manager.

## Desfer sense còpia de seguretat

Per a un error aïllat potser no us cal cap còpia de seguretat:

- **Editeu o esborreu** la transacció incorrecta. Els informes es corregeixen sols.
- **Històric**, a dalt a la dreta de l'empresa, mostra tots els canvis amb qui els va fer i quan, i ensenya com era un registre abans. Vegeu [Historial, actualitzacions i manteniment](/admin/history-and-updates/).
- **Una empresa eliminada** no s'esborra. Va a una paperera, des d'on la podeu restaurar.

## Eliminar una empresa

A la pantalla `Businesses`, feu clic a `Remove Business`, trieu l'empresa i confirmeu. Passa a la paperera.

Feu clic a la icona de la paperera per veure les empreses eliminades. Des d'allà podeu fer servir `Restore Business`. L'esborrament definitiu només és possible quan una empresa fa més de 30 dies que és a la paperera.

## L'edició al núvol

A l'edició al núvol, el servei conserva còpies de seguretat per vosaltres. Tot i així, podeu baixar-vos la vostra amb `Backup`, i és prudent fer-ho a cada tancament d'exercici.

## Escriptori: una còpia automàtica fora de l'ordinador

L'edició d'escriptori guarda totes les empreses en una sola carpeta de dades. Si moveu aquesta carpeta a dins d'una carpeta sincronitzada per un servei d'emmagatzematge al núvol, cada canvi es copia automàticament fora del vostre ordinador: vegeu [Moure una empresa](/admin/moving-data/). És un complement útil, no un substitut de les còpies de seguretat amb data, perquè un error també se sincronitza.
