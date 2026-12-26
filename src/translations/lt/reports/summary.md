---
title: "Skirtukas „Santrauka“"
description: "Kaip skaityti pirmąjį kiekvienos įmonės ekraną, nustatyti jo apimamą laikotarpį ir naudoti jį problemoms rasti."
sourceHash: "8e867a6b164a"
---
`Summary` yra pirmasis kiekvienos įmonės skirtukas. Jame greta rodomos dvi pagrindinės jūsų finansinės ataskaitos, visada atnaujintos:

| Kairėje: `Balance Sheet` | Dešinėje: `Profit and Loss Statement` |
|---|---|
| Ką įmonė turi ir ką yra skolinga | Ką ji uždirbo ir išleido |
| `Assets`, `Liabilities`, `Equity` | Pajamos, išlaidos, `Net profit (loss)` |
| Būklė tam tikrą dieną | Laikotarpio suma |

Sąskaitas ir jų tvarką lemia jūsų [sąskaitų planas](/accountants/chart-of-accounts/).

## Kaip jį skaityti

Pradėkite nuo penkių skaičių.

| Žiūrėkite į | Ką tai jums pasako |
|---|---|
| `Net profit (loss)` | Ar įmonė per laikotarpį uždirbo pelno, ar patyrė nuostolį |
| `Cash & cash equivalents` | Kiek turite pinigų |
| `Accounts receivable` | Kiek jums skolingi klientai |
| `Accounts payable` | Kiek esate skolingi tiekėjams |
| `Equity` iš viso | Kas liktų savininkams, jei viskas būtų parduota ir visos skolos sumokėtos balansine verte |

Du patikrinimai, ar apskaita tvarkinga:

- Turtas = įsipareigojimai + nuosavas kapitalas. Manager ši lygybė galioja visada.
- Nėra eilutės `Suspense`. Jei ji yra, kažkas neužbaigta: žr. [Tranzitinė sąskaita](/accountants/suspense/).

Jei šie žodžiai jums nauji, perskaitykite [Apskaita per dešimt minučių](/concepts/the-big-picture/).

## Kiekvienas skaičius yra nuoroda

Spustelėkite bet kurį likutį ir pamatysite, iš ko jis susideda.

- `Accounts receivable` → klientų, turinčių likučių, sąrašas → vieno kliento sąskaitos faktūros ir mokėjimai → dokumentas.
- Išlaidų sąskaita → visos joje užregistruotos operacijos.
- `Retained earnings` → ją sudarantys pajamų ir išlaidų įrašai.

Mygtukas `Transactions` pateikia visų įmonės įrašų sąrašą.

## Nustatykite laikotarpį

Nauja įmonė rodo viską, kas kada nors buvo įvesta. Pirmaisiais metais to pakanka. Vėliau pelno (nuostolių) pusėje būtų rodomi visi metai, sudėti kartu, todėl nustatote laikotarpį.

1. Skirtuke `Summary` spustelėkite `Edit` šalia pavadinimo.
2. Pažymėkite `Show balances for specified period`.
3. Lauke `From` įveskite pirmąją einamųjų finansinių metų dieną.
4. Lauke `To` palikite šiandienos datą arba pasirinkite kitą datą. Palikus šiandienos datą, ekranas visada rodo naujausius duomenis, o operacijos su būsima data neįtraukiamos, kol neateina jų diena.
5. Spustelėkite `Update`.

Tada balansas rodomas pagal lauko `To` datą, o pelno (nuostolių) ataskaita apima laikotarpį nuo datos `From` iki datos `To`.

Kiekvienų finansinių metų pradžioje grįžkite ir pastumkite datą `From` į priekį. Tai viskas, ko reikia naujiems metams programoje Manager pradėti: žr. [Metų pabaiga](/accountants/year-end/).

::: tip Perėjote iš kitos sistemos?
Jei įvedėte senas neapmokėtas sąskaitas faktūras, kurių data ankstesnė už jūsų darbo su programa pradžios datą, laikotarpį nustatykite iš karto. Kitaip tų senų sąskaitų faktūrų pajamos bus įtrauktos į rodomą pelną.
:::

## Kitos redagavimo formos parinktys

| Parinktis | Ką ji daro |
|---|---|
| `Show balances on cash basis` | Neįtraukia neapmokėtų sąskaitų faktūrų, todėl pajamos ir išlaidos skaičiuojamos tada, kai apmokamos. Tik rodymui. Žr. [Pelnas nėra pinigai](/concepts/profit-vs-cash/) |
| `Show account codes` | Šalia kiekvienos sąskaitos pavadinimo rodo jos kodą |
| `Exclude zero balances` | Paslepia sąskaitas, kuriose nieko nėra |
| `Groups to collapse` | Kiekvieną pasirinktą grupę rodo viena eilute, kad ekranas būtų trumpesnis |

## Nepaskirstytosios pajamos ir grynasis pelnas

Kairėje esanti sąskaita `Retained earnings` jau apima dešinėje rodomą `Net profit (loss)`. Pelnas priklauso savininkams, todėl jis yra nuosavo kapitalo dalis nuo tos akimirkos, kai uždirbamas. Manager nėra veiksmo, kuris metų pabaigoje jį „perkeltų“.

## Santrauka nėra ataskaita, kurią siunčiate

Tai darbinis ekranas. Jei reikia ataskaitos, kurią galėtumėte išspausdinti, išsiųsti el. paštu arba pateikti bankui, naudokite skirtuką `Reports`: žr. [Finansinės ataskaitos](/reports/financial-statements/).

## Skaičių slėpimas

Dvi mažos piktogramos darbo srities viršuje praverčia, kai kas nors žiūri jums per petį arba kai bendrinate ekraną: viena sutraukia skirtukų sąrašą, kita paslepia finansinius skaičius.
