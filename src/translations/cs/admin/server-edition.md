---
title: "Serverová edice"
description: "Provozujte Manager na vlastním počítači, aby ho celý váš tým mohl používat z prohlížeče. Instalace, volby a údržba."
sourceHash: "6dc7d03bb100"
---
Serverová edice je Manager jako soukromý web na počítači, který máte pod kontrolou. Každý člen vašeho týmu ho otevře ve webovém prohlížeči a všichni pracují ve stejných firmách současně.

Pokud server sami provozovat nechcete, [cloudová edice](https://www.manager.cloud) je totéž, jen ji někdo hostuje za vás.

## Co potřebujete

- Počítač, který zůstává zapnutý, dokud lidé potřebují přístup: Windows, macOS nebo Linux.
- Webový prohlížeč na zařízení každého uživatele.

Žádná databáze ani jiný software nejsou potřeba.

## Instalace a spuštění

1. Stáhněte si serverovou edici pro svůj systém z [www.manager.io](https://www.manager.io/server-edition/) a rozbalte ji.
2. Spusťte ji:
   - Windows: dvakrát klikněte na `ManagerServer.exe`.
   - macOS nebo Linux: spusťte v terminálu `./ManagerServer`.
3. Okno ukazuje, že server běží. Nechte ho otevřené. Když ho zavřete, server se zastaví.
4. Na stejném počítači otevřete prohlížeč a přejděte na `http://localhost:5000`.

Při prvním spuštění je předvyplněno uživatelské jméno `administrator` a vy si k němu zvolíte heslo.

## Připojení ostatních

Ostatní lidé ve vaší síti otevřou adresu složenou z `http://`, názvu nebo adresy počítače se serverem a `:5000`, například `http://office-pc:5000`.

- Ve firewallu počítače se serverem povolte příchozí připojení na tento port.
- Každému člověku vytvořte uživatele: viz [Uživatelé a oprávnění](/admin/users-and-permissions/).

## Volby

Spusťte server s volbami, kterými změníte jeho chování.

| Volba | Co dělá | Příklad |
|---|---|---|
| `--urls` | Nastaví adresu a port, na kterých server naslouchá | `--urls http://*:8080` |
| `--path` | Nastaví datovou složku | `--path /srv/manager-data` |
| `--smtp` | Umožní uživatelům obnovit zapomenuté heslo e-mailem | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

K dispozici je obraz kontejneru.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Data jsou uvnitř kontejneru ve složce `/data`: mějte ji na svazku, jako v příkladu výše, aby přežila aktualizace. Uvnitř kontejneru server naslouchá na portu 8080.

## Přístup mimo kancelář

Manager sám spojení nešifruje. Než ho zpřístupníte z internetu, umístěte ho za reverzní proxy, která zajistí HTTPS, nebo se k němu připojujte přes VPN. Pokud vám tato věta nic neříká, použijte raději cloudovou edici: chyba v tomto nastavení vystaví vaše účetnictví cizím lidem.

Zapněte také vícefaktorové ověřování pro každého uživatele.

## Kde jsou data

V datové složce, kterou server vypíše při spuštění. Ve výchozím nastavení je to složka `Manager.io` ve složce Dokumenty účtu, pod kterým server běží. Co v ní je, popisuje návod [Přesun firmy](/admin/moving-data/).

## Zálohování

Pravidelně zálohujte **celou datovou složku**: firmy, přílohy i uživatele. Zkopírujte ji na jiný počítač nebo do cloudového úložiště. Jednotlivé firmy lze zálohovat také z prohlížeče tlačítkem `Backup`. Viz [Zálohování a obnova](/admin/backup/).

## Aktualizace

1. Zálohujte datovou složku.
2. Zastavte server.
3. Nahraďte soubory programu novou verzí. V Dockeru stáhněte nový obraz a kontejner vytvořte znovu.
4. Spusťte server.

Vaše datová složka je od programu oddělená a aktualizace se jí nedotkne. Firmy se převedou na novou verzi při prvním otevření. Ke starší verzi se potom už vrátit nedá, a proto nejdřív zálohujete.

## Zapomenuté heslo administrátora

1. Zastavte server.
2. V datové složce otevřete složku ``Users`` a smažte soubor s názvem `administrator`.
3. Spusťte server. Budete vyzváni, abyste vytvořili nové heslo administrátora.

Server tento postup vypíše při každém spuštění.

## Přechod z desktopu na server

U každé firmy: `Backup` na desktopu, potom `Add Business` → `Import Business` na serveru. Viz [Přesun firmy](/admin/moving-data/).
