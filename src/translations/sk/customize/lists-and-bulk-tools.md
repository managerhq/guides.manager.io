---
title: "Zoznamy a hromadné nástroje"
description: "Vyberte si stĺpce, nastavte predvolené hodnoty pre nové záznamy, exportujte do tabuľkového procesora a vytvárajte, meňte alebo mažte mnoho záznamov naraz."
---
Štyri malé tlačidlá vpravo dole pri každom zozname zastanú veľa práce: `Edit columns`, `Form Defaults`, `Batch Operations` a `Copy to clipboard`.

## Úprava stĺpcov

Každý zoznam dokáže zobraziť oveľa viac stĺpcov, než koľko ukazuje na začiatku.

1. Kliknite na `Edit columns`.
2. Začiarknite stĺpce, ktoré sa majú zobraziť. Ich poradie zmeníte ťahaním.
3. Kliknite na `Update`.

Ako stĺpce sa ponúkajú aj vlastné polia. Rovnako aj stĺpec `Timestamp`, ktorý ukazuje, kedy bol každý záznam naposledy zmenený.

Výber sa uloží pre danú kartu.

## Vyhľadávanie

Pole `Search` skryje riadky, ktoré neobsahujú to, čo napíšete. Prehľadáva text všetkých zobrazených stĺpcov: mená, referencie, popisy, sumy. Riadok pod zoznamom vám povie, koľko riadkov je skrytých, a obsahuje odkaz na zrušenie vyhľadávania.

Ako sa porovnáva:

- Ak chcete výsledok zúžiť, napíšte niekoľko slov. Riadok musí obsahovať všetky, v ľubovoľnom poradí: „bob ware“ aj „ware bob“ nájdu „Bob's Hardware“.
- Nájdu sa aj časti slov a na veľkosti písmen nezáleží.
- Čísla a dátumy sa porovnávajú ako text. „55“ nájde faktúru 55, ale aj zostatok 1,550.00.
- Úvodzovky nemajú žiadny zvláštny význam. Vynechajte ich.
- Prehľadáva sa celý zoznam, nielen stránka, na ktorej práve ste.
- Prehľadávajú sa len zobrazené stĺpce. Ak chcete hľadať podľa niečoho iného, najprv pridajte príslušný stĺpec tlačidlom `Edit columns`.
- Súčty stĺpcov na konci sa zmenia na súčet nájdených riadkov.

::: example
Zákazník sa pýta na niečo, čo kúpil začiatkom roka 2015. Na karte `Sales Invoices` vyhľadajte jeho meno spolu s „2015“ a uvidíte len tieto faktúry.
:::

## Zoradenie

Kliknutím na hlavičku stĺpca zoradíte zoznam podľa tohto stĺpca. Ďalším kliknutím poradie obrátite.

Zoradenie a vyhľadávanie fungujú spolu: najprv zoraďte a potom hľadajte, alebo naopak, a platí oboje. `Copy to clipboard` aj hromadné operácie pracujú so zoznamom tak, ako ste ho zúžili.

## Prechádzanie záznamov

Keď zo zoznamu otvoríte záznam tlačidlom `View`, šípky vpravo hore na obrazovke zobrazenia vás prenesú na prvý, predchádzajúci, nasledujúci a posledný záznam tohto zoznamu bez toho, aby ste sa doň museli vracať. Medzi šípkami vidíte, kde sa nachádzate, napríklad 5 / 51.

Šípky sa držia zoznamu v stave, v akom ste ho opustili, vrátane vyhľadávania a zoradenia. Vyhľadajte zákazníka na karte `Sales Invoices`, otvorte prvú faktúru a prechádzajte len faktúry tohto zákazníka.

Na presnejšie filtre použite [rozšírený dopyt](/reports/custom-reports/).

## Predvolené hodnoty formulára

