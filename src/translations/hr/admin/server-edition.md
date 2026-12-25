---
title: "Poslužiteljsko izdanje"
description: "Pokrenite Manager na vlastitom računalu kako bi ga cijeli vaš tim mogao upotrebljavati iz preglednika. Instalacija, opcije i održavanje."
sourceHash: "6dc7d03bb100"
---
Poslužiteljsko izdanje je Manager kao privatna web-stranica na računalu kojim upravljate vi. Svi u vašem timu otvaraju ga u web-pregledniku i rade u istim poslovanjima u isto vrijeme.

Ako poslužitelj radije ne biste održavali sami, [izdanje u oblaku](https://www.manager.cloud) isto je to, samo što ga netko drugi održava za vas.

## Što vam treba

- Računalo koje ostaje uključeno dok ljudima treba pristup: Windows, macOS ili Linux.
- Web-preglednik na uređaju svake osobe.

Nije potrebna baza podataka ni drugi softver.

## Instalacija i pokretanje

1. Preuzmite poslužiteljsko izdanje za svoj sustav s [www.manager.io](https://www.manager.io/server-edition/) i raspakirajte ga.
2. Pokrenite ga:
   - Windows: dvaput kliknite `ManagerServer.exe`.
   - macOS ili Linux: u terminalu pokrenite `./ManagerServer`.
3. Prozor pokazuje da poslužitelj radi. Ostavite ga otvorenim. Ako ga zatvorite, poslužitelj se zaustavlja.
4. Na istom računalu otvorite preglednik i idite na `http://localhost:5000`.

Prvi put korisničko ime `administrator` već je upisano, a vi birate njegovu lozinku.

## Omogućite drugima da se povežu

Drugi ljudi u vašoj mreži otvaraju `http://`, zatim naziv ili adresu poslužiteljskog računala i `:5000`, na primjer `http://office-pc:5000`.

- U vatrozidu poslužiteljskog računala dopustite dolazne veze na taj port.
- Izradite korisnika za svaku osobu: pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).

## Opcije

Pokrenite poslužitelj s opcijama da biste promijenili način na koji radi.

| Opcija | Čemu služi | Primjer |
|---|---|---|
| `--urls` | Postavlja adresu i port na kojima poslužitelj sluša | `--urls http://*:8080` |
| `--path` | Postavlja mapu s podacima | `--path /srv/manager-data` |
| `--smtp` | Omogućuje korisnicima da zaboravljenu lozinku ponovno postave e-poštom | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Postoji slika kontejnera.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Podaci se nalaze u `/data` unutar kontejnera: držite ih na volumenu, kao u primjeru iznad, kako bi preživjeli ažuriranja. Unutar kontejnera poslužitelj sluša na portu 8080.

## Pristup izvan ureda

Manager sam ne šifrira vezu. Prije nego što ga učinite dostupnim s interneta, stavite ga iza obrnutog proxyja koji osigurava HTTPS ili mu pristupajte preko VPN-a. Ako vam ta rečenica ništa ne znači, radije upotrijebite izdanje u oblaku: pogreška ovdje izlaže vaše račune.

Uključite i višefaktorsku autentifikaciju za svakog korisnika.

## Gdje su podaci

U mapi s podacima, koju poslužitelj ispisuje pri pokretanju. Prema zadanim postavkama to je `Manager.io` unutar mape Dokumenti korisničkog računa pod kojim poslužitelj radi. Što se u njoj nalazi, pogledajte u vodiču [Premještanje poslovanja](/admin/moving-data/).

## Sigurnosne kopije

Redovito izrađujte sigurnosnu kopiju **cijele mape s podacima**: poslovanja, priloga i korisnika. Kopirajte je na drugo računalo ili u pohranu u oblaku. Sigurnosna kopija pojedinog poslovanja može se izraditi i iz preglednika gumbom `Backup`. Pogledajte [Sigurnosna kopija i vraćanje podataka](/admin/backup/).

## Ažuriranje

1. Napravite sigurnosnu kopiju mape s podacima.
2. Zaustavite poslužitelj.
3. Zamijenite programske datoteke novom verzijom. Uz Docker preuzmite novu sliku i ponovno izradite kontejner.
4. Pokrenite poslužitelj.

Vaša mapa s podacima odvojena je od programa i ostaje netaknuta. Poslovanja se nadograđuju pri prvom otvaranju. Nakon toga ne možete se vratiti na stariju verziju i zato najprije izrađujete sigurnosnu kopiju.

## Zaboravljena lozinka administratora

1. Zaustavite poslužitelj.
2. U mapi s podacima otvorite mapu ``Users`` i izbrišite datoteku pod nazivom `administrator`.
3. Pokrenite poslužitelj. Program traži da izradite novu lozinku administratora.

Poslužitelj ispisuje ovaj postupak pri svakom pokretanju.

## Prelazak sa stolnog računala na poslužitelj

Za svako poslovanje: `Backup` na stolnom računalu, zatim `Add Business` → `Import Business` na poslužitelju. Pogledajte [Premještanje poslovanja](/admin/moving-data/).
