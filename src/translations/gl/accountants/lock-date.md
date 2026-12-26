---
title: "Data de bloqueo"
description: "Impide que se engadan, cambien ou eliminen transaccións dun período xa rematado."
sourceHash: "39a4e0c0ca23"
---
Como Manager calcula os informes a partir dos teus documentos, cambiar un documento antigo cambia os informes antigos. Iso é útil mentres un período está aberto e perigoso cando xa se informou del. A data de bloqueo protexe os períodos rematados.

## Fixala

1. Vai a `Settings` → `Lock Date`.
2. Marca `Lock accounting periods`.
3. Introduce en `Until` o último día do período que queres protexer.
4. Fai clic en `Update`.

Mentres hai unha data de bloqueo fixada, aparece un cadeado na parte superior da empresa. Pasa o punteiro por riba para ver a data. Fai clic nel para ir directamente ao formulario `Lock Date`.

## Que bloquea

As transaccións con data **igual ou anterior** á data de bloqueo non se poden:

- crear,
- eliminar, nin
- editar dun modo que cambie as contas.

Nunha transacción bloqueada aínda podes corrixir cousas que non afectan ás cifras, como unha descrición.

Tamén bloquea:

- os tipos de cambio e os custos unitarios do inventario con data dentro do período bloqueado,
- o uso de `Batch Delete` con transaccións bloqueadas,
- as liñas de extractos bancarios importados con data igual ou anterior á data de bloqueo, que se omiten.

`Inventory Cost Correction` só recalcula as datas posteriores á data de bloqueo.

## Cando movela

| Cando | Fixa a data de bloqueo en |
|---|---|
| Presentaches unha declaración de impostos dun período | O último día dese período |
| O teu contable rematou as contas do ano | A data de peche do exercicio |
| Remataches e comprobaches un mes | O último día dese mes, se queres un control mes a mes |

## Cambiar un período bloqueado

Se tes que corrixir algo nun período bloqueado:

1. Vai a `Settings` → `Lock Date` e move a data cara atrás, ou desmarca a opción.
2. Fai o cambio.
3. Fixa de novo a data de bloqueo.

Mentres o bloqueo está desactivado, o cadeado móstrase aberto, como recordatorio de que hai que volver activalo.

A data de bloqueo é unha protección contra accidentes, non unha barreira de seguridade: calquera que poida abrir a configuración `Lock Date` pode cambiala. Nas edicións de servidor e na nube, dálles ese permiso só ás persoas que deban telo. Consulta [Usuarios e permisos](/admin/users-and-permissions/).

::: warning Pensa antes de desbloquear
Se as cifras do período xa se lles enviaron a unha administración tributaria, a un banco ou aos accionistas, un cambio significa que a contabilidade xa non coincide co que se informou. Moitas veces é mellor facer a corrección no período actual e anotar o motivo.
:::
