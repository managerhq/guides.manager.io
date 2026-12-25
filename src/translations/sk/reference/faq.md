---
title: "Časté otázky a problémy"
navTitle: "Časté otázky"
description: "Stručné odpovede na otázky, ktoré ľudia kladú najčastejšie, každá s odkazom na podrobný návod."
sourceHash: "2faf14128f93"
---
## Začíname

**Je desktopová verzia naozaj zadarmo?** Áno. Má všetky funkcie, bez časového obmedzenia a bez registrácie. Pozrite si [Čo je Manager?](/start/what-is-manager/).

**Kde sú moje údaje?** V súbore, jednom pre každú firmu, v priečinku `Manager.io` vo vašom priečinku Dokumenty. Pozrite si [Presun firmy](/admin/moving-data/).

**Kde je tlačidlo Uložiť?** Pre firmu ako celok žiadne nie je. Každý formulár sa uloží, keď kliknete na `Create` alebo `Update`.

**Vidím iba štyri karty.** Kliknite pod kartami na `Customize` a označte tie, ktoré potrebujete. Pozrite si [Vyberte si karty](/start/tabs/).

**Neviem nájsť pole, ktoré sa spomína v návode.** Polia sa zobrazia vtedy, keď sa dajú použiť. Pole `Tax Code` sa zobrazí, až keď existuje daňový kód, pole `Currency`, až keď existuje cudzia mena, pole `Division`, až keď existuje divízia, a pole `Control account`, až keď existuje vlastný kontrolný účet. Ďalšie polia sa skrývajú za zaškrtávacím políčkom vo formulári.

**Môžu desktopovú verziu používať dvaja ľudia naraz?** Nie. Použite serverovú alebo cloudovú verziu. Pozrite si [Používatelia a povolenia](/admin/users-and-permissions/).

## Karta Súhrn

**Je tam účet s názvom Dočasný účet.** Niečo nie je dokončené. Kliknite na zostatok a opravte každú transakciu. Pozrite si [Dočasný účet](/accountants/suspense/).

**Zisk vyzerá príliš vysoký.** Skontrolujte postupne: či obdobie na karte Súhrn nepokrýva viac ako jeden rok ([Karta Súhrn](/reports/summary/)); či pôžičky alebo peniaze vlastníka nie sú zaznamenané ako výnosy ([Čo nie je výnos ani náklad](/concepts/not-income-not-expense/)); či platby od zákazníkov nie sú zaznamenané ako predaj popri faktúre ([Prijímanie platieb](/sales/getting-paid/)); či skladové položky nemajú chýbajúcu jednotkovú obstarávaciu cenu ([Oceňovanie zásob](/inventory/costing/)).

**Zisk vyzerá príliš nízky.** Vybavenie alebo zásoby sú zaznamenané ako náklad; platby dodávateľom sú zaznamenané ako náklady popri nákupnej faktúre; výplaty miezd sú zaznamenané ako náklad popri výplatnej páske.

**Zostatok v banke sedí, ale zisk sa nerovná tomu, čo mám v banke.** Sú to dve rozdielne veci. Pozrite si [Zisk nie sú peniaze](/concepts/profit-vs-cash/).

**Ako začnem nový účtovný rok?** Zmeňte dátum `From` na karte `Summary`. Nič viac nie je potrebné. Pozrite si [Koniec roka](/accountants/year-end/).

**Zadržané zisky sa menia každý deň.** Zahŕňajú aj doterajší zisk. Tak Manager funguje. Pozrite si [Koniec roka](/accountants/year-end/).

**Na účte Prevody medzi účtami je zostatok.** Chýba jedna strana prevodu. Pozrite si [Prevody medzi účtami](/banking/transfers/).

## Banka

**Zostatok v Manageri nesedí so zostatkom v banke.** S výpisom porovnávajte `Cleared balance`, nie `Actual balance`, a potom účet odsúhlaste. Pozrite si [Odsúhlasenie bankového účtu](/banking/reconciliation/).

