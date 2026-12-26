---
title: "Mover unha empresa, e onde están os teus datos"
navTitle: "Mover unha empresa"
description: "Onde garda Manager os teus datos, como mover unha empresa a outro ordenador ou a outra edición e como compartila co teu contable."
sourceHash: "5a6219c20207"
---
## Onde están os teus datos

Cada empresa é un ficheiro coa extensión `.manager`, que leva o nome da empresa. Todas as edicións usan o mesmo formato.

Nas edicións de escritorio e de servidor os ficheiros están nun **cartafol de datos**. De forma predeterminada é un cartafol chamado `Manager.io` dentro do teu cartafol Documentos.

| Dentro do cartafol de datos | Contén |
|---|---|
| ``Businesses`` | Un ficheiro `.manager` por empresa |
| ``Blobs``, ``Packs`` | O contido dos anexos |
| ``Trash`` | As empresas que eliminaches |
| ``Users`` | As contas de usuario (edición de servidor) |

A pantalla `Businesses` enumera os ficheiros `.manager` que atopa no cartafol ``Businesses`` cada vez que se abre. No programa en si non se garda nada da túa contabilidade.

As instalacións de versións anteriores poden ter os datos no cartafol de datos de aplicacións do teu sistema. Manager segue usando ese cartafol se atopa nel as túas empresas.

### Cambiar o cartafol de datos (escritorio)

Usa o menú: `File` → `Change Data Folder...`. Escolle o cartafol e reinicia Manager. `File` → `Reset Data Folder` volve ao cartafol predeterminado.

Cambiar o cartafol non move os teus ficheiros. Copia ti mesmo o contido do cartafol antigo ao novo, con Manager pechado.

Motivos para cambialo: poñer os teus datos noutra unidade, ou dentro dun cartafol sincronizado por un servizo de almacenamento na nube.

::: warning Un só ordenador de cada vez
Sincronizar o cartafol de datos dáche unha copia noutro lugar. Non converte Manager nun programa multiusuario. Nunca abras a mesma empresa en dous ordenadores á vez: acabarás con copias en conflito. Para que varias persoas traballen ao mesmo tempo, usa a edición de servidor ou a edición na nube.
:::

## Mover unha empresa a outro ordenador

1. No ordenador antigo: abre a empresa, fai clic en `Backup`, marca `Attachments` se os usas e garda o ficheiro.
2. Leva o ficheiro ao ordenador novo.
3. No ordenador novo: instala Manager, despois vai a `Add Business` → `Import Business` e escolle o ficheiro.

Funciona entre Windows, macOS e Linux.

O Manager do ordenador novo ten que ser da mesma versión ou dunha máis nova. Se tes dúbidas, instala alí primeiro a última versión.

## Mover entre edicións

Os mesmos dous pasos moven unha empresa entre as edicións de escritorio, de servidor e na nube en calquera dirección:

1. `Backup` onde a empresa está agora.
2. `Add Business` → `Import Business` onde ten que ir.

| De → a | Notas |
|---|---|
| Escritorio → Nube ou Servidor | Despois engade usuarios para o teu equipo. Deixa de usar a copia de escritorio, ou elimínaa, para que ninguén introduza datos no sitio equivocado |
| Nube ou Servidor → Escritorio | As contas de usuario non forman parte do ficheiro dunha empresa, e a edición de escritorio non ten inicios de sesión |
| Servidor → Nube, ou dun servidor → a outro | As contas de usuario non viaxan: créaas de novo. Os permisos establecidos para cada nome de usuario gárdanse na empresa, así que volven aplicarse en canto se lle asigna a empresa a un usuario co mesmo nome de usuario |

## Traballar co teu contable

| Situación | Como |
|---|---|
| Os dous usades a edición de escritorio | Envíalle unha copia de seguridade. O teu contable impórtaa, traballa e devólveche unha copia de seguridade, que ti importas. **Só un dos dous pode introducir datos durante ese tempo**, porque as dúas copias non se poden combinar |
| Usas a edición na nube ou a de servidor | Engade o teu contable como usuario. Os dous traballades na mesma empresa, ao mesmo tempo se queredes |
| O teu contable só necesita mirar | Envíalle unha copia de seguridade. Impórtaa para revisala e envíache unha lista dos cambios que hai que facer |

Para atopar un contable que coñeza Manager, consulta o directorio en [www.manager.io](https://www.manager.io/accountants/).

## Copiar unha empresa

Para probar algo arriscado, ou para comezar unha empresa nova coa mesma configuración ca unha existente:

1. Fai unha copia de seguridade.
2. Impórtaa. Chega como unha segunda empresa cun número despois do nome.
3. Cámbialle o nome: ábrea e fai clic en `Rename`, ao lado do nome, na parte superior.

En `Extensions` hai tamén unha ferramenta para copiar a configuración, sen as transaccións, dunha empresa a outra.

## Cambiar o nome dunha empresa

Ábrea e fai clic en `Rename`, ao lado do seu nome. O ficheiro do disco tamén cambia de nome.

Isto só cambia o nome na lista `Businesses`. O nome que se imprime nas facturas e nos informes é `Business Name`, en `Settings` → `Business Details`, e cámbiase alí. Ningún dos dous cambios toca os teus datos contables nin as copias de seguridade que fixeches antes.

## Un ficheiro que non se abre

| Mensaxe | Significado | Que facer |
|---|---|---|
| Requírese unha versión máis nova | A última vez, o ficheiro gardouse cun Manager máis novo ca o que estás usando | Actualiza Manager |
| A base de datos está danada | O ficheiro está danado, normalmente por un problema do disco ou por unha sincronización interrompida | Restaura a túa última copia de seguridade. A mensaxe explica tamén un procedemento de recuperación para usuarios técnicos |
