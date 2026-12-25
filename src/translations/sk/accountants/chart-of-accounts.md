---
title: "Rozvrh účtov"
description: "Ako si zostaviť zoznam účtov. Skupiny, medzisúčty, účty, ktoré Manager pridáva sám, a ako usporiadanie určuje podobu vašich výkazov."
sourceHash: "ec0c81c82ef0"
---
Rozvrh účtov je zoznam účtov, do ktorých sa triedia vaše transakcie. V Manageri je zároveň usporiadaním karty `Summary`, súvahy a výkazu ziskov a strát: poradie, ktoré nastavíte tu, je poradie, v akom sa zobrazujú.

Otvoríte ho cez `Settings` → `Chart of Accounts`.

## Dve strany

Obrazovka má dva panely.

| Panel | Obsahuje | Tlačidlá |
|---|---|---|
| `Balance Sheet` | Tri pevné nadpisy: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Vaše výnosové a nákladové skupiny a účty | `New Group`, `New Account`, `New Total` |

Každý riadok má tlačidlo `Edit` a šípky na posun nahor alebo nadol.

Žiadny „typ účtu“ sa nevyberá. Účet je účtom aktív preto, že ste ho umiestnili pod nadpis `Assets`. Nákladovým účtom je preto, že ste ho zaradili do nákladovej skupiny.

Nadpisy `Assets` a `Liabilities` nemožno premenovať. Nadpis `Equity` áno: kliknite pri ňom na `Edit` a nazvite ho napríklad „Členské fondy“ v prípade klubu alebo „Akumulované fondy“ v prípade charitatívnej organizácie.

## Najprv plánujte, potom zostavujte

Rozvrh účtov rozhoduje o tom, čo vám výkazy dokážu povedať, preto mu pred zadávaním transakcií venujte niekoľko minút.

- **Vychádzajte z tlačív, ktoré musíte podávať.** Ak daňové priznanie žiada náklady na motorové vozidlá a cestovné oddelene, vytvorte pre ne samostatné účty. Je oveľa jednoduchšie účtovať na účty, ktoré zodpovedajú tlačivu, než rozdeľovať jeden účet tesne pred termínom.
- **Premyslite si, čo budete chcieť porovnávať.** Pre každý údaj, ktorý chcete vidieť medzimesačne alebo medziročne, vytvorte jeden účet. Nezbierajte podrobnosti, ktoré nikdy nevyužijete.
- **Vytvárajte účty, ktoré vydržia.** Účet, ktorý má transakcie, nemožno vymazať. „Podujatia“ je dobrý účet. „Charitatívna večera 2026“ nie: vo vašich výkazoch bude ešte o niekoľko rokov. Na jednorazové zákazky použite [projekt](/accountants/divisions-and-projects/) a nikdy nevytvárajte účet pre každého zákazníka.
- **Zapíšte si, čo kam patrí.** Jeden riadok ku každému účtu s tým, ktoré transakcie doň patria, pomôže každému, kto bude viesť účtovníctvo po vás.

::: tip Vyskúšajte si to v testovacej firme
Vytvorte druhú firmu, zostavte v nej rozvrh účtov a zadajte niekoľko typických transakcií. Pozrite si kartu `Summary` a výkazy. Zahodiť testovaciu firmu je jednoduchšie než prerábať skutočné účtovníctvo.
:::

## Pridanie výnosového alebo nákladového účtu

1. Na strane `Profit and Loss Statement` kliknite na `New Account`.
2. Vyplňte formulár a kliknite na `Create`.

| Pole | Na čo slúži |
|---|---|
| `Name` | Ako sa účet volá na obrazovke a vo výkazoch |
| `Code` | Nepovinné. Ak používate kódy, účet sa v zoznamoch zobrazuje ako „Kód - Názov“ |
| `Group` | Do ktorej skupiny patrí. Účet bez skupiny sa zobrazuje pod nadpisom `Uncategorized` |
| `Cash Flow Statement` | Či sa pohyby počítajú medzi prevádzkové, investičné alebo finančné činnosti |
| `Autofill` → `Line description` | Text, ktorý sa vloží do riadka, keď sa vyberie tento účet |
| `Autofill` → `Tax Code` | Daňový kód, ktorý sa vloží do riadka, keď sa vyberie tento účet. Zobrazí sa, keď máte aspoň jeden daňový kód |
| `Inactive` | Skryje účet zo zoznamov bez zásahu do jeho histórie |

::: tip Začnite s malým počtom účtov
Účet vytvorte vtedy, keď by ste chceli vidieť jeho súčet vo výkaze. „Náklady na motorové vozidlá“ sú užitočné. Samostatný účet pre každé vozidlo je užitočný len zriedka: použite na to [projekty alebo divízie](/accountants/divisions-and-projects/) alebo vlastné pole.
:::

## Skupiny a súčty na strane výkazu ziskov a strát

Skupiny združujú účty pod nadpisom s medzisúčtom. Pri vytváraní skupiny určíte, či ide o možnosť `Income group`, `Expense group` alebo `Subgroup of`, teda podskupinu inej skupiny.

Tlačidlo `New Total` pridá medzi skupiny riadok s priebežným súčtom. Takto získate viacstupňový výkaz:

