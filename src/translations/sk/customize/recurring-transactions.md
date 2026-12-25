---
title: "Opakujúce sa transakcie"
description: "Nastavte faktúry, došlé faktúry, výplatné pásky a účtovné zápisy, ktoré sa opakujú, a vytvárajte ich v každom období niekoľkými kliknutiami."
sourceHash: "1a0ba54e5fab"
---
Niektoré transakcie sú každý mesiac rovnaké: nájomné, faktúra za paušálne služby, mzda, splátka úveru. Opakujúca sa transakcia je šablóna s harmonogramom. Keď nastane jej termín, Manager vás upozorní a doklad za vás vytvorí.

## Čo sa môže opakovať

Predajné ponuky, predajné objednávky, predajné faktúry, nákupné objednávky, nákupné faktúry, príjmy, platby, prevody medzi účtami, výplatné pásky a účtovné zápisy. Každý druh je k dispozícii, keď je zapnutá jeho karta.

## Vytvorenie

**Z existujúceho dokladu** (najjednoduchšie): otvorte doklad tlačidlom `View`, kliknite na `Copy to` a vyberte `New Recurring Sales Invoice` alebo zodpovedajúcu možnosť. Manager skopíruje obsah; vy doplníte harmonogram.

**Od začiatku:** prejdite na `Settings` → `Recurring Transactions`, vyberte druh a kliknite na tlačidlo `New Recurring …`.

### Harmonogram

| Pole | Význam |
|---|---|
| Nasledujúci dátum vystavenia | Aký dátum má niesť nasledujúci doklad |
| `Every` | Ako často: počet mesiacov, týždňov alebo dní. Pre ročné opakovanie použite 12 mesiacov |
| Deň v mesiaci | Pri mesačných harmonogramoch: rovnaký deň každý mesiac alebo posledný deň |
| Koniec | `Until further notice`, alebo k určitému dátumu |

Zvyšok formulára je rovnaký ako pri bežnom doklade: zákazník alebo dodávateľ, riadky, sumy, daňové kódy. Opakujúce sa predajné faktúry majú navyše lehotu splatnosti v dňoch.

## Ako sa vytvárajú

Opakujúce sa transakcie sa **nevytvárajú potichu**. Manager čaká na vaše potvrdenie, aby sa bez vášho vedomia nič nezaúčtovalo do vášho účtovníctva ani neodoslalo zákazníkovi.

1. Keď nastane nasledujúci dátum šablóny, pri príslušnej karte sa objaví počet a karta zobrazí oznámenie, že opakujúce sa transakcie čakajú na vytvorenie.
2. Kliknutím na oznámenie zobrazíte zoznam čakajúcich transakcií.
3. Zaškrtnite tie, ktoré chcete vytvoriť, a kliknite na `Batch Create`.

Každý doklad:

- nesie dátum podľa harmonogramu,
- dostane ďalšie automatické referenčné číslo a
- je odvtedy bežným dokladom. Jeho úprava šablónu nezmení.

Nasledujúci dátum šablóny sa potom posunie o jeden interval dopredu.

::: tip Dobiehanie zameškaného
Ak ste Manager tri mesiace neotvorili, mesačná šablóna mešká tri obdobia. Každé `Batch Create` vytvorí jedno obdobie, preto ho opakujte, kým nič nečaká.
:::

## Zmena alebo zastavenie

Prejdite na `Settings` → `Recurring Transactions`, otvorte šablónu a upravte ju. Zmeny sa vzťahujú na doklady vytvorené od toho okamihu. Ak ju chcete zastaviť, nastavte dátum ukončenia alebo šablónu vymažte. Už vytvorených dokladov sa to netýka.

Ak chcete jedno obdobie preskočiť, napríklad keď zákazník na mesiac preruší predplatné, upravte šablónu a posuňte nasledujúci dátum vystavenia na najbližší dátum, ku ktorému doklad naozaj chcete.

Ak chcete zmeniť len jeden doklad, najprv ho vytvorte a potom doklad upravte.

## Veci, ktoré sa trochu menia

Ak sa suma zakaždým mení, ako pri faktúre za elektrinu, opakujúca sa transakcia aj tak ušetrí prácu: vytvorte doklad zo zoznamu čakajúcich a potom na ňom upravte sumu.

## Nápady

| Opakuje sa | Na čo |
|---|---|
| Predajná faktúra | Nájomné účtované nájomcom, paušálne služby, predplatné, servisné zmluvy |
| Nákupná faktúra | Nájomné, lízing, splátky poistného, predplatné softvéru |
| Platba | Splátky úveru, trvalé príkazy |
| Výplatná páska | Zamestnanci s pevnou mzdou |
| Účtovný zápis | Postupné rozpúšťanie nákladov budúcich období mesiac po mesiaci, mesačné časové rozlíšenie |
| Prevod medzi účtami | Pravidelný prevod na sporiaci účet alebo na účet s rezervou na dane |
