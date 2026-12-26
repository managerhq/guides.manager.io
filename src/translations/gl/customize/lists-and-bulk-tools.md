---
title: "Listas e ferramentas en lote"
description: "Escolle columnas, define valores predeterminados para os rexistros novos, exporta a unha folla de cálculo e crea, cambia ou elimina moitos rexistros á vez."
sourceHash: "38eaa623057d"
---
Catro botóns pequenos na parte inferior dereita de cada lista fan moito traballo: `Edit columns`, `Form Defaults`, `Batch Operations` e `Copy to clipboard`.

## Editar columnas

Cada lista pode amosar moitas máis columnas das que amosa ao principio.

1. Fai clic en `Edit columns`.
2. Marca as columnas que queiras amosar. Arrástraas para cambiar a súa orde.
3. Fai clic en `Update`.

Os campos personalizados ofrécense como columnas. Tamén unha columna `Timestamp`, que amosa cando se cambiou cada rexistro por última vez.

A elección gárdase para esa pestana.

## Buscar

A caixa `Search` oculta as filas que non conteñen o que escribes. Busca no texto de todas as columnas que se amosan: nomes, referencias, descricións, importes. Unha liña debaixo da lista dille cantas filas están ocultas, cunha ligazón para borrar a busca.

Como busca as coincidencias:

- Escribe varias palabras para acoutar o resultado. Unha fila ten que contelas todas, en calquera orde: «bob ware» e «ware bob» atopan os dous «Bob's Hardware».
- Abonda con partes de palabras, e as maiúsculas e minúsculas non importan.
- Os números e as datas compáranse como texto. «55» atopa a factura 55, e tamén un saldo de 1,550.00.
- As comiñas non teñen ningún significado especial. Non as poñas.
- Búscase en toda a lista, non só na páxina na que estás.
- Só se busca nas columnas que se amosan. Para buscar por outra cousa, engade antes a súa columna con `Edit columns`.
- Os totais das columnas, ao pé, pasan a ser o total das filas atopadas.

::: example
Un cliente pregunta por algo que comprou a comezos de 2015. En `Sales Invoices`, busca o seu nome e «2015» xuntos para ver só esas facturas.
:::

## Ordenar

Fai clic na cabeceira dunha columna para ordenar a lista por esa columna. Fai clic outra vez para inverter a orde.

A ordenación e a busca funcionan xuntas: ordena primeiro e busca despois, ou ao revés, e as dúas seguen en vigor. `Copy to clipboard` e as operacións en lote usan a lista tal como a acoutaches.

## Percorrer os rexistros

Cando abres un rexistro con `View` desde unha lista, unhas frechas na parte superior dereita da pantalla de visualización lévante ao primeiro rexistro desa lista, ao anterior, ao seguinte e ao último, sen volver a ela. Entre as frechas ves onde estás, por exemplo 5 / 51.

As frechas seguen a lista tal como estaba cando a deixaches, coa túa busca e a túa orde incluídas. Busca un cliente en `Sales Invoices`, abre a primeira factura e percorre só as facturas dese cliente.

Para filtros máis precisos, usa unha [consulta avanzada](/reports/custom-reports/).

## Valores predeterminados do formulario

`Form Defaults` define con que empeza un rexistro novo nesa pestana. Fai clic nel, cubre o formulario tal como debe quedar un rexistro novo e fai clic en `Update`. `Reset` borra os valores predeterminados.

Os valores predeterminados máis útiles:

| Pestana | Valor predeterminado |
|---|---|
| `Sales Invoices` | `Automatic reference` marcada; o teu prazo habitual en `Due date`; un pé de páxina cos datos de pagamento; `Also acts as delivery note` se non usas notas de entrega |
| `Purchase Invoices` | `Also acts as goods receipt` se non usas recibos de mercadorías |
| `Sales Quotes` (orzamentos de venda) | `Automatic reference`; os días de `Valid for` |
| `Receipts`, `Payments` | A túa conta bancaria principal |
| Calquera documento | Un `Custom theme`; valores para os campos personalizados |

Os valores predeterminados só afectan aos rexistros novos. Para cambiar os que xa existen, usa `Batch Update`.

Cousas que convén saber:

- `Form Defaults` está nas listas de rexistros igual que nas de documentos: `Customers`, `Suppliers`, `Inventory Items`, etc.
- Unha data non pode ser un valor predeterminado. Os rexistros novos empezan coa data de hoxe.
- `Clone` e `Copy to` trasladan o contido do documento orixinal, que ocupa entón o lugar dos valores predeterminados.

