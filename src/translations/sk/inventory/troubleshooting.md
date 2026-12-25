---
title: "Problémy so zásobami a ako ich odstrániť"
navTitle: "Problémy so zásobami"
description: "Záporné množstvá, nulové náklady na predaj, zostatok na účte Vyrovnanie záporného skladu a množstvá, ktoré nikdy neklesajú."
sourceHash: "2d39c5898243"
---
Väčšina problémov so zásobami má jednu z troch príčin: doklady zadané v nesprávnom poradí, zaškrtávacie políčko „Slúži aj ako“ alebo neaktuálne jednotkové obstarávacie ceny. Na tejto stránke nájdete príznaky a pri každom aj riešenie.

## Množstvo na sklade nikdy neklesá (alebo nikdy nerastie)

**Príznak.** Predávate už celé mesiace a `Qty on hand` sa nemení. `Qty to deliver` je vysoké.

**Príčina.** Vaše predajné faktúry nemajú zaškrtnuté `Also acts as delivery note` a nezadávate dodacie listy. Obdoba na strane nákupu: `Qty to receive` je vysoké, pretože nákupné faktúry nemajú zaškrtnuté `Also acts as goods receipt`.

**Riešenie.**

1. Do budúcnosti zaškrtnite políčko vo `Form Defaults` na kartách `Sales Invoices` a `Purchase Invoices`.
2. Pri existujúcich faktúrach použite na týchto kartách `Batch Update` a zaškrtnite políčko na všetkých naraz. Pozrite [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

Pozrite [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

## Náklady na predaj sú nulové alebo zisk vyzerá príliš vysoký

**Príznak.** `Inventory - cost` je nulový alebo príliš nízky. `Inventory Profit Margin` ukazuje maržu blízku 100 %.

**Príčina.** Položky nemajú jednotkovú obstarávaciu cenu alebo sú jednotkové obstarávacie ceny neaktuálne.

**Riešenie.** Spustite `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction` a potom `Apply Changes`. Pozrite [Oceňovanie zásob](/inventory/costing/).

## Množstvo vo vlastníctve alebo Množstvo na sklade je záporné

**Príznak.** Množstvo je pod nulou a zobrazuje sa červenou farbou.

**Príčina.** Podľa vašich záznamov ste predali alebo dodali viac, ako ste kedy kúpili alebo prijali. Manager to dovolí, pretože v praxi sa predaj často zadá skôr ako nákup. Obvyklé dôvody:

| Dôvod | Riešenie |
|---|---|
| Nákup ešte nebol zadaný | Zadajte ho |
| Nákup má neskorší dátum ako predaj | Opravte dátum |
| Nákup bol zadaný na inú položku | Upravte nákup a vyberte správnu položku |
| Predaj bol zadaný dvakrát | Odstráňte duplicitu |
| Zásoby existovali skôr, ako ste začali používať Manager | Zadajte pre položku počiatočný zostatok |
| Jednotky nesedia: nakúpené v škatuliach, predávané po kusoch | Používajte dôsledne jednu jednotku alebo prepočítajte výrobným príkazom |

Kliknutím na množstvo zobrazíte transakcie v poradí podľa dátumu a nájdete, kde sa prvýkrát dostalo do záporu.

::: note Predaj tovaru v hotovosti, ktorý ešte nemáte
Príjem vždy odoberie tovar zo skladu okamžite. Ak prijmete platbu za niečo, čo nie je na sklade, položka prejde do záporu a v stĺpci `Qty to deliver` sa neobjaví nič, čo by vám pripomenulo, že zákazník stále čaká. Veďte si vlastnú poznámku o tom, čo dlhujete. Alebo zaznamenajte predaj ako predajnú faktúru bez `Also acts as delivery note` a príjem k tejto faktúre: tovar sa potom zobrazuje v stĺpci `Qty to deliver`, kým ho neodovzdáte.
:::

## Zostatok na účte Vyrovnanie záporného skladu

**Príznak.** Účet s názvom `Negative inventory clearing` vykazuje zostatok na karte `Summary`.

**Čo to je.** Keď je množstvo položky vo vlastníctve nulové alebo záporné, na sklade nie je nič, čo by účet `Inventory on hand` mohol oceniť. Každá suma obstarávacej ceny, ktorá je s položkou ešte spojená, sa namiesto toho zobrazí na účte `Negative inventory clearing`, aby účet `Inventory on hand` vždy ukazoval iba hodnotu zásob, ktoré skutočne vlastníte.

Zostatok na tomto účte znamená: tieto položky majú nulové alebo nižšie množstvo a ich obstarávacie ceny neboli vyrovnané.

**Riešenie.**

1. Kliknite na zostatok. Manager vypíše položky, ktorých sa to týka.
2. Odstráňte príčinu: zvyčajne je to chýbajúci alebo oneskorený nákup, ako v tabuľke vyššie.
3. Kliknite na `Recalculate`, čím spustíte `Inventory Cost Correction`.

Len čo má položka opäť zásoby a jej obstarávacie ceny sú prepočítané, zostatok sa vyrovná sám.

Ak zostane malá suma pri položke, ktorú už na sklade nevediete, na tej istej obrazovke je tlačidlo `New Journal Entry`. Pripraví zápis, ktorý presunie vybrané zostatky na účet `Inventory - cost`.

## Celkové náklady na karte Skladové položky nesúhlasia so súvahou

**Skontrolujte.**

- `Negative inventory clearing`: sumy na tomto účte nie sú na účte `Inventory on hand`.
- Vlastné kontrolné účty: položky priradené k inému kontrolnému účtu sú v inom riadku súvahy.
- Dátumy: karta ukazuje dnešný stav; vaša súvaha môže byť zostavená k inému dátumu.

`Reports` → `Inventory Value Summary` odsúhlasuje počiatočnú hodnotu, pohyby a konečnú hodnotu každej položky.

## Priemerná obstarávacia cena položky vyzerá nesprávne

Kliknite pri položke na údaj `Total cost` alebo `Qty owned` a zobrazí sa každá transakcia s jej sumou.

| Čo vidíte | Význam |
|---|---|
| Nákup s množstvom a bez sumy alebo so sumou a bez množstva | Nesprávne zadaný riadok. Upravte doklad |
| Nákup v cudzej mene s čudnou hodnotou | Výmenný kurz na tejto faktúre je nesprávny |
| Nákupná faktúra s cenami vrátane dane a bez daňového kódu | Daň bola zahrnutá do obstarávacej ceny |
| Predaje ocenené veľmi rozdielnymi jednotkovými obstarávacími cenami v blízkych dátumoch | Jednotkové obstarávacie ceny boli zadané ručne alebo treba spustiť opravu. Spustite `Inventory Cost Correction` |

## Zmenil som starý nákup a s nákladmi na predaj sa nič nestalo

Jednotkové obstarávacie ceny sa aktualizujú iba vtedy, keď spustíte `Inventory Cost Correction`. Spustite ju.

Ak je obdobie uzamknuté, jednotkové obstarávacie ceny v ňom sa nezmenia. Pozrite [Dátum uzamknutia](/accountants/lock-date/).

## Nemôžem odstrániť skladovú položku

Je použitá aspoň na jednom doklade. Manager tieto doklady vypíše. Namiesto odstránenia zaškrtnite pri položke `Inactive`: zmizne zo zoznamov a jej história zostane.
