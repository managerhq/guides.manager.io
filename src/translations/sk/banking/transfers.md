---
title: "Prevody medzi účtami"
description: "Presúvajte peniaze medzi vlastnými bankovými a hotovostnými účtami tak, aby to nevyzeralo ako výnos ani náklad."
sourceHash: "5e8de1d3eefe"
---
Presunom peňazí z jedného vášho účtu na druhý firma nezbohatne ani neschudobnie. Nesmie sa to prejaviť ako výnos na jednom účte a náklad na druhom. Manager má na to osobitný doklad: prevod medzi účtami.

Typické prevody:

- Odvod hotovosti z pokladne do banky
- Doplnenie príručnej pokladne
- Presun peňazí na sporiaci účet
- Splatenie kreditnej karty
- Presun prostriedkov medzi účtom v cudzej mene a vaším hlavným účtom

## Zaznamenanie prevodu

Zapnite kartu `Inter Account Transfers` cez `Customize`. Otvorte ju a kliknite na `New Inter Account Transfer`.

| Pole | Čo zadať |
|---|---|
| `Date` | Deň, keď sa peniaze presunuli |
| `Reference` | Nepovinné |
| `Description` | Nepovinné |
| `Paid from` | Účet, z ktorého peniaze odišli |
| `Amount` | Koľko |
| `Received in` | Účet, na ktorý peniaze prišli |

Ak niektorý z účtov môže mať čakajúce transakcie, má každá strana vlastné pole `Cleared`, lebo peniaze môžu z jednej banky odísť v pondelok a do druhej doraziť v stredu.

Kliknite na `Create`. Jeden účet klesne a druhý stúpne o tú istú sumu.

Prevod sa neobjaví na kartách `Receipts` ani `Payments`. Uvidíte ho na karte `Inter Account Transfers` a medzi transakciami každého z oboch účtov.

Zaznamenaním prevodu sa žiadne peniaze nepresunú. Prevod musíte ešte urobiť v banke alebo hotovosť odniesť.

## Prevody medzi menami

Ak sú oba účty v rôznych menách, pri poli `Received in` sa objaví druhé pole `Amount`. Zadajte, čo odišlo z prvého účtu a čo prišlo na druhý. Výmenný kurz, ktorý vám banka dala, vyplýva z týchto dvoch súm.

Ak sú oba účty v cudzích menách, pričom každý v inej, objaví sa aj pole `Exchange rate`, aby Manager mohol prevod oceniť vo vašej domácej mene. Pozrite [Transakcie v cudzej mene](/currencies/transactions/).

## Prevody a importované bankové výpisy

Keď importujete výpisy z oboch účtov, prevod sa objaví dvakrát: ako platba na výpise jedného účtu a ako príjem na výpise druhého. Ak by ste jednu transakciu kategorizovali ako náklad a druhú ako výnos, obe by boli nesprávne.

Obe kategorizujte na účet `Inter Account Transfers` a pri každej vyberte ten druhý bankový účet:

| Importovaný riadok | Účet | Potom vyberte |
|---|---|---|
| Platba 2,000 z hlavného účtu | `Inter Account Transfers` | Sporiaci účet |
| Príjem 2,000 na sporiaci účet | `Inter Account Transfers` | Hlavný účet |

Obe transakcie sa navzájom vyrušia. `Inter Account Transfers` je zúčtovací účet: peniaze ním prechádzajú a na konci by mal byť nulový.

Ak importujete výpisy len z jedného z týchto dvoch účtov, zaznamenajte prevod radšej ručne ako prevod medzi účtami a importovaný riadok preskočte, inak druhý účet svoju stranu nikdy nedostane.

::: warning Zostatok na účte Prevody medzi účtami
Ak účet `Inter Account Transfers` vykazuje na karte `Summary` zostatok, chýba jedna strana prevodu: platba tam bola kategorizovaná a zodpovedajúci príjem nie, alebo sa sumy líšia. Kliknutím na zostatok zobrazíte transakcie a nájdete tú, ku ktorej chýba pár.
:::

Môže to za vás urobiť [bankové pravidlo](/banking/bank-rules/). Napríklad: popis obsahuje `TRANSFER TO SAVINGS`, účet `Inter Account Transfers`.
