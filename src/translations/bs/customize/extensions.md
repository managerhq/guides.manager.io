---
title: "Ekstenzije"
description: "Dodaci koji podešavaju poreze vaše zemlje, grade kontni plan, donose teme za dokumente i još mnogo toga."
sourceHash: "388f8d754fd8"
---
Ekstenzije dodaju Manageru ono što nije ugrađeno za sve: porezne postavke i prijave za pojedine zemlje, gotove kontne planove, dizajne dokumenata i alate za posebne poslove.

## Pronalaženje i otvaranje ekstenzije

Kliknite na `Extensions` na gornjoj traci. Katalog navodi šta je dostupno, grupisano po regijama i usklađeno s vašim jezikom.

Između ostalog, naći ćete:

| Vrsta | Primjeri |
|---|---|
| Alati za podešavanje | Alat za izradu kontnog plana; alat koji kopira postavke iz jednog poslovanja u drugo |
| Izgled | Teme za dokumente |
| Paketi za zemlje | Šifre poreza, porezne prijave i pomagala za obračun plata za pojedine zemlje, među kojima su Australija, Ujedinjeno Kraljevstvo, Irska, Novi Zeland, Nizozemska, Južna Afrika, Ujedinjeni Arapski Emirati, Saudijska Arabija, Bahrein, Oman i Gana |
| Zajednica | Ekstenzije koje su napisali drugi korisnici |

Kliknite na ekstenziju da je otvorite. Otvara se u panelu pored onoga na čemu radite.

::: tip Počnite ovdje kada podešavate poslovanje
Ako postoji paket za vašu zemlju, pokrenite ga prije nego što ručno kreirate šifre poreza. Štedi vrijeme i ispravno postavlja kategorije za izvještavanje.
:::

## Šta ekstenzija može raditi

Ekstenzija je mala web stranica koja radi s podacima vaše firme preko Managerovog programskog interfejsa. Ona djeluje kao **vi**: može vidjeti i mijenjati samo ono što je dozvoljeno vašem korisniku. Ne može sama sebi dati veći pristup.

To također znači da ekstenzija može promijeniti vaše podatke. Prije nego što pokrenete ekstenziju koja pravi izmjene, napravite [sigurnosnu kopiju](/admin/backup/).

## Prilagođena dugmad

Prilagođeno dugme postavlja ekstenziju na određeni ekran, tako da je na jedan klik od vas tamo gdje vam treba.

Idite na `Settings` → `Custom Buttons` i kliknite na `New Custom Button`.

| Polje | Šta unijeti |
|---|---|
| `Name` | Natpis na dugmetu |
| Izvor | Ili vanjska web adresa koja počinje sa https, ili HTML same stranice |
| `Placement` | Ekran na kojem se dugme pojavljuje, na primjer pregled prodajne fakture |

## Pisanje vlastite ekstenzije

Ako znate napisati web stranicu, možete napisati i ekstenziju. Ona komunicira s Managerom preko istog interfejsa koji je opisan u vodiču [API](/admin/api/). Dokumentacija za programere nalazi se na [www.manager.io](https://www.manager.io/extend/).

## Starije skriptne ekstenzije

Poslovanja koja su koristila raniju vrstu ekstenzija nalaze ih pod `Settings` → `Obsolete Features`. Zadržane su da bi stare datoteke i dalje radile i ne treba ih koristiti ni za šta novo.
