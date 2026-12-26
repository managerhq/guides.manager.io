---
title: "Historial, actualizacións e mantemento"
navTitle: "Historial e actualizacións"
description: "Mira quen cambiou que e cando, mantén Manager ao día e entende os números de versión."
sourceHash: "0a3f02673854"
---
## Historial

Manager rexistra todos os cambios que se fan nunha empresa: cada rexistro creado, modificado ou borrado.

Abre a empresa e fai clic en `History`, arriba á dereita. Necesitas acceso completo á empresa.

| Columna | Mostra |
|---|---|
| `Timestamp` | Cando |
| `User` | Quen. Na edición de escritorio hai un só usuario |
| `Description` | Que rexistro |
| `Action` | Creado, actualizado ou borrado |

Filtra por usuario, por tipo de rexistro ou por acción. Fai clic en `View` nunha fila para ver os valores do rexistro antes e despois, cos valores antigos riscados.

Para ver o historial dun só rexistro, abre o rexistro con `View` e fai clic no pequeno botón `History` da parte inferior da pantalla. Responde á pregunta «cando se creou esta factura e quen a cambiou desde entón?» sen ter que buscar.

Enviar un correo electrónico non é un cambio na túa contabilidade, así que non aparece en `History`. Os correos enviados teñen a súa propia lista: mira máis abaixo.

Usos:

- **Algo cambiou e non sabes por que.** Busca o rexistro en `History` e mira quen o cambiou e como era antes.
- **Algo foi borrado.** `History` mostra o que contiña, para que poidas introducilo de novo.
- **Hai que reverter un cambio.** O botón `Undo`, na parte inferior dunha páxina do historial, devolve os cambios que alí se mostran aos seus valores anteriores. Se unha acción cambiou varios rexistros, revértense xuntos. Unha reversión non se pode desfacer á súa vez, así que le primeiro o que enumera a páxina.
- **Revisión.** Un propietario ou un contable pode repasar o que se introduciu desde a última vez que mirou.

::: warning Antes de desfacer
- `Undo` non se limita ao último cambio. Podes desfacer calquera entrada da lista, en calquera orde.
- Só funciona se o rexistro segue tal como o deixou ese cambio. Se o rexistro se volveu cambiar desde entón, non pasa nada: desfai primeiro o cambio posterior, ou edita o rexistro á man.
- Unha entrada que desfás desaparece de `History`.
- Os rexistros fan referencia uns a outros. Desfacer a creación dun activo fixo, por exemplo, afecta á factura de compra coa que se adquiriu. Cando outros rexistros dependen do que vas reverter, fai antes unha [copia de seguridade](/admin/backup/).
:::

O historial forma parte do ficheiro da empresa, así que viaxa coas copias de seguridade.

## Correos e anexos

Ao lado de `History`:

- `Emails` enumera todos os correos enviados desde a empresa, co seu estado.
- `Attachments` enumera todos os ficheiros anexados a calquera rexistro, en canto hai polo menos un.

## Actualizar Manager

Manager mellórase continuamente e saen versións novas con frecuencia. Non as necesitas todas. Actualiza cando unha versión traia algo que che interese, ou cada un ou dous meses para estar ao día.

### Números de versión

Un número de versión é unha data e un número de compilación: `26.5.15.3605` é a versión publicada o 15 de maio de 2026. A lista de versións, co que cambiou en cada unha, está en [www.manager.io/releases](https://www.manager.io/releases/).

A versión que estás usando móstrase en gris na parte inferior de todas as pantallas. Na edición de escritorio tamén está en `Help` → `About`. Indícaa cando pidas axuda.

### Edición de escritorio

1. Fai unha [copia de seguridade](/admin/backup/) de cada empresa.
2. Descarga a versión actual desde [www.manager.io/download](https://www.manager.io/download/).
3. Instálaa por riba da antiga. Non desinstales nada antes. En macOS, arrastra o novo Manager a Aplicacións e deixa que substitúa a copia antiga.

A instalación non toca os teus datos. Cada empresa ponse ao día automaticamente a primeira vez que a abres.

### Edición de servidor

Consulta [Edición de servidor](/admin/server-edition/).

### Edición na nube

Usa sempre a última versión. Non hai nada que facer.

::: warning Non se pode volver atrás
Unha vez que unha versión máis nova abriu unha empresa, unha versión máis antiga xa non a abrirá. Isto importa cando interveñen dous ordenadores: se o teu contable actualiza e che devolve a túa empresa, ti tamén tes que actualizar antes de poder importala. A edición na nube está sempre na última versión, así que actualiza a túa edición de escritorio antes de importar unha copia de seguridade sacada da nube.

Se algunha vez tes que volver a unha versión máis antiga, o único xeito é restaurar unha copia de seguridade feita antes da actualización.
:::

## Idioma e aparencia

- O selector de idioma da barra superior cambia o idioma das pantallas de Manager para ti. Non cambia os teus datos nin o que se imprime coas túas propias palabras. Manager está dispoñible nuns setenta idiomas.
- O interruptor do modo escuro está ao seu lado.

### Que traduce e que non traduce un cambio de idioma

Manager traduce as súas propias palabras: os nomes das pestanas, as etiquetas dos campos, os botóns, os títulos dos informes e os nomes das contas integradas. Non traduce nada do que ti escribiches: as contas e os grupos que creaches, os nomes dos artigos, as descricións, os nomes dos campos personalizados, os pés de páxina.

As etiquetas integradas dos documentos impresos seguen o idioma no que esteas traballando nese momento. Para emitir unha factura en francés para un cliente, cambia a francés, abre a factura e imprímea ou envíaa por correo, e despois volve ao teu idioma.

Se traballas en dous idiomas:

- Ponlles nome ás túas propias contas nos dous, por exemplo «Donaciones | Donations». As contas integradas tradúcense soas.
- Escribe as descricións, as condicións de pagamento e os pés de páxina no idioma da persoa que vai ler o documento.
- Cambia dun idioma ao outro e mira os teus documentos en cada un antes de enviar ningún.

Con árabe, dhivehi, hebreo, kurdo, paxto, persa ou urdú, toda a pantalla, e tamén os teus documentos, van de dereita a esquerda.

## Recuperar espazo no disco

Na pantalla `Businesses`, cada empresa mostra o tamaño do seu ficheiro. Fai clic no tamaño para chegar a `Vacuum`, que reconstrúe o ficheiro e libera o espazo que deixaron os rexistros borrados. Poucas veces fai falta.

## Data de bloqueo

Para impedir que se modifiquen os períodos xa pechados, consulta [Data de bloqueo](/accountants/lock-date/).