| Riadok | Druh |
|---|---|
| Tržby | Výnosová skupina |
| Náklady na predaj | Nákladová skupina |
| **Hrubý zisk** | Súčet |
| Prevádzkové náklady | Nákladová skupina |
| **Prevádzkový zisk** | Súčet |
| Ostatné výnosy | Výnosová skupina |
| Finančné náklady | Nákladová skupina |
| **Čistý zisk (strata)** | Konečný súčet, je tam vždy. Môžete ho premenovať |

## Pridanie súvahového účtu

Kliknite na `New Account` na strane `Balance Sheet`. Polia sú rovnaké. Vlastné súvahové účty používajte na veci, pre ktoré Manager nemá osobitnú funkciu, napríklad úver, náklady budúcich období, výdavky budúcich období alebo zaplatenú zábezpeku.

Tlačidlom `New Group` vytvoríte nadpisy ako „Obežný majetok“ a „Neobežný majetok“. Skupiny môžu byť vnorené do iných skupín.

Skôr než vytvoríte súvahový účet, overte si, či Manager na to už nemá funkciu:

| Na čo | Použite namiesto obyčajného účtu |
|---|---|
| Bankové účty, hotovosť, kreditné karty | Kartu `Bank and Cash Accounts` |
| Peniaze, ktoré vám dlhujú zákazníci | `Customers` a `Sales Invoices` |
| Peniaze, ktoré dlhujete dodávateľom | `Suppliers` a `Purchase Invoices` |
| Zariadenia a vozidlá | `Fixed Assets` |
| Zásoby | `Inventory Items` |
| Vklady a výbery vlastníkov | `Capital Accounts` |
| Viacero úverov alebo zábezpek rovnakého druhu | `Special Accounts` |
| Mzdy, ktoré dlhujete zamestnancom | `Employees` a `Payslips` |

Každá z nich vedie zostatok za každý bankový účet, zákazníka, majetok alebo osobu, čo obyčajný účet nedokáže.

::: warning Nevytvárajte si vlastný účet „Pohľadávky“
Ak vytvoríte obyčajný účet s týmto názvom, Manager nedokáže prepojiť predajné faktúry so zákazníkmi, sledovať vekovú štruktúru dlžných súm ani použiť zálohu či preplatok na úhradu faktúry. To isté platí pre podomácky vytvorený účet „Záväzky“. Pridajte zákazníka alebo dodávateľa a skutočný účet sa objaví.
:::

## Účty, ktoré Manager pridáva za vás

Keď začnete používať nejakú funkciu, účty, ktoré potrebuje, sa objavia v rozvrhu účtov. Môžete ich premenovať, prideliť im kód a presunúť ich do inej skupiny. Kým sa funkcia používa, nemôžete ich vymazať. Premenovaný vstavaný účet má na tejto obrazovke pri novom názve stále uvedený aj pôvodný, prečiarknutý názov, takže vždy viete, o aký účet ide. Príklady:

| Účet | Objaví sa, keď |
|---|---|
| `Retained earnings` | Vždy |
| `Cash & cash equivalents` | Pridáte bankový alebo hotovostný účet |
| `Accounts receivable` | Pridáte zákazníka |
| `Accounts payable` | Pridáte dodávateľa |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Pridáte skladovú položku |
| `Tax payable` | Pridáte daňový kód so sadzbou |
| `Employee clearing account` | Pridáte zamestnanca |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Pridáte dlhodobý majetok |
| `Capital Accounts` | Pridáte kapitálový účet |
| `Foreign exchange gains (losses)` | Pridáte cudziu menu |

Úplný zoznam je v návode [Vstavané účty](/reference/built-in-accounts/).

::: tip Usporiadajte si vstavané účty vopred
Vstavaný účet sa objaví až vtedy, keď má jeho funkcia nejaký záznam. Ak ho chcete umiestniť, premenovať a prideliť mu kód ešte pred začiatkom práce, pridajte jeden záznam už teraz: bankový účet, zákazníka, dlhodobý majetok. Účet sa objaví a môžete ho zaradiť.
:::

## Usporiadanie

Účty a skupiny presúvajte šípkami na jednotlivých riadkoch. Poradie tu je poradím na karte `Summary` a vo finančných výkazoch. Bežne sa aktíva radia od najlikvidnejších po najmenej likvidné (banka, pohľadávky, zásoby, dlhodobý majetok) a záväzky od najskôr splatných po najneskôr splatné.

## Neskoršie zmeny rozvrhu účtov

- **Premenovanie alebo presun** účtu je bezpečný kedykoľvek. Výkazy za staršie obdobia použijú nový názov a umiestnenie, pretože hlavná kniha sa zakaždým zostavuje nanovo.
- **Zlúčenie** dvoch účtov: tlačidlo na zlúčenie neexistuje. Použite funkciu `Batch Recode` na kartách, ktoré obsahujú transakcie, alebo vyhľadanie s prekategorizovaním, presuňte transakcie z jedného účtu na druhý a prázdny účet potom vymažte. Pozrite si [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).
- **Vymazanie** účtu funguje len vtedy, keď ho nič nepoužíva. Inak ho označte voľbou `Inactive`.

## Hotové rozvrhy účtov

Ak nechcete začínať od nuly, pozrite sa na `Extensions` v hornej lište. Nájdete tam nástroj na zostavenie rozvrhu účtov a niektoré balíky pre jednotlivé krajiny obsahujú aj rozvrh účtov. Pozrite si [Rozšírenia](/customize/extensions/).
