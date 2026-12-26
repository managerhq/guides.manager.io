---
title: "Skyriai ir projektai"
description: "Du būdai pamatyti įmonės dalies pelną. Skyriai – nuolatinėms dalims, pavyzdžiui, filialams, projektai – darbams, kurie turi pradžią ir pabaigą."
sourceHash: "bb71ad9292a0"
---
Viena apskaita vis tiek gali atsakyti į klausimus „kaip sekasi Sidnėjaus filialui?“ arba „ar uždirbome iš Smitų namo remonto?“. Manager tam turi du įrankius.

| | Skyriai | Projektai |
|---|---|---|
| Kam skirti | Nuolatinėms įmonės dalims: filialams, padaliniams, fondams, produktų linijoms | Darbams, kurie turi pradžią ir pabaigą: statybos sutarčiai, renginiui, darbui konkrečiam klientui |
| Ką seka | Pajamas, išlaidas, taip pat turtą ir įsipareigojimus | Tik pajamas ir išlaidas |
| Kur nustatomi | `Settings` → `Divisions` | Skirtuke `Projects` |
| Ką gaunate | Kiekvieno skyriaus pelno (nuostolių) ataskaitą ir balansą, vieną šalia kito | Kiekvieno projekto pelno skaičių |

Galite naudoti abu vienu metu.

## Skyriai

### Sukurkite juos

`Settings` → `Divisions` → `New Division`. Užpildykite lauką `Name` ir, jei norite, lauką `Code`.

Kai skyrius uždaromas, redaguokite jį ir pažymėkite `Inactive`. Naujose operacijose jis nebesiūlomas, o ankstesnių laikotarpių ataskaitose išlieka.

### Žymėkite operacijas

Kai yra bent vienas skyrius, laukas `Division` atsiranda dviejų rūšių vietose.

**Operacijų eilutėse**, kai eilutės sąskaita yra pajamų arba išlaidų sąskaita, jūsų sukurta balanso sąskaita arba `Retained earnings`. Skyrių pasirenkate tai eilutei.

**Įrašuose** – tam, kas visas priklauso vienam skyriui. Skyrių įraše nustatote vieną kartą, ir visos jo operacijos jį perima:

- banko ir grynųjų pinigų sąskaitos
- klientai ir tiekėjai
- darbuotojai
- ilgalaikis ir nematerialusis turtas
- atsargų prekės
- kapitalo sąskaitos ir specialios sąskaitos
- avanso apyskaitų mokėtojai

Įrašas be skyriaus priklauso visai įmonei. Jo likutis rodomas visos įmonės ataskaitose, bet ne kurio nors skyriaus stulpelyje.

Jei norite vienas išlaidas padalyti keliems skyriams, įveskite jas keliomis eilutėmis, po vieną kiekvienam skyriui, kiekvienoje nurodydami jam tenkančią sumos dalį.

::: tip Skyrių pridėjimas jau veikiančiai įmonei
Nereikia pradėti iš naujo. Sukurkite skyrius, tada redaguokite kiekvieną banko sąskaitą, klientą, tiekėją, turto vienetą ir kitą įrašą ir pasirinkite jo skyrių. Ankstesnės jų operacijos jį perima.
:::

### Kai skyriai atsiskaito tarpusavyje

Jei vieno skyriaus banko sąskaita apmoka kito skyriaus išlaidas, pirmasis skyrius antrajam paskolino pinigų. Manager išlaiko kiekvieno skyriaus balansą, užregistruodama skirtumą sąskaitoje, vadinamoje `Interdivisional loan`. Ji rodoma skyriaus balanse, o visos įmonės mastu jos suma lygi nuliui.

### Ataskaitos pagal skyrių

Ataskaitose `Profit and Loss Statement`, `Balance Sheet` ir `Trial Balance` kiekvienam stulpeliui galima nustatyti skyrių. Pridėkite po stulpelį kiekvienam skyriui, kad palygintumėte juos greta, ir dar viename stulpelyje palikite lauką `Division` tuščią, kad matytumėte visą įmonę. Žr. [Finansinės ataskaitos](/reports/financial-statements/).

Skyriaus stulpelyje yra tik tai, kas pažymėta tuo skyriumi. Nepažymėtos pajamos ir išlaidos rodomos tik visos įmonės stulpelyje, todėl skyrių stulpelių suma gali su juo nesutapti.

Ataskaita `Reports` → `Division Exception Report` randa tai, ką pamiršote pažymėti. Ji išvardija pajamų ir išlaidų sąskaitas, kuriose pasirinktu laikotarpiu yra sumų be skyriaus. Spustelėkite sumą, kad pamatytumėte operacijas, ir kiekvieną atverkite mygtuku `Edit`, kad pridėtumėte skyrių. Ataskaita gali pasakyti tik tai, kad skyriaus trūksta, bet ne tai, ar pasirinktasis yra teisingas.

## Projektai

### Sukurkite juos

Įjunkite skirtuką `Projects` mygtuku `Customize`. Spustelėkite `New Project` ir užpildykite lauką `Name`.

### Žymėkite operacijas

Laukas `Project` atsiranda įplaukų, mokėjimų, pardavimo ir pirkimo sąskaitų faktūrų, kreditinių sąskaitų ir debetinių dokumentų, žurnalo įrašų, avanso apyskaitų, algalapių, atsargų nurašymų ir pirkimų užsakymų eilutėse. Jis siūlomas, kai eilutė yra pajamos arba išlaidos. Eilutės, kurios tik perkelia pinigus tarp balanso sąskaitų, pavyzdžiui, sąskaitos faktūros apmokėjimas, nežymimos. Pajamos arba išlaidos jau buvo pažymėtos sąskaitoje faktūroje, o pažymėjus dar ir mokėjimą jos būtų įskaičiuotos du kartus.

Nepridėkite į sąskaitų planą sąskaitų projektui. Projektai baigiasi, o sąskaitos lieka jūsų ataskaitose visam laikui.

### Kaip skaityti projektų skirtuką

| Stulpelis | Reikšmė |
|---|---|
| `Income` | Projektui priskirtos pajamos |
| `Expenses` | Projektui priskirtos išlaidos |
| `Profit` | Pajamos, atėmus išlaidas. Spustelėkite, kad gautumėte projekto pelno ataskaitą |
| `Purchase Orders` | Projekto pirkimų užsakymai, kuriems dar negauta sąskaita faktūra: išlaidos, kurioms jau įsipareigojote |
| `Revised profit` | Pelnas, atėmus šiuos įsipareigojimus |

Kai projektas baigtas, pažymėkite jame `Inactive`. Jis dingsta iš sąrašų, o jo istorija išlieka.

## Ką pasirinkti?

- Jei kada nors norėtumėte matyti jo **balansą** arba jis gyvuos tiek pat, kiek ir įmonė: skyrių.
- Jei jis baigiasi ir norite žinoti tik tai, ar jis davė pelno: projektą.
- Jei norite tik pažymėti dalykus, pavyzdžiui, kuris pardavėjas atliko pardavimą, naudokite [pasirinktinį lauką](/customize/custom-fields/).
