---
title: "Ediția server"
description: "Rulați Manager pe propriul calculator, astfel încât întreaga echipă să îl poată folosi din browser. Instalare, opțiuni și întreținere."
sourceHash: "6dc7d03bb100"
---
Ediția server este Manager sub forma unui site web privat, pe un calculator pe care îl controlați. Toți membrii echipei îl deschid într-un browser web și lucrează în aceleași companii, în același timp.

Dacă preferați să nu administrați singur un server, [ediția cloud](https://www.manager.cloud) este același lucru, găzduit pentru dumneavoastră.

## De ce aveți nevoie

- Un calculator care rămâne pornit cât timp oamenii au nevoie de acces: Windows, macOS sau Linux.
- Un browser web pe dispozitivul fiecărei persoane.

Nu este necesară nicio bază de date și niciun alt program.

## Instalare și pornire

1. Descărcați ediția server pentru sistemul dumneavoastră de pe [www.manager.io](https://www.manager.io/server-edition/) și dezarhivați-o.
2. Porniți-o:
   - Windows: faceți dublu clic pe `ManagerServer.exe`.
   - macOS sau Linux: rulați `./ManagerServer` într-un terminal.
3. O fereastră arată că serverul rulează. Lăsați-o deschisă. Dacă o închideți, serverul se oprește.
4. Pe același calculator, deschideți un browser și mergeți la `http://localhost:5000`.

Prima dată, numele de utilizator `administrator` este deja completat, iar dumneavoastră îi alegeți parola.

## Permiteți altora să se conecteze

Celelalte persoane din rețeaua dumneavoastră deschid `http://` urmat de numele sau adresa calculatorului server și de `:5000`, de exemplu `http://office-pc:5000`.

- Permiteți conexiunile de intrare pe acel port în firewallul calculatorului server.
- Creați un utilizator pentru fiecare persoană: consultați [Utilizatori și permisiuni](/admin/users-and-permissions/).

## Opțiuni

Porniți serverul cu opțiuni ca să schimbați modul în care rulează.

| Opțiune | Ce face | Exemplu |
|---|---|---|
| `--urls` | Stabilește adresa și portul pe care ascultă | `--urls http://*:8080` |
| `--path` | Stabilește dosarul de date | `--path /srv/manager-data` |
| `--smtp` | Le permite utilizatorilor să își reseteze prin e-mail parolele uitate | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Există o imagine de container.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Datele se află în `/data`, în interiorul containerului: țineți-le pe un volum, ca mai sus, ca să supraviețuiască actualizărilor. În interiorul containerului, serverul ascultă pe portul 8080.

## Acces din afara biroului

Manager nu criptează singur conexiunea. Înainte de a-l face accesibil din internet, puneți-l în spatele unui reverse proxy care asigură HTTPS sau accesați-l printr-un VPN. Dacă această frază nu vă spune nimic, folosiți în schimb ediția cloud: o greșeală aici vă expune conturile.

De asemenea, activați autentificarea cu mai mulți factori pentru fiecare utilizator.

## Unde se află datele

În dosarul de date, pe care serverul îl afișează la pornire. În mod implicit, acesta este `Manager.io`, din dosarul Documente al contului care rulează serverul. Consultați [Mutarea unei companii](/admin/moving-data/) ca să aflați ce conține.

## Copii de siguranță

Faceți regulat o copie de siguranță a **întregului dosar de date**: companii, atașamente și utilizatori. Copiați-l pe un alt calculator sau într-un spațiu de stocare în cloud. Pentru companiile individuale se pot face copii de siguranță și din browser, cu `Backup`. Consultați [Copii de siguranță și restaurare](/admin/backup/).

## Actualizare

1. Faceți o copie de siguranță a dosarului de date.
2. Opriți serverul.
3. Înlocuiți fișierele programului cu noua versiune. Cu Docker, descărcați noua imagine și recreați containerul.
4. Porniți serverul.

Dosarul de date este separat de program și rămâne neatins. Companiile sunt aduse la noua versiune la prima deschidere. După aceea nu vă mai puteți întoarce la o versiune mai veche, și de aceea faceți mai întâi o copie de siguranță.

## Parola de administrator uitată

1. Opriți serverul.
2. În dosarul de date, deschideți dosarul ``Users`` și ștergeți fișierul numit `administrator`.
3. Porniți serverul. Vi se cere să creați o nouă parolă de administrator.

Serverul afișează această procedură la fiecare pornire.

## Trecerea de la desktop la server

Pentru fiecare companie: `Backup` pe desktop, apoi `Add Business` → `Import Business` pe server. Consultați [Mutarea unei companii](/admin/moving-data/).
