---
title: "Edición de servidor"
description: "Ejecuta Manager en tu propio ordenador para que todo tu equipo pueda usarlo desde el navegador. Instalación, opciones y mantenimiento."
sourceHash: "6dc7d03bb100"
---
La edición de servidor es Manager en forma de sitio web privado en un ordenador que tú controlas. Todos los miembros de tu equipo lo abren en un navegador web y trabajan en las mismas empresas al mismo tiempo.

Si prefieres no encargarte tú de un servidor, la [edición en la nube](https://www.manager.cloud) es lo mismo, pero alojado por nosotros.

## Qué necesitas

- Un ordenador que permanezca encendido mientras la gente necesite acceder: Windows, macOS o Linux.
- Un navegador web en el dispositivo de cada persona.

No hace falta ninguna base de datos ni ningún otro programa.

## Instalar e iniciar

1. Descarga la edición de servidor para tu sistema desde [www.manager.io](https://www.manager.io/server-edition/) y descomprímela.
2. Iníciala:
   - Windows: haz doble clic en `ManagerServer.exe`.
   - macOS o Linux: ejecuta `./ManagerServer` en un terminal.
3. Una ventana indica que el servidor está en marcha. Déjala abierta. Si la cierras, el servidor se detiene.
4. En el mismo ordenador, abre un navegador y ve a `http://localhost:5000`.

La primera vez, el nombre de usuario `administrator` aparece ya rellenado y tú eliges su contraseña.

## Permitir que otros se conecten

Las demás personas de tu red abren `http://` seguido del nombre o la dirección del ordenador servidor y de `:5000`, por ejemplo `http://office-pc:5000`.

- Permite las conexiones entrantes a ese puerto en el cortafuegos del ordenador servidor.
- Crea un usuario para cada persona: consulta [Usuarios y permisos](/admin/users-and-permissions/).

## Opciones

Inicia el servidor con opciones para cambiar su funcionamiento.

| Opción | Qué hace | Ejemplo |
|---|---|---|
| `--urls` | Establece la dirección y el puerto en los que escucha | `--urls http://*:8080` |
| `--path` | Establece la carpeta de datos | `--path /srv/manager-data` |
| `--smtp` | Permite a los usuarios restablecer por correo electrónico las contraseñas olvidadas | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Hay una imagen de contenedor.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Los datos están en `/data` dentro del contenedor: mantenlos en un volumen, como en el ejemplo anterior, para que sobrevivan a las actualizaciones. Dentro del contenedor, el servidor escucha en el puerto 8080.

## Acceso desde fuera de la oficina

Manager no cifra la conexión por sí mismo. Antes de hacerlo accesible desde internet, ponlo detrás de un proxy inverso que proporcione HTTPS o accede a él a través de una VPN. Si esa frase no te dice nada, usa la edición en la nube: un error aquí deja tu contabilidad al descubierto.

Activa además la autenticación de múltiples factores para todos los usuarios.

## Dónde están los datos

En la carpeta de datos, que el servidor muestra al arrancar. De forma predeterminada es `Manager.io`, dentro de la carpeta Documentos de la cuenta que ejecuta el servidor. Consulta en [Trasladar una empresa](/admin/moving-data/) lo que hay dentro.

## Copias de seguridad

Haz copias de seguridad de **toda la carpeta de datos** con regularidad: empresas, adjuntos y usuarios. Cópiala a otro equipo o a un almacenamiento en la nube. También se puede hacer una copia de cada empresa por separado desde el navegador, con `Backup`. Consulta [Copias de seguridad y restauración](/admin/backup/).

## Actualizar

1. Haz una copia de seguridad de la carpeta de datos.
2. Detén el servidor.
3. Sustituye los archivos del programa por los de la nueva versión. Con Docker, descarga la nueva imagen y vuelve a crear el contenedor.
4. Inicia el servidor.

Tu carpeta de datos está separada del programa y no se toca. Las empresas se actualizan la primera vez que se abren. Después no se puede volver a una versión anterior, y por eso se hace antes la copia de seguridad.

## Contraseña de administrador olvidada

1. Detén el servidor.
2. En la carpeta de datos, abre la carpeta ``Users`` y elimina el archivo llamado `administrator`.
3. Inicia el servidor. Se te pide que crees una nueva contraseña de administrador.

El servidor muestra este procedimiento cada vez que arranca.

## Pasar del escritorio al servidor

Para cada empresa: `Backup` en el escritorio y después `Add Business` → `Import Business` en el servidor. Consulta [Trasladar una empresa](/admin/moving-data/).
