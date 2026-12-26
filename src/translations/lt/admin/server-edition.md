---
title: "Serverio leidimas"
description: "Paleiskite Manager savo kompiuteryje, kad visa jūsų komanda galėtų juo naudotis per naršyklę. Diegimas, parinktys ir priežiūra."
sourceHash: "6dc7d03bb100"
---
Serverio leidimas yra Manager, veikiantis kaip privati svetainė jūsų valdomame kompiuteryje. Visi jūsų komandos nariai atveria jį naršyklėje ir vienu metu dirba tose pačiose įmonėse.

Jei nenorite patys prižiūrėti serverio, [debesijos leidimas](https://www.manager.cloud) yra tas pats, tik priegloba pasirūpinama už jus.

## Ko jums reikia

- Kompiuterio, kuris lieka įjungtas, kol žmonėms reikia prieigos: „Windows“, „macOS“ arba „Linux“.
- Naršyklės kiekvieno žmogaus įrenginyje.

Nereikia nei duomenų bazės, nei jokios kitos programinės įrangos.

## Diegimas ir paleidimas

1. Atsisiųskite savo sistemai skirtą serverio leidimą iš [www.manager.io](https://www.manager.io/server-edition/) ir išskleiskite.
2. Paleiskite jį:
   - „Windows“: dukart spustelėkite `ManagerServer.exe`.
   - „macOS“ arba „Linux“: terminale įvykdykite `./ManagerServer`.
3. Atsidaro langas, rodantis, kad serveris veikia. Palikite jį atidarytą. Uždarius langą, serveris sustabdomas.
4. Tame pačiame kompiuteryje atverkite naršyklę ir eikite adresu `http://localhost:5000`.

Pirmą kartą naudotojo vardas `administrator` būna jau įrašytas, o jūs pasirenkate jo slaptažodį.

## Kaip leisti prisijungti kitiems

Kiti jūsų tinklo žmonės atveria adresą, sudarytą iš `http://`, serverio kompiuterio vardo arba adreso ir `:5000`, pavyzdžiui, `http://office-pc:5000`.

- Serverio kompiuterio užkardoje leiskite gaunamuosius ryšius į tą prievadą.
- Kiekvienam žmogui sukurkite naudotoją: žr. [Naudotojai ir teisės](/admin/users-and-permissions/).

## Parinktys

Paleiskite serverį su parinktimis, kad pakeistumėte, kaip jis veikia.

| Parinktis | Ką daro | Pavyzdys |
|---|---|---|
| `--urls` | Nustato adresą ir prievadą, kuriuo klausomasi | `--urls http://*:8080` |
| `--path` | Nustato duomenų aplanką | `--path /srv/manager-data` |
| `--smtp` | Leidžia naudotojams atkurti pamirštus slaptažodžius el. paštu | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Yra konteinerio atvaizdas.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Duomenys konteineryje yra aplanke `/data`: laikykite jį tome, kaip parodyta aukščiau, kad jis išliktų po naujinimų. Konteinerio viduje serveris klausosi 8080 prievadu.

## Prieiga ne iš biuro

Manager pats ryšio nešifruoja. Prieš padarydami jį pasiekiamą iš interneto, pastatykite jį už atvirkštinio tarpinio serverio, užtikrinančio HTTPS, arba junkitės prie jo per VPN. Jei šis sakinys jums nieko nesako, verčiau naudokite debesijos leidimą: suklydus čia, jūsų apskaita tampa prieinama pašaliniams.

Taip pat kiekvienam naudotojui įjunkite kelių veiksnių autentifikavimą.

## Kur yra duomenys

Duomenų aplanke, kurio vietą serveris parodo pasileisdamas. Pagal numatytuosius nustatymus tai `Manager.io` paskyros, kuria paleistas serveris, dokumentų aplanke. Kas yra viduje, žr. [Įmonės perkėlimas](/admin/moving-data/).

## Atsarginės kopijos

Reguliariai darykite **viso duomenų aplanko** atsarginę kopiją: įmonių, priedų ir naudotojų. Nukopijuokite jį į kitą kompiuterį arba į debesijos saugyklą. Atskirų įmonių atsargines kopijas taip pat galima daryti naršyklėje mygtuku `Backup`. Žr. [Atsarginės kopijos ir atkūrimas](/admin/backup/).

## Atnaujinimas

1. Pasidarykite duomenų aplanko atsarginę kopiją.
2. Sustabdykite serverį.
3. Programos failus pakeiskite naujos versijos failais. Jei naudojate Docker, atsisiųskite naują atvaizdą ir sukurkite konteinerį iš naujo.
4. Paleiskite serverį.

Jūsų duomenų aplankas yra atskirtas nuo programos ir lieka nepaliestas. Įmonės atnaujinamos, kai atveriamos pirmą kartą. Po to grįžti prie senesnės versijos nebegalima, todėl pirmiausia ir darote atsarginę kopiją.

## Pamirštas administratoriaus slaptažodis

1. Sustabdykite serverį.
2. Duomenų aplanke atverkite aplanką ``Users`` ir ištrinkite failą, pavadintą `administrator`.
3. Paleiskite serverį. Jūsų paprašoma sukurti naują administratoriaus slaptažodį.

Šią procedūrą serveris parodo kaskart pasileisdamas.

## Perėjimas iš darbalaukio į serverį

Kiekvienai įmonei: `Backup` darbalaukio leidime, tada `Add Business` → `Import Business` serveryje. Žr. [Įmonės perkėlimas](/admin/moving-data/).
