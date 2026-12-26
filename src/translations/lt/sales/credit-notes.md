---
title: "Kreditinės sąskaitos ir pinigų grąžinimas"
description: "Sumažinkite kliento skolą dėl grąžintų prekių, klaidų ar nuolaidų ir grąžinkite pinigus."
sourceHash: "d6652e82c708"
---
Kreditinė sąskaita yra sąskaitos faktūros priešingybė. Ji sumažina kliento skolą jums ir ta pačia suma sumažina jūsų pajamas. Naudokite ją, kai:

- klientas grąžina prekes,
- paprašėte per didelės kainos,
- dėl nuolaidos susitariate jau išrašę sąskaitą faktūrą, arba
- sąskaitos faktūros nereikėjo išrašyti, bet klientas ją jau gavo.

Skirtuką `Credit Notes` įjunkite spustelėję `Customize`.

## Kreditinės sąskaitos sukūrimas

Greičiausia tai padaryti iš sąskaitos faktūros: atidarykite ją ir pasirinkite `Copy to` → `New Credit Note`. Manager nukopijuoja klientą bei eilutes ir susieja kreditinę sąskaitą su sąskaita faktūra. Pašalinkite eilutes, kurios nekredituojamos, ir pakoreguokite kiekius ar kainas.

Arba skirtuke `Credit Notes` spustelėkite `New Credit Note`.

| Laukas | Ką įvesti |
|---|---|
| `Issue date` | Kreditavimo data |
| `Reference` | Kreditinės sąskaitos numeris |
| `Customer` | Kam išrašoma kreditinė sąskaita |
| `Sales Invoice` | Sąskaita faktūra, su kuria ji susijusi. Palikite reikšmę `Automatic`, kad Manager kreditą pritaikytų seniausioms kliento sąskaitoms faktūroms |
| Eilutės | Kas kredituojama: ta pati prekė ar sąskaita, kiekis ir kaina kaip sąskaitoje faktūroje |
| `Amounts are tax inclusive` | Kaip sąskaitoje faktūroje |
| `Also acts as delivery note` | Grąžinamoms atsargų prekėms: su šia kreditine sąskaita prekės grįžta į sandėlį |

Kiekius ir sumas įveskite teigiamais skaičiais. Kreditinė sąskaita jau savaime reiškia „minus“.

::: tip Kainos sumažinimas, kai niekas negrąžinama
Jei mažinate atsargų prekės kainą, o prekės lieka klientui, toje eilutėje lauką `Qty` palikite tuščią, o sumažinimo sumą įveskite lauke `Unit price`. Kai kiekis nenurodytas, kreditinė sąskaita sumažina pajamas, o atsargų nekeičia.
:::

Jei naudojate pristatymo aktus ir nepažymite `Also acts as delivery note`, grįžtančias prekes užregistruokite [pristatymo aktu](/sales/delivery-notes/), kuriame `Qty` yra neigiamas.

## Ką ji padaro

Kreditinė sąskaita 200 sumai plius 10% mokesčio:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Pardavimai | 200.00 | |
| Mokėtinas mokestis | 20.00 | |
| Gautinos sumos (klientas) | | 220.00 |

- Jei sąskaita faktūra neapmokėta, jos mokėtinas likutis sumažėja 220.
- Jei sąskaita faktūra jau buvo apmokėta, klientas dabar turi 220 permoką. Jo būsena tampa `Overpaid`.

Jei tai atsargų prekės, grąžintos prekės grįžta į sąskaitą `Inventory on hand`, o pardavimų savikaina atstatoma.

## Pinigų grąžinimas

Jei klientas turi permoką ir nori atgauti pinigus, o ne palikti ją kitam kartui, užregistruokite mokėjimą:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, tada pasirinkite klientą.
3. Eilutė: lauke `Account` pasirinkite `Accounts receivable`, tada klientą. Suma: grąžinama suma.
4. `Create`.