**Ten istý výpis sa importoval dvakrát.** Riadky s rovnakým dátumom a sumou, aké už majú existujúce zúčtované transakcie, sa preskočia, takže zvyčajne sa nič nezdvojí. Pozrite si [Import bankových výpisov](/banking/import-bank-statements/).

**Ako zaznamenám kreditnú kartu?** Ako bankový účet na kontrolnom účte záväzkov. Pozrite si [Bankové a hotovostné účty](/banking/bank-accounts/).

**Ako zaznamenám pôžičku?** Prijaté peniaze patria na účet záväzkov, nie do výnosov. Pozrite si [Špeciálne účty](/assets/special-accounts/).

## Predaj a nákup

**Faktúra sa stále zobrazuje ako nezaplatená, hoci je platba už zaznamenaná.** Príjem bol pravdepodobne zaúčtovaný na výnosový účet. Mal by smerovať na účet `Accounts receivable` → zákazník. Pozrite si [Prijímanie platieb](/sales/getting-paid/).

**Zákazník zaplatil vopred.** Zaznamenajte príjem na účet `Accounts receivable` → zákazník. Započíta sa na jeho ďalšiu faktúru. Pozrite si [Prijímanie platieb](/sales/getting-paid/).

**Ako vrátim peniaze zákazníkovi?** Pri fakturovanom predaji: dobropis a potom platba na účet `Accounts receivable`. Pri predaji v hotovosti zaznamenanom ako príjem: záporný príjem. Pozrite si [Dobropisy a vrátenie peňazí](/sales/credit-notes/).

**Ako nastavím automatické číslovanie faktúr?** Označte `Automatic reference` a nastavte to v časti `Form Defaults`, aby bola táto možnosť zapnutá vždy. Pozrite si [Predajné faktúry](/sales/sales-invoices/).

