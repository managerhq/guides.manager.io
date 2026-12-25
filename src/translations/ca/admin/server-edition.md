---
title: "Edició de servidor"
description: "Executeu Manager en un ordinador vostre perquè tot l'equip el pugui fer servir des del navegador. Instal·lació, opcions i manteniment."
sourceHash: "6dc7d03bb100"
---
L'edició de servidor és Manager com a lloc web privat en un ordinador que controleu vosaltres. Tothom de l'equip l'obre en un navegador web i treballa a les mateixes empreses al mateix temps.

Si preferiu no haver de mantenir un servidor, l'[edició al núvol](https://www.manager.cloud) és el mateix, allotjat per vosaltres.

## Què necessiteu

- Un ordinador que estigui engegat mentre la gent necessiti accedir-hi: Windows, macOS o Linux.
- Un navegador web al dispositiu de cada persona.

No cal cap base de dades ni cap altre programari.

## Instal·lar i engegar

1. Baixeu l'edició de servidor per al vostre sistema de [www.manager.io](https://www.manager.io/server-edition/) i descomprimiu-la.
2. Engegueu-la:
   - Windows: feu doble clic a `ManagerServer.exe`.
   - macOS o Linux: executeu `./ManagerServer` en un terminal.
3. Una finestra mostra que el servidor està en marxa. Deixeu-la oberta. Si la tanqueu, el servidor s'atura.
4. Al mateix ordinador, obriu un navegador i aneu a `http://localhost:5000`.

La primera vegada, el nom d'usuari `administrator` ja ve emplenat i vosaltres en trieu la contrasenya.

## Permetre que altres s'hi connectin

Les altres persones de la vostra xarxa obren `http://` seguit del nom o l'adreça de l'ordinador servidor i `:5000`, per exemple `http://office-pc:5000`.

- Permeteu les connexions entrants a aquest port al tallafoc de l'ordinador servidor.
- Creeu un usuari per a cada persona: vegeu [Usuaris i permisos](/admin/users-and-permissions/).

## Opcions

Engegueu el servidor amb opcions per canviar-ne el funcionament.

| Opció | Què fa | Exemple |
|---|---|---|
| `--urls` | Defineix l'adreça i el port on escolta | `--urls http://*:8080` |
| `--path` | Defineix la carpeta de dades | `--path /srv/manager-data` |
| `--smtp` | Permet que els usuaris restableixin per correu electrònic les contrasenyes oblidades | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Hi ha una imatge de contenidor.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Les dades són a `/data` dins del contenidor: tingueu-les en un volum, com més amunt, perquè sobrevisquin a les actualitzacions. Dins del contenidor, el servidor escolta al port 8080.

## Accés des de fora de l'oficina

Manager no xifra la connexió per si mateix. Abans de fer-lo accessible des d'internet, poseu-lo darrere d'un servidor intermediari invers que proporcioni HTTPS, o accediu-hi a través d'una VPN. Si aquesta frase no us diu res, feu servir l'edició al núvol: si això es fa malament, els vostres comptes queden exposats.

Activeu també l'autenticació de múltiples factors per a tots els usuaris.

## On són les dades

A la carpeta de dades, que el servidor indica quan s'engega. Per defecte és `Manager.io` dins de la carpeta Documents del compte que executa el servidor. Vegeu [Moure una empresa](/admin/moving-data/) per saber què hi ha a dins.

## Còpies de seguretat

Feu regularment una còpia de seguretat de **tota la carpeta de dades**: empreses, annexos i usuaris. Copieu-la a una altra màquina o a un emmagatzematge al núvol. També es pot fer la còpia d'empreses individuals des del navegador amb `Backup`. Vegeu [Còpies de seguretat i restauració](/admin/backup/).

## Actualitzar

1. Feu una còpia de seguretat de la carpeta de dades.
2. Atureu el servidor.
3. Substituïu els fitxers del programa pels de la versió nova. Amb Docker, baixeu la imatge nova i torneu a crear el contenidor.
4. Engegueu el servidor.

La carpeta de dades és independent del programa i no es toca. Les empreses s'actualitzen la primera vegada que s'obren. Després no podeu tornar a una versió més antiga, i per això primer es fa la còpia de seguretat.

## Contrasenya d'administrador oblidada

1. Atureu el servidor.
2. A la carpeta de dades, obriu la carpeta ``Users`` i esborreu el fitxer anomenat `administrator`.
3. Engegueu el servidor. Se us demana que creeu una contrasenya d'administrador nova.

El servidor mostra aquest procediment cada vegada que s'engega.

## Passar de l'escriptori al servidor

Per a cada empresa: `Backup` a l'escriptori, després `Add Business` → `Import Business` al servidor. Vegeu [Moure una empresa](/admin/moving-data/).
