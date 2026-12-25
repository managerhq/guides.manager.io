---
title: "Serversko izdanje"
description: "Pokrenite Manager na sopstvenom računaru da bi ceo vaš tim mogao da ga koristi iz pregledača. Instalacija, opcije i održavanje."
sourceHash: "6dc7d03bb100"
---
Serversko izdanje je Manager u obliku privatnog veb-sajta na računaru koji je pod vašom kontrolom. Svi u vašem timu otvaraju ga u veb-pregledaču i rade u istim preduzećima u isto vreme.

Ako ne želite sami da održavate server, [cloud izdanje](https://www.manager.cloud) je to isto, samo što ga neko hostuje za vas.

## Šta vam je potrebno

- Računar koji ostaje uključen dok je ljudima potreban pristup: Windows, macOS ili Linux.
- Veb-pregledač na uređaju svake osobe.

Nije potrebna baza podataka niti bilo koji drugi softver.

## Instalacija i pokretanje

1. Preuzmite serversko izdanje za svoj sistem sa [www.manager.io](https://www.manager.io/server-edition/) i raspakujte ga.
2. Pokrenite ga:
   - Windows: dvaput kliknite na `ManagerServer.exe`.
   - macOS ili Linux: pokrenite `./ManagerServer` u terminalu.
3. Prozor pokazuje da server radi. Ostavite ga otvorenim. Ako ga zatvorite, server se zaustavlja.
4. Na istom računaru otvorite pregledač i idite na `http://localhost:5000`.

Prvi put je korisničko ime `administrator` već upisano, a vi birate njegovu lozinku.

## Omogućite drugima da se povežu

Ostali u vašoj mreži otvaraju `http://`, zatim naziv ili adresu serverskog računara i `:5000`, na primer `http://office-pc:5000`.

- U zaštitnom zidu serverskog računara dozvolite dolazne veze na taj port.
- Kreirajte korisnika za svaku osobu: pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).

## Opcije

Pokrenite server s opcijama da biste promenili način na koji radi.

| Opcija | Šta radi | Primer |
|---|---|---|
| `--urls` | Postavlja adresu i port na kojima server osluškuje | `--urls http://*:8080` |
| `--path` | Postavlja fasciklu s podacima | `--path /srv/manager-data` |
| `--smtp` | Omogućava korisnicima da zaboravljenu lozinku resetuju e-poštom | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Postoji slika kontejnera.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Podaci su u `/data` unutar kontejnera: držite ih na volumenu, kao gore, da bi preživeli ažuriranja. Unutar kontejnera server osluškuje na portu 8080.

## Pristup izvan kancelarije

Manager sam ne šifruje vezu. Pre nego što ga učinite dostupnim s interneta, stavite ga iza obrnutog proksija koji obezbeđuje HTTPS ili mu pristupajte preko VPN-a. Ako vam ta rečenica ništa ne znači, koristite cloud izdanje: greška u ovome izlaže vaše računovodstvo neovlašćenom pristupu.

Uključite i višefaktorsku autentifikaciju za svakog korisnika.

## Gde su podaci

U fascikli s podacima, koju server ispisuje pri pokretanju. Podrazumevano je to `Manager.io` unutar fascikle Dokumenti naloga pod kojim server radi. Šta se u njoj nalazi, pogledajte u vodiču [Premeštanje preduzeća](/admin/moving-data/).

## Rezervne kopije

Redovno pravite rezervnu kopiju **cele fascikle s podacima**: preduzeća, priloga i korisnika. Kopirajte je na drugi računar ili u skladište u oblaku. Rezervna kopija pojedinačnog preduzeća može da se napravi i iz pregledača, pomoću dugmeta `Backup`. Pogledajte [Rezervna kopija i vraćanje podataka](/admin/backup/).

## Ažuriranje

1. Napravite rezervnu kopiju fascikle s podacima.
2. Zaustavite server.
3. Zamenite programske datoteke novom verzijom. Ako koristite Docker, preuzmite novu sliku i ponovo kreirajte kontejner.
4. Pokrenite server.

Vaša fascikla s podacima odvojena je od programa i ostaje netaknuta. Preduzeća se nadograđuju kada se prvi put otvore. Posle toga ne možete da se vratite na stariju verziju, i zato prvo pravite rezervnu kopiju.

## Zaboravljena administratorska lozinka

1. Zaustavite server.
2. U fascikli s podacima otvorite fasciklu ``Users`` i izbrišite datoteku pod nazivom `administrator`.
3. Pokrenite server. Od vas će se tražiti da zadate novu administratorsku lozinku.

Server ispisuje ovaj postupak pri svakom pokretanju.

## Prelazak s desktop izdanja na server

Za svako preduzeće: `Backup` na desktopu, zatim `Add Business` → `Import Business` na serveru. Pogledajte [Premeštanje preduzeća](/admin/moving-data/).
