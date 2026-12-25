---
title: "Daňové výkazy a platenie dane"
description: "Získajte údaje do daňového priznania, skontrolujte ich a zaznamenajte platbu daňovému úradu."
navTitle: "Daňové výkazy"
sourceHash: "b35b156167b0"
---
Na konci každého zdaňovacieho obdobia potrebujete dve veci: údaje, ktoré uvediete v priznaní, a záznam o platbe alebo vrátení dane.

## Výkazy

Nájdete ich na karte `Reports` pod nadpisom `Tax Codes`, len čo máte nejaký daňový kód.

| Výkaz | Čo ukazuje | Na čo ho použiť |
|---|---|---|
| `Tax Summary` | Za každý daňový kód: daň vybranú z predaja, daň zaplatenú pri nákupoch a čistú sumu | Hlavné údaje do priznania |
| `Tax Audit` | Za každý daňový kód: predaje a nákupy bez dane a daň, s možnosťou rozkliknúť sa až na každú transakciu | Kontrola údajov a odpovede na otázky o nich |
| `Tax Totals` | Za každý daňový kód a zložku: súčet bez dane, daň, súčet vrátane dane | Priznania, ktoré žiadajú zdaniteľný obrat |
| `Tax Transactions` | Každý zdanený riadok v období | Úplný zoznam na kontrolu alebo export |
| `Tax Reconciliation` | Daňové účty: počiatočný zostatok, daň vzniknutú z daňových kódov, platby a vrátenia, záverečný zostatok | Preukázanie, že súvaha súhlasí s vašimi priznaniami |
| `Taxable Sales per Customer` | Zdaniteľné predaje zoskupené podľa zákazníka | Priznania, v ktorých sa uvádzajú zákazníci |
| `Taxable Purchases per Supplier` | Zdaniteľné nákupy zoskupené podľa dodávateľa | Priznania, v ktorých sa uvádzajú dodávatelia |

## Vytvorenie výkazu

1. Kliknite na názov výkazu a potom na `New Report`.
2. Zadajte obdobie do polí `From` a `To`.
3. V poli `Accounting method` vyberte:
   - `Accrual basis`: daň sa počíta k dátumu faktúry.
   - `Cash basis`: daň sa počíta, keď je faktúra uhradená, v pomere k uhradenej sume.
4. Kliknite na `Create`.

Výkazy sa ukladajú. V ďalšom období otvorte výkaz za minulé obdobie, kliknite na `Clone` a zmeňte dátumy.

## Kontrola pred podaním

1. **Vyčistite účet `Suspense`** a zaraďte všetky importované bankové transakcie. Čokoľvek nezaradené nemá daňový kód.
2. **Otvorte `Tax Audit`** a prejdite transakcie každého kódu. Hľadajte nákupy s kódom určeným pre predaj a veľké alebo nezvyčajné sumy.
3. **Hľadajte chýbajúce kódy.** Na karte `Summary` kliknite na zostatok výnosového účtu a skontrolujte, či má daň každý riadok, ktorý ju mať má.
4. **Odsúhlaste.** Vo výkaze `Tax Reconciliation` by mal byť záverečný zostatok účtu `Tax payable` sumou, ktorú sa chystáte zaplatiť, plus čokoľvek neuhradené z predchádzajúcich období.

## Zaznamenanie platby

Keď platíte daňovému úradu:

1. `Payments` → `New Payment`.
2. `Paid from`: váš bankový účet. `Payee`: `Other`, daňový úrad.
3. Riadok: `Account` `Tax payable`. Suma: koľko ste zaplatili. **Bez daňového kódu.**

| Účet | Debet | Kredit |
|---|--:|--:|
| Splatná daň | 1,850.00 | |
| Hotovosť a ekvivalenty hotovosti | | 1,850.00 |

Vrátenie dane od daňového úradu je rovnakým spôsobom príjem na účet `Tax payable`.

Po platbe by mal účet `Tax payable` ukazovať len daň, ktorá vznikla po skončení obdobia, za ktoré ste zaplatili.

## Zaokrúhľovanie a úpravy

Priznania sa často zaokrúhľujú na celé jednotky. Ak zaplatíte 1,850 a v účtovníctve je 1,850.37, suma 0.37 zostane na účte `Tax payable`. Odstráňte ju malým účtovným zápisom na nákladový alebo výnosový účet.

Pokuty a úroky, ktoré vyrubí daňový úrad, nie sú daň: zaúčtujte ich na nákladový účet, nie na účet `Tax payable`.

## Uzamknutie obdobia

Po podaní priznania nastavte [dátum uzamknutia](/accountants/lock-date/) na posledný deň obdobia, aby sa údaje, ktoré ste vykázali, nemohli zmeniť.

## Priznania pre jednotlivé krajiny

Priznania niektorých krajín majú kolónky, ktoré sa nedajú jedna k jednej priradiť k daňovým kódom. Pozrite si `Extensions` na hornej lište pre svoju krajinu: viaceré poskytujú pracovný hárok alebo priznanie v úradnej podobe. Pozrite [Rozšírenia](/customize/extensions/).
