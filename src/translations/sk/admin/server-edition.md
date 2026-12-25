---
title: "Serverová verzia"
description: "Prevádzkujte Manager na vlastnom počítači, aby ho celý váš tím mohol používať z prehliadača. Inštalácia, možnosti a údržba."
sourceHash: "6dc7d03bb100"
---
Serverová verzia je Manager ako súkromná webová stránka na počítači, ktorý máte pod kontrolou. Každý člen vášho tímu si ju otvorí vo webovom prehliadači a všetci pracujú v tých istých firmách súčasne.

Ak nechcete prevádzkovať server sami, [cloudová verzia](https://www.manager.cloud) je to isté, len hostované za vás.

## Čo potrebujete

- Počítač, ktorý zostáva zapnutý, kým ľudia potrebujú prístup: Windows, macOS alebo Linux.
- Webový prehliadač na zariadení každého používateľa.

Nie je potrebná žiadna databáza ani iný softvér.

## Inštalácia a spustenie

1. Stiahnite si serverovú verziu pre svoj systém z [www.manager.io](https://www.manager.io/server-edition/) a rozbaľte ju.
2. Spustite ju:
   - Windows: dvakrát kliknite na `ManagerServer.exe`.
   - macOS alebo Linux: v termináli spustite `./ManagerServer`.
3. Okno ukazuje, že server beží. Nechajte ho otvorené. Jeho zatvorením sa server zastaví.
4. Na tom istom počítači otvorte prehliadač a prejdite na adresu `http://localhost:5000`.

Pri prvom spustení je vyplnené používateľské meno `administrator` a vy mu zvolíte heslo.

## Pripojenie ďalších ľudí

Ostatní ľudia vo vašej sieti otvoria adresu, ktorá sa skladá z `http://`, názvu alebo adresy serverového počítača a `:5000`, napríklad `http://office-pc:5000`.

- Vo firewalle serverového počítača povoľte prichádzajúce pripojenia na tento port.
- Pre každú osobu vytvorte používateľa: pozrite si [Používatelia a povolenia](/admin/users-and-permissions/).

## Možnosti

Spustením servera s možnosťami zmeníte spôsob, akým beží.

| Možnosť | Čo robí | Príklad |
|---|---|---|
| `--urls` | Nastaví adresu a port, na ktorých server počúva | `--urls http://*:8080` |
| `--path` | Nastaví dátový priečinok | `--path /srv/manager-data` |
| `--smtp` | Umožní používateľom obnoviť zabudnuté heslo e-mailom | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

K dispozícii je obraz kontajnera.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Údaje sú v kontajneri v priečinku `/data`: majte ho na zväzku, ako je uvedené vyššie, aby prežil aktualizácie. Vnútri kontajnera server počúva na porte 8080.

## Prístup mimo vašej kancelárie

Manager sám spojenie nešifruje. Skôr než ho sprístupníte z internetu, umiestnite ho za reverzný proxy server, ktorý zabezpečí HTTPS, alebo sa k nemu pripájajte cez VPN. Ak vám táto veta nič nehovorí, použite radšej cloudovú verziu: chyba v tomto nastavení vystaví vaše účtovníctvo cudzím očiam.

Zapnite tiež viacfaktorovú autentifikáciu pre každého používateľa.

## Kde sú údaje

V dátovom priečinku, ktorý server vypíše pri spustení. Predvolene je to `Manager.io` v priečinku Dokumenty účtu, pod ktorým server beží. Čo je vnútri, nájdete v návode [Presun firmy](/admin/moving-data/).

## Zálohovanie

Pravidelne zálohujte **celý dátový priečinok**: firmy, prílohy aj používateľov. Skopírujte ho na iný počítač alebo do cloudového úložiska. Jednotlivé firmy možno zálohovať aj z prehliadača tlačidlom `Backup`. Pozrite si [Zálohovanie a obnova](/admin/backup/).

## Aktualizácia

1. Zálohujte dátový priečinok.
2. Zastavte server.
3. Nahraďte programové súbory novou verziou. Pri Dockeri stiahnite nový obraz a kontajner vytvorte znova.
4. Spustite server.

Váš dátový priečinok je oddelený od programu a aktualizácia sa ho nedotkne. Firmy sa aktualizujú pri prvom otvorení. Potom sa už k staršej verzii vrátiť nedá, a preto najprv zálohujete.

## Zabudnuté heslo administrátora

1. Zastavte server.
2. V dátovom priečinku otvorte priečinok ``Users`` a vymažte súbor s názvom `administrator`.
3. Spustite server. Budete vyzvaní, aby ste vytvorili nové heslo administrátora.

Server tento postup vypíše pri každom spustení.

## Prechod z desktopu na server

Pre každú firmu: `Backup` na desktope, potom `Add Business` → `Import Business` na serveri. Pozrite si [Presun firmy](/admin/moving-data/).
