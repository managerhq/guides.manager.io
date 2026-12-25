---
title: "Kontrolné účty"
description: "Riadky súvahy, ktoré sčítavajú vašich zákazníkov, dodávateľov, bankové účty a ďalšie analytické evidencie, a ako ich rozdeliť."
sourceHash: "9ddcd3f29660"
---
Kontrolný účet je jeden riadok súvahy, ktorý zastupuje množstvo jednotlivých zostatkov.

::: owner
Účet `Accounts receivable` vo vašej súvahe hovorí, že zákazníci vám spolu dlhujú 12,400. Nehovorí, kto. To hovorí karta `Customers`: každý zákazník má vlastný zostatok a tieto zostatky dávajú spolu 12,400. Riadok v súvahe je kontrolný účet. Zoznam zákazníkov, ktorý je za ním, sa nazýva analytická evidencia.
:::

## Kontrolné účty, ktoré vytvára Manager

| Analytická evidencia (karta) | Predvolený kontrolný účet | Kde sa nachádza |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Aktíva |
| `Customers` | `Accounts receivable` | Aktíva |
| `Suppliers` | `Accounts payable` | Záväzky |
| `Inventory Items` | `Inventory on hand` | Aktíva |
| `Fixed Assets` | `Fixed assets, at cost` a `Fixed assets, accumulated depreciation` | Aktíva |
| `Intangible Assets` | `Intangible assets, at cost` a `Intangible assets, accumulated amortization` | Aktíva |
| `Investments` | `Investments` | Aktíva |
| `Employees` | `Employee clearing account` | Záväzky |
| `Capital Accounts` | `Capital Accounts` | Vlastný kapitál |
| `Special Accounts` | `Special Accounts` | Aktíva |

Každý sa objaví, keď na jeho karte pridáte prvý záznam.

## Použitie kontrolného účtu v transakcii

Keď na riadku vyberiete kontrolný účet, Manager sa opýta, ktorý analytický účet máte na mysli:

- Účet `Accounts receivable` si vyžiada údaj `Customer` a voliteľne údaj `Invoice`.
- Účet `Accounts payable` si vyžiada údaj `Supplier` a voliteľne údaj `Invoice`.
- Účet `Fixed assets, at cost` si vyžiada údaj `Fixed asset`.
- Účet `Capital Accounts` si vyžiada kapitálový účet.
- Účet `Employee clearing account` si vyžiada údaj `Employee`.

Ak analytický účet nevyplníte, Manager nevie, čí zostatok má zmeniť, a sumu zaúčtuje na účet `Suspense`.

## Prečo by ste ich mohli chcieť viac

Predvolené nastavenie vám dáva jeden riadok na každú analytickú evidenciu. Niekedy to nestačí:

| Situácia | Vlastné kontrolné účty, ktoré treba vytvoriť |
|---|---|
| Kreditná karta je dlh, nie majetok | Kontrolný účet v záväzkoch „Kreditné karty“ pre bankové účty |
| Chcete mať každú banku na samostatnom riadku | Jeden kontrolný účet na každú banku |
| Pôžičky poskytnuté spriazneným osobám a prijaté od nich, vedené ako špeciálne účty | „Poskytnuté pôžičky“ v aktívach a „Prijaté pôžičky“ v záväzkoch |
| Vozidlá a stroje vykázané oddelene | „Vozidlá, obstarávacia cena“, „Stroje, obstarávacia cena“ a zodpovedajúce účty oprávok |
| Suroviny a hotové výrobky vykázané oddelene | Dva kontrolné účty zásob |
| Pohľadávky z obchodného styku a ostatné pohľadávky | Dva kontrolné účty zákazníkov |
| Záväzky z miezd a pôžičky zamestnancom | Dva kontrolné účty zamestnancov |

## Vytvorenie vlastného kontrolného účtu

1. Prejdite na `Settings` → `Control Accounts`.
2. Vyberte druh analytickej evidencie, pre ktorú je určený.
3. Kliknite na `New Control Account`.
4. Vyplňte pole `Name`, voliteľne pole `Code`, a v poli `Group` vyberte skupinu v súvahe, kam patrí. Kliknite na `Create`.

## Priradenie záznamov ku kontrolnému účtu

Hneď ako pre analytickú evidenciu existuje aspoň jeden vlastný kontrolný účet, má každý záznam v tejto evidencii vo formulári pole `Control account`.

1. Otvorte záznam tlačidlom `Edit`: bankový účet, zákazníka, dlhodobý majetok a podobne.
2. V poli `Control account` vyberte kontrolný účet.
3. Kliknite na `Update`.

Ak pole necháte prázdne, záznam zostane na predvolenom kontrolnom účte. Dlhodobý majetok má dve polia, jedno pre obstarávaciu cenu a jedno pre oprávky.

Všetky transakcie záznamu, minulé aj budúce, sa naraz presunú na nový kontrolný účet. Ak predvolený kontrolný účet už nepoužíva žiadny záznam, z rozvrhu účtov zmizne. Predvoleným však zostáva: nový záznam s prázdnym poľom `Control account` ho vráti späť.

::: example Dlhodobý majetok podľa kategórií
Firma chce mať pozemky a budovy, motorové vozidlá a nábytok na samostatných riadkoch, každý s vlastnými oprávkami.

1. V časti `Settings` → `Control Accounts` vytvorte tri kontrolné účty pre dlhodobý majetok v obstarávacej cene: „Pozemky a budovy“, „Motorové vozidlá“ a „Nábytok“.
2. Vytvorte tri ďalšie pre oprávky: „Pozemky a budovy, oprávky“ a rovnako pre zvyšné dva.
3. Všetkých šesť zaraďte do tej istej skupiny súvahy, aby bol každý riadok obstarávacej ceny pri svojom riadku oprávok.
4. Upravte každý majetok na karte `Fixed Assets` a vyberte jeho dva kontrolné účty.
:::

::: example Kreditná karta
1. `Settings` → `Control Accounts`, druh bankové účty, `New Control Account`, názov „Kreditné karty“, skupina `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, názov „Firemná Visa“, `Control account` „Kreditné karty“.
3. Nákupy kartou zaznamenávajte ako platby z účtu „Firemná Visa“. Splatenie karty zaznamenajte ako prevod medzi účtami z vášho bankového účtu na účet „Firemná Visa“.

Zostatok karty sa teraz zobrazuje medzi záväzkami.
:::

## Keď už kontrolný účet nepotrebujete

Otvorte kontrolný účet tlačidlom `Edit` a zaškrtnite voľbu `Inactive`. Skryje sa z výberových zoznamov a ponechá si svoju históriu. Neaktívnymi možno urobiť len kontrolné účty, ktoré ste vytvorili vy, nie vstavané.
