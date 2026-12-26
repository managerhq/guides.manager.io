---
title: "Edición de servidor"
description: "Executa Manager no teu propio ordenador para que todo o teu equipo poida usalo desde o navegador. Instalación, opcións e mantemento."
sourceHash: "6dc7d03bb100"
---
A edición de servidor é Manager como un sitio web privado nun ordenador que controlas ti. Todas as persoas do teu equipo ábreno nun navegador web e traballan nas mesmas empresas ao mesmo tempo.

Se prefires non administrar ti un servidor, a [edición na nube](https://www.manager.cloud) é o mesmo, pero xa aloxado para ti.

## Que necesitas

- Un ordenador que permaneza acendido mentres a xente necesite acceso: Windows, macOS ou Linux.
- Un navegador web no dispositivo de cada persoa.

Non fai falta ningunha base de datos nin ningún outro programa.

## Instalar e iniciar

1. Descarga a edición de servidor para o teu sistema desde [www.manager.io](https://www.manager.io/server-edition/) e descomprímea.
2. Iníciaa:
   - Windows: fai dobre clic en `ManagerServer.exe`.
   - macOS ou Linux: executa `./ManagerServer` nun terminal.
3. Unha xanela mostra que o servidor está en marcha. Déixaa aberta. Se a pechas, o servidor detense.
4. No mesmo ordenador, abre un navegador e vai a `http://localhost:5000`.

A primeira vez, o nome de usuario `administrator` xa vén cuberto e ti escolles o seu contrasinal.

## Deixar que outros se conecten

As demais persoas da túa rede abren `http://` seguido do nome ou do enderezo do ordenador servidor e de `:5000`, por exemplo `http://office-pc:5000`.

- Permite as conexións entrantes a ese porto na devasa do ordenador servidor.
- Crea un usuario para cada persoa: consulta [Usuarios e permisos](/admin/users-and-permissions/).

## Opcións

Inicia o servidor con opcións para cambiar o seu funcionamento.

| Opción | Que fai | Exemplo |
|---|---|---|
| `--urls` | Establece o enderezo e o porto nos que escoita | `--urls http://*:8080` |
| `--path` | Establece o cartafol de datos | `--path /srv/manager-data` |
| `--smtp` | Permite que os usuarios restablezan por correo electrónico os contrasinais esquecidos | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Hai unha imaxe de contedor.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Os datos están en `/data` dentro do contedor: mantenos nun volume, como no exemplo de arriba, para que sobrevivan ás actualizacións. Dentro do contedor o servidor escoita no porto 8080.

## Acceso desde fóra da túa oficina

Manager non cifra a conexión por si mesmo. Antes de facelo accesible desde internet, ponlle diante un proxy inverso que proporcione HTTPS, ou accede a el a través dunha VPN. Se esa frase non che di nada, usa mellor a edición na nube: facer isto mal deixa a túa contabilidade ao descuberto.

Activa tamén a autenticación de múltiples factores para todos os usuarios.

## Onde están os datos

No cartafol de datos, que o servidor indica ao arrancar. De forma predeterminada é `Manager.io`, dentro do cartafol Documentos da conta que executa o servidor. Consulta [Mover unha empresa](/admin/moving-data/) para saber que hai dentro.

## Facer copias de seguridade

Fai con regularidade unha copia de seguridade de **todo o cartafol de datos**: empresas, anexos e usuarios. Cópiao a outra máquina ou a un almacenamento na nube. Tamén se pode facer a copia de empresas soltas desde o navegador con `Backup`. Consulta [Copias de seguridade e restauración](/admin/backup/).

## Actualizar

1. Fai unha copia de seguridade do cartafol de datos.
2. Detén o servidor.
3. Substitúe os ficheiros do programa polos da versión nova. Con Docker, descarga a imaxe nova e volve crear o contedor.
4. Inicia o servidor.

O teu cartafol de datos está separado do programa e non se toca. As empresas actualízanse a primeira vez que se abren. Despois xa non podes volver a unha versión máis antiga, e por iso fas antes a copia de seguridade.

## Contrasinal de administrador esquecido

1. Detén o servidor.
2. No cartafol de datos, abre o cartafol ``Users`` e borra o ficheiro chamado `administrator`.
3. Inicia o servidor. Pídeseche que crees un novo contrasinal de administrador.

O servidor mostra este procedemento cada vez que arranca.

## Pasar do escritorio ao servidor

Para cada empresa: `Backup` no escritorio e despois `Add Business` → `Import Business` no servidor. Consulta [Mover unha empresa](/admin/moving-data/).