### Números de referencia

O campo `Reference` dun documento admite calquera texto: o teu propio número, un número de cheque, o número de factura do provedor. Se en vez diso marcas `Automatic reference`, Manager pon o número cando fas clic en `Create`.

O número automático é o seguinte ao número máis alto xa usado nesa clase de documento. Para atopar o máis alto, Manager só mira os díxitos de cada referencia existente e non ten en conta as letras nin os signos de puntuación.

::: warning Os prefixos e os números automáticos non combinan
Se a túa última factura se escribiu como «INV2018-45», Manager interprétaa como 201845, e o seguinte número automático é 201846. Usa números simples en toda clase de documento que numeres automaticamente.
:::

Cada clase de documento ten a súa propia serie. Podes numerar automaticamente as facturas de venda e seguir escribindo os números dos provedores nas facturas de compra.

Para empezar unha serie nun número concreto, escribe ese número no primeiro documento e marca `Automatic reference` a partir do segundo.

## Copiar ao portapapeis

`Copy to clipboard` copia a lista tal como se amosa, coas túas columnas, a túa busca e a túa ordenación, para que a poidas pegar nunha folla de cálculo. Así é como se exporta desde Manager. Funciona en todas as listas e en todos os informes.

## Operacións en lote

A lista despregable `Batch Operations` ofrece:

| Operación | Que fai |
|---|---|
| `Batch Create` | Crea moitos rexistros a partir de filas dunha folla de cálculo |
| `Batch Update` | Cambia moitos rexistros existentes a partir de filas dunha folla de cálculo |
| `Batch Recode` | Cambia un campo ao mesmo valor en moitos rexistros. Para pasar liñas de recibos e pagamentos a outra conta, consulta `Find & recode` en [Recibos e pagamentos](/banking/receipts-and-payments/) |
| `Batch Delete` | Elimina os rexistros que marques |
| `Batch View` | Amosa moitos documentos nunha soa páxina, para imprimilos |

::: warning Fai antes unha copia de seguridade
As operacións en lote cambian moitas cousas dunha vez e non hai un único «desfacer». Fai unha [copia de seguridade](/admin/backup/) antes dun lote grande.
:::

### Crear en lote

Úsao para importar clientes, provedores, artigos de inventario, facturas de apertura ou calquera outra cousa que teñas nunha folla de cálculo.

1. Na pestana, escolle `Batch Operations` → `Batch Create`.
2. Fai clic en `Copy to clipboard`. Isto copia as **cabeceiras de columna** que espera Manager.
3. Pégaas nunha folla de cálculo. Obtés unha cabeceira por campo.
4. Cubre unha fila por rexistro. Deixa baleiras as columnas que non precises.
5. Selecciona as cabeceiras e as túas filas, cópiaas e pégaas na caixa de Manager.
6. Fai clic en `Next`. Manager amosa o que entendeu.
7. Revísao e despois fai clic en `Batch Create`.

Consellos:

- Cando unha columna se refire a outro rexistro, como o cliente dunha factura, podes escribir o **nome ou o código** do rexistro.
- Non sabes ben que espera unha columna? Crea un rexistro á man con todo cuberto, despois abre `Batch Update` e cópiao. Esa fila é o teu modelo.
- Mantén a fila de cabeceiras exactamente como cha deu Manager.
- Proba primeiro con tres filas.
- As datas e os números deben ir no formato definido en `Settings` → `Date & Number Format`.

### Actualizar en lote

A mesma viaxe de ida e volta, pero partindo de datos existentes.

1. Escolle `Batch Update`. Se só queres algúns rexistros, acouta antes a lista con `Search` ou cunha consulta avanzada.
2. `Copy to clipboard` copia os rexistros con todos os seus campos, incluída unha columna de clave que identifica cada rexistro.
3. Pégaos nunha folla de cálculo e cambia o que precises. **Non cambies nin elimines a columna de clave**, e mantén todas as demais columnas, mesmo as que non vas cambiar. Podes eliminar as filas que non queiras cambiar.
4. Copia todo de volta, `Next`, revisa, `Batch Update`.

Usos típicos: novos prezos de venda para todos os artigos; unha conta de control para moitos clientes; marcar `Also acts as delivery note` en todas as facturas pasadas.

`Batch Update` non pode engadir rexistros, porque unha fila nova non ten clave. Para iso usa `Batch Create`.

