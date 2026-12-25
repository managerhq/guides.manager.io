---
title: "Zálohovanie a obnova"
description: "Vytvorte si kópiu firmy, ktorú môžete obnoviť po chybe, poruche počítača alebo krádeži. Ako často zálohovať, kde zálohy uchovávať a ako z nich údaje získať späť."
sourceHash: "2274e2bbb696"
---
Záloha je kópia jednej firmy v jedinom súbore. Vďaka nej získate svoje účtovníctvo späť po zlyhaní disku, krádeži notebooku alebo po chybe, ktorú nemožno vrátiť. Bez nej môžete prísť o všetko.

V desktopovej a serverovej verzii **ste za zálohy zodpovední vy**. Nič ich za vás nevytvára.

## Vytvorenie zálohy

1. Otvorte firmu.
2. Kliknite vpravo hore na tlačidlo `Backup`.
3. Zvoľte možnosti:

| Možnosť | Čo robí |
|---|---|
| `Timestamp` | Pridá do názvu súboru dnešný dátum, napríklad `Northwind (2026-03-31).manager`. Zaškrtnite ju, aby sa zálohy navzájom neprepisovali |
| `Attachments` | Zahrnie súbory, ktoré ste priložili k záznamom. Záloha je potom súbor `.tar`, ktorý obsahuje firmu aj jej prílohy |

4. Uložte súbor.

Záloha obsahuje jednu firmu. Ak vediete viac firiem, zálohujte každú z nich.

::: warning Prílohy sú uložené oddelene
Súbor `.manager` obsahuje všetky vaše účtovné údaje: transakcie, nastavenia, históriu a záznam odoslaných e-mailov. **Neobsahuje** priložené súbory, napríklad naskenované faktúry. Ak používate prílohy, zaškrtnite možnosť `Attachments`, inak vo vašej zálohe nebudú.
:::

## Kde zálohy uchovávať

Záloha na tom istom disku ako originál vás ochráni pred chybami, ale nie pred stratou počítača. Kópie uchovávajte aj inde:

- na externom disku, ktorý potom odpojíte,
- v cloudovom úložisku,
- na inom počítači.

Uchovávajte ich viac než jednu. Ak sa niečo pokazilo pred tromi týždňami a všimli ste si to až dnes, včerajšia záloha obsahuje ten istý problém.

## Ako často

Test je jednoduchý: zálohujte tak často, aby ste boli ochotní a schopní znova zadať všetko, čo ste zaevidovali od poslednej zálohy.

| Činnosť | Zálohujte |
|---|---|
| Každodenné používanie | Každý deň, keď zadávate údaje, alebo aspoň raz týždenne |
| Pred hromadnou operáciou alebo importom z banky | Zakaždým |
| Pred aktualizáciou Managera | Zakaždým |
| Po uzavretí mesiaca alebo roka | Túto zálohu si ponechajte natrvalo |

Jednoduchý postup: zaškrtnite možnosť `Timestamp` a na konci každého pracovného dňa zálohujte do priečinka, ktorý synchronizuje vaše cloudové úložisko.

## Obnova zo zálohy

Obnova znamená importovať zálohu ako firmu.

1. Prejdite na obrazovku `Businesses`.
2. Kliknite na `Add Business` → `Import Business`.
3. Vyberte súbor so zálohou: súbor `.manager`, alebo súbor `.tar`, ak obsahuje prílohy.
4. Kliknite na tlačidlo `Import Business`.

Import existujúcu firmu **nikdy neprepíše**. Ak už firma s rovnakým názvom existuje, importovaná sa pridá s číslom za názvom, napríklad „Northwind(1)“. Skontrolujte, či je to tá, ktorú chcete, potom odstráňte starú a novú premenujte.

Importovaná firma dostane názov podľa súboru. Záloha vytvorená s možnosťou `Timestamp` teda príde s dátumom v názve, napríklad „Northwind (2026-03-31)“, takže viete, na ktorú kópiu sa pozeráte. Ak sa chcete dátumu zbaviť, premenujte súbor pred importom alebo potom použite tlačidlo `Rename`. Názvu, ktorý sa tlačí na vašich dokladoch, sa to netýka: tým je pole `Business Name` v časti `Settings` → `Business Details`.

Skôr než sa na importovanú firmu spoľahnete, otvorte ju a pozrite si kartu `Summary`. Potom sa uistite, že sa používa iba jedna kópia. Dve firmy s takmer rovnakým názvom priam zvádzajú k zápisom do tej nesprávnej.

Obnovu si raz vyskúšajte skôr, než ju budete potrebovať.

Zálohu vytvorenú novšou verziou Managera staršia verzia neotvorí. Najprv Manager aktualizujte.

## Vrátenie zmien bez zálohy

Pri jednej chybe možno zálohu vôbec nepotrebujete:

- **Upravte alebo vymažte** chybnú transakciu. Výkazy sa opravia samy.
- **História**, vpravo hore vo firme, uvádza každú zmenu spolu s tým, kto ju urobil a kedy, a ukazuje, ako záznam vyzeral predtým. Pozrite si [História, aktualizácie a údržba](/admin/history-and-updates/).
- **Odstránená firma** sa nevymaže. Presunie sa do koša, z ktorého ju môžete obnoviť.

## Odstránenie firmy

Na obrazovke `Businesses` kliknite na tlačidlo `Remove Business`, vyberte firmu a potvrďte. Firma sa presunie do koša.

Kliknutím na ikonu koša zobrazíte odstránené firmy. Odtiaľ môžete použiť tlačidlo `Restore Business`. Trvalé vymazanie je možné až vtedy, keď je firma v koši dlhšie než 30 dní.

## Cloudová verzia

V cloudovej verzii za vás zálohy uchováva služba. Vlastnú zálohu si aj tak môžete stiahnuť tlačidlom `Backup` a je rozumné urobiť to na konci každého roka.

## Desktop: automatická kópia mimo počítača

Desktopová verzia uchováva všetky firmy v jednom dátovom priečinku. Ak tento priečinok presuniete do priečinka synchronizovaného cloudovým úložiskom, každá zmena sa automaticky skopíruje mimo váš počítač: pozrite si [Presun firmy](/admin/moving-data/). Je to užitočný doplnok, nie náhrada za zálohy s dátumom, pretože sa synchronizuje aj chyba.