`Form Defaults` určuje, s čím začína nový záznam na danej karte. Kliknite na toto tlačidlo, vyplňte formulár tak, ako má nový záznam vyzerať, a kliknite na `Update`. `Reset` predvolené hodnoty vymaže.

Najužitočnejšie predvolené hodnoty:

| Karta | Predvolená hodnota |
|---|---|
| `Sales Invoices` | Začiarknuté `Automatic reference`; vaša obvyklá lehota v poli `Due date`; päta s platobnými údajmi; `Also acts as delivery note`, ak nepoužívate dodacie listy |
| `Purchase Invoices` | `Also acts as goods receipt`, ak nepoužívate príjmy skladových položiek |
| `Sales Quotes` | `Automatic reference`; počet dní v poli `Valid for` |
| `Receipts`, `Payments` | Váš hlavný bankový účet |
| Ktorýkoľvek doklad | `Custom theme`; hodnoty vlastných polí |

Predvolené hodnoty ovplyvňujú len nové záznamy. Ak chcete zmeniť existujúce, použite `Batch Update`.

Čo je dobré vedieť:

- `Form Defaults` je aj pri zoznamoch záznamov, nielen dokladov: `Customers`, `Suppliers`, `Inventory Items` a podobne.
- Dátum nemôže byť predvolenou hodnotou. Nové záznamy začínajú s dnešným dátumom.
- `Clone` a `Copy to` prenášajú obsah pôvodného dokladu, ktorý potom nahradí predvolené hodnoty.

### Referenčné čísla

Do poľa `Reference` na doklade možno zadať ľubovoľný text: vaše vlastné číslo, číslo šeku, číslo faktúry dodávateľa. Ak namiesto toho začiarknete `Automatic reference`, Manager číslo doplní, keď kliknete na `Create`.

Automatické číslo je o jedna vyššie než najvyššie číslo, ktoré sa už na danom druhu dokladu použilo. Pri hľadaní najvyššieho čísla si Manager v každej existujúcej referencii všíma len číslice a písmená a interpunkciu ignoruje.

::: warning Predpony a automatické čísla nejdú dokopy
Ak ste poslednú faktúru zadali ako „INV2018-45“, Manager to prečíta ako 201845 a ďalšie automatické číslo je 201846. Na každom druhu dokladu, ktorý číslujete automaticky, používajte čisté čísla.
:::

Každý druh dokladu má vlastný číselný rad. Predajné faktúry môžete číslovať automaticky a na nákupných faktúrach naďalej zadávať čísla samotných dodávateľov.

Ak chcete rad začať od určitého čísla, zadajte toto číslo na prvom doklade a `Automatic reference` začiarknite od druhého dokladu.

## Skopírovanie do schránky

`Copy to clipboard` skopíruje zoznam tak, ako je zobrazený, s vašimi stĺpcami, vyhľadávaním a zoradením, aby ste ho mohli vložiť do tabuľkového procesora. Takto sa z Managera exportuje. Funguje to pri každom zozname a každom výkaze.

## Hromadné operácie

Rozbaľovací zoznam `Batch Operations` ponúka:

| Operácia | Čo robí |
|---|---|
| `Batch Create` | Vytvorí mnoho záznamov z riadkov tabuľky |
| `Batch Update` | Zmení mnoho existujúcich záznamov z riadkov tabuľky |
| `Batch Recode` | Zmení jedno pole na rovnakú hodnotu pri mnohých záznamoch. Presun riadkov príjmov a platieb na iný účet opisuje `Find & recode` v návode [Príjmy a platby](/banking/receipts-and-payments/) |
| `Batch Delete` | Vymaže záznamy, ktoré začiarknete |
| `Batch View` | Zobrazí mnoho dokladov na jednej stránke, na tlač |

::: warning Najprv zálohujte
Hromadné operácie menia veľa vecí naraz a nedajú sa vrátiť jedným krokom. Pred veľkou hromadnou operáciou si vytvorte [zálohu](/admin/backup/).
:::

