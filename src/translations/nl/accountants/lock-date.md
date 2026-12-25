---
title: "Blokkeerdatum"
description: "Voorkom dat transacties in een afgeronde periode worden toegevoegd, gewijzigd of verwijderd."
sourceHash: "39a4e0c0ca23"
---
Omdat Manager zijn rapporten uit je documenten berekent, verandert een wijziging in een oud document ook oude rapporten. Dat is handig zolang een periode open is en gevaarlijk zodra erover is gerapporteerd. De blokkeerdatum beschermt afgeronde perioden.

## De blokkeerdatum instellen

1. Ga naar `Settings` → `Lock Date`.
2. Vink `Lock accounting periods` aan.
3. Vul bij `Until` de laatste dag in van de periode die je wilt beschermen.
4. Klik op `Update`.

Zolang er een blokkeerdatum is ingesteld, staat er bovenaan in het bedrijf een hangslot. Houd de muisaanwijzer erboven om de datum te zien. Klik erop om direct naar het formulier `Lock Date` te gaan.

## Wat de blokkeerdatum tegenhoudt

Transacties met een datum **op of vóór** de blokkeerdatum kunnen niet worden:

- aangemaakt,
- verwijderd, of
- bewerkt op een manier die de cijfers in de boekhouding zou veranderen.

Zaken die de cijfers niet raken, zoals een omschrijving, kun je op een geblokkeerde transactie nog wel verbeteren.

Ook geblokkeerd zijn:

- wisselkoersen en kostprijzen per eenheid van voorraadartikelen met een datum in de geblokkeerde periode,
- `Batch Delete` van geblokkeerde transacties,
- geïmporteerde bankafschriftregels met een datum op of vóór de blokkeerdatum; die worden overgeslagen.

`Inventory Cost Correction` herberekent alleen datums na de blokkeerdatum.

## Wanneer je de datum verschuift

| Wanneer | Zet de blokkeerdatum op |
|---|---|
| Je hebt een belastingaangifte over een periode ingediend | De laatste dag van die periode |
| Je accountant heeft de jaarrekening afgerond | De datum van het jaareinde |
| Je hebt een maand afgerond en gecontroleerd | De laatste dag van die maand, als je per maand grip wilt houden |

## Een geblokkeerde periode wijzigen

Als je in een geblokkeerde periode iets moet corrigeren:

1. Ga naar `Settings` → `Lock Date` en zet de datum terug, of haal het vinkje weg.
2. Breng de wijziging aan.
3. Stel de blokkeerdatum opnieuw in.

Zolang de blokkering is uitgeschakeld, wordt het hangslot open getoond, als herinnering om haar weer in te schakelen.

De blokkeerdatum is een bescherming tegen vergissingen, geen beveiligingsbarrière: iedereen die de instelling `Lock Date` kan openen, kan haar wijzigen. Geef dat recht bij de server- en cloudeditie alleen aan de mensen die het horen te hebben. Zie [Gebruikers en rechten](/admin/users-and-permissions/).

::: warning Denk na voordat je de blokkering opheft
Als cijfers over de periode al naar de belastingdienst, een bank of aandeelhouders zijn gegaan, betekent een wijziging dat de boekhouding niet meer aansluit op wat is gerapporteerd. Vaak is het beter om de correctie in de lopende periode te boeken en te noteren waarom.
:::
