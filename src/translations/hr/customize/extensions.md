---
title: "Ekstenzije"
description: "Dodaci koji postavljaju poreze vaše države, izrađuju kontni plan, donose teme za dokumente i još mnogo toga."
sourceHash: "388f8d754fd8"
---
Ekstenzije dodaju Manageru ono što nije ugrađeno za sve: porezne postavke i prijave za pojedine države, gotove kontne planove, dizajne dokumenata i alate za posebne poslove.

## Pronalaženje i otvaranje ekstenzije

Kliknite `Extensions` na gornjoj traci. Imenik navodi što je dostupno, grupirano po regijama i usklađeno s vašim jezikom.

Među ostalim, tu ćete naći:

| Vrsta | Primjeri |
|---|---|
| Alati za postavljanje | Alat za izradu kontnog plana; alat koji kopira postavke iz jednog poslovanja u drugo |
| Izgled | Teme za dokumente |
| Paketi za države | Porezne stope, porezne prijave i pomagala za plaće za pojedine države, među njima Australiju, Ujedinjenu Kraljevinu, Irsku, Novi Zeland, Nizozemsku, Južnu Afriku, Ujedinjene Arapske Emirate, Saudijsku Arabiju, Bahrein, Oman i Ganu |
| Zajednica | Ekstenzije koje su napisali drugi korisnici |

Kliknite ekstenziju da je otvorite. Otvara se u oknu pokraj onoga na čemu radite.

::: tip Pri postavljanju počnite ovdje
Ako postoji paket za vašu državu, pokrenite ga prije nego što ručno kreirate porezne stope. Štedi vrijeme i ispravno postavlja kategorije izvješća.
:::

## Što ekstenzija može raditi

Ekstenzija je mala web-stranica koja radi s podacima vaše tvrtke putem Managerova programskog sučelja. Djeluje kao **vi**: može vidjeti i mijenjati samo ono što smije vaš korisnik. Ne može sama sebi dati veća prava pristupa.

To znači i da ekstenzija može mijenjati vaše podatke. Prije pokretanja ekstenzije koja nešto mijenja napravite [sigurnosnu kopiju](/admin/backup/).

## Prilagođeni gumbi

Prilagođeni gumb stavlja ekstenziju na određeni zaslon, pa je udaljena jedan klik ondje gdje vam treba.

Idite na `Settings` → `Custom Buttons` i kliknite `New Custom Button`.

| Polje | Što unijeti |
|---|---|
| `Name` | Natpis na gumbu |
| Izvor | Ili vanjska web-adresa koja počinje s https ili HTML same stranice |
| `Placement` | Zaslon na kojem se gumb pojavljuje, na primjer pregled izlaznog računa |

## Pisanje vlastite ekstenzije

Ako znate napisati web-stranicu, znate napisati i ekstenziju. Ona s Managerom komunicira putem istog sučelja koje je opisano u vodiču [API](/admin/api/). Dokumentacija za razvojne programere nalazi se na [www.manager.io](https://www.manager.io/extend/).

## Starije skriptne ekstenzije

Tvrtke koje su koristile raniju vrstu ekstenzija nalaze ih pod `Settings` → `Obsolete Features`. Zadržane su kako bi stare datoteke i dalje radile i ne treba ih koristiti ni za što novo.
