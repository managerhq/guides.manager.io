---
title: "Atsargų pagrindai"
description: "Kas yra atsargų prekė, kaip ją sukurti ir kas vyksta, kai ją perkate ir parduodate."
sourceHash: "8b1343ea0c40"
---
Atsargų prekė (Manager ekrane – „Inventoriaus elementas“) yra fizinis daiktas, kurį perkate arba gaminate, laikote ir parduodate. Manager apie jį seka du dalykus: **kiek** jo turite ir **kiek jis jums kainavo**.

Atsargų prekes naudokite tada, kai jums reikia žinoti kiekius arba kiekvienos prekės pelną. Jei parduodate tik paslaugas arba perkate prekes ir iš karto jas sunaudojate, jų nereikia. Paslaugoms ir mokesčiams, už kuriuos sąskaitas faktūras išrašote nuolat, naudokite ne atsargų prekes: žr. [Pardavimo sąskaitos faktūros](/sales/sales-invoices/).

## Esmė vienoje pastraipoje

Atsargų pirkimas nėra išlaidos. Pirkdami pinigus iškeičiate į prekes, o prekės lieka jūsų balanse, sąskaitoje `Inventory on hand`. Kai parduodate prekę, įvyksta du dalykai: pardavimo kaina tampa pajamomis (`Inventory - sales`), o tos prekės savikaina iš sąskaitos `Inventory on hand` perkeliama į išlaidas (`Inventory - cost`). Skirtumas yra jūsų bendrasis pardavimo pelnas.

## Prekės kūrimas

Įjunkite skirtuką `Inventory Items` per `Customize`. Atidarykite jį ir spustelėkite `New Inventory Item`.

| Laukas | Paskirtis |
|---|---|
| `Item code` | Neprivaloma. Prekės kodas arba SKU. Rodomas kaip „kodas - pavadinimas“. Nenaudokite serijos numerių: kiekvienas vienetas taptų atskira preke |
| `Item name` | Kaip prekė vadinama dokumentuose |
| `Unit Name` | Neprivaloma: vienetas, dėžė, kg, metras. Spausdinamas po kiekių. Prekė turi vieną matavimo vienetą, todėl pirkite, parduokite ir skaičiuokite ją tuo vienetu |
| `Valuation method` | Žyma, nurodanti jūsų taikomą metodą. Kaip Manager apskaičiuoja savikainą, žr. [Atsargų savikainos skaičiavimas](/inventory/costing/) |
| `Division` | Jei naudojate skyrius |
| `Control account` | Jei atsargoms sukūrėte savo sumines sąskaitas |
| `Reorder point` | Pažymėkite, kad galėtumėte nurodyti `Qty desired`: lygį, kurį norite išlaikyti. Tada Manager pasakys, kiek reikia užsakyti |
| `Custom income account` | Pažymėkite, kad šios prekės pardavimai būtų registruojami kitoje sąskaitoje nei `Inventory - sales` |
| `Custom expense account` | Pažymėkite, kad jos pardavimo savikaina būtų registruojama kitoje sąskaitoje nei `Inventory - cost` |
| `Autofill` → `Line description` | Tekstas, įrašomas į eilutę pasirinkus prekę |
| `Autofill` → `Purchases` → `Unit price` | Jūsų įprasta pirkimo kaina |
| `Autofill` → `Sales` → `Unit price` | Jūsų įprasta pardavimo kaina |
| `Autofill` → `Tax Code` | Mokesčio kodas, įrašomas į eilutę |
| `Hide item name on printed documents` | Spausdinamas tik kodas |
| `Inactive` | Paslepia prekę, kurios nebeparduodate |

Vėliau pakeitus prekės automatinio užpildymo kainas ar tekstą, pakeitimas galioja tik naujiems dokumentams. Jau įvestuose dokumentuose skaičiai lieka tokie, kokie buvo.

Nauja prekė neturi kiekio. Atsargoms, kurias jau turite, įveskite pradinį likutį: žr. [Pradiniai likučiai](/accountants/starting-balances/).

Kai pridedate pirmąją prekę, jūsų sąskaitų plane atsiranda keturios sąskaitos:

| Sąskaita | Rūšis | Kas joje apskaitoma |
|---|---|---|
| `Inventory on hand` | Turtas | Jums priklausančių atsargų savikaina |
| `Inventory - sales` | Pajamos | Atsargų prekių pardavimai |
| `Inventory - cost` | Išlaidos | Parduotų prekių savikaina |
| `Negative inventory clearing` | Turtas | Paprastai tuščia. Žr. [Atsargų problemos](/inventory/troubleshooting/) |

## Atsargų pirkimas

Pasirinkite prekę pirkimo sąskaitos faktūros eilutėje (arba mokėjimo eilutėje, jei mokate iš karto). Įveskite kiekį ir kainą, kurią sumokėjote.

10 vienetų pirkimas po 5.00:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Atsargos | 50.00 | |
| Mokėtinos sumos | | 50.00 |

Išlaidų kol kas nėra.

## Atsargų pardavimas

Pasirinkite prekę pardavimo sąskaitos faktūros eilutėje (arba įplaukos eilutėje, jei parduodate už grynuosius). Įveskite kiekį ir pardavimo kainą.

4 vienetų, kurių kiekvienas kainavo 5.00, pardavimas po 12.00:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Gautinos sumos | 48.00 | |
| Inventoriaus pardavimas | | 48.00 |
| Atsargų kaina | 20.00 | |
| Atsargos | | 20.00 |

Bendrasis pelnas: 28.00. Antrosios eilučių poros jums įvesti niekada nereikia. Manager ją prideda pats, naudodamas prekės vieneto savikainą pardavimo dieną.

