---
title: "Dodaci"
description: "Dodaci koji podešavaju poreze vaše zemlje, prave kontni okvir, donose teme za dokumente i još mnogo toga."
sourceHash: "388f8d754fd8"
---
Dodaci proširuju Manager onim što nije ugrađeno za sve korisnike: poreskim podešavanjima i prijavama za pojedine zemlje, gotovim kontnim okvirima, dizajnom dokumenata i alatima za posebne poslove.

## Pronalaženje i otvaranje dodatka

Kliknite na `Extensions` na gornjoj traci. Katalog prikazuje šta je dostupno, grupisano po regionima i usklađeno sa vašim jezikom.

Između ostalog, tu ćete naći:

| Vrsta | Primeri |
|---|---|
| Alati za podešavanje | Alat za izradu kontnog okvira; alat koji kopira podešavanja iz jednog preduzeća u drugo |
| Izgled | Teme za dokumente |
| Paketi za zemlje | Poreske šifre, poreske prijave i pomoćni alati za obračun zarada za pojedine zemlje, među kojima su Australija, Ujedinjeno Kraljevstvo, Irska, Novi Zeland, Holandija, Južna Afrika, Ujedinjeni Arapski Emirati, Saudijska Arabija, Bahrein, Oman i Gana |
| Zajednica | Dodaci koje su napisali drugi korisnici |

Kliknite na dodatak da biste ga otvorili. Otvara se u panelu pored onoga na čemu radite.

::: tip Počnite odavde kada podešavate program
Ako postoji paket za vašu zemlju, pokrenite ga pre nego što ručno kreirate poreske šifre. Tako štedite vreme, a kategorije za izveštavanje biće ispravne.
:::

## Šta dodatak može da radi

Dodatak je mala veb-stranica koja radi sa podacima vašeg preduzeća preko programskog interfejsa Managera. Deluje u **vaše ime**: može da vidi i menja samo ono što je dozvoljeno vašem korisniku. Ne može sam sebi da dodeli veća prava pristupa.

To znači i da dodatak može da izmeni vaše podatke. Pre pokretanja dodatka koji nešto menja napravite [rezervnu kopiju](/admin/backup/).

## Prilagođena dugmad

Prilagođeno dugme postavlja dodatak na određeni ekran, tako da vam je na jedan klik upravo tamo gde vam treba.

Idite na `Settings` → `Custom Buttons` i kliknite na `New Custom Button`.

| Polje | Šta se unosi |
|---|---|
| `Name` | Natpis na dugmetu |
| Izvor | Ili spoljna veb-adresa koja počinje sa https, ili HTML same stranice |
| `Placement` | Ekran na kome se dugme pojavljuje, na primer pregled izlazne fakture |

## Pisanje sopstvenog dodatka

Ako umete da napišete veb-stranicu, umete da napišete i dodatak. On komunicira sa Managerom preko istog interfejsa koji je opisan u vodiču [API](/admin/api/). Dokumentacija za programere nalazi se na [www.manager.io](https://www.manager.io/extend/).

## Stariji skript-dodaci

Preduzeća koja su koristila raniju vrstu dodataka nalaze ih pod `Settings` → `Obsolete Features`. Zadržani su da bi stare datoteke i dalje radile i ne treba ih koristiti ni za šta novo.
