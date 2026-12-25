---
title: "Kurzové zisky a ztráty"
description: "Odkud se bere částka na účtu Zisky (ztráty) z měnových kurzů, čím se liší realizované a nerealizované rozdíly a jak částku zkontrolovat."
sourceHash: "4ab156596423"
---
Pokud máte zůstatky v cizí měně, je ve vašem výkazu zisku a ztráty řádek nazvaný `Foreign exchange gains (losses)`. Nikdy na něj neúčtujete. Tato stránka vysvětluje, jak k němu Manager dospěje.

## Výpočet

Pokaždé, když se vytváří sestava k určitému datu, udělá Manager u každého bankovního účtu, zákazníka, dodavatele, zaměstnance a speciálního účtu v cizí měně toto:

1. Sečte zůstatek v **cizí měně** k datu sestavy.
2. Sečte, v jaké hodnotě je tento zůstatek zaznamenán v **základní měně**, s kurzem, se kterým byla každá transakce zadána.
3. Přepočítá zůstatek v cizí měně **závěrkovým kurzem**: posledním kurzem s datem shodným s datem sestavy nebo dřívějším.
4. Rozdíl mezi body 3 a 2 je zisk nebo ztráta.

Rozvaha ukazuje zůstatek v hodnotě podle závěrkového kurzu. Zisk nebo ztráta jde na účet `Foreign exchange gains (losses)`.

Za období ukazuje výkaz zisku a ztráty **změnu** této částky mezi dnem před začátkem období a dnem, kdy období končí.

::: example
Na eurovém bankovním účtu je 5,000 EUR. Eura přišla, když byl kurz 1.08, takže je účetnictví vede v hodnotě 5,400 USD.

| Datum sestavy | Závěrkový kurz | Hodnota v rozvaze | Zisk (ztráta) k danému datu |
|---|--:|--:|--:|
| 31. března | 1.10 | 5,500 | 100 |
| 30. dubna | 1.07 | 5,350 | (50) |

Výkaz zisku a ztráty za duben ukazuje ztrátu 150: pohyb z +100 na −50.
:::

## Realizované a nerealizované

| | Význam |
|---|---|
| **Nerealizovaný** | Zůstatek je stále otevřený. Zisk existuje jen na papíře a s dalším kurzem se změní |
| **Realizovaný** | Zůstatek byl uhrazen nebo směněn. Zisk je konečný |

Výkaz zisku a ztráty je od sebe **neodděluje**. `Foreign exchange gains (losses)` je součet obou.

Realizovanou část uvidíte v nabídce `Reports` → `Realized Currency Gains and Losses`. Tento výkaz vypisuje úhrady se sloupci `Acquisition cost`, `Settlement amount` a `Realized Gain`. Nerealizovaná část je částka z výkazu zisku a ztráty minus součet tohoto výkazu.

::: accountant
Sestava realizovaných rozdílů slučuje všechny zůstatky **podle měny**, ne podle účtu, a každé snížení tohoto souhrnu oceňuje jeho průměrným kurzem. Převod mezi dvěma účty ve stejné cizí měně proto není realizací. Pokud vaše daňové předpisy vyžadují jinou metodu, například FIFO (první dovnitř, první ven) podle faktur, spočítejte ji mimo Manager.
:::

## Kurz, na kterém záleží nejvíc: závěrkový kurz

Hodnota každého zůstatku v cizí měně v rozvaze závisí na posledním kurzu s datem shodným s datem sestavy nebo dřívějším. Pokud je váš poslední kurz eura z ledna a sestavujete rozvahu k červnu, eura se ocení lednovým kurzem.

Než začnete vytvářet sestavy ke konci období, zadejte kurz k datu konce období. Viz [Nastavení měn](/currencies/setup/).

Pokud neexistuje vůbec žádný kurz, sáhne Manager po počátečním kurzu, a pokud není ani ten, po hodnotě 1.

## Proč se částka mění, když nic neměním

Protože se pokaždé počítá znovu. Přidáním nového kurzu se změní závěrkový kurz pro každou sestavu s tímto nebo pozdějším datem. Je to záměr: právě tak zůstávají zůstatky v aktuální hodnotě.

Sestavy za minulé období se nezmění, pokud nepřidáte nebo neupravíte kurz s datem v tomto období nebo před ním nebo pokud v něm neupravíte transakce. Abyste tomu zabránili, použijte [datum uzamčení](/accountants/lock-date/).

## Kontrola zůstatku

1. Na kartě `Summary` klikněte na kontrolní účet, například `Accounts receivable`.
2. Klikněte na zůstatek zahraničního zákazníka.
3. Seznam transakcí ukazuje každou částku v měně zákazníka i v základní měně a přecenění jako samostatný řádek.

Nulový zůstatek v cizí měně při nenulovém zůstatku v základní měně je normální: tato částka v základní měně je realizovaný zisk nebo ztráta z uhrazených transakcí.

## Časté problémy

| Příznak | Pravděpodobná příčina |
|---|---|
| Obrovský zisk nebo ztráta | Pro měnu chybí kurz (takže se použila 1), kurz byl zadán obráceně nebo byl doklad uložen se špatným kurzem |
| Plně uhrazená faktura stále vykazuje malý zůstatek | Na příjmu chyběla částka v měně, takže se použil kurz z tabulky. Upravte příjem a zadejte částku v cizí měně |
| Zůstatek bankovního účtu v cizí měně se v Manageru liší od zůstatku v bance | Porovnávejte v **cizí** měně. Hodnota v základní měně nebude nikdy odpovídat ničemu, co ukazuje banka |
| Zisky se objevují u účtu, o kterém si myslíte, že je v základní měně | Má vyplněné pole `Currency`. Zkontrolujte záznam |

## Účtuji někdy přecenění účetním zápisem?

Ne. A neúčtujte ho ani „pro jistotu“: Manager by stále provedl své vlastní přecenění a zisk by se započítal dvakrát.
