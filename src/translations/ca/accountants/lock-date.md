---
title: "Data de bloqueig"
description: "Impediu que s'afegeixin, es modifiquin o s'eliminin transaccions d'un període tancat."
sourceHash: "39a4e0c0ca23"
---
Com que Manager calcula els informes a partir dels vostres documents, canviar un document antic canvia els informes antics. Això és útil mentre un període és obert i perillós quan ja se n'han presentat els comptes. La data de bloqueig (a Manager, «Dia de tancament») protegeix els períodes tancats.

## Definiu-la

1. Aneu a `Settings` → `Lock Date`.
2. Marqueu la casella `Lock accounting periods`.
3. Introduïu al camp `Until` l'últim dia del període que voleu protegir.
4. Feu clic a `Update`.

Mentre hi ha una data de bloqueig definida, apareix un cadenat a la part superior de l'empresa. Passeu-hi el cursor per sobre per veure la data. Feu-hi clic per anar directament al formulari `Lock Date`.

## Què bloqueja

Les transaccions amb data **igual o anterior** a la data de bloqueig no es poden:

- crear,
- eliminar, ni
- modificar de cap manera que canviï els comptes.

En una transacció bloquejada encara podeu corregir coses que no afecten les xifres, com ara una descripció.

També bloqueja:

- els tipus de canvi i els costos unitaris d'inventari amb data dins del període bloquejat,
- l'acció `Batch Delete` sobre transaccions bloquejades,
- les línies d'extractes bancaris importats amb data igual o anterior a la data de bloqueig, que s'ometen.

La funció `Inventory Cost Correction` només recalcula les dates posteriors a la data de bloqueig.

## Quan moure-la

| Quan | Poseu la data de bloqueig a |
|---|---|
| Heu presentat una declaració d'impostos d'un període | L'últim dia d'aquell període |
| El vostre comptable ha acabat els comptes de l'exercici | La data de tancament de l'exercici |
| Heu acabat i comprovat un mes | L'últim dia d'aquell mes, si voleu un control mes a mes |

## Canviar un període bloquejat

Si heu de corregir alguna cosa en un període bloquejat:

1. Aneu a `Settings` → `Lock Date` i feu recular la data, o desmarqueu la casella.
2. Feu el canvi.
3. Torneu a definir la data de bloqueig.

Mentre el bloqueig està desactivat, el cadenat es mostra obert, per recordar-vos que l'heu de tornar a activar.

La data de bloqueig és una protecció contra accidents, no una barrera de seguretat: qualsevol persona que pugui obrir l'opció `Lock Date` la pot canviar. A les edicions de servidor i al núvol, doneu aquest permís només a les persones que l'han de tenir. Vegeu [Usuaris i permisos](/admin/users-and-permissions/).

::: warning Penseu-vos-ho abans de desbloquejar
Si les xifres del període ja s'han enviat a l'administració tributària, a un banc o als accionistes, un canvi vol dir que la comptabilitat ja no coincideix amb el que es va presentar. Sovint és millor fer la correcció en el període actual i anotar-ne el motiu.
:::