### Hromadné vytvorenie

Použite ho na import zákazníkov, dodávateľov, skladových položiek, počiatočných faktúr alebo čohokoľvek iného, čo máte v tabuľke.

1. Na karte vyberte `Batch Operations` → `Batch Create`.
2. Kliknite na `Copy to clipboard`. Skopírujú sa tým **hlavičky stĺpcov**, ktoré Manager očakáva.
3. Vložte ich do tabuľkového procesora. Pre každé pole dostanete jednu hlavičku.
4. Pre každý záznam vyplňte jeden riadok. Stĺpce, ktoré nepotrebujete, nechajte prázdne.
5. Označte hlavičky a svoje riadky, skopírujte ich a vložte do poľa v Manageri.
6. Kliknite na `Next`. Manager ukáže, čo z údajov vyrozumel.
7. Skontrolujte to a potom kliknite na `Batch Create`.

Tipy:

- Tam, kde stĺpec odkazuje na iný záznam, napríklad na zákazníka na faktúre, môžete napísať **názov alebo kód** záznamu.
- Neviete, čo stĺpec očakáva? Vytvorte jeden záznam ručne so všetkými vyplnenými údajmi, potom otvorte `Batch Update` a skopírujte ho. Tento riadok vám poslúži ako vzor.
- Riadok s hlavičkami ponechajte presne taký, aký vám ho Manager dal.
- Najprv to vyskúšajte s tromi riadkami.
- Dátumy a čísla by mali byť vo formáte nastavenom v časti `Settings` → `Date & Number Format`.

### Hromadná aktualizácia

Rovnaký postup tam a späť, len sa začína od existujúcich údajov.

1. Vyberte `Batch Update`. Ak chcete len niektoré záznamy, najprv zoznam zúžte pomocou poľa `Search` alebo rozšíreného dopytu.
2. `Copy to clipboard` skopíruje záznamy so všetkými poľami vrátane stĺpca s kľúčom, ktorý identifikuje každý záznam.
3. Vložte ich do tabuľkového procesora a zmeňte, čo potrebujete. **Stĺpec s kľúčom nemeňte ani nemažte** a ponechajte aj všetky ostatné stĺpce, aj tie, ktoré nemeníte. Riadky, ktoré nechcete meniť, môžete vymazať.
4. Všetko skopírujte späť, kliknite na `Next`, skontrolujte a kliknite na `Batch Update`.

Typické použitia: nové predajné ceny všetkých položiek; kontrolný účet pre mnohých zákazníkov; začiarknutie `Also acts as delivery note` na všetkých minulých faktúrach.

`Batch Update` nedokáže záznamy pridávať, pretože nový riadok nemá kľúč. Na to použite `Batch Create`.

### Hromadná prekategorizácia

Nastaví jedno pole na jednu hodnotu pri všetkých záznamoch, ktoré vyberiete. Typické použitie: presun transakcií z jedného účtu na druhý, keď zlučujete dva účty.

### Hromadné vymazanie

Začiarknite záznamy a potvrďte. Záznamy chránené [dátumom uzamknutia](/accountants/lock-date/) a záznamy, od ktorých závisia iné záznamy, sa vymazať nedajú.

Typické použitia: odstránenie bankového výpisu, ktorý bol importovaný dvakrát alebo do nesprávneho účtu, a vyčistenie vzorových záznamov. Najprv použite `Search`, aby boli v zozname len riadky, ktoré naozaj chcete vymazať.

### Hromadné zobrazenie

Zobrazí vybrané doklady jeden za druhým na jedinej stránke. Vytlačením stránky ich vytlačíte všetky: faktúry za mesiac, výplatné pásky z jedného výplatného termínu, dodacie listy za deň. Ak ich chcete mať všetky v jednom PDF, dajte tlačiť a vyberte tlačiareň „Uložiť ako PDF“ vo svojom počítači.

