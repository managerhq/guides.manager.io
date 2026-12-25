---
title: "Sety a výrobné príkazy"
description: "Predávajte niekoľko položiek ako jeden balík a premieňajte materiál na hotové výrobky."
sourceHash: "874ed90b192b"
---
S položkami, ktoré sa skladajú z iných položiek, pracujú dve funkcie. Líšia sa v jednej veci: **set** sám nikdy nie je na sklade, kým **výrobný príkaz** vytvára novú položku, ktorá na sklade je.

| | Skladový set | Výrobný príkaz |
|---|---|---|
| Čo to je | Balík predávaný ako jeden riadok | Záznam o tom, že ste niečo vyrobili |
| Má vlastné množstvo na sklade | Nie | Áno: dokončená položka |
| Kedy komponenty opúšťajú sklad | V okamihu predaja | V okamihu výroby |
| Na čo sa hodí | Darčekové sady, štartovacie balíčky, balíky zostavované pri predaji | Výroba, montáž na sklad, prebaľovanie |

## Skladové sety

### Vytvorenie setu

Prejdite na `Settings` → `Inventory Kits` a kliknite na `New Inventory Kit`.

| Pole | Čo zadať |
|---|---|
| `Item code`, `Item name` | Ako sa set zobrazuje na dokladoch |
| `Unit Name` | Nepovinné |
| `Bill of materials` | Skladové položky v jednom sete a množstvo každej z nich |
| Polia `Autofill` | Predvolený popis, predajná cena a daňový kód |
| `Custom income account` | Ak sa má predaj setov účtovať inam ako na účet `Inventory - sales` |

### Predaj setu

Vyberte set v poli `Item` na predajnej faktúre, objednávke alebo ponuke. Zákazník vidí jeden riadok s jednou cenou.

V pozadí sa množstvo každého komponentu zníži o jeho množstvo v jednom sete vynásobené počtom predaných setov a obstarávacia cena každého komponentu prejde do nákladov na predaj.

::: example
„Štartovací set na kávu“ obsahuje 1 mlynček a 2 balíčky zrnkovej kávy a predáva sa za 90. Predáte 3 sety.

- Príjem: 270.
- Zásoby: mlynčekov ubudne 3, balíčkov kávy ubudne 6.
- Náklady na predaj: 3 × jednotková obstarávacia cena mlynčeka + 6 × jednotková obstarávacia cena kávy.
:::

Nie je tu žiadny krok montáže a samotný set sa nepočíta pri inventúre.

## Výrobné príkazy

Výrobný príkaz hovorí: „k tomuto dátumu sme spotrebovali tieto materiály a vyrobili toľkoto kusov tejto položky“.

### Nastavenie

1. Vytvorte skladové položky pre materiály a pre hotový výrobok.
2. Zapnite kartu `Production Orders` cez `Customize`.

### Zaznamenanie výroby

Kliknite na `New Production Order`.

| Pole | Čo zadať |
|---|---|
| `Date` | Kedy bola výroba dokončená |
| `Reference` | Nepovinné |
| `Inventory Location` | Kde sa vyrábalo. Materiály sa odoberú z tohto skladu a hotové výrobky sa doň uložia |
| `Description` | Nepovinné |
| `Finished item`, `Qty` | Čo ste vyrobili a koľko |
| `Bill of materials` | Každý materiál a **celkové** množstvo spotrebované na celú dávku, nie na jeden kus |
| `Add non-inventory cost into production` | Zaškrtnite, ak chcete pridať náklady, ktoré nie sú materiálom. Každý riadok má `Account` a `Amount` |

### Čo príkaz urobí

- Množstvo každého materiálu sa zníži.
- Množstvo dokončenej položky sa zvýši.
- Obstarávacia cena materiálov v ich jednotkových obstarávacích cenách k tomuto dátumu spolu so všetkými nákladmi, ktoré ste pridali, sa stane obstarávacou cenou hotových výrobkov.

::: example
Vyrobíte 100 pohárov džemu zo 40 kg ovocia (jednotková obstarávacia cena 2.00), 30 kg cukru (jednotková obstarávacia cena 1.00) a 100 pohárov (jednotková obstarávacia cena 0.50). Pridáte 60 za prácu.

| | Množstvo | Jednotková obstarávacia cena | Obstarávacia cena |
|---|--:|--:|--:|
| Ovocie | 40 | 2.00 | 80.00 |
| Cukor | 30 | 1.00 | 30.00 |
| Poháre | 100 | 0.50 | 50.00 |
| Práca (pridaný náklad) | | | 60.00 |
| **100 pohárov džemu** | | | **220.00** |

Jeden pohár džemu stojí 2.20.
:::

### Pridanie práce a režijných nákladov

`Add non-inventory cost into production` presunie sumu z iného účtu do obstarávacej ceny hotových výrobkov. V príklade sa suma 60 zaúčtuje na stranu Kredit účtu, ktorý vyberiete, zvyčajne vášho nákladového účtu miezd, a stane sa súčasťou účtu `Inventory on hand`. Tento mzdový náklad sa potom dostane do výkazu ziskov a strát ako náklady na predaj vtedy, keď sa džem predá, a nie ako mzdy vtedy, keď boli vyplatené.

### Potom spustite opravu obstarávacej ceny zásob

Obstarávacia cena dokončenej položky závisí od jednotkových obstarávacích cien jej materiálov a jednotkovú obstarávaciu cenu samotnej dokončenej položky určuje `Inventory Cost Correction`. Spustite ju po zadaní výrobných príkazov. Poradí si aj s reťazcami, kde je výstup jedného výrobného príkazu materiálom pre ďalší. Pozrite [Oceňovanie zásob](/inventory/costing/).

### Opravy a vylepšenia položky na sklade

Výrobný príkaz môže tiež pridať náklady k položke, ktorú už máte, bez toho, aby sa jej vyrobilo viac. Zadajte položku do poľa `Finished item` a do poľa `Qty` zadajte 0. Použité diely uveďte v časti `Bill of materials` a prácu pridajte cez `Add non-inventory cost into production`.

Diely opustia sklad. Ich obstarávacia cena a práca sa pripočítajú k hodnote dokončenej položky. Jej množstvo zostáva rovnaké, takže jej priemerná obstarávacia cena stúpne.

::: example
Predajca áut vedie každé auto na predaj ako skladovú položku a náhradné diely tiež ako skladové položky. Pred predajom ojazdeného auta dielňa namontuje dve nové pneumatiky zo skladu a vynaloží 80 na prácu. Výrobný príkaz má auto ako dokončenú položku s množstvom 0, dve pneumatiky v zozname materiálov a 80 pridaných nákladov. Pneumatiky opustia sklad a obstarávacia cena auta stúpne o obstarávaciu cenu pneumatík plus 80. Keď sa auto predá, celá táto obstarávacia cena prejde do nákladov na predaj.
:::

### Čo je dobré vedieť

- Výroba sa zaznamenáva v jednom kroku. Neexistuje samostatná fáza „nedokončenej výroby“: výrobný príkaz zadajte, keď je tovar hotový.
- Ak sa skutočne spotrebované materiály líšia od receptúry, zadajte to, čo sa skutočne spotrebovalo.
- Na prebalenie, napríklad na rozdelenie 25 kg vreca do 1 kg vreciek, použite výrobný príkaz: materiálom je 1 vrece a dokončenou položkou je 25 vreciek.

## Čo mám použiť?

- Hotové výrobky držíte na sklade a chcete vedieť, koľko ich je: výrobný príkaz.
- Balík zostavujete až vtedy, keď si ho niekto objedná: set.
