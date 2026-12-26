---
title: "Usuarios e permisos"
description: "Nas edicións de servidor e na nube, dálle a cada persoa o seu propio inicio de sesión e decide que pode ver e facer."
sourceHash: "51271923cc98"
---
A edición de escritorio ten un só usuario, que pode facelo todo, e non ten inicio de sesión. Alí, a pestana `Users` só che indica que o acceso multiusuario require a edición de servidor ou a edición na nube.

Nas **edicións de servidor e na nube**, cada persoa ten o seu propio nome de usuario e contrasinal, e ti decides que pode ver cada unha.

## Dous roles

| Rol | Pode |
|---|---|
| `Administrator` | Ver todas as empresas. Engadir e eliminar empresas. Engadir, modificar e eliminar usuarios |
| `Restricted user` | Ver só as empresas que lle asignes e, dentro de cada unha, só o que lle permitas |

Mantén baixo o número de administradores.

O usuario co nome de usuario «administrator» vén incorporado. Existe sempre e sempre é administrador. Os demais administradores, que engades ti, teñen os mesmos poderes.

::: warning Os administradores ven todas as empresas
Se levas a contabilidade de varios clientes sen relación entre si nun mesmo servidor ou nunha mesma conta na nube, non fagas administrador o persoal dun cliente: vería os teus outros clientes. Fai que a persoa responsable dunha empresa sexa `Restricted user`, asígnalle só esa empresa e dálle `Full access` a ela.
:::

## Engadir un usuario

1. Fai clic en `Users` na barra superior.
2. Fai clic en `New User`.

| Campo | Que introducir |
|---|---|
| `Name` | O nome da persoa |
| `Email address` | Necesario para restablecer o contrasinal por correo electrónico |
| `Username` | O que escribe para iniciar a sesión. Gárdase en minúsculas |
| `Password` | O seu primeiro contrasinal. Pode cambialo |
| `Role` | `Administrator` ou `Restricted user` |
| `Businesses` | Para un usuario restrinxido: que empresas pode abrir |
| `Enforce multi-factor authentication` | Esixe un código dunha aplicación de autenticación ao iniciar a sesión |

3. Fai clic en `Create`.

Un usuario restrinxido ao que se lle asignou unha empresa pode abrila, pero non ve nada dentro ata que establezas os seus permisos.

Un usuario non ten por que ser unha soa persoa. Un equipo que comparte tarefas pode compartir un inicio de sesión, pero entón `History` non che pode dicir cal deles fixo un cambio.

## Establecer os permisos

Na pantalla `Users`, fai clic nunha empresa debaixo do nome do usuario. Ou, dentro da empresa, vai a `Settings` → `User Permissions`.

Escolle o `Access type`:

| Tipo de acceso | Dá |
|---|---|
| `Full access` | Todo o que hai nesa empresa, incluídos `Backup`, `History`, `Rename` e `Customize` |
| `Custom access` | Só o que marques |

Con `Custom access` marcas **pestanas** concretas, **informes** concretos e **configuracións** concretas. Para cada pestana escolles un nivel:

| Nivel | O usuario pode |
|---|---|
| `View` | Mirar |
| `View, Create` | Mirar e engadir |
| `View, Create, Update` | Mirar, engadir e modificar |
| `View, Create, Update, Delete` | Todo nesa pestana |

Se dás acceso a `Bank and Cash Accounts`, tamén podes limitar o usuario a determinadas contas.

### Quen pode establecer os permisos

Os administradores, e calquera usuario restrinxido con `Full access` á empresa. Un usuario así xestiona a empresa por completo, incluídos os permisos dos seus outros usuarios, en `Settings` → `User Permissions`: fai clic en `New User Permissions` e escribe exactamente o `Username` da persoa. O que non pode facer é crear usuarios nin asignarlles empresas. Iso só o pode facer un administrador.

Os permisos gárdanse dentro da empresa, asociados ao nome de usuario. Podes preparalos antes de que ao usuario se lle asigne a empresa. Teñen efecto cando un administrador lla asigna.

