---
title: "Copias de seguridade e restauración"
description: "Fai unha copia dunha empresa que poidas restaurar despois dun erro, dunha avaría do ordenador ou dun roubo. Con que frecuencia, onde gardala e como recuperala."
sourceHash: "2274e2bbb696"
---
Unha copia de seguridade é unha copia dunha empresa nun único ficheiro. Con ela podes recuperar a túa contabilidade despois dun fallo do disco, do roubo dun portátil ou dun erro que non se pode desfacer. Sen ela podes perdelo todo.

Nas edicións de escritorio e de servidor, **as copias de seguridade son responsabilidade túa**. Nada as fai por ti.

## Facer unha copia de seguridade

1. Abre a empresa.
2. Fai clic en `Backup`, arriba á dereita.
3. Escolle as opcións:

| Opción | Que fai |
|---|---|
| `Timestamp` | Engade a data de hoxe ao nome do ficheiro, por exemplo `Northwind (2026-03-31).manager`. Márcaa, para que as copias non se sobrescriban unhas ás outras |
| `Attachments` | Inclúe os ficheiros que anexaches aos rexistros. A copia é entón un ficheiro `.tar` que contén a empresa e os seus anexos |

4. Garda o ficheiro.

Unha copia de seguridade contén unha soa empresa. Se levas varias empresas, fai unha copia de cada unha.

::: warning Os anexos van á parte
O ficheiro `.manager` contén todos os teus datos contables: transaccións, configuracións, historial e o rexistro dos correos enviados. **Non** contén os ficheiros anexados, como as facturas de compra escaneadas. Se usas anexos, marca `Attachments`; se non, non estarán na túa copia.
:::

## Onde gardar as copias

Unha copia no mesmo disco que o orixinal protéxete dos erros, pero non de perder o ordenador. Garda copias noutro sitio:

- un disco externo que desconectes despois,
- un servizo de almacenamento na nube,
- outro ordenador.

Garda máis dunha. Se algo saíu mal hai tres semanas e non te decataches ata hoxe, a copia de onte ten o mesmo problema.

## Con que frecuencia

A proba é sinxela: fai copias coa frecuencia suficiente para que esteas disposto a volver introducir, e sexas quen de facelo, todo o rexistrado desde a última copia.

| Actividade | Facer copia |
|---|---|
| Uso diario | Cada día que introduzas datos, ou polo menos cada semana |
| Antes dunha operación en lote ou dunha importación bancaria | Sempre |
| Antes de actualizar Manager | Sempre |
| Despois de rematar un mes ou un ano | Conserva esa copia para sempre |

Unha rutina sinxela: marca `Timestamp` e fai unha copia ao final de cada xornada de traballo nun cartafol que o teu servizo de almacenamento na nube sincronice.

## Restaurar unha copia de seguridade

Restaurar significa importar a copia como unha empresa.

1. Vai á pantalla `Businesses`.
2. Fai clic en `Add Business` → `Import Business`.
3. Escolle o ficheiro da copia: un ficheiro `.manager`, ou un ficheiro `.tar` se inclúe anexos.
4. Fai clic en `Import Business`.

A importación **nunca sobrescribe** unha empresa existente. Se xa existe unha empresa co mesmo nome, a importada engádese cun número despois do nome, como «Northwind(1)». Comproba que é a que queres; despois elimina a vella e cámbialle o nome á nova.

A empresa importada recibe o nome do ficheiro. Por iso, unha copia feita con `Timestamp` chega coa data no nome, como «Northwind (2026-03-31)», o que che indica que copia tes diante. Para quitar a data, cámbialle o nome ao ficheiro antes de importalo, ou usa `Rename` despois. O nome que se imprime nos teus documentos non cambia: ese é `Business Name`, en `Settings` → `Business Details`.

Abre a empresa importada e mira `Summary` antes de fiarte dela. Despois asegúrate de que só se usa unha copia. Dúas empresas con case o mesmo nome son unha invitación a introducir datos na que non é.

Practica unha restauración unha vez, antes de que che faga falta.

Unha copia feita cunha versión máis nova de Manager non se pode abrir cunha versión máis antiga. Actualiza Manager primeiro.

## Desfacer sen copia de seguridade

Para un erro illado pode que non necesites ningunha copia:

- **Edita ou borra** a transacción incorrecta. Os informes corríxense sós.
- **O historial**, arriba á dereita na empresa, enumera todos os cambios, con quen os fixo e cando, e mostra como era un rexistro antes. Consulta [Historial, actualizacións e mantemento](/admin/history-and-updates/).
- **Unha empresa eliminada** non se borra. Vai a unha papeleira, desde a que podes restaurala.

## Eliminar unha empresa

Na pantalla `Businesses`, fai clic en `Remove Business`, escolle a empresa e confirma. Pasa á papeleira.

Fai clic na icona da papeleira para ver as empresas eliminadas. Desde alí podes usar `Restore Business`. O borrado definitivo só é posible cando unha empresa leva máis de 30 días na papeleira.

## A edición na nube

Na edición na nube o servizo garda as copias de seguridade por ti. Aínda así, podes descargar a túa propia con `Backup`, e é prudente facelo en cada peche de exercicio.

## Escritorio: unha copia automática fóra do ordenador

A edición de escritorio garda todas as empresas nun único cartafol de datos. Se moves ese cartafol a dentro dun cartafol sincronizado por un servizo de almacenamento na nube, cada cambio cópiase automaticamente fóra do teu ordenador: consulta [Mover unha empresa](/admin/moving-data/). É un complemento útil, non un substituto das copias con data, porque un erro tamén se sincroniza.
