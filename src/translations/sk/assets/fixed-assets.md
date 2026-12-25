---
title: "Dlhodobý majetok a odpisy"
description: "Evidujte vybavenie, vozidlá a budovy, rozložte ich cenu na roky, počas ktorých ich používate, a vyriešte ich predaj alebo likvidáciu."
---
Dlhodobý majetok je to, čo firma kupuje, aby to používala niekoľko rokov: vozidlo, stroj, počítač, nábytok, budova. Jeho cena nie je nákladom roka, v ktorom ho kúpite. Rozkladá sa na celú dobu jeho použiteľnosti. Časť, ktorá sa každý rok zaúčtuje do nákladov, sa nazýva **odpis**.

::: owner
Kúpite dodávku za 20,000 a predpokladáte, že ju budete používať päť rokov. Keby celých 20,000 zaťažilo zisk tohto roka, tento rok by vyzeral hrozne a nasledujúce štyri príliš dobre, hoci dodávka pracovala v každom z nich rovnako. Odpisy pridelia každému roku jeho diel.
:::

## Tri účty

| Účet | Druh | Obsahuje |
|---|---|---|
| `Fixed assets, at cost` | Aktíva | Koľko ste za majetok zaplatili |
| `Fixed assets, accumulated depreciation` | Aktíva (záporné) | Všetky doteraz zaúčtované odpisy |
| `Fixed assets - depreciation` | Náklady | Odpisy zaúčtované v období |

**Účtovná hodnota** = obstarávacia cena − nahromadené odpisy. V tejto hodnote je majetok vykázaný v súvahe.

## 1. Vytvorte majetok

Zapnite `Fixed Assets` cez `Customize`. Kliknite na `New Fixed Asset`.

| Pole | Čo zadať |
|---|---|
| `Item code` | Nepovinné: inventárne číslo majetku |
| `Item name` | Napríklad „Dodávka, ABC-123“ |
| `Description` | Nepovinné: výrobné číslo, umiestnenie |
| `Depreciation rate` | Percento za rok. Používa ho pracovný hárok na výpočet odpisov |
| `Division` | Ak používate divízie |
| Kontrolné účty | Ak ste si vytvorili vlastné, pre obstarávaciu cenu a pre nahromadené odpisy |
| `Custom depreciation expense account` | Ak chcete odpisy tohto majetku účtovať na iný nákladový účet |

Pole pre cenu tu nie je. Obstarávacia cena vyplynie z transakcie, ktorou ste majetok kúpili.

## 2. Zaevidujte nákup

Na platbe alebo nákupnej faktúre za majetok:

1. Na riadku vyberte účet `Fixed assets, at cost`.
2. V poli `Fixed asset`, ktoré sa objaví, vyberte majetok.
3. Zadajte sumu.

| Účet | Debet | Kredit |
|---|--:|--:|
| Dlhodobý majetok, nadobúdacia cena (Dodávka) | 20,000.00 | |
| Hotovosť a ekvivalenty hotovosti | | 20,000.00 |

Na karte `Fixed Assets` sa teraz pri majetku zobrazuje `Acquisition cost`.

Vytvorením majetku sa vo vašich účtoch nič nezaeviduje. Kým nezadáte nákup, majetok je na karte `Fixed Assets` bez obstarávacej ceny. Ktorý doklad použijete, závisí od toho, ako ste platili:

| Ako ste majetok kúpili | Zaevidujte |
|---|---|
| Zaplatené hneď z bankového alebo hotovostného účtu | Platba |
| Na faktúru so splatnosťou od dodávateľa | [Nákupná faktúra](/purchases/purchase-invoices/) |
| Niekto zaplatil z vlastného vrecka | [Nárok na výdavok](/purchases/expense-claims/) |
| Úverom, z ktorého sa zaplatilo priamo predávajúcemu | [Účtovný zápis](/accountants/journal-entries/): debet `Fixed assets, at cost` → majetok, kredit účet úveru |

::: note Splátky úveru nie sú súčasťou majetku
Keď sa majetok platí úverom, najprv vytvorte pre úver účet záväzkov. Splátky idú na tento účet úveru a úroky na nákladový účet. Nemenia obstarávaciu cenu majetku, jeho odpisy ani účtovnú hodnotu.
:::

Neskoršie výdavky, ktoré majetok zhodnocujú, napríklad nový motor, sa pridávajú rovnakým spôsobom. Opravy a servis sú bežné náklady.

