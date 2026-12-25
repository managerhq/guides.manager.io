---
title: "Rozšírenia"
description: "Doplnky, ktoré nastavia dane vašej krajiny, zostavia rozvrh účtov, dodajú témy dokladov a ďalšie."
sourceHash: "388f8d754fd8"
---
Rozšírenia pridávajú do Managera veci, ktoré v ňom nie sú zabudované pre všetkých: daňové nastavenia a daňové priznania pre jednotlivé krajiny, hotové rozvrhy účtov, vzhľady dokladov a nástroje na konkrétne úlohy.

## Nájdenie a otvorenie rozšírenia

Kliknite na `Extensions` na hornej lište. Adresár uvádza, čo je k dispozícii, zoskupené podľa regiónu a prispôsobené vášmu jazyku.

Nájdete tam okrem iného:

| Druh | Príklady |
|---|---|
| Nástroje na nastavenie | Nástroj na zostavenie rozvrhu účtov; nástroj, ktorý skopíruje nastavenia z jednej firmy do druhej |
| Vzhľad | Témy dokladov |
| Balíky pre krajiny | Daňové kódy, daňové priznania a mzdové pomôcky pre jednotlivé krajiny, medzi nimi Austráliu, Spojené kráľovstvo, Írsko, Nový Zéland, Holandsko, Južnú Afriku, Spojené arabské emiráty, Saudskú Arábiu, Bahrajn, Omán a Ghanu |
| Komunita | Rozšírenia, ktoré napísali iní používatelia |

Kliknutím rozšírenie otvoríte. Otvorí sa v paneli vedľa vašej práce.

::: tip Pri nastavovaní začnite tu
Ak existuje balík pre vašu krajinu, spustite ho skôr, než začnete ručne vytvárať daňové kódy. Ušetrí čas a správne nastaví výkazové kategórie.
:::

## Čo rozšírenie dokáže

Rozšírenie je malá webová stránka, ktorá pracuje s údajmi vašej firmy cez programové rozhranie Managera. Koná ako **vy**: vidí a môže meniť len to, čo smie váš vlastný používateľ. Nemôže si samo prideliť širší prístup.

Znamená to aj, že rozšírenie môže meniť vaše údaje. Pred spustením rozšírenia, ktoré robí zmeny, si vytvorte [zálohu](/admin/backup/).

## Vlastné tlačidlá

Vlastné tlačidlo umiestni rozšírenie na konkrétnu obrazovku, takže ho máte na jedno kliknutie tam, kde ho potrebujete.

Prejdite na `Settings` → `Custom Buttons` a kliknite na `New Custom Button`.

| Pole | Čo zadať |
|---|---|
| `Name` | Text na tlačidle |
| Zdroj | Buď externá webová adresa začínajúca na https, alebo priamo HTML kód stránky |
| `Placement` | Obrazovka, na ktorej sa tlačidlo zobrazí, napríklad zobrazenie predajnej faktúry |

## Napísanie vlastného rozšírenia

Ak viete napísať webovú stránku, viete napísať aj rozšírenie. S Managerom komunikuje cez to isté rozhranie, ktoré opisuje návod [API](/admin/api/). Dokumentácia pre vývojárov je na [www.manager.io](https://www.manager.io/extend/).

## Staršie skriptové rozšírenia

Firmy, ktoré používali starší druh rozšírení, ich nájdu v časti `Settings` → `Obsolete Features`. Zostávajú zachované, aby staré súbory naďalej fungovali, a na nič nové by sa nemali používať.
