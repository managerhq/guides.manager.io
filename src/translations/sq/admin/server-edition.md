---
title: "Edicioni server"
description: "Përdoreni Manager në kompjuterin tuaj, që i gjithë ekipi të mund të punojë me të nga shfletuesi. Instalimi, opsionet dhe mirëmbajtja."
sourceHash: "6dc7d03bb100"
---
Edicioni server është Manager si një faqe interneti private në një kompjuter që e kontrolloni ju. Secili në ekipin tuaj e hap në një shfletues interneti dhe punon në të njëjtat biznese në të njëjtën kohë.

Nëse nuk doni ta mbani vetë një server, [edicioni cloud](https://www.manager.cloud) është e njëjta gjë, e mbajtur për ju.

## Çfarë ju duhet

- Një kompjuter që rri ndezur për sa kohë njerëzve u duhet qasja: Windows, macOS ose Linux.
- Një shfletues interneti në pajisjen e secilit person.

Nuk kërkohet bazë të dhënash dhe as program tjetër.

## Instalimi dhe nisja

1. Shkarkoni edicionin server për sistemin tuaj nga [www.manager.io](https://www.manager.io/server-edition/) dhe shpaketojeni.
2. Niseni:
   - Windows: klikoni dy herë `ManagerServer.exe`.
   - macOS ose Linux: ekzekutoni `./ManagerServer` në një terminal.
3. Një dritare tregon se serveri po punon. Lëreni të hapur. Mbyllja e saj e ndal serverin.
4. Në të njëjtin kompjuter, hapni një shfletues dhe shkoni te `http://localhost:5000`.

Herën e parë, emri i përdoruesit `administrator` është i plotësuar dhe ju zgjidhni fjalëkalimin e tij.

## Lejoni të tjerët të lidhen

Njerëzit e tjerë në rrjetin tuaj hapin `http://`, të ndjekur nga emri ose adresa e kompjuterit server dhe `:5000`, për shembull `http://office-pc:5000`.

- Lejoni lidhjet hyrëse në atë portë në murin mbrojtës të kompjuterit server.
- Krijoni një përdorues për secilin person: shihni [Përdoruesit dhe qasjet](/admin/users-and-permissions/).

## Opsionet

Niseni serverin me opsione për të ndryshuar mënyrën si punon.

| Opsioni | Çfarë bën | Shembull |
|---|---|---|
| `--urls` | Cakton adresën dhe portën ku dëgjon | `--urls http://*:8080` |
| `--path` | Cakton dosjen e të dhënave | `--path /srv/manager-data` |
| `--smtp` | U lejon përdoruesve të rivendosin me email fjalëkalimet e harruara | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Ekziston një imazh kontejneri.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Të dhënat janë te `/data` brenda kontejnerit: mbajini në një volum, si më sipër, që t'u mbijetojnë përditësimeve. Brenda kontejnerit serveri dëgjon në portën 8080.

## Qasja nga jashtë zyrës suaj

Manager nuk e enkripton vetë lidhjen. Para se ta bëni të arritshëm nga interneti, vendoseni pas një reverse proxy që ofron HTTPS, ose arrijeni përmes një VPN-je. Nëse kjo fjali nuk ju thotë asgjë, përdorni më mirë edicionin cloud: një gabim këtu i lë llogaritë tuaja të ekspozuara.

Aktivizoni gjithashtu autentikimin me shumë faktorë për çdo përdorues.

## Ku janë të dhënat

Në dosjen e të dhënave, të cilën serveri e shfaq kur niset. Si parazgjedhje ajo është `Manager.io` brenda dosjes Documents të llogarisë që e ekzekuton serverin. Për atë që ka brenda, shihni [Zhvendosja e një biznesi](/admin/moving-data/).

## Kopja rezervë

Bëni rregullisht kopje rezervë të **gjithë dosjes së të dhënave**: bizneset, bashkëngjitjet dhe përdoruesit. Kopjojeni në një kompjuter tjetër ose në një hapësirë ruajtjeje në cloud. Edhe për biznese të veçanta mund të bëni kopje rezervë nga shfletuesi me `Backup`. Shihni [Kopja rezervë dhe rikthimi](/admin/backup/).

## Përditësimi

1. Bëni kopje rezervë të dosjes së të dhënave.
2. Ndaleni serverin.
3. Zëvendësoni skedarët e programit me versionin e ri. Me Docker, tërhiqni imazhin e ri dhe rikrijoni kontejnerin.
4. Niseni serverin.

Dosja juaj e të dhënave është e ndarë nga programi dhe nuk preket. Bizneset përditësohen kur hapen për herë të parë. Pas kësaj nuk mund të ktheheni në një version më të vjetër, prandaj edhe bëni më parë kopjen rezervë.

## Fjalëkalimi i harruar i administratorit

1. Ndaleni serverin.
2. Në dosjen e të dhënave, hapni dosjen ``Users`` dhe fshini skedarin me emrin `administrator`.
3. Niseni serverin. Ju kërkohet të krijoni një fjalëkalim të ri për administratorin.

Serveri e shfaq këtë procedurë sa herë që niset.

## Kalimi nga desktop në server

Për çdo biznes: `Backup` në desktop, pastaj `Add Business` → `Import Business` në server. Shihni [Zhvendosja e një biznesi](/admin/moving-data/).
