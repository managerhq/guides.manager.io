---
title: "Istorija, naujinimai ir priežiūra"
navTitle: "Istorija ir naujinimai"
description: "Sužinokite, kas, ką ir kada pakeitė, laiku atnaujinkite Manager ir supraskite versijų numerius."
sourceHash: "0a3f02673854"
---
## Istorija

Manager registruoja kiekvieną įmonėje padarytą pakeitimą: kiekvieną sukurtą, pakeistą ar panaikintą įrašą.

Atverkite įmonę ir viršuje dešinėje spustelėkite `History`. Tam reikia turėti pilną prieigą prie įmonės.

| Stulpelis | Rodo |
|---|---|
| `Timestamp` | Kada |
| `User` | Kas. Darbalaukio leidime yra vienas naudotojas |
| `Description` | Kuris įrašas |
| `Action` | Sukurta, atnaujinta ar panaikinta |

Filtruokite pagal naudotoją, įrašo tipą arba veiksmą. Eilutėje spustelėję `View`, pamatysite įrašo reikšmes prieš pakeitimą ir po jo; senosios reikšmės perbrauktos.

Norėdami pamatyti tik vieno įrašo istoriją, atverkite įrašą mygtuku `View` ir ekrano apačioje spustelėkite mažą mygtuką `History`. Taip be jokios paieškos sužinosite, kada ši sąskaita faktūra buvo sukurta ir kas ją nuo tada keitė.

El. laiško išsiuntimas nėra apskaitos pakeitimas, todėl ekrane `History` jo nėra. Išsiųsti el. laiškai turi savo sąrašą: žr. toliau.

Kam tai praverčia:

- **Kažkas pasikeitė, o jūs nežinote kodėl.** Raskite įrašą ekrane `History` ir pažiūrėkite, kas jį pakeitė ir koks jis buvo anksčiau.
- **Kažkas buvo panaikinta.** `History` rodo, kas ten buvo įrašyta, tad galite įvesti iš naujo.
- **Pakeitimą reikia atšaukti.** Istorijos puslapio apačioje esantis mygtukas `Undo` ten rodomiems pakeitimams grąžina ankstesnes reikšmes. Jei vienas veiksmas pakeitė kelis įrašus, jie grąžinami kartu. Paties atšaukimo atšaukti nebegalima, todėl pirmiausia perskaitykite, kas išvardyta puslapyje.
- **Peržiūra.** Savininkas ar buhalteris gali peržvelgti, kas įvesta nuo tada, kai jis tikrino paskutinį kartą.

::: warning Prieš atšaukdami
- `Undo` galioja ne tik paskutiniam pakeitimui. Galite atšaukti bet kurį sąrašo įrašą bet kokia tvarka.
- Atšaukimas veikia tik tada, jei įrašas vis dar toks, kokį jį paliko tas pakeitimas. Jei įrašas nuo to laiko vėl buvo pakeistas, nieko neįvyksta: pirmiausia atšaukite vėlesnį pakeitimą arba pataisykite įrašą ranka.
- Atšauktas įrašas dingsta iš sąrašo `History`.
- Įrašai nurodo vienas kitą. Pavyzdžiui, atšaukus ilgalaikio turto sukūrimą, tai paliečia pirkimo sąskaitą faktūrą, kuria jis buvo įsigytas. Kai nuo grąžinamo įrašo priklauso kiti įrašai, pirmiausia pasidarykite [atsarginę kopiją](/admin/backup/).
:::

Istorija yra įmonės failo dalis, todėl keliauja kartu su atsarginėmis kopijomis.

## El. laiškai ir priedai

Šalia mygtuko `History`:

- `Emails` pateikia visus iš įmonės išsiųstus el. laiškus ir jų būseną.
- `Attachments` pateikia visus prie bet kurio įrašo pridėtus failus, kai tik yra bent vienas.

## Manager atnaujinimas

Manager nuolat tobulinamas, ir naujos versijos išleidžiamos dažnai. Kiekvienos jums nereikia. Atnaujinkite, kai laidoje yra tai, ko norite, arba kas mėnesį ar du, kad neatsiliktumėte.

### Versijų numeriai