::: example
Zákazník prestal platiť. Na karte `Sales Invoices` vyhľadajte jeho meno, vyberte `Batch View`, začiarknite faktúry po splatnosti a vytlačte jednu sadu kópií, ktorú pošlete s upomienkou.
:::

## Klonovanie a skopírovanie do iného dokladu

Na obrazovke zobrazenia dokladu:

- `Clone` založí nový doklad rovnakého druhu s rovnakým obsahom.
- `Copy to` z neho založí doklad iného druhu: z ponuky objednávku, z objednávky faktúru, z faktúry prijatý dobropis, z faktúry príjem, z ktoréhokoľvek dokladu opakujúcu sa transakciu.

Ani jedno z nich nič neuloží, kým nekliknete na `Create`, takže nový doklad môžete najprv upraviť.

Klon skopíruje všetko okrem referencie. Referencia zostane prázdna, alebo je nastavená na `Automatic reference`, ak to máte v predvolených hodnotách formulára, takže klon nikdy nezopakuje číslo originálu. Pred uložením skontrolujte dátum.

`Copy to` ponúka len druhy dokladov, ktorých karta je zapnutá. Keď sa položky kopírujú z predajného dokladu do nákupného alebo naopak, skontrolujte na novom doklade ceny a účty.

Aj výkazy majú `Clone`. Kopíruje nastavenia výkazu, nie jeho čísla: naklonujte výkaz za minulé obdobie a zmeňte dátumy.

## Výpočty v číselných poliach

Číselné polia vo formulároch, ako `Qty`, `Unit price` a `Amount`, prijmú namiesto čísla aj výpočet. Napíšte `3*12.5`, `1200/12` alebo `(40+25)*2` a Manager použije výsledok. Používajte `+`, `-`, `*`, `/` a zátvorky, bez znamienka rovnosti.

Súčty vo formulári sa aktualizujú počas písania. Ak výpočet nie je úplný alebo platný, pole je označené ako chybné, kým ho neopravíte. Uloží sa len výsledok: keď záznam neskôr upravujete, vidíte číslo, nie výpočet.

## Prílohy

Na obrazovke zobrazenia dokladu a záznamov, ako sú zákazníci, dodávatelia a skladové položky, môžete prikladať súbory: naskenovanú faktúru od dodávateľa, podpísanú zmluvu, fotografiu pokladničného bloku.

- Ak chcete prílohu pridať, kliknite na `New Attachment` v dolnej časti obrazovky zobrazenia a vyberte súbor, alebo súbor do tejto oblasti presuňte myšou.
- Kliknutím na názov prílohy ju otvoríte. Jej odstránenie zo záznamu sa nedotkne pôvodného súboru vo vašom počítači.
- `Attachments` vpravo hore vo firme uvádza každý priložený súbor spolu so záznamom, ku ktorému patrí. Ak chcete niektorý premenovať, použite tam `Edit`.
- Keď doklad [posielate emailom](/customize/email/), môžete s ním poslať aj jeho prílohy.

Priložené súbory sa ukladajú oddelene od ostatných údajov vašej firmy. Pri vytváraní [zálohy](/admin/backup/) začiarknite `Attachments`, inak sa do nej nedostanú.

## Priečinky

Niektoré súbory nepatria k žiadnej konkrétnej transakcii: daňové priznanie za rok, nájomná zmluva, poistná zmluva. Priečinok je miesto, kam ich možno priložiť.

Zapnite kartu `Folders` pomocou `Customize`, kliknite na `New Folder` a vyplňte `Description`, napríklad „Daňové doklady 2025“. Potom priečinok otvorte tlačidlom `View` a prikladajte súbory ako pri ktoromkoľvek inom zázname.

Priečinok nemá žiadny vplyv na vaše účty. Ak chcete o každom priečinku zaznamenať viac, pridajte [vlastné pole](/customize/custom-fields/) umiestnené na priečinkoch a zobrazte ho ako stĺpec.
