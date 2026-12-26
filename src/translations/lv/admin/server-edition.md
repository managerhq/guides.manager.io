---
title: "Servera izdevums"
description: "Darbiniet Manager pats savā datorā, lai visa jūsu komanda varētu to lietot pārlūkprogrammā. Instalēšana, parametri un uzturēšana."
sourceHash: "6dc7d03bb100"
---
Servera izdevums ir Manager kā privāta tīmekļa vietne datorā, ko pārvaldāt jūs. Ikviens jūsu komandā to atver pārlūkprogrammā un strādā tajos pašos uzņēmumos vienlaikus.

Ja nevēlaties uzturēt serveri pats, [mākoņa izdevums](https://www.manager.cloud) ir tas pats, tikai to mitina jūsu vietā.

## Kas jums vajadzīgs

- Dators, kas ir ieslēgts, kamēr cilvēkiem vajadzīga piekļuve: Windows, macOS vai Linux.
- Pārlūkprogramma katra cilvēka ierīcē.

Datubāze vai cita programmatūra nav vajadzīga.

## Instalēšana un palaišana

1. Lejupielādējiet savai sistēmai paredzēto servera izdevumu no [www.manager.io](https://www.manager.io/server-edition/) un izpakojiet to.
2. Palaidiet to:
   - Windows: veiciet dubultklikšķi uz `ManagerServer.exe`.
   - macOS vai Linux: terminālī izpildiet `./ManagerServer`.
3. Logs parāda, ka serveris darbojas. Atstājiet to atvērtu. Aizverot logu, serveris tiek apturēts.
4. Tajā pašā datorā atveriet pārlūkprogrammu un dodieties uz `http://localhost:5000`.

Pirmajā reizē lietotājvārds `administrator` jau ir ierakstīts, un jūs izvēlaties tam paroli.

## Ļaujiet pieslēgties citiem

Citi cilvēki jūsu tīklā atver adresi, ko veido `http://`, servera datora nosaukums vai adrese un `:5000`, piemēram, `http://office-pc:5000`.

- Servera datora ugunsmūrī atļaujiet ienākošos savienojumus ar šo portu.
- Katram cilvēkam izveidojiet lietotāju: skatiet [Lietotāji un atļaujas](/admin/users-and-permissions/).

## Parametri

Lai mainītu servera darbību, palaidiet to ar parametriem.

| Parametrs | Ko dara | Piemērs |
|---|---|---|
| `--urls` | Nosaka adresi un portu, kurā serveris klausās | `--urls http://*:8080` |
| `--path` | Nosaka datu mapi | `--path /srv/manager-data` |
| `--smtp` | Ļauj lietotājiem atiestatīt aizmirstu paroli pa e-pastu | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Ir pieejams konteinera attēls.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Dati atrodas konteinera mapē `/data`: glabājiet to sējumā, kā parādīts iepriekš, lai tie saglabātos pēc atjaunināšanas. Konteinerā serveris klausās portā 8080.

## Piekļuve ārpus biroja

Manager pats savienojumu nešifrē. Pirms padarāt to sasniedzamu no interneta, novietojiet to aiz reversā starpniekservera, kas nodrošina HTTPS, vai pieslēdzieties tam caur VPN. Ja šis teikums jums neko neizsaka, izmantojiet mākoņa izdevumu: kļūda šajā vietā padara jūsu grāmatvedību pieejamu svešiem.

Ieslēdziet arī daudzfaktoru autentifikāciju katram lietotājam.

## Kur atrodas dati

Datu mapē, kuras atrašanās vietu serveris izvada palaišanas brīdī. Pēc noklusējuma tā ir mape `Manager.io` tā konta mapē Documents, ar kuru darbojas serveris. Kas tajā atrodas, skatiet [Uzņēmuma pārvietošana](/admin/moving-data/).

## Dublēšana

Regulāri dublējiet **visu datu mapi**: uzņēmumus, pielikumus un lietotājus. Kopējiet to uz citu datoru vai mākoņkrātuvi. Atsevišķus uzņēmumus var dublēt arī pārlūkprogrammā ar pogu `Backup`. Skatiet [Dublēšana un atjaunošana](/admin/backup/).

## Atjaunināšana

1. Dublējiet datu mapi.
2. Apturiet serveri.
3. Aizstājiet programmas failus ar jauno versiju. Ja lietojat Docker, lejupielādējiet jauno attēlu un izveidojiet konteineru no jauna.
4. Palaidiet serveri.

Jūsu datu mape ir nošķirta no programmas un netiek skarta. Uzņēmumi tiek atjaunināti, kad tos pirmo reizi atver. Pēc tam atgriezties pie vecākas versijas nevar, tāpēc vispirms izveidojiet dublējumu.

## Aizmirsta administratora parole

1. Apturiet serveri.
2. Datu mapē atveriet mapi ``Users`` un izdzēsiet failu ar nosaukumu `administrator`.
3. Palaidiet serveri. Jums lūgs izveidot jaunu administratora paroli.

Serveris izvada šo procedūru katru reizi, kad tiek palaists.

## Pāreja no darbvirsmas uz serveri

Katram uzņēmumam: `Backup` darbvirsmas izdevumā, tad `Add Business` → `Import Business` serverī. Skatiet [Uzņēmuma pārvietošana](/admin/moving-data/).
