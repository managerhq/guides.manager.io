---
title: "Serveriversioon"
description: "Käivita Manager oma arvutis, nii et kogu meeskond saab seda kasutada oma veebilehitsejast. Paigaldamine, suvandid ja hooldus."
sourceHash: "6dc7d03bb100"
---
Serveriversioon on Manager privaatse veebisaidina arvutis, mis on sinu kontrolli all. Kõik sinu meeskonna liikmed avavad selle veebilehitsejas ja töötavad samades ettevõtetes samal ajal.

Kui sa ei soovi serverit ise pidada, on [pilveversioon](https://www.manager.cloud) sama asi, mida majutatakse sinu eest.

## Mida vajad

- Arvutit, mis on sees seni, kuni inimesed juurdepääsu vajavad: Windows, macOS või Linux.
- Veebilehitsejat iga inimese seadmes.

Andmebaasi ega muud tarkvara ei ole vaja.

## Paigaldamine ja käivitamine

1. Laadi oma süsteemi jaoks mõeldud serveriversioon alla aadressilt [www.manager.io](https://www.manager.io/server-edition/) ja paki see lahti.
2. Käivita see:
   - Windows: topeltklõpsa failil `ManagerServer.exe`.
   - macOS või Linux: käivita terminalis `./ManagerServer`.
3. Avaneb aken, mis näitab, et server töötab. Jäta see lahti. Akna sulgemine peatab serveri.
4. Ava samas arvutis veebilehitseja ja mine aadressile `http://localhost:5000`.

Esimesel korral on kasutajanimi `administrator` juba täidetud ja sina valid sellele salasõna.

## Teiste ühendumise lubamine

Teised sinu võrgus olevad inimesed avavad aadressi, mis koosneb osast `http://`, serveriarvuti nimest või aadressist ja lõpust `:5000`, näiteks `http://office-pc:5000`.

- Luba serveriarvuti tulemüüris sellesse porti sisenevad ühendused.
- Loo igale inimesele kasutaja: vaata [Kasutajad ja õigused](/admin/users-and-permissions/).

## Suvandid

Käivita server suvanditega, et muuta selle tööd.

| Suvand | Mida teeb | Näide |
|---|---|---|
| `--urls` | Määrab aadressi ja pordi, mida server kuulab | `--urls http://*:8080` |
| `--path` | Määrab andmekausta | `--path /srv/manager-data` |
| `--smtp` | Laseb kasutajatel unustatud salasõna e-posti teel lähtestada | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Olemas on konteineritõmmis.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Andmed on konteineris kaustas `/data`: hoia seda köitel, nagu ülal, et andmed uuendamisel alles jääksid. Konteineri sees kuulab server porti 8080.

## Juurdepääs väljastpoolt kontorit

Manager ise ühendust ei krüpteeri. Enne kui teed selle internetist kättesaadavaks, pane see HTTPS-i pakkuva pöördproksi taha või kasuta juurdepääsuks VPN-i. Kui see lause sulle midagi ei ütle, kasuta parem pilveversiooni: kui siin eksid, on sinu raamatupidamine võõrastele avatud.

Lülita ka igale kasutajale sisse mitmefaktoriline autentimine.

## Kus andmed on

Andmekaustas, mille asukoha server käivitumisel välja kirjutab. Vaikimisi on see `Manager.io` serverit käitava konto dokumentide kaustas. Mis seal sees on, vaata juhendist [Ettevõtte teisaldamine](/admin/moving-data/).

## Varundamine

Varunda regulaarselt **kogu andmekausta**: ettevõtteid, manuseid ja kasutajaid. Kopeeri see teise arvutisse või pilvesalvestusse. Üksikuid ettevõtteid saab varundada ka veebilehitsejast nupuga `Backup`. Vaata [Varundamine ja taastamine](/admin/backup/).

## Uuendamine

1. Varunda andmekaust.
2. Peata server.
3. Asenda programmifailid uue versiooniga. Dockeri puhul tõmba uus tõmmis ja loo konteiner uuesti.
4. Käivita server.

Sinu andmekaust on programmist eraldi ja seda ei puudutata. Ettevõtted viiakse uuele versioonile esimesel avamisel. Pärast seda ei saa vanema versiooni juurde tagasi minna, mistõttu tulebki kõigepealt varundada.

## Unustatud administraatori salasõna

1. Peata server.
2. Ava andmekaustas kaust ``Users`` ja kustuta fail nimega `administrator`.
3. Käivita server. Sul palutakse luua uus administraatori salasõna.

Server kirjutab selle protseduuri välja igal käivitumisel.

## Üleminek töölauaversioonilt serverile

Iga ettevõtte puhul: `Backup` töölauaversioonis, seejärel `Add Business` → `Import Business` serveris. Vaata [Ettevõtte teisaldamine](/admin/moving-data/).
