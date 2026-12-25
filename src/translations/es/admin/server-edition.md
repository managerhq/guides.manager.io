---
title: "Edición de servidor"
description: "Ejecute Manager en su propia computadora para que todo su equipo pueda usarlo desde el navegador. Instalación, opciones y mantenimiento."
sourceHash: "6dc7d03bb100"
---
La edición de servidor es Manager como un sitio web privado en una computadora que usted controla. Todos los miembros de su equipo lo abren en un navegador web y trabajan en las mismas empresas al mismo tiempo.

Si prefiere no administrar un servidor usted mismo, la [edición en la nube](https://www.manager.cloud) es lo mismo, alojado por nosotros.

## Qué necesita

- Una computadora que permanezca encendida mientras las personas necesiten acceso: Windows, macOS o Linux.
- Un navegador web en el dispositivo de cada persona.

No hace falta ninguna base de datos ni ningún otro programa.

## Instalar e iniciar

1. Descargue la edición de servidor para su sistema desde [www.manager.io](https://www.manager.io/server-edition/) y descomprímala.
2. Iníciela:
   - Windows: haga doble clic en `ManagerServer.exe`.
   - macOS o Linux: ejecute `./ManagerServer` en una terminal.
3. Una ventana indica que el servidor está en ejecución. Déjela abierta. Al cerrarla se detiene el servidor.
4. En la misma computadora, abra un navegador y vaya a `http://localhost:5000`.

La primera vez, el nombre de usuario `administrator` ya aparece rellenado y usted elige su contraseña.

## Permitir que otros se conecten

Las demás personas de su red abren `http://` seguido del nombre o la dirección de la computadora servidor y de `:5000`, por ejemplo `http://office-pc:5000`.

- Permita las conexiones entrantes a ese puerto en el cortafuegos de la computadora servidor.
- Cree un usuario para cada persona: consulte [Usuarios y permisos](/admin/users-and-permissions/).

## Opciones

Inicie el servidor con opciones para cambiar su funcionamiento.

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

Los datos están en `/data` dentro del contenedor: manténgalos en un volumen, como en el ejemplo anterior, para que sobrevivan a las actualizaciones. Dentro del contenedor, el servidor escucha en el puerto 8080.

## Acceso desde fuera de su oficina

Manager no cifra la conexión por sí mismo. Antes de hacerlo accesible desde internet, póngalo detrás de un proxy inverso que proporcione HTTPS, o acceda a él a través de una VPN. Si esa frase no le dice nada, use en su lugar la edición en la nube: un error en esto deja sus cuentas expuestas.

Active además la autenticación de múltiples factores para todos los usuarios.

## Dónde están los datos

En la carpeta de datos, que el servidor muestra al iniciarse. De forma predeterminada es `Manager.io`, dentro de la carpeta Documentos de la cuenta que ejecuta el servidor. Consulte [Trasladar una empresa](/admin/moving-data/) para saber qué hay dentro.

## Copias de seguridad

Haga con regularidad una copia de seguridad de **toda la carpeta de datos**: empresas, archivos adjuntos y usuarios. Cópiela a otra máquina o a un almacenamiento en la nube. También se puede hacer una copia de seguridad de cada empresa por separado desde el navegador con `Backup`. Consulte [Copias de seguridad y restauración](/admin/backup/).

## Actualizar

1. Haga una copia de seguridad de la carpeta de datos.
2. Detenga el servidor.
3. Reemplace los archivos del programa por los de la nueva versión. Con Docker, descargue la nueva imagen y vuelva a crear el contenedor.
4. Inicie el servidor.

Su carpeta de datos está separada del programa y no se toca. Las empresas se actualizan la primera vez que se abren. Después no se puede volver a una versión anterior, y por eso se hace antes la copia de seguridad.

## Contraseña de administrador olvidada

1. Detenga el servidor.
2. En la carpeta de datos, abra la carpeta ``Users`` y elimine el archivo llamado `administrator`.
3. Inicie el servidor. Se le pide que cree una nueva contraseña de administrador.

El servidor muestra este procedimiento cada vez que se inicia.

## Pasar del escritorio al servidor

Para cada empresa: `Backup` en el escritorio y después `Add Business` → `Import Business` en el servidor. Consulte [Trasladar una empresa](/admin/moving-data/).