### Recodificar en lote

Pon un campo cun mesmo valor en todos os rexistros que selecciones. Uso típico: pasar transaccións dunha conta a outra cando fusionas dúas contas.

### Eliminar en lote

Marca os rexistros e confirma. Non se poden eliminar os rexistros protexidos pola [data de bloqueo](/accountants/lock-date/) nin os rexistros dos que dependen outros rexistros.

Usos típicos: quitar un extracto bancario que se importou dúas veces ou na conta equivocada, e limpar os rexistros de mostra. Usa antes `Search` para que só aparezan as filas que queres eliminar.

### Vista en lote

Amosa os documentos seleccionados un tras outro nunha soa páxina. Imprime a páxina para imprimilos todos: as facturas dun mes, as nóminas dun período de pagamento, as notas de entrega do día. Para obter un único PDF con todo, imprime e escolle a impresora «Gardar como PDF» do teu ordenador.

::: example
Un cliente deixou de pagar. En `Sales Invoices`, busca o seu nome, escolle `Batch View`, marca as facturas vencidas e imprime un xogo de copias para envialo co teu recordatorio.
:::

## Clonar e copiar a

Na pantalla de visualización dun documento:

- `Clone` empeza un documento novo da mesma clase co mesmo contido.
- `Copy to` empeza a partir del un documento doutra clase: de orzamento a pedido, de pedido a factura, de factura a nota de crédito, de factura a recibo, de calquera documento a transacción recorrente.

Ningún dos dous garda nada ata que fas clic en `Create`, así que antes podes cambiar o documento novo.

Un clon copia todo menos a referencia. A referencia empeza baleira, ou como `Automatic reference` se ese é o valor predeterminado do teu formulario, de modo que un clon nunca repite o número do orixinal. Comproba a data antes de gardar.

`Copy to` só amosa as clases de documento que teñen a pestana activada. Cando se copian artigos dun documento de venda a un de compra, ou ao revés, comproba os prezos e as contas no documento novo.

Os informes tamén teñen `Clone`. Copia a configuración do informe, non as súas cifras: clona o informe do período anterior e cambia as datas.

## Operacións aritméticas nos campos numéricos

Os campos numéricos dos formularios, como `Qty` (unidades), `Unit price` e `Amount` (importe; Manager chámalles «Cantidade» ás dúas), aceptan un cálculo no lugar dun número. Escribe `3*12.5`, `1200/12` ou `(40+25)*2` e Manager usa o resultado. Usa `+`, `-`, `*`, `/` e parénteses, sen signo igual.

Os totais do formulario actualízanse mentres escribes. Se o cálculo non está completo ou non é válido, o campo márcase como erro ata que o corrixes. Só se garda o resultado: cando máis adiante editas o rexistro ves o número, non o cálculo.

## Anexos

Na pantalla de visualización dun documento, e na de rexistros como clientes, provedores e artigos de inventario, podes anexar ficheiros: unha factura escaneada, un contrato asinado, a foto dun recibo.

- Para engadir un, fai clic en `New Attachment` na parte inferior da pantalla de visualización e escolle o ficheiro, ou arrastra o ficheiro a esa zona.
- Fai clic no nome dun anexo para abrilo. Quitalo do rexistro non afecta ao ficheiro orixinal do teu ordenador.
- `Attachments`, na parte superior dereita da empresa, amosa todos os ficheiros anexados co rexistro ao que pertence cada un. Usa alí `Edit` para cambiarlle o nome a un.
- Cando envías un documento [por correo electrónico](/customize/email/), podes enviar con el os seus anexos.

Os ficheiros anexados gárdanse á parte do resto dos datos da túa empresa. Marca `Attachments` cando fagas unha [copia de seguridade](/admin/backup/), ou quedarán fóra.

## Cartafoles

Algúns ficheiros non pertencen a ningunha transacción concreta: a declaración fiscal do ano, un contrato de arrendamento, unha póliza de seguro. Un cartafol é un lugar onde anexalos.

Activa a pestana `Folders` con `Customize`, fai clic en `New Folder` e ponlle unha `Description`, como «Documentos fiscais de 2025». Despois abre o cartafol con `View` e anexa ficheiros como en calquera outro rexistro.

Un cartafol non ten ningún efecto nas túas contas. Para rexistrar máis datos de cada cartafol, engade un [campo personalizado](/customize/custom-fields/) situado nos cartafoles e amósao como columna.
