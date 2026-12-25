---
title: "Špeciálne účty"
description: "Pružné miesto na pôžičky, kaucie, zádržné a všetko ostatné, pri čom potrebujete veľa samostatných zostatkov."
sourceHash: "d98f10bb54f2"
---
Niekedy potrebujete veľa účtov rovnakého druhu, každý s vlastným zostatkom, ktoré nie sú zákazníkmi, dodávateľmi, zamestnancami ani bankovými účtami. Keby ste pre každý z nich vytvorili samostatný účet v rozvrhu účtov, zaplnili by vám súvahu. Riešením sú špeciálne účty.

Špeciálny účet funguje ako zákazník alebo dodávateľ: má vlastný zostatok a všetky špeciálne účty jedného druhu sa sčítajú do jedného riadka súvahy.

## Na čo sa hodia

| Použitie | Každý špeciálny účet je | Kontrolný účet v skupine |
|---|---|---|
| Pôžičky, ktoré ste si vzali | Jedna pôžička | Záväzky |
| Pôžičky, ktoré ste poskytli | Jeden dlžník | Aktíva |
| Kaucie, ktoré držíte od zákazníkov alebo nájomcov | Jeden zákazník alebo nájomca | Záväzky |
| Kaucie, ktoré ste zaplatili | Jeden prenajímateľ alebo dodávateľ | Aktíva |
| Zádržné pri zmluvách | Jedna zmluva | Aktíva alebo záväzky |
| Peniaze v úschove pre klientov | Jeden klient | Záväzky |
| Účty pôžičiek konateľov alebo akcionárov | Jedna osoba | Záväzky alebo aktíva |
| Darčekové karty a kredit v obchode | Jedna karta alebo jeden zákazník | Záväzky |

Špeciálne účty sú výlučne súvahové účty. Nemožno ich použiť na výnosy ani náklady.

## Nastavenie

1. Zapnite `Special Accounts` cez `Customize`.
2. Rozhodnite, kam v súvahe patria. Predvolene sa každý špeciálny účet sčíta do jedného riadka s názvom `Special Accounts` v aktívach. Pre záväzky, alebo ak chcete oddeliť rôzne druhy, vytvorte vlastné kontrolné účty: `Settings` → `Control Accounts`, pre špeciálne účty, `New Control Account`, s názvom ako „Prijaté pôžičky“ a správnou súvahovou skupinou. Pozrite si [Kontrolné účty](/accountants/control-accounts/).
3. Kliknite na `New Special Account`.

| Pole | Čo zadať |
|---|---|
| `Name` | Napríklad „Úver na vybavenie, First Bank“ |
| `Code` | Nepovinné |
| `Currency` | Ak sa zostatok vedie v cudzej mene |
| `Tax Code` | Predvolený daňový kód pre transakcie na účte, ak nejaký je |
| `Division` | Ak používate divízie |
| `Control account` | Kontrolný účet, do ktorého sa sčíta |

## Používanie

Na ktoromkoľvek riadku príjmu, platby, faktúry alebo účtovného zápisu vyberte kontrolný účet (napríklad „Prijaté pôžičky“) a potom špeciálny účet.

::: example Úver
1. Kontrolný účet „Prijaté pôžičky“ v záväzkoch. V ňom špeciálny účet „Úver na vybavenie, First Bank“.
2. Úver príde: príjem 30,000 na „Prijaté pôžičky“ → „Úver na vybavenie, First Bank“.
3. Každý mesiac splácate 900, z toho 200 sú úroky: platba s dvoma riadkami, 700 na špeciálny účet a 200 na účet „Nákladové úroky“.

Karta `Special Accounts` ukazuje zostatok, ktorý ešte dlhujete.
:::

::: example Kaucia od zákazníka
1. Kontrolný účet „Prijaté kaucie od zákazníkov“ v záväzkoch. Jeden špeciálny účet za každého zákazníka.
2. Kaucia prijatá: príjem na špeciálny účet.
3. Kaucia vrátená: platba na špeciálny účet.
:::

::: example Peniaze v úschove
Správkyňa nehnuteľností vyberá nájomné pre majiteľov budov, o ktoré sa stará. Vytvorí kontrolný účet „Zverené prostriedky“ v záväzkoch a jeden špeciálny účet za každú nehnuteľnosť. Prijaté nájomné ide na špeciálny účet nehnuteľnosti. Peniaze vyplatené ďalej majiteľovi alebo minuté na nehnuteľnosť z neho odchádzajú. Súvaha ukazuje jeden riadok bez ohľadu na to, koľko nehnuteľností spravuje, a karta `Special Accounts` ukazuje, koľko sa drží pre každú z nich.
:::

::: example Kredit v obchode
1. Kontrolný účet „Kredit v obchode“ v záväzkoch. Jeden špeciálny účet za každú darčekovú kartu alebo každého zákazníka.
2. Darčeková karta sa predá za 400: príjem na špeciálny účet.
3. Zákazník kúpi niečo za 500 a použije kartu: príjem s dvoma riadkami, 500 na váš účet tržieb a −400 na špeciálny účet. Zákazník doplatí zvyšných 100.

Špeciálny účet je späť na nule, takže ten istý kredit nemožno použiť dvakrát. Zostatok zákazníka si môžete pozrieť na karte `Special Accounts`, aj keď kartu zabudne.
:::

Keď špeciálny účet doslúži, napríklad pri splatenom úvere, upravte ho a zaškrtnite `Inactive`. Kým naň odkazujú transakcie, nemožno ho vymazať.

## Špeciálny účet alebo niečo iné?

| Potrebujete | Použite |
|---|---|
| Jeden alebo dva úvery | Stačí obyčajný účet záväzkov v rozvrhu účtov |
| Veľa zostatkov rovnakého druhu | Špeciálne účty |
| Zostatok za každého majiteľa | [Kapitálové účty](/assets/capital-accounts/) |
| Zostatok za každého zákazníka za tovar a služby | [Zákazníci](/sales/customers/) |
| Preddavok od zákazníka na faktúru | Vlastný účet zákazníka: pozrite si [Prijímanie platieb](/sales/getting-paid/) |
