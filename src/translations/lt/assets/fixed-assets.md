---
title: "Ilgalaikis turtas ir nusidėvėjimas"
description: "Užregistruokite įrangą, transporto priemones ir pastatus, paskirstykite jų kainą per naudojimo metus ir sutvarkykite jų pardavimą ar utilizavimą."
sourceHash: "60f9b8881bfa"
---
Ilgalaikis turtas yra tai, ką verslas perka, kad naudotų kelerius metus: transporto priemonė, mašina, kompiuteris, baldai, pastatas. Jo kaina nėra tų metų, kuriais jį perkate, išlaidos. Ji paskirstoma per naudingo tarnavimo laiką. Kiekvieniems metams priskiriama dalis vadinama **nusidėvėjimu** (programos ekrane jis vadinamas „Amortizacija“).

::: owner
Už 20,000 perkate furgoną ir tikitės jį naudoti penkerius metus. Jei visa 20,000 suma sumažintų šių metų pelną, šie metai atrodytų labai blogai, o kiti ketveri atrodytų per gerai, nors furgonas kiekvienais metais dirbo vienodai. Nusidėvėjimas kiekvieniems metams priskiria jų dalį.
:::

## Trys sąskaitos

| Sąskaita | Rūšis | Kas joje |
|---|---|---|
| `Fixed assets, at cost` | Turtas | Kiek sumokėjote už turtą |
| `Fixed assets, accumulated depreciation` | Turtas (neigiamas) | Visas iki šiol priskaičiuotas nusidėvėjimas |
| `Fixed assets - depreciation` | Išlaidos | Per laikotarpį priskaičiuotas nusidėvėjimas |

**Buhalterinė vertė** = įsigijimo kaina − sukauptas nusidėvėjimas. Šia verte turtas rodomas balanse.

## 1. Turto vieneto sukūrimas

Skirtuką `Fixed Assets` įjunkite spustelėję `Customize`. Spustelėkite `New Fixed Asset`.

| Laukas | Ką įvesti |
|---|---|
| `Item code` | Neprivaloma: turto numeris |
| `Item name` | Pavyzdžiui, „Pristatymo furgonas, ABC-123“ |
| `Description` | Neprivaloma: serijos numeris, buvimo vieta |
| `Depreciation rate` | Procentais per metus. Naudoja nusidėvėjimo skaičiavimo darbo lapas |
| `Division` | Jei naudojate skyrius |
| Suminės sąskaitos | Jei sukūrėte savo: įsigijimo kainai ir sukauptam nusidėvėjimui |
| `Custom depreciation expense account` | Kad šio turto nusidėvėjimas būtų priskirtas kitai išlaidų sąskaitai |

Įsigijimo kainos lauko nėra. Kaina paimama iš operacijos, kuria turtą nupirkote.

## 2. Pirkimo registravimas

Turto mokėjime arba pirkimo sąskaitoje faktūroje:

1. Eilutėje pasirinkite sąskaitą `Fixed assets, at cost`.
2. Atsiradusiame lauke `Fixed asset` pasirinkite turto vienetą.
3. Įveskite sumą.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Ilgalaikiai turto objektai, įsigijimo kaina (Pristatymo furgonas) | 20,000.00 | |
| Pinigų ir pinigų ekvivalentai | | 20,000.00 |

Dabar skirtuke `Fixed Assets` matoma turto `Acquisition cost`.

Turto vieneto sukūrimas jūsų sąskaitose nieko neužregistruoja. Kol neįvedate pirkimo, jis lieka skirtuke `Fixed Assets` be įsigijimo kainos. Kokį dokumentą naudoti, priklauso nuo to, kaip mokėjote:

| Kaip pirkote | Ką registruoti |
|---|---|
| Sumokėjote iš karto iš banko arba grynųjų pinigų sąskaitos | Mokėjimas |
| Skolon iš tiekėjo | [Pirkimo sąskaita faktūra](/purchases/purchase-invoices/) |
| Kas nors sumokėjo iš savo kišenės | [Avanso apyskaita](/purchases/expense-claims/) |
| Už paskolą, kuri buvo išmokėta tiesiai pardavėjui | [Žurnalo įrašas](/accountants/journal-entries/): debetuokite `Fixed assets, at cost` → turto vienetas, kredituokite paskolos sąskaitą |

::: note Paskolos grąžinimo įmokos nėra turto dalis
Kai turtas perkamas už paskolą, pirmiausia sukurkite paskolai skirtą įsipareigojimų sąskaitą. Grąžinimo įmokos registruojamos į tą paskolos sąskaitą, o palūkanos į išlaidų sąskaitą. Jos nekeičia turto įsigijimo kainos, nusidėvėjimo ar buhalterinės vertės.
:::

Vėlesnės išlaidos, kurios pagerina turtą, pavyzdžiui, naujas variklis, pridedamos taip pat. Remontas ir techninė priežiūra yra įprastos išlaidos.

