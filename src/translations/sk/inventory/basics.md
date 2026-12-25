---
title: "Základy skladových položiek"
description: "Čo je skladová položka, ako ju vytvoriť a čo sa stane, keď ju kúpite a predáte."
sourceHash: "8b1343ea0c40"
---
Skladová položka je niečo hmotné, čo kupujete alebo vyrábate, držíte na sklade a predávate. Manager o nej sleduje dve veci: **koľko kusov** máte a **koľko vás stáli**.

Skladové položky používajte vtedy, keď potrebujete poznať množstvá alebo zisk z každého výrobku. Ak predávate iba služby alebo ak tovar kúpite a hneď spotrebujete, nepotrebujete ich. Pre služby a poplatky, ktoré fakturujete opakovane, používajte mimoskladové položky: pozrite [Predajné faktúry](/sales/sales-invoices/).

## Podstata v jednom odseku

Nákup zásob nie je náklad. Vymieňate ním peniaze za tovar a tovar zostáva vo vašej súvahe na účte `Inventory on hand`. Keď položku predáte, stanú sa dve veci: predajná cena je príjem (`Inventory - sales`) a obstarávacia cena tejto položky sa presunie z účtu `Inventory on hand` do nákladov (`Inventory - cost`). Rozdiel je váš hrubý zisk z predaja.

## Vytvorenie položky

Zapnite kartu `Inventory Items` cez `Customize`. Otvorte ju a kliknite na `New Inventory Item`.

| Pole | Na čo slúži |
|---|---|
| `Item code` | Nepovinné. Skladový kód alebo SKU. Zobrazuje sa v tvare „kód - názov“. Nepoužívajte sériové čísla: každý kus by sa stal samostatnou položkou |
| `Item name` | Ako sa položka nazýva na dokladoch |
| `Unit Name` | Nepovinné: kus, škatuľa, kg, meter. Tlačí sa za množstvom. Položka má jednu jednotku, preto ju v tejto jednotke kupujte, predávajte aj počítajte |
| `Valuation method` | Označenie metódy, ktorú používate. Ako Manager počíta obstarávaciu cenu, nájdete v časti [Oceňovanie zásob](/inventory/costing/) |
| `Division` | Ak používate divízie |
| `Control account` | Ak ste pre zásoby vytvorili vlastné kontrolné účty |
| `Reorder point` | Zaškrtnite, ak chcete nastaviť `Qty desired`: stav, ktorý chcete udržiavať. Manager vám potom povie, koľko máte objednať |
| `Custom income account` | Zaškrtnite, ak sa má predaj tejto položky účtovať na iný účet ako `Inventory - sales` |
| `Custom expense account` | Zaškrtnite, ak sa majú jej náklady na predaj účtovať na iný účet ako `Inventory - cost` |
| `Autofill` → `Line description` | Text, ktorý sa doplní do riadka po výbere položky |
| `Autofill` → `Purchases` → `Unit price` | Vaša obvyklá nákupná cena |
| `Autofill` → `Sales` → `Unit price` | Vaša obvyklá predajná cena |
| `Autofill` → `Tax Code` | Daňový kód, ktorý sa doplní do riadka |
| `Hide item name on printed documents` | Vytlačí sa iba kód |
| `Inactive` | Skryje položku, ktorú už nepredávate |

Ak neskôr zmeníte ceny alebo text automatického vyplnenia, zmena sa prejaví iba na nových dokladoch. Doklady, ktoré ste už zadali, si svoje údaje ponechajú.

Nová položka nemá žiadne množstvo. Pre zásoby, ktoré už máte, zadajte počiatočný zostatok: pozrite [Počiatočné zostatky](/accountants/starting-balances/).

Keď pridáte prvú položku, v rozvrhu účtov sa objavia štyri účty:

| Účet | Druh | Čo obsahuje |
|---|---|---|
| `Inventory on hand` | Aktíva | Obstarávaciu cenu zásob, ktoré vlastníte |
| `Inventory - sales` | Výnosy | Predaj skladových položiek |
| `Inventory - cost` | Náklady | Obstarávaciu cenu položiek, ktoré ste predali |
| `Negative inventory clearing` | Aktíva | Zvyčajne je prázdny. Pozrite [Problémy so zásobami](/inventory/troubleshooting/) |

## Nákup zásob

Vyberte položku v riadku nákupnej faktúry (alebo platby, ak platíte na mieste). Zadajte množstvo a cenu, ktorú ste zaplatili.

Nákup 10 kusov po 5.00:

| Účet | Debet | Kredit |
|---|--:|--:|
| Skladové zásoby | 50.00 | |
| Záväzky | | 50.00 |

Zatiaľ žiadny náklad.

## Predaj zásob

Vyberte položku v riadku predajnej faktúry (alebo príjmu, ak ide o predaj v hotovosti). Zadajte množstvo a predajnú cenu.

Predaj 4 kusov po 12.00, z ktorých každý stál 5.00:

| Účet | Debet | Kredit |
|---|--:|--:|
| Pohľadávky | 48.00 | |
| Inventár - predaj | | 48.00 |
| Inventár - náklady | 20.00 | |
| Skladové zásoby | | 20.00 |