Versijos numerį sudaro data ir komponavimo numeris: `26.5.15.3605` yra versija, išleista 2026 m. gegužės 15 d. Laidų sąrašas su kiekvienos laidos pakeitimais skelbiamas adresu [www.manager.io/releases](https://www.manager.io/releases/).

Jūsų naudojama versija pilkai rodoma kiekvieno ekrano apačioje. Darbalaukio leidime ją taip pat rasite pasirinkę `Help` → `About`. Nurodykite ją, kai prašote pagalbos.

### Darbalaukio leidimas

1. Pasidarykite kiekvienos įmonės [atsarginę kopiją](/admin/backup/).
2. Atsisiųskite naujausią versiją iš [www.manager.io/download](https://www.manager.io/download/).
3. Įdiekite ją ant senosios. Prieš tai nieko nešalinkite. „macOS“ sistemoje nutempkite naująjį Manager į aplanką „Applications“ ir leiskite pakeisti senąją kopiją.

Diegimas jūsų duomenų neliečia. Kiekviena įmonė atnaujinama automatiškai, kai ją atveriate pirmą kartą.

### Serverio leidimas

Žr. [Serverio leidimas](/admin/server-edition/).

### Debesijos leidimas

Jame visada veikia naujausia versija. Nieko daryti nereikia.

::: warning Grįžti atgal negalima
Kai įmonę atvėrė naujesnė versija, senesnė versija jos nebeatvers. Tai svarbu, kai naudojami du kompiuteriai: jei jūsų buhalteris atsinaujina ir atsiunčia jums įmonę atgal, prieš ją importuodami turite atsinaujinti ir jūs. Debesijos leidime visada veikia naujausia versija, todėl prieš importuodami iš debesijos paimtą atsarginę kopiją atnaujinkite savo darbalaukio leidimą.

Jei kada nors prireiktų grįžti prie senesnės versijos, vienintelis būdas yra atkurti atsarginę kopiją, padarytą prieš atnaujinimą.
:::

## Kalba ir išvaizda

- Kalbos perjungiklis viršutinėje juostoje pakeičia Manager ekranų kalbą jums. Jis nekeičia nei jūsų duomenų, nei to, kas spausdinama jūsų pačių žodžiais. Manager išverstas į maždaug septyniasdešimt kalbų.
- Tamsiojo režimo jungiklis yra šalia.

### Ką kalbos pakeitimas išverčia ir ko neišverčia

Manager verčia savo žodžius: skirtukų pavadinimus, laukų etiketes, mygtukus, ataskaitų pavadinimus ir integruotųjų sąskaitų pavadinimus. Jis neverčia nieko, ką įvedėte jūs: jūsų sukurtų sąskaitų ir grupių, prekių pavadinimų, aprašymų, pasirinktinių laukų pavadinimų, poraščių.

Integruotosios spausdinamų dokumentų etiketės rodomos ta kalba, kuria tuo metu dirbate. Norėdami vienam klientui parengti sąskaitą faktūrą prancūzų kalba, perjunkite kalbą į prancūzų, atverkite sąskaitą faktūrą ir ją išspausdinkite arba išsiųskite el. paštu, tada perjunkite atgal.

Jei dirbate dviem kalbomis:

- Savo sąskaitas pavadinkite abiem kalbomis, pavyzdžiui, „Donaciones | Donations“. Integruotosios sąskaitos išverčiamos už jus.
- Aprašymus, mokėjimo sąlygas ir poraštes rašykite to žmogaus, kuris skaitys dokumentą, kalba.
- Prieš ką nors siųsdami, perjunginėkite kalbas ir peržiūrėkite savo dokumentus kiekviena kalba.

Pasirinkus arabų, divehų, hebrajų, kurdų, puštūnų, persų ar urdu kalbą, visas ekranas ir jūsų dokumentai rodomi iš dešinės į kairę.

## Vietos diske atlaisvinimas

Ekrane `Businesses` prie kiekvienos įmonės rodomas jos failo dydis. Spustelėję dydį, pateksite į funkciją `Vacuum`, kuri perkuria failą ir atlaisvina vietą, likusią po panaikintų įrašų. To prireikia retai.

## Užrakinimo data

Kaip apsaugoti užbaigtus laikotarpius nuo pakeitimų, žr. [Užrakinimo data](/accountants/lock-date/).
