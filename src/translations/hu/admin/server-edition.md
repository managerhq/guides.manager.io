---
title: "Szerveres kiadás"
description: "Futtassa a Managert a saját számítógépén, hogy az egész csapata a böngészőjéből használhassa. Telepítés, beállítások és karbantartás."
sourceHash: "6dc7d03bb100"
---
A szerveres kiadás a Manager mint privát weboldal egy olyan számítógépen, amely az Ön felügyelete alatt áll. A csapat minden tagja böngészőben nyitja meg, és egyszerre dolgoznak ugyanazokban a cégekben.

Ha nem szeretne saját szervert üzemeltetni, a [felhős kiadás](https://www.manager.cloud) ugyanezt nyújtja, csak Ön helyett más üzemelteti.

## Mire van szükség

- Egy számítógépre, amely bekapcsolva marad, amíg az embereknek hozzáférésre van szükségük: Windows, macOS vagy Linux.
- Böngészőre mindenki eszközén.

Adatbázisra vagy más szoftverre nincs szükség.

## Telepítés és indítás

1. Töltse le a rendszerének megfelelő szerveres kiadást a [www.manager.io](https://www.manager.io/server-edition/) oldalról, és csomagolja ki.
2. Indítsa el:
   - Windows: kattintson duplán a `ManagerServer.exe` fájlra.
   - macOS vagy Linux: futtassa a terminálban a `./ManagerServer` parancsot.
3. Egy ablak jelzi, hogy a szerver fut. Hagyja nyitva. Ha bezárja, a szerver leáll.
4. Ugyanezen a számítógépen nyisson meg egy böngészőt, és lépjen a `http://localhost:5000` címre.

Első alkalommal a felhasználónév mezőben már ott áll az `administrator` név, a jelszavát pedig Ön választja meg.

## Mások csatlakozásának engedélyezése

A hálózat többi felhasználója a `http://` előtagot, utána a szervergép nevét vagy címét, végül a `:5000` portszámot írja be, például `http://office-pc:5000`.

- A szervergép tűzfalában engedélyezze az erre a portra bejövő kapcsolatokat.
- Hozzon létre felhasználót minden személynek: lásd [Felhasználók és jogosultságok](/admin/users-and-permissions/).

## Kapcsolók

Indítsa a szervert kapcsolókkal, ha meg akarja változtatni a működését.

| Kapcsoló | Mit tesz | Példa |
|---|---|---|
| `--urls` | Beállítja a címet és a portot, amelyen a szerver figyel | `--urls http://*:8080` |
| `--path` | Beállítja az adatmappát | `--path /srv/manager-data` |
| `--smtp` | Lehetővé teszi, hogy a felhasználók e-mailben állítsák vissza az elfelejtett jelszavukat | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Konténerkép is rendelkezésre áll.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Az adatok a konténeren belül a `/data` mappában vannak: tartsa ezt köteten, ahogy a fenti példában, hogy túlélje a frissítéseket. A konténeren belül a szerver a 8080-as porton figyel.

## Hozzáférés az irodán kívülről

A Manager maga nem titkosítja a kapcsolatot. Mielőtt elérhetővé tenné az internetről, tegye egy HTTPS-t biztosító fordított proxy mögé, vagy VPN-en keresztül érje el. Ha ez a mondat semmit sem mond Önnek, használja inkább a felhős kiadást: ha ezt elrontja, a könyvelése illetéktelenek elé kerül.

Kapcsolja be emellett a többtényezős hitelesítést minden felhasználónál.

## Hol vannak az adatok

Az adatmappában, amelynek helyét a szerver indításkor kiírja. Alapértelmezés szerint ez a `Manager.io` mappa a szervert futtató fiók Dokumentumok mappájában. Hogy mi van benne, arról lásd: [Cég áthelyezése](/admin/moving-data/).

## Biztonsági mentés

Rendszeresen mentse a **teljes adatmappát**: a cégeket, a mellékleteket és a felhasználókat. Másolja át egy másik gépre vagy felhőalapú tárhelyre. Az egyes cégekről a böngészőből is készíthet mentést a `Backup` gombbal. Lásd: [Biztonsági mentés és visszaállítás](/admin/backup/).

## Frissítés

1. Készítsen biztonsági mentést az adatmappáról.
2. Állítsa le a szervert.
3. Cserélje le a programfájlokat az új verzióra. Docker esetén töltse le az új képet, és hozza létre újra a konténert.
4. Indítsa el a szervert.

Az adatmappa független a programtól, a frissítés nem nyúl hozzá. A cégek az első megnyitáskor frissülnek. Utána nem lehet visszatérni egy régebbi verzióhoz, ezért kell előbb mentést készítenie.

## Elfelejtett adminisztrátori jelszó

1. Állítsa le a szervert.
2. Az adatmappában nyissa meg a ``Users`` mappát, és törölje az `administrator` nevű fájlt.
3. Indítsa el a szervert. A program új adminisztrátori jelszó megadását kéri.

A szerver ezt az eljárást minden indításkor kiírja.

## Áttérés az asztali kiadásról a szerveresre

Minden cégnél: `Backup` az asztali kiadásban, majd `Add Business` → `Import Business` a szerveren. Lásd: [Cég áthelyezése](/admin/moving-data/).