Un usuario con `Custom access` non pode abrir `User Permissions`. Se un usuario con acceso completo cambia o seu propio acceso a `Custom access`, non pode volver cambialo. Ten que facelo un administrador.

### Exemplos

| Persoa | Permisos |
|---|---|
| Un auxiliar de vendas que emite facturas | `Customers`: Ver, Crear, Actualizar. `Sales Invoices` e `Sales Quotes` (os orzamentos de venda): Ver, Crear, Actualizar. Nada máis |
| Un traballador do almacén | `Inventory Items`: Ver. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Ver, Crear |
| Un xefe de produción | `Inventory Items`: Ver. `Production Orders`: Ver, Crear |
| Un xestor de cobramentos que reclama os pagamentos | `Customers` e `Sales Invoices`: Ver. `Receipts`: Ver, Crear. `Credit Notes` e `Late Payment Fees`: Ver, Crear, Actualizar. O informe de antigüidade das contas a cobrar («Recebíveis antigos» en Manager). Sen `Summary` |
| Alguén que leva os expedientes do persoal | Só `Employees` |
| Un auxiliar contable | A maioría das pestanas con Ver, Crear, Actualizar, Borrar. Os informes. Sen `Settings` → `Lock Date` |
| O teu contable | `Full access` |
| Un propietario que só quere mirar | `Summary` e os informes: Ver |

`View, Create` sen `Update` é axeitado para os rexistros que non deberían alterarse unha vez introducidos, como os recibos: a persoa pode engadir un, pero ten que pedirlle a outra que o corrixa. As pestanas sensibles, como `Capital Accounts` e `Payslips`, pódenselles deixar aos propietarios.

Unha persoa que non ten acceso a unha pestana non ve a pestana. Unha persoa sen acceso a `Summary` nin aos informes non pode ver o teu beneficio.

## Comprobar o que ve un usuario

Na pantalla `Users`, `Impersonate` inicia a sesión como ese usuario, para que vexas exactamente o que ve el. Pecha a sesión para volver á túa propia conta.

## Iniciar a sesión

Os usuarios van ao enderezo do teu servidor ou da túa conta na nube, introducen o seu nome de usuario, fan clic en `Next`, despois introducen o seu contrasinal e fan clic en `Login`.

### Autenticación de múltiples factores

Con `Enforce multi-factor authentication` marcado, ao usuario móstraselle un código QR no seu seguinte inicio de sesión. Escanéao cunha aplicación de autenticación no seu teléfono. Desde ese momento, para iniciar a sesión tamén fai falta o código de seis díxitos da aplicación.

Actívaa polo menos para os administradores.

### Contrasinais

- Os usuarios cambian o seu propio contrasinal facendo clic no seu nome na barra superior.
- Un administrador pode poñerlle un contrasinal novo a calquera na pantalla `Users`.
- Na edición de servidor, aparece unha ligazón `Forgot password?` na pantalla de inicio de sesión se o servidor se configurou para enviar correo electrónico. Consulta [Edición de servidor](/admin/server-edition/).

## Cando alguén marcha

Borra o seu usuario na pantalla `Users`, ou cámbialle o contrasinal. O que introduciu queda, e `History` segue mostrando o seu nome ao lado.

## Quen fixo que

`History`, arriba á dereita en cada empresa, rexistra cada creación, modificación e borrado, co nome do usuario e a hora. Consulta [Historial, actualizacións e mantemento](/admin/history-and-updates/).

## O teu logotipo na pantalla de inicio de sesión

Na pantalla `Users`, o botón da imaxe que hai ao lado de `New User` permíteche subir un logotipo que se mostra na páxina de inicio de sesión. O ficheiro ten que ser un PNG de menos de 1 MB.

Hai un único logotipo de inicio de sesión para toda a instalación. Veno todos os usuarios de todas as empresas, de xeito que unha asesoría contable que aloxa os seus clientes pode mostrar alí o seu propio logotipo. Non ten nada que ver co logotipo que se imprime nos documentos dunha empresa, que se establece en `Settings` → `Business Details`.

## Clientes que consultan as súas propias facturas

Iso é outra función: un portal do cliente. Consulta [Clientes](/sales/customers/).