Hrubý zisk: 28.00. Druhú dvojicu riadkov nikdy nezadávate. Manager ich pridá sám a použije jednotkovú obstarávaciu cenu položky k dátumu predaja.

::: warning Dve veci, ktoré musíte robiť, aby to fungovalo
**1. Oznámte Managerovi, kedy tovar fyzicky príde a odíde.** Faktúra mení to, kto tovar vlastní. Do vášho skladu ho nepridá ani ho z neho neodoberie, pokiaľ nezaškrtnete `Also acts as goods receipt` (nákupné faktúry) alebo `Also acts as delivery note` (predajné faktúry), alebo nezadáte samostatné príjemky a dodacie listy. Pozrite [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

**2. Udržiavajte jednotkové obstarávacie ceny aktuálne.** Náklady na predaj vychádzajú z jednotkovej obstarávacej ceny položky a jednotkové obstarávacie ceny sa aktualizujú, keď spustíte `Inventory Cost Correction`. Ak položka nemá jednotkovú obstarávaciu cenu, jej predaje sa zaznamenajú s nulovými nákladmi. Pozrite [Oceňovanie zásob](/inventory/costing/).
:::

## Vrátenie a výmena tovaru

Tovar, ktorý vám vráti zákazník, ktorému ste ho fakturovali, sa zaznamená [dobropisom](/sales/credit-notes/). Tovar, ktorý vraciate dodávateľovi, ktorý vám ho fakturoval, sa zaznamená [ťarchopisom](/purchases/debit-notes/).

Keď nejde o faktúru, pretože tovar bol zaplatený na mieste, môžete výmenu zaznamenať jedným dokladom. Každej položke dajte vlastný riadok a pri vracanej položke zadajte **záporné** množstvo.

| Kto | Doklad | Kladné množstvo | Záporné množstvo |
|---|---|---|---|
| Zákazník vymieňa položku | Príjem | Položka, ktorú si zákazník berie | Položka, ktorú zákazník vracia |
| Vy vymieňate položku u dodávateľa | Platba | Položka, ktorú dostanete | Položka, ktorú posielate späť |

Pri vracanej položke použite rovnakú cenu a rovnaký daňový kód ako pri pôvodnom predaji alebo nákupe. Celková suma je rozdiel v cene. Záporná celková suma znamená, že peniaze idú opačným smerom: pri príjme vraciate peniaze zákazníkovi.

::: example
Zákazník, ktorý zaplatil za lampu 195 v hotovosti, ju prinesie späť a namiesto nej si vezme súpravu na lampu v cene 87. Zadajte príjem s dvoma riadkami: súprava na lampu, množstvo 1, cena 87, a lampa, množstvo −1, cena 195. Celková suma je −108, teda suma, ktorú vraciate. Počet lámp sa zvýši o jednu a počet súprav na lampu sa zníži o jednu.
:::

Pre zákazníka použite príjem a pre dodávateľa platbu, nie naopak. Príjem považuje svoje riadky za predaj, takže vrátená položka stornuje príjem aj náklady na predaj. Platba považuje svoje riadky za nákup, takže vrátená položka sa odpíše z účtu `Inventory on hand` v cene, ktorú zadáte.

## Ako čítať kartu Skladové položky

Zoznam sa začína týmito stĺpcami:

| Stĺpec | Význam |
|---|---|
| `Item name` | |
| `Qty owned` | Koľko kusov vlastníte |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Koľko vás stáli zásoby, ktoré vlastníte. Súčet tohto stĺpca je váš zostatok na účte `Inventory on hand` |

Stĺpcov s množstvami je oveľa viac. Pridáte ich cez `Edit columns`. Všetky sú vysvetlené v časti [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

Kliknutím na ktorýkoľvek údaj zobrazíte transakcie, z ktorých sa skladá.

## Jednoduché nastavenie, ktoré funguje

Pre malú predajňu alebo obchodníka, ktorý nepotrebuje dodacie listy ani príjemky:

1. Zapnite karty `Inventory Items`, `Suppliers`, `Purchase Invoices` a tiež `Customers` a `Sales Invoices`, ak predávate na faktúru.
2. V `Form Defaults` pre nákupné faktúry zaškrtnite `Also acts as goods receipt`. V `Form Defaults` pre predajné faktúry zaškrtnite `Also acts as delivery note`.
3. Vytvorte položky s predajnými cenami.
4. Nákupy a predaje zadávajte priebežne, tak ako nastávajú.
5. Raz mesačne alebo predtým, ako sa pozriete na zisk, spustite `Inventory Cost Correction`.
6. Z času na čas zásoby spočítajte a rozdiel odpíšte. Pozrite [Sklady, prenosy a odpisy](/inventory/locations-and-write-offs/).

## Výkazy

| Výkaz | Čo zobrazuje |
|---|---|
| `Inventory Value Summary` | Pre každú položku za obdobie: počiatočnú hodnotu, nákupy, výrobu, úpravy, náklady na predaj, konečnú hodnotu |
| `Inventory Quantity Summary` | To isté v jednotkách |
| `Inventory Profit Margin` | Predaj, náklady na predaj, zisk a maržu pre každú položku |
| `Inventory Price List` | Vaše predajné ceny |
| `Inventory Quantity by Location` | Množstvo na sklade v každom sklade |
