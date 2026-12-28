---
title: "API a prístupové tokeny"
navTitle: "API"
description: "Umožnite inému softvéru čítať a zapisovať vaše údaje v Manageri. Čo API dokáže, ako sa program prihlasuje a kde nájdete referenčnú dokumentáciu."
sourceHash: "71ce3c43e84a"
---
Manager má programové rozhranie, API, cez ktoré môže s vašimi údajmi pracovať iný softvér: internetový obchod, ktorý vytvára faktúry, skript, ktorý importuje transakcie, alebo reportovací nástroj, ktorý číta zostatky.

API potrebujete len vtedy, keď vy alebo vývojár, ktorý pre vás pracuje, prepájate Manager s niečím iným. Najužitočnejšie je v serverovej a cloudovej verzii, ku ktorým sa iný softvér dostane cez sieť.

## Čo dokáže

Takmer všetko, čo formuláre:

- **Čítať** zoznamy a jednotlivé záznamy: zákazníkov, faktúry, príjmy, skladové položky, nastavenia.
- **Vytvárať, upravovať a mazať** ich.
- **Čítať výkazy** a prehľady.
- **Nahrávať prílohy.**

Program prihlásený ako používateľ môže robiť to, čo má tento používateľ povolené: používateľ, ktorý nemôže vymazať príjmy na obrazovke, ich nemôže vymazať ani cez API.

S dátumom uzamknutia je to inak. Kontrolujú ho formuláre na obrazovke, nie API, takže program môže aj tak zapisovať do uzamknutého obdobia. Ak vám na tom záleží, zabudujte túto kontrolu do svojho programu.

## Ako vyzerajú požiadavky

Požiadavky sú bežné požiadavky HTTPS, ktoré odosielajú a prijímajú JSON. Záznamy sú identifikované kľúčom a polia, ktoré odkazujú na iné záznamy, napríklad zákazník na faktúre, obsahujú kľúč daného záznamu.

V hrubých rysoch:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Prihlásenie.** V serverovej a cloudovej verzii posielajte s každou požiadavkou používateľské meno a heslo používateľa Managera pomocou overovania HTTP Basic. Vytvorte pre program používateľa a dajte mu len taký prístup, aký potrebuje. Desktopová verzia nemá používateľov a prihlásenie nevyžaduje.
- **Výber firmy.** Názov firmy uveďte v parametri dopytu ``business`` alebo v hlavičke ``Manager-Business``. ``GET /api4/businesses`` vypíše firmy a názov firmy nepotrebuje.

Ak posielate požiadavky rýchlejšie, než ich server prijíma, odpovie stavom 429 a požiada vás, aby ste to o sekundu skúsili znova.

## Referenčná dokumentácia

Každá operácia má vlastnú špecifikáciu so zoznamom polí každého záznamu vo formáte OpenAPI, ktorý dokáže čítať väčšina vývojárskych nástrojov. Špecifikácie sú zverejnené na [www.manager.io](https://www.manager.io/extend/).

Vaša vlastná inštalácia poskytuje rovnaké špecifikácie pre verziu, ktorú používate, na adrese ``/openapi/<operation>.json``. Presné cesty a názvy polí nájdete v nich: generujú sa priamo zo softvéru a sú vždy aktuálne.

## Prístupové tokeny

Prístupový token je starší spôsob, akým sa program prihlasuje: tajný kľúč, ktorý patrí jednej firme a nahrádza používateľské meno a heslo. Súčasné API na adrese ``/api4`` prístupové tokeny neprijíma. Na nové projekty používajte používateľské meno a heslo.

Ak máte program, ktorý už token používa:

1. Otvorte firmu a prejdite na `Settings` → `Access Tokens`.
2. Kliknite na tlačidlo `New Access Token` a dajte tokenu názov, ktorý hovorí, na čo slúži, napríklad „Internetový obchod“.
3. Otvorte token. Obrazovka zobrazí adresu, na ktorú sa posielajú požiadavky, a tajný kľúč. Tajný kľúč sa zobrazí iba raz: hneď si ho skopírujte a bezpečne uložte.

Každému programu dajte vlastný token, aby ste mohli jeden zrušiť bez toho, aby to ovplyvnilo ostatné. Ak chcete prístup odobrať, token vymažte.

::: warning S tokenom zaobchádzajte ako s heslom
Každý, kto má tajný kľúč, môže čítať a meniť vaše účtovníctvo. Neposielajte ho e-mailom, nevkladajte ho do webovej stránky a neukladajte ho do repozitára so zdrojovým kódom. To isté platí pre heslo používateľa, ktorého ste pre program vytvorili.
:::

## Tipy pre vývojárov

- **Vyvíjajte na kópii.** Importujte zálohu ako druhú firmu a počas vývoja nasmerujte svoj program na ňu.
- **Najprv si pozrite skutočný záznam.** Vytvorte ho na obrazovke, načítajte ho cez API a výsledok použite ako vzor pre to, čo posielate.
- **Názvy a kódy.** Ak potrebujete vlastný stabilný identifikátor, podľa ktorého budete zákazníkov, položky a účty vyhľadávať, vyplňte im pole `Code`.
- **Neúčtujte zápisy priamo do hlavnej knihy.** Vytvárajte doklady: predajnú faktúru, príjem. Manager z nich odvodí zaúčtovanie presne tak ako pri dokladoch zadaných ručne. Pozrite si [Čo ktorá transakcia účtuje](/reference/postings/).
- **Hromadné importy bez programovania.** Ak ide o jednorazový import, môže vám úplne stačiť funkcia `Batch Create` z tabuľky: pozrite si [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

## Rozšírenia používajú to isté API

[Rozšírenie](/customize/extensions/) je webová stránka zobrazená vnútri Managera, ktorá volá API ``/api4`` ako prihlásený používateľ. Ak chcete nástroj pre ľudí, ktorí Manager používajú, a nie prepojenie s iným systémom, napíšte rozšírenie.

## Tieto návody sú dostupné aj pre agentov AI

Každý návod na tomto webe je zverejnený aj ako čistý Markdown, s indexom na [/llms.txt](/llms.txt) a so všetkým v jednom súbore na [/llms-full.txt](/llms-full.txt). Asistent AI, ktorý vám pomáha s Managerom alebo píše integráciu, si ich môže prečítať.