::: warning Du dalykai, kuriuos privalote padaryti, kad tai veiktų
**1. Praneškite Manager, kada prekės fiziškai atvyksta ir išvyksta.** Sąskaita faktūra pakeičia prekių savininką. Ji neįdeda prekių į jūsų lentyną ir nenuima jų nuo jos, nebent pažymite `Also acts as goods receipt` (pirkimo sąskaitose faktūrose) arba `Also acts as delivery note` (pardavimo sąskaitose faktūrose) arba įvedate atskiras prekių įplaukas ir pristatymo aktus. Žr. [Kiekiai, kuriuos seka Manager](/inventory/quantities/).

**2. Laiku atnaujinkite vieneto savikainas.** Pardavimo savikaina imama iš prekės vieneto savikainos, o vieneto savikainos atnaujinamos tada, kai paleidžiate `Inventory Cost Correction`. Jei prekė neturi vieneto savikainos, jos pardavimai registruojami su nuline savikaina. Žr. [Atsargų savikainos skaičiavimas](/inventory/costing/).
:::

## Grąžinimai ir keitimai

Prekės, kurias grąžina klientas, kuriam išrašėte sąskaitą faktūrą, registruojamos [kreditine sąskaita](/sales/credit-notes/). Prekės, kurias grąžinate tiekėjui, išrašiusiam jums sąskaitą faktūrą, registruojamos [debetiniu dokumentu](/purchases/debit-notes/).

Kai sąskaitos faktūros nėra, nes už prekes buvo sumokėta iš karto, keitimą galite užregistruoti vienu dokumentu. Kiekvienai prekei skirkite atskirą eilutę, o grąžinamai prekei įveskite **neigiamą** kiekį.

| Kas | Dokumentas | Teigiamas kiekis | Neigiamas kiekis |
|---|---|---|---|
| Klientas keičia prekę | Įplauka | Prekė, kurią klientas pasiima | Prekė, kurią klientas grąžina |
| Jūs keičiate prekę pas tiekėją | Mokėjimas | Prekė, kurią gaunate | Prekė, kurią grąžinate |

Grąžinamai prekei nurodykite tą pačią kainą ir mokesčio kodą kaip pradiniame pardavime ar pirkime. Bendra suma yra kainų skirtumas. Neigiama bendra suma reiškia, kad pinigai juda priešinga kryptimi: įplaukos atveju pinigus grąžinate klientui.

::: example
Klientas, grynaisiais sumokėjęs 195 už šviestuvą, jį grąžina ir vietoj jo pasiima šviestuvo rinkinį, kainuojantį 87. Įveskite įplauką su dviem eilutėmis: šviestuvo rinkinys, kiekis 1, kaina 87, ir šviestuvas, kiekis −1, kaina 195. Bendra suma yra −108, tai suma, kurią grąžinate klientui. Šviestuvų padaugėja vienu, o šviestuvų rinkinių sumažėja vienu.
:::

Klientui naudokite įplauką, o tiekėjui mokėjimą, ne atvirkščiai. Įplauka savo eilutes laiko pardavimais, todėl grąžinta prekė atstato pajamas ir pardavimo savikainą. Mokėjimas savo eilutes laiko pirkimais, todėl grąžinta prekė išimama iš sąskaitos `Inventory on hand` ta kaina, kurią įvedate.

## Skirtuko „Inventorius“ skaitymas

Sąrašas prasideda šiais stulpeliais:

| Stulpelis | Reikšmė |
|---|---|
| `Item name` | |
| `Qty owned` | Kiek vienetų jums priklauso |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Kiek jums kainavo jums priklausančios atsargos. Šio stulpelio suma yra jūsų `Inventory on hand` |

Kiekio stulpelių yra daug daugiau. Pridėkite juos spustelėję `Edit columns`. Visi jie paaiškinti vadove [Kiekiai, kuriuos seka Manager](/inventory/quantities/).

Spustelėkite bet kurį skaičių, kad pamatytumėte jį sudarančias operacijas.

## Paprasta sąranka, kuri veikia

Mažai parduotuvei ar prekybininkui, kuriam nereikia pristatymo aktų ir prekių įplaukų:

1. Įjunkite `Inventory Items`, `Suppliers`, `Purchase Invoices`, taip pat `Customers` ir `Sales Invoices`, jei parduodate skolon.
2. Pirkimo sąskaitų faktūrų lange `Form Defaults` pažymėkite `Also acts as goods receipt`. Pardavimo sąskaitų faktūrų lange `Form Defaults` pažymėkite `Also acts as delivery note`.
3. Sukurkite savo prekes su pardavimo kainomis.
4. Pirkimus ir pardavimus įveskite tada, kai jie įvyksta.
5. Kartą per mėnesį arba prieš žiūrėdami pelną paleiskite `Inventory Cost Correction`.
6. Retkarčiais suskaičiuokite atsargas ir nurašykite skirtumą. Žr. [Vietos, pervedimai ir nurašymai](/inventory/locations-and-write-offs/).

## Ataskaitos

| Ataskaita | Ką rodo |
|---|---|
| `Inventory Value Summary` | Kiekvienos prekės duomenis per laikotarpį: vertę laikotarpio pradžioje, pirkimus, gamybą, koregavimus, pardavimo savikainą, vertę laikotarpio pabaigoje |
| `Inventory Quantity Summary` | Tą patį vienetais |
| `Inventory Profit Margin` | Kiekvienos prekės pardavimus, pardavimo savikainą, pelną ir maržą |
| `Inventory Price List` | Jūsų pardavimo kainas |
| `Inventory Quantity by Location` | Turimą kiekį kiekvienoje vietoje |