Ak ste majetok vlastnili už predtým, než ste začali s Managerom, zadajte jeho obstarávaciu cenu a doterajšie odpisy v časti `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Zaevidujte odpisy

Manager neodpisuje automaticky. Odpisy zadávate vy, zvyčajne raz za rok alebo raz za mesiac.

Zapnite `Depreciation Entries`. Kliknite na `New Depreciation Entry`.

| Pole | Čo zadať |
|---|---|
| `Date` | Posledný deň obdobia |
| `Reference`, `Description` | Nepovinné |
| Riadky | `Fixed asset` a `Amount` za každý majetok |

| Účet | Debet | Kredit |
|---|--:|--:|
| Dlhodobý majetok - odpisy | 4,000.00 | |
| Dlhodobý majetok, nahromadené odpisy (Dodávka) | | 4,000.00 |

Manager sčíta, čo zadáte. Na karte `Fixed Assets` kliknite pri majetku na číslo v stĺpci `Depreciation` a uvidíte všetky odpisy, ktoré ste preň zadali.

::: example Lineárne, mesačne
Baliaci stroj stojí 10,500 a mal by vydržať 10 rokov, teda 120 mesiacov. Každý mesiac zadáte 10,500 ÷ 120 = 87.50.
:::

### Nechajte výpočet na Manager

`Reports` → `Depreciation Calculation Worksheet` vypočíta sumy za vás.

1. Kliknite na `New Report` a zadajte obdobie.
2. Pri každom majetku ukáže odpis, ktorý vypočíta, odpis, ktorý ste za obdobie už zadali, a rozdiel.
3. Vo výkaze kliknite na `New Depreciation Entry`. Manager vyplní odpis s rozdielmi, s dátumom posledného dňa obdobia. Skontrolujte čísla, podľa potreby ich zmeňte a kliknite na `Create`.

Pracovný hárok používa **metódu znižujúceho sa zostatku**: v každom období uplatní hodnotu `Depreciation rate` daného majetku na účtovnú hodnotu na začiatku obdobia, úmerne počtu dní. Majetok kúpený počas obdobia sa odpisuje odo dňa, keď ste ho kúpili.

Dve veci, ktoré treba vedieť:

- **Postupujte v poradí podľa dátumov.** Pracovný hárok vychádza z účtovnej hodnoty každého majetku v prvý deň obdobia. Ak odpisy za skoršie obdobie ešte nie sú zadané, táto účtovná hodnota je príliš vysoká a výsledok tiež. Najprv zadajte skoršie obdobia.
- **Sadzba platí na 365 dní.** Denný odpis je ročná sadzba ÷ 365, takže priestupný rok vyjde o čosi vyššie ako bežný rok.

### Porovnanie dvoch metód

| Metóda | Odpis za každý rok | Priebeh |
|---|---|---|
| Lineárna | Obstarávacia cena × sadzba | Každý rok rovnaký, až po nulu |
| Znižujúceho sa zostatku | Účtovná hodnota × sadzba | Spočiatku vyšší, neskôr nižší, nikdy nie celkom nula |

<div data-widget="depreciation"></div>

Ak používate lineárnu metódu alebo akúkoľvek metódu, ktorú predpisujú vaše daňové predpisy, vypočítajte sumy sami a zapíšte ich do odpisu. Pracovný hárok je pomôcka, nie povinnosť.

## Ako čítať kartu Dlhodobý majetok

| Stĺpec | Význam |
|---|---|
| `Acquisition cost` | Súčet toho, čo ste zaplatili |
| `Depreciation` | Nahromadené odpisy |
| `Book value` | Obstarávacia cena mínus odpisy |
| `Status` | `Active` alebo `Disposed` |

`Reports` → `Fixed Asset Summary` zobrazuje obstarávaciu cenu, odpisy a účtovnú hodnotu za obdobie: register dlhodobého majetku.

## 4. Predajte alebo zlikvidujte majetok

Keď sa majetok predá, zlikviduje, stratí alebo daruje, odstráňte ho zo súvahy. Inak obstarávacia cena a nahromadené odpisy ďalej rastú o majetok, ktorý už nemáte.

Postupujte v tomto poradí:

1. **Zaúčtujte odpisy** až do dátumu vyradenia, ak to tak podľa svojich zásad robíte.
2. **Ak ste majetok predali, najprv zaevidujte predaj.** Zadajte príjem (alebo predajnú faktúru, ak kupujúci platí neskôr) s dátumom v deň vyradenia alebo pred ním. Na riadku vyberte účet `Fixed assets, at cost` a potom majetok a zadajte predajnú cenu. Tým sa zníži hodnota, v ktorej je majetok vedený vo vašom účtovníctve.
3. **Označte ho ako vyradený.** Upravte majetok, zaškrtnite `Disposed fixed asset`, zadajte `Date of disposal` a kliknite na `Update`.

K dátumu vyradenia Manager odstráni všetko, čo pri majetku zostalo na účte `Fixed assets, at cost` a na účte `Fixed assets, accumulated depreciation`, a rozdiel zaúčtuje na nákladový účet `Fixed assets - loss on disposal`. Ak chcete použiť iný účet, vyberte ho v poli `Account`, ktoré sa objaví vedľa dátumu.

Keďže predajná cena sa už od majetku odpočítala, suma, ktorá sa dostane na účet `Fixed assets - loss on disposal`, je účtovná hodnota mínus predajná cena: vaša strata z predaja. Ak ste predali za viac, než bola účtovná hodnota, je to záporný náklad, teda zisk. Ak ste majetok zlikvidovali a nič ste zaň nedostali, je to celá účtovná hodnota.

::: example
Dodávka stála 20,000 a má nahromadené odpisy 12,000, takže jej účtovná hodnota je 8,000. Predáte ju za 9,500.

Príjem:

| Účet | Debet | Kredit |
|---|--:|--:|
| Hotovosť a ekvivalenty hotovosti | 9,500.00 | |
| Dlhodobý majetok, nadobúdacia cena (Dodávka) | | 9,500.00 |

Vyradenie, ktoré zaúčtuje Manager:

| Účet | Debet | Kredit |
|---|--:|--:|
| Dlhodobý majetok, nahromadené odpisy (Dodávka) | 12,000.00 | |
| Dlhodobý majetok, nadobúdacia cena (Dodávka) | | 10,500.00 |
| Dlhodobý majetok - strata pri odpise | | 1,500.00 |

Kredit 1,500 na nákladovom účte: zisk z predaja 1,500.
:::

::: warning Zaevidujte predaj skôr, než pole zaškrtnete
Vyradený majetok už nemožno vybrať na nových transakciách a do vyradenia sa zahrnú len sumy s dátumom v deň vyradenia alebo pred ním. Ak ste majetok už vyradili, buď zaškrtnutie zrušte, zadajte predaj a pole zaškrtnite znova, alebo príjem zaevidujte priamo na účet `Fixed assets - loss on disposal`. Výsledný zisk je v oboch prípadoch rovnaký.
:::

`Reports` → `Fixed Asset Summary` ukazuje celý príbeh za obdobie. Pri každom majetku sú nákupy v stĺpci `Acquisition cost`, predaj zaevidovaný vyššie opísaným spôsobom v stĺpci `Consideration received` a sumy odstránené pri vyradení v stĺpci `Profit (loss)`. Predaj zaevidovaný priamo na účet `Fixed assets - loss on disposal` sa v tomto výkaze neobjaví, pretože nebol zaúčtovaný na majetok.

Vyradený majetok zostáva na karte `Fixed Assets` so stavom `Disposed` a jeho história sa zachová.

## Odpis celej ceny v prvom roku

Niektoré daňové predpisy umožňujú odpočítať celú cenu majetku v roku, keď ho kúpite. Aj tak majetok vytvorte a nákup zaevidujte tak, ako je opísané vyššie. Potom zadajte odpis na celú obstarávaciu cenu. Majetok zostane vo vašom registri s nulovou účtovnou hodnotou, a to je správne: stále ho vlastníte, a ak ho neskôr predáte, predajná cena je zisk.

Ak takéto predpisy vyžadujú, aby majetok zostal v používaní určitý počet rokov, sledujte to pomocou [vlastných polí](/customize/custom-fields/) pri dlhodobom majetku, napríklad dátum zaradenia do používania, použitú metódu a dátum, keď obdobie končí. Ak ich zobrazíte ako stĺpce, karta `Fixed Assets` sa zmení na register, ktorý si môžete skontrolovať skôr, než čokoľvek vyradíte.

## Drobný majetok

Väčšina firiem si určí hranicu, pod ktorou je nákup jednoducho nákladom, aj keď vydrží roky: zošívačka, stolička. Túto hranicu vám môžu určovať daňové predpisy.
