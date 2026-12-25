---
title: "Instalați Manager și creați o companie"
navTitle: "Instalarea și crearea unei companii"
description: "Descărcați ediția desktop, instalați-o, creați prima companie și introduceți datele ei."
sourceHash: "33e4dbfb909d"
---
Acest ghid folosește ediția desktop, care este gratuită. Dacă folosiți ediția cloud sau server, treceți direct la [Creați o companie](#create-a-business): de acolo încolo totul este la fel.

## Descărcați și instalați

1. Mergeți la [www.manager.io/download](https://www.manager.io/download/).
2. Descărcați fișierul pentru calculatorul dumneavoastră și deschideți-l.

| Sistem | Cerințe | Fișier |
|---|---|---|
| Windows | Windows 10 (64 de biți) sau mai nou | `Manager-x64.appx` |
| macOS | macOS 12 sau mai nou | `Manager-arm64.dmg` pentru Apple Silicon, `Manager-x64.dmg` pentru Intel |
| Linux | Ubuntu 20.04, Fedora 38 sau mai nou (64 de biți) | `Manager-x86_64.AppImage` |

Pentru a-l folosi nu aveți nevoie de cont, de cheie de licență sau de conexiune la internet.

## Creați o companie

Când Manager se deschide, vedeți ecranul `Businesses`. Acesta arată toate companiile pe care le țineți în Manager. Prima dată este gol.

1. Faceți clic pe `Add Business`, apoi pe `Create New Business`.
2. Scrieți numele în câmpul `Business Name`.
3. Faceți clic pe `Create New Business`.

Manager deschide noua companie. Ea are patru taburi în partea stângă: `Summary`, `Journal Entries`, `Reports` și `Settings`.

::: tip O companie sau mai multe?
O „companie” în Manager înseamnă o singură contabilitate. Dacă aveți două entități juridice separate, creați două companii. Dacă aveți o singură entitate cu mai multe puncte de lucru sau activități, creați o singură companie și folosiți [diviziile](/accountants/divisions-and-projects/).
:::

## Introduceți datele companiei

1. Mergeți la tabul `Settings`.
2. Faceți clic pe `Business Details`.
3. Introduceți numele și adresa. Ele sunt tipărite în partea de sus a facturilor și a celorlalte documente.
4. Pentru a adăuga o siglă, folosiți câmpul `Image`.
5. Faceți clic pe `Update`.

`Address` este o singură casetă, tipărită exact așa cum o completați. Puneți în ea tot ce au nevoie clienții să știe despre dumneavoastră: adresa poștală, numărul de telefon, adresa de e-mail. Tot acolo puteți trece codul fiscal sau numărul de înregistrare al firmei, ori îl puteți pune într-un [câmp personalizat](/customize/custom-fields/) plasat pe `Business Details`.

::: note Două nume
O companie are două nume. Numele pe care l-ați scris când ați creat-o este numele fișierului ei și cel afișat în ecranul `Businesses`. `Business Name` din `Business Details` este numele tipărit pe facturi și rapoarte. Ele pot fi diferite: un nume scurt în listă, denumirea comercială completă pe documente. Dacă lăsați gol câmpul `Business Name`, documentele arată primul nume.
:::

## Stabiliți valuta și formatele

Tot în `Settings`:

- `Currencies` → `Base Currency`: introduceți codul (de exemplu USD), denumirea și simbolul. Valuta de referință este moneda în care sunt întocmite rapoartele. Stabiliți-o înainte de a introduce tranzacții.
- `Date & Number Format`: alegeți cum sunt afișate datele, orele și numerele și cu ce zi începe săptămâna în calendarul din care alegeți datele. Aceste formate aparțin acestei companii. O altă companie poate folosi altele.

Dacă lucrați cu mai multe valute, citiți mai târziu [Cum funcționează lucrul cu mai multe valute](/currencies/how-it-works/). Deocamdată nu aveți nevoie.

## Datele se salvează pe măsură ce lucrați

Nu există un buton de salvare pentru companie în întregul ei. De fiecare dată când faceți clic pe `Create` sau pe `Update` într-un formular, modificarea este scrisă pe disc.

Fiecare companie este un singur fișier, care poartă numele companiei și are extensia `.manager`. În ediția desktop, aceste fișiere se află într-un dosar numit `Manager.io` din dosarul Documente. Ca să le păstrați în siguranță, faceți copii de siguranță: vedeți [Copii de siguranță și restaurare](/admin/backup/).

## Ce urmează

- [Orientarea în program](/start/tour/)
- [Alegeți taburile](/start/tabs/)
- [Primele dumneavoastră tranzacții](/start/first-transactions/)
- [Exersați într-o companie de test](/start/practice-business/)