Jei turtą jau turėjote prieš pradėdami dirbti su Manager, jo įsigijimo kainą ir iki tol sukauptą nusidėvėjimą įveskite skiltyje `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Nusidėvėjimo registravimas

Manager nusidėvėjimo automatiškai neskaičiuoja. Nusidėvėjimą įvedate patys, paprastai kartą per metus arba kartą per mėnesį.

Įjunkite `Depreciation Entries`. Spustelėkite `New Depreciation Entry`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Paskutinė laikotarpio diena |
| `Reference`, `Description` | Neprivaloma |
| Eilutės | `Fixed asset` ir `Amount` kiekvienam turto vienetui |

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Ilgalaikio turto nusidėvėjimas | 4,000.00 | |
| Ilgalaikis turtas, sukauptas nusidėvėjimas (Pristatymo furgonas) | | 4,000.00 |

Manager susumuoja tai, ką įvedate. Skirtuke `Fixed Assets` spustelėkite turto stulpelio `Depreciation` skaičių, kad pamatytumėte visus jam padarytus įrašus.

::: example Tiesinis metodas, kas mėnesį
Pakavimo mašina kainuoja 10,500 ir turėtų tarnauti 10 metų, tai yra 120 mėnesių. Kiekvieną mėnesį įvedate 10,500 ÷ 120 = 87.50.
:::

### Leiskite apskaičiuoti programai Manager

`Reports` → `Depreciation Calculation Worksheet` apskaičiuoja sumas už jus.

1. Spustelėkite `New Report` ir įveskite laikotarpį.
2. Kiekvienam turto vienetui ataskaita rodo jos apskaičiuotą nusidėvėjimą, nusidėvėjimą, kurį už tą laikotarpį jau įvedėte, ir skirtumą.
3. Ataskaitoje spustelėkite `New Depreciation Entry`. Manager užpildo nusidėvėjimo įrašą skirtumais ir nurodo paskutinės laikotarpio dienos datą. Patikrinkite skaičius, pakeiskite, ką reikia, ir spustelėkite `Create`.

Darbo lapas naudoja **mažėjančio likučio** metodą: kiekvieną laikotarpį jis taiko turto `Depreciation rate` buhalterinei vertei laikotarpio pradžioje, proporcingai dienų skaičiui. Per laikotarpį nupirktam turtui nusidėvėjimas skaičiuojamas nuo pirkimo dienos.

Du dalykai, kuriuos reikia žinoti:

- **Dirbkite datų tvarka.** Darbo lapas pradeda nuo kiekvieno turto vieneto buhalterinės vertės pirmąją laikotarpio dieną. Jei ankstesnio laikotarpio nusidėvėjimas dar neįvestas, ta buhalterinė vertė yra per didelė, taigi per didelis ir rezultatas. Pirmiausia įveskite ankstesnius laikotarpius.
- **Norma taikoma 365 dienoms.** Vienos dienos nusidėvėjimas yra metinė norma ÷ 365, todėl keliamaisiais metais gaunama šiek tiek didesnė suma nei įprastais metais.

### Dviejų metodų palyginimas

| Metodas | Kiekvienų metų suma | Eiga |
|---|---|---|
| Tiesinis | Įsigijimo kaina × norma | Kasmet vienoda, iki nulio |
| Mažėjančio likučio | Buhalterinė vertė × norma | Iš pradžių didesnė, vėliau mažesnė, niekada visiškai nepasiekia nulio |

<div data-widget="depreciation"></div>

Jei naudojate tiesinį metodą arba bet kurį kitą metodą, kurį nustato jūsų mokesčių taisyklės, sumas apskaičiuokite patys ir įveskite jas į nusidėvėjimo įrašą. Darbo lapas yra patogumas, ne reikalavimas.

## Kaip skaityti skirtuką „Ilgalaikis turtas“

| Stulpelis | Reikšmė |
|---|---|
| `Acquisition cost` | Visa suma, kurią sumokėjote |
| `Depreciation` | Sukauptas nusidėvėjimas |
| `Book value` | Įsigijimo kaina minus nusidėvėjimas |
| `Status` | `Active` arba `Disposed` |

`Reports` → `Fixed Asset Summary` rodo laikotarpio įsigijimo kainą, nusidėvėjimą ir buhalterinę vertę: tai ilgalaikio turto registras.

## 4. Turto pardavimas arba utilizavimas

Kai turtas parduodamas, utilizuojamas, prarandamas ar atiduodamas, pašalinkite jį iš balanso. Kitaip įsigijimo kaina ir sukauptas nusidėvėjimas vis augs kartu su turtu, kurio jau nebeturite.

Darykite tai šia tvarka:

1. **Priskaičiuokite nusidėvėjimą** iki nurašymo datos, jei tokia jūsų apskaitos politika.
2. **Jei turtą pardavėte, pirmiausia užregistruokite pardavimą.** Įveskite įplauką (arba pardavimo sąskaitą faktūrą, jei pirkėjas moka vėliau), kurios data yra nurašymo diena arba ankstesnė. Eilutėje pasirinkite sąskaitą `Fixed assets, at cost`, tada turto vienetą ir įveskite pardavimo kainą. Tai sumažina sumą, kuria turtas apskaitomas jūsų knygose.
3. **Pažymėkite turtą kaip nurašytą.** Redaguokite turto vienetą, pažymėkite `Disposed fixed asset`, įveskite `Date of disposal` ir spustelėkite `Update`.

Nurašymo dieną Manager pašalina viską, kas to turto vieneto dar likę sąskaitose `Fixed assets, at cost` ir `Fixed assets, accumulated depreciation`, o skirtumą įrašo į išlaidų sąskaitą `Fixed assets - loss on disposal`. Jei norite naudoti kitą sąskaitą, pasirinkite ją lauke `Account`, kuris atsiranda šalia datos.

Kadangi pardavimo kaina jau buvo atimta iš turto, į sąskaitą `Fixed assets - loss on disposal` patenkanti suma yra buhalterinė vertė minus pardavimo kaina: jūsų pardavimo nuostolis. Jei pardavėte brangiau nei buhalterinė vertė, tai neigiamos išlaidos, vadinasi, pelnas. Jei turtą utilizavote ir nieko negavote, tai visa buhalterinė vertė.

::: example
Furgonas kainavo 20,000, jo sukauptas nusidėvėjimas yra 12,000, taigi buhalterinė vertė yra 8,000. Parduodate jį už 9,500.

Įplauka:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Pinigų ir pinigų ekvivalentai | 9,500.00 | |
| Ilgalaikiai turto objektai, įsigijimo kaina (Pristatymo furgonas) | | 9,500.00 |

Nurašymas, kurį atlieka Manager:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Ilgalaikis turtas, sukauptas nusidėvėjimas (Pristatymo furgonas) | 12,000.00 | |
| Ilgalaikiai turto objektai, įsigijimo kaina (Pristatymo furgonas) | | 10,500.00 |
| Materialaus turto perleidimo nuostolis | | 1,500.00 |

1,500 kreditas išlaidų sąskaitoje: 1,500 pardavimo pelnas.
:::

::: warning Pardavimą užregistruokite prieš pažymėdami langelį
Nurašyto turto nebegalima pasirinkti naujose operacijose, o į nurašymą įtraukiamos tik tos sumos, kurių data yra nurašymo diena arba ankstesnė. Jei turtą jau nurašėte, arba nuimkite žymėjimą, įveskite pardavimą ir vėl pažymėkite langelį, arba įplauką užregistruokite tiesiai į `Fixed assets - loss on disposal`. Pelno suma abiem atvejais ta pati.
:::

`Reports` → `Fixed Asset Summary` rodo visą laikotarpio istoriją. Kiekvieno turto vieneto pirkimai rodomi stulpelyje `Acquisition cost`, aukščiau aprašytu būdu užregistruotas pardavimas stulpelyje `Consideration received`, o nurašant pašalintos sumos stulpelyje `Profit (loss)`. Pardavimas, užregistruotas tiesiai į `Fixed assets - loss on disposal`, šioje ataskaitoje nerodomas, nes jis nebuvo priskirtas turto vienetui.

Nurašytas turtas lieka skirtuke `Fixed Assets` su būsena `Disposed`, o jo istorija išsaugoma.

## Visos įsigijimo kainos nurašymas pirmaisiais metais

Kai kurios mokesčių taisyklės leidžia visą turto įsigijimo kainą atskaityti tais metais, kuriais jį perkate. Vis tiek sukurkite turto vienetą ir užregistruokite pirkimą, kaip aprašyta aukščiau. Tada įveskite nusidėvėjimo įrašą visai įsigijimo kainai. Turtas lieka jūsų registre su nuline buhalterine verte, o to ir reikia: jis vis dar jūsų, ir jei vėliau jį parduosite, pardavimo kaina bus pelnas.

Jei pagal tokias taisykles turtas turi būti naudojamas tam tikrą metų skaičių, sekite tai ilgalaikio turto [pasirinktiniuose laukuose](/customize/custom-fields/), pavyzdžiui, nurodydami pradėjimo naudoti datą, taikytą metodą ir laikotarpio pabaigos datą. Rodomi kaip stulpeliai, jie paverčia skirtuką `Fixed Assets` registru, kurį galite patikrinti prieš ką nors nurašydami.

## Mažos vertės daiktai

Dauguma įmonių nusistato ribą, žemiau kurios pirkinys yra tiesiog išlaidos, net jei tarnauja ne vienus metus: segiklis, kėdė. Šią ribą gali nustatyti ir jūsų mokesčių taisyklės.