Kliento likutis vėl tampa lygus nuliui. Sumą įveskite teigiamu skaičiumi. Jei grąžinama suma susijusi su viena sąskaita faktūra, pasirinkite ją lauke `Invoice`; kitu atveju palikite `Automatic`.

::: warning Mokėjimas tik perkelia pinigus
Grąžinimo mokėjimas į sąskaitą `Accounts receivable` nesumažina nei jūsų pajamų, nei mokesčio ir negrąžina prekių į sandėlį. Tai padaro kreditinė sąskaita. Jei klientui pinigai grąžintini dėl grąžintų prekių ar per didelės kainos, pirmiausia išrašykite kreditinę sąskaitą, o tada išmokėkite dėl jos susidariusią permoką.
:::

## Pinigų grąžinimas už iš karto apmokėtą pardavimą

Pardavimas, užregistruotas įplauka be sąskaitos faktūros, niekada neperėjo per `Accounts receivable`, todėl kreditinė sąskaita neturi ko mažinti. Atšaukite pardavimą taip, kaip jis buvo užregistruotas: įplauka su neigiamais skaičiais.

1. Atidarykite pradinę įplauką ir spustelėkite `Clone` arba pradėkite naują įplauką mygtuku `New Receipt`.
2. Kiekvienam grąžinamam dalykui palikite po vieną eilutę su tuo pačiu `Item` arba `Account` ir tuo pačiu `Tax Code` kaip pardavime.
3. Grįžtančioms prekėms lauke `Qty` įrašykite neigiamą kiekį. Jei stulpelio `Qty` nėra, pažymėkite `Column` → `Qty`. Jei mažinate kainą ir niekas negrąžinama, lauką `Qty` palikite tuščią, o sumą įveskite neigiamu skaičiumi.
4. `Create`. Įplaukos bendra suma neigiama: pinigai išeina iš banko sąskaitos, o pajamos ir mokestis sumažėja.

::: warning Negrąžinkite pinigų už parduotas prekes mokėjimu
Mokėjime atsargų prekė reiškia, kad ją perkate. Taip įvestas grąžinimas laikomas pirkimu: jis neatšaukia nei pardavimo, nei jo savikainos ir pakeičia vidutinę prekės savikainą. Įplauka su neigiamu kiekiu laikoma atvirkštiniu pardavimu. Prekės grįžta į sąskaitą `Inventory on hand`, o pardavimų savikaina atstatoma.
:::

Jei iš karto sumokėjęs pirkėjas taip pat įvestas kaip klientas ir jam labiau tiktų permoka jo sąskaitoje, o ne grąžinti pinigai, vietoj to galite išrašyti kreditinę sąskaitą.

## Ką kada naudoti

| Situacija | Ką daryti |
|---|---|
| Sąskaitoje faktūroje yra klaida ir ji dar neišsiųsta | Redaguokite sąskaitą faktūrą |
| Sąskaita faktūra išsiųsta ir dalį jos reikia atšaukti | Kreditinė sąskaita tai daliai |
| Sąskaita faktūra išsiųsta ir yra visiškai neteisinga | Kreditinė sąskaita visai sumai, tada nauja teisinga sąskaita faktūra |
| Grąžinami pinigai už iš karto apmokėtą pardavimą be sąskaitos faktūros | Neigiama įplauka. Žr. [Pinigų grąžinimas už iš karto apmokėtą pardavimą](#refunding-a-cash-sale) |
| Klientas per klaidą sumokėjo per daug | Kreditinės sąskaitos nereikia. Permoka jau yra kliento kreditas. Grąžinkite ją mokėjimu arba palikite kitai sąskaitai faktūrai |
| Klientas niekada nesumokės | Kreditinė sąskaita, jei jūsų mokesčių taisyklės leidžia susigrąžinti mokestį; kitu atveju beviltiškos skolos [žurnalo įrašas](/accountants/journal-entries/) |
