---
title: "Ponavljajoče se transakcije"
description: "Nastavite izdane in prejete račune, plačilne liste in temeljnice, ki se ponavljajo, ter jih vsako obdobje ustvarite z nekaj kliki."
sourceHash: "1a0ba54e5fab"
---
Nekatere transakcije so vsak mesec enake: najemnina, račun za pavšal, plača, obrok posojila. Ponavljajoča se transakcija je predloga z urnikom. Ko zapade, vas Manager opomni in dokument ustvari namesto vas.

## Kaj se lahko ponavlja

Prodajne ponudbe, naročila, izdani računi, naročilnice, prejeti računi, prejemi, plačila, prenosi sredstev med računi, plačilne liste in temeljnice. Vsaka vrsta je na voljo, ko je vklopljen njen zavihek.

## Ustvarjanje

**Iz obstoječega dokumenta** (najlažje): odprite dokument z gumbom `View`, kliknite `Copy to` in izberite `New Recurring Sales Invoice` ali ustrezno možnost za drugo vrsto dokumenta. Manager kopira vsebino, vi dodate urnik.

**Od začetka:** odprite `Settings` → `Recurring Transactions`, izberite vrsto in kliknite gumb `New Recurring …`.

### Urnik

| Polje | Pomen |
|---|---|
| Naslednji datum izdaje | Datum, ki naj ga nosi naslednji dokument |
| `Every` | Kako pogosto: število mesecev, tednov ali dni. Za letno ponavljanje uporabite 12 mesecev |
| Dan v mesecu | Pri mesečnih urnikih: isti dan vsak mesec ali zadnji dan |
| Konec | `Until further notice` ali na določen datum |

Preostali del obrazca je enak kot pri običajnem dokumentu: stranka ali dobavitelj, vrstice, zneski, davčne kode. Ponavljajoči se izdani računi imajo tudi plačilni rok v dnevih.

## Kako nastanejo

Ponavljajoče se transakcije **ne nastanejo neopazno**. Manager počaka na vašo potrditev, da se nič ne knjiži v vaše poslovne knjige in nič ne pošlje stranki brez vaše vednosti.

1. Ko nastopi naslednji datum predloge, se ob ustreznem zavihku prikaže število, na zavihku pa obvestilo, da ponavljajoče se transakcije čakajo.
2. Kliknite obvestilo, da vidite seznam čakajočih.
3. Označite tiste, ki jih želite ustvariti, in kliknite `Batch Create`.

Vsak dokument:

- dobi datum po urniku,
- dobi naslednjo samodejno številko in
- je odtlej običajen dokument. Če ga uredite, se predloga ne spremeni.

Naslednji datum predloge se nato premakne naprej za en interval.

::: tip Nadoknadite zaostanek
Če Managerja niste odprli tri mesece, mesečna predloga zaostaja za tri obdobja. Vsak klik na `Batch Create` ustvari eno obdobje, zato ga ponavljajte, dokler nič več ne čaka.
:::

## Spreminjanje ali ustavitev

Odprite `Settings` → `Recurring Transactions`, odprite predlogo in jo uredite. Spremembe veljajo za dokumente, ustvarjene od takrat naprej. Če jo želite ustaviti, nastavite končni datum ali predlogo izbrišite. Na že ustvarjene dokumente to ne vpliva.

Če želite preskočiti eno obdobje, na primer ko stranka za en mesec prekine naročnino, uredite predlogo in naslednji datum izdaje premaknite naprej na naslednji datum, ko dokument res želite.

Če želite spremeniti samo en dokument, ga najprej ustvarite in nato uredite dokument.

## Stvari, ki se nekoliko spreminjajo

Če se znesek vsakič spremeni, na primer pri računu za elektriko, ponavljajoča se transakcija vseeno prihrani delo: ustvarite jo s seznama čakajočih, nato pa na dokumentu popravite znesek.

## Zamisli

| Ponavljajoči se dokument | Za kaj |
|---|---|
| Izdani račun | Najemnina, zaračunana najemnikom, pavšali, naročnine, vzdrževalne pogodbe |
| Prejeti račun | Najemnina, lizing, obroki zavarovanja, naročnine na programsko opremo |
| Plačilo | Obroki posojil, trajni nalogi |
| Plačilna lista | Zaposleni s stalno plačo |
| Temeljnica | Postopno mesečno prenašanje vnaprej plačanih zneskov med stroške, mesečno vračunavanje |
| Prenos sredstev med računi | Redni prenos na varčevalni račun ali račun za davčno rezervo |