**Automatické číslo faktúry preskočilo na obrovské číslo.** Niektorá staršia faktúra má v referencii písmená alebo interpunkciu, napríklad „INV2018-45“. Manager číta iba číslice, takže ju počíta ako 201845. Zmeňte túto referenciu na obyčajné číslo. Pozrite si [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

**Ako dostanem na faktúry svoje bankové údaje?** Pomocou päty. Pozrite si [Témy a päty](/customize/themes-and-footers/).

**Môžem s faktúrou poslanou e-mailom odoslať aj ďalšie súbory?** Áno. Najprv ich priložte k faktúre a potom ich označte na obrazovke e-mailu. Pozrite si [E-mail](/customize/email/).

**Vidím, či si zákazník môj e-mail otvoril?** Nie. Zoznam `Emails` ukazuje, čo bolo odoslané, komu a kedy.

**Môžem do šablóny e-mailu vložiť meno zákazníka?** Nie. Jediný zástupný symbol je `{{reference}}`, teda číslo dokladu. Pozrite si [E-mail](/customize/email/).

**Ako odpíšem nedobytnú pohľadávku?** Pozrite si [Účtovné zápisy](/accountants/journal-entries/).

**Ako zaznamenám zľavu?** Na faktúre zapnite stĺpec zľavy. Po vystavení faktúry vystavte dobropis.

## Sklad

**Množstvo na sklade sa nikdy nemení.** Označte `Also acts as delivery note` na predajných faktúrach a `Also acts as goods receipt` na nákupných faktúrach, alebo používajte dodacie listy a príjemky. Pozrite si [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

**Náklady na predaj sú nulové.** Spustite `Inventory Cost Correction`. Pozrite si [Oceňovanie zásob](/inventory/costing/).

**Na účte Vyrovnanie záporného skladu je zostatok.** Pozrite si [Problémy so zásobami](/inventory/troubleshooting/).

**Aký je rozdiel medzi Množstvom na sklade a Množstvom vo vlastníctve?** Na sklade je to, čo máte fyzicky u seba. Vo vlastníctve je to, čo vám patrí. Pozrite si [Množstvá, ktoré Manager sleduje](/inventory/quantities/).

## Dane

**Daň sa pripočítava, hoci ju moje ceny už obsahujú.** Označte na faktúre `Amounts are tax inclusive`. Pozrite si [Daň na transakciách](/tax/tax-on-transactions/).

**Ako zaznamenám zaplatenie dane?** Ako platbu na účet `Tax payable`, bez daňového kódu. Pozrite si [Daňové výkazy](/tax/tax-reports/).

**Zmenila sa sadzba dane.** Vytvorte nový daňový kód. Starý neupravujte. Pozrite si [Daňové kódy](/tax/tax-codes/).

**Časť nákladu je súkromná.** Rozdeľte ho na dva riadky: firemnú časť s daňovým kódom a súkromnú časť bez neho, zaúčtovanú na vlastníka. Pozrite si [Daň na transakciách](/tax/tax-on-transactions/).

**Nakupujem zo zahraničia a daň musím odviesť ja.** Použite daňový kód s označenou možnosťou `Reverse charged`. Pozrite si [Daňové kódy](/tax/tax-codes/).

**Zákazník zaplatil menej, pretože zrazil daň.** Zrážku zaznamenajte na predajnej faktúre, nie na príjme. Pozrite si [Zrážková daň](/tax/withholding-tax/).

## Mzdy

**Účet na vyrovnanie zamestnancov stále rastie.** Výplaty miezd pravdepodobne smerujú na nákladový účet. Mali by smerovať na účet `Employee clearing account` → zamestnanec. Pozrite si [Výplatné pásky](/payroll/payslips/).

**Počíta Manager daň zo mzdy?** Nie. Sumy zadávate vy. Pozrite si [Výplatné pásky](/payroll/payslips/).

## Meny

**Zostatok v cudzej mene ukazuje obrovský zisk alebo stratu.** Výmenný kurz chýba alebo je zadaný obrátene. Pozrite si [Kurzové zisky a straty](/currencies/gains-and-losses/).

**Ako vystavím faktúru v inej mene?** Nastavte zákazníkovi pole `Currency`. Pozrite si [Nastavenie mien](/currencies/setup/).

## Údaje

**Ako si urobím zálohu?** Tlačidlom `Backup` vpravo hore vo firme. Pozrite si [Zálohovanie a obnova](/admin/backup/).

**Niečo sa omylom odstránilo.** Pozrite sa do časti `History`. Pozrite si [História a aktualizácie](/admin/history-and-updates/).

**Ako pošlem účtovníctvo svojmu účtovníkovi?** Ako súbor zálohy, alebo ho pridajte ako používateľa. Pozrite si [Presun firmy](/admin/moving-data/).

**Môžem importovať údaje z tabuľkového procesora?** Áno, pomocou funkcie `Batch Create`. Pozrite si [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

**Môžem exportovať do tabuľkového procesora?** Áno: tlačidlom `Copy to clipboard` v ktoromkoľvek zozname alebo výkaze.

**Môžem do poľa so sumou napísať výpočet?** Áno. Napíšte `1200/12` alebo `(40+25)*2` a Manager použije výsledok. Pozrite si [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

**Vyhľadávanie nič nenájde, hoci viem, že záznam existuje.** Vyhľadáva sa iba v zobrazených stĺpcoch. Pridajte stĺpec pomocou `Edit columns`. Pozrite si [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).


**Manager hlási, že je potrebná novšia verzia.** Súbor bol uložený novšou verziou. Aktualizujte program. Pozrite si [História a aktualizácie](/admin/history-and-updates/).

## Stále si neviete rady?

Prehľadajte tieto návody pomocou poľa v hornej časti stránky alebo sa spýtajte na [fóre](https://forum.manager.io).
