---
title: "Serversko izdanje"
description: "Pokrenite Manager na vlastitom računaru tako da ga cijeli vaš tim može koristiti iz svojih preglednika. Instalacija, opcije i održavanje."
sourceHash: "6dc7d03bb100"
---
Serversko izdanje je Manager kao privatna web stranica na računaru koji je pod vašom kontrolom. Svi u vašem timu otvaraju ga u web pregledniku i rade u istim poslovanjima u isto vrijeme.

Ako radije ne biste sami održavali server, [cloud izdanje](https://www.manager.cloud) je isto to, samo što ga neko hostuje za vas.

## Šta vam treba

- Računar koji ostaje uključen dok je ljudima potreban pristup: Windows, macOS ili Linux.
- Web preglednik na uređaju svake osobe.

Nije potrebna nikakva baza podataka niti drugi softver.

## Instalacija i pokretanje

1. Preuzmite serversko izdanje za svoj sistem s [www.manager.io](https://www.manager.io/server-edition/) i raspakujte ga.
2. Pokrenite ga:
   - Windows: dvaput kliknite na `ManagerServer.exe`.
   - macOS ili Linux: u terminalu pokrenite `./ManagerServer`.
3. Prozor pokazuje da server radi. Ostavite ga otvorenim. Ako ga zatvorite, server se zaustavlja.
4. Na istom računaru otvorite preglednik i idite na `http://localhost:5000`.

Prvi put je korisničko ime `administrator` već upisano, a vi birate njegovu lozinku.

## Omogućite drugima da se povežu

Ostali ljudi u vašoj mreži otvaraju `http://`, zatim naziv ili adresu serverskog računara i `:5000`, na primjer `http://office-pc:5000`.

- U vatrozidu serverskog računara dozvolite dolazne veze na taj port.
- Izradite korisnika za svaku osobu: pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).

## Opcije

Pokrenite server s opcijama da promijenite način na koji radi.

| Opcija | Šta radi | Primjer |
|---|---|---|
| `--urls` | Postavlja adresu i port na kojima server sluša | `--urls http://*:8080` |
| `--path` | Postavlja mapu s podacima | `--path /srv/manager-data` |
| `--smtp` | Omogućava korisnicima da zaboravljenu lozinku resetuju putem emaila | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Postoji slika kontejnera.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Podaci su u `/data` unutar kontejnera: držite ih na volumenu, kao gore, da prežive ažuriranja. Unutar kontejnera server sluša na portu 8080.

## Pristup izvan vaše kancelarije

Manager sam ne šifrira vezu. Prije nego što ga učinite dostupnim s interneta, stavite ga iza obrnutog proxyja (reverse proxy) koji obezbjeđuje HTTPS ili mu pristupajte preko VPN-a. Ako vam ta rečenica ništa ne znači, radije koristite cloud izdanje: greška u ovome izlaže vaše knjige.

Uključite i višefaktorsku autentifikaciju za svakog korisnika.

## Gdje su podaci

U mapi s podacima, čiju putanju server ispisuje pri pokretanju. Prema zadanim postavkama to je `Manager.io` unutar mape Documents onog računa pod kojim server radi. Šta se u njoj nalazi, pogledajte u vodiču [Premještanje poslovanja](/admin/moving-data/).

## Sigurnosna kopija

Redovno pravite sigurnosnu kopiju **cijele mape s podacima**: poslovanja, priloga i korisnika. Kopirajte je na drugi računar ili u pohranu u oblaku. Sigurnosna kopija pojedinačnih poslovanja može se napraviti i iz preglednika pomoću dugmeta `Backup`. Pogledajte [Sigurnosna kopija i vraćanje podataka](/admin/backup/).

## Ažuriranje

1. Napravite sigurnosnu kopiju mape s podacima.
2. Zaustavite server.
3. Zamijenite programske datoteke novom verzijom. Uz Docker, preuzmite novu sliku i ponovo izradite kontejner.
4. Pokrenite server.

Vaša mapa s podacima odvojena je od programa i ostaje netaknuta. Poslovanja se nadograđuju pri prvom otvaranju. Nakon toga se ne možete vratiti na stariju verziju, i zato prvo pravite sigurnosnu kopiju.

## Zaboravljena lozinka administratora

1. Zaustavite server.
2. U mapi s podacima otvorite mapu ``Users`` i izbrišite datoteku pod nazivom `administrator`.
3. Pokrenite server. Od vas se traži da izradite novu lozinku administratora.

Server ispisuje ovaj postupak pri svakom pokretanju.

## Prelazak s desktop izdanja na server

Za svako poslovanje: `Backup` na desktopu, zatim `Add Business` → `Import Business` na serveru. Pogledajte [Premještanje poslovanja](/admin/moving-data/).
