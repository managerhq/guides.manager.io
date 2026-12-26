---
title: "Apskaita per dešimt minučių"
navTitle: "Apskaita per dešimt minučių"
description: "Visa buhalterinės apskaitos esmė viename puslapyje – tiems, kurie niekada jos nesimokė. Su maža kepykla, kuriai galite vadovauti patys."
sourceHash: "d15c51860822"
---
Kad naudotumėtės Manager, nebūtina būti buhalteriu. Tačiau reikia bent apytiksliai suprasti, ką reiškia skaičiai ekrane, nes Manager juos rodo nuo pat pirmos dienos. Šis puslapis tą supratimą ir duoda.

## Į ką atsako apskaita

Apskaitos tvarkymas atsako į du klausimus:

1. **Kokia įmonės būklė šiuo metu?** Ką ji turi ir kas turi teisių į tai?
2. **Kaip jai sekėsi per laikotarpį?** Ar ji uždirbo daugiau, nei sunaudojo?

Kiekvienam klausimui skirta atskira ataskaita. Pirmoji yra **balansas**. Antroji yra **pelno (nuostolių) ataskaita**. Programoje Manager abi jos yra pirmajame ekrane, kurį matote, skirtuke `Summary`, viena šalia kitos.

## Penkios sąskaitų rūšys

Viskas, ką registruojate, suskirstoma į **sąskaitas**. Sąskaita – tai tiesiog krūvelė su pavadinimu, pavyzdžiui, „pinigai banke“ arba „nuoma“. Kiekviena sąskaita priklauso vienai iš penkių rūšių:

| Rūšis | Kas joje yra | Pavyzdžiai | Ataskaita |
|---|---|---|---|
| **Turtas** | Ką įmonė turi | Pinigai banke, klientų jums skolingi pinigai, atsargos, įranga | Balansas |
| **Įsipareigojimai** | Ką įmonė skolinga kitiems | Neapmokėtos tiekėjų sąskaitos faktūros, paskolos, valstybei surinkti mokesčiai | Balansas |
| **Nuosavas kapitalas** | Kas lieka savininkams | Savininkų įnešti pinigai ir įmonėje paliktas pelnas | Balansas |
| **Pajamos** | Ką įmonė uždirbo | Pardavimai, gautos palūkanos | Pelno (nuostolių) ataskaita |
| **Išlaidos** | Ką įmonė sunaudojo, kad tai uždirbtų | Nuoma, atlyginimai, parduotų prekių savikaina | Pelno (nuostolių) ataskaita |

## Vienintelė taisyklė

Viskas, ką įmonė turi, iš kažkur atsirado. Arba kas nors tai paskolino, arba tai įnešė savininkai, arba įmonė tai uždirbo. Todėl visada teisinga:

**Turtas = Įsipareigojimai + Nuosavas kapitalas**

Šis sakinys vadinamas apskaitos lygybe. Dėl jo balansas ir „sutampa“. Jums nereikia stengtis, kad lygybė būtų teisinga: jei kiekvienas įvykis užregistruotas tinkamai, ji negali būti klaidinga.

Pelnas priklauso savininkams, todėl **pelnas yra nuosavo kapitalo dalis**. Kai įmonė uždirba 100, jos turtas padidėja 100 ir tiek pat padidėja nuosavas kapitalas. Tai ir yra ryšys tarp dviejų ataskaitų.

## Kiekvienas įvykis paliečia dvi sąskaitas

Kadangi lygybė turi likti teisinga, niekas negali pasikeisti tik vienoje vietoje. Jei į banką ateina pinigų, tam visada yra priežastis: sumokėjo klientas, gauta paskola, lėšų įnešė savininkas. Abiejų kiekvieno įvykio pusių registravimas vadinamas **dvejybiniu įrašu**.

Šios dvi pusės turi keistus pavadinimus: **debetas** ir **kreditas**. Kol kas laikykite juos „kairiąja puse“ ir „dešiniąja puse“. Kitas vadovas, [Debetas ir kreditas](/concepts/debits-and-credits/), juos paaiškina išsamiai.

## Išbandykite: vadovaukite kepyklai

Spustelėkite toliau pateiktus įvykius bet kokia tvarka. Stebėkite du dalykus: užregistruojamą įrašą ir dvi juostas, kurios visada lieka vienodo ilgio.

Pavyzdys pradedamas nuo mažo, nuo penkių įvykių. Kai tai taps aišku, jo viršuje esančiu mygtuku „+ Pridėti“ pridėkite abi ataskaitas, tada pardavimą skolon ir skolinimąsi, o paskui atsargas.

<div data-widget="ledger"></div>

Ką verta išbandyti:

Paprastoje versijoje:

- Spustelėkite `Owner puts in 10,000`. Pinigų yra 10,000, o uždirbta nieko. **Gaunami pinigai nėra tas pats, kas pajamos.**
- Spustelėkite `Buy an oven for 3,000`. Juostų ilgis nesikeičia. **Ilgai tarnaujančio daikto pirkimas nėra išlaidos.** Vienas turtas tiesiog iškeičiamas į kitą.
- Spustelėkite `Sell 400 of bread for cash`, tada `Pay 600 rent`. Pajamos savininkų pusę didina, išlaidos ją mažina.

Pridėję abi ataskaitas, pakartokite šiuos spustelėjimus ir stebėkite, į kurią ataskaitą patenka kiekvienas įvykis.

Pridėję pardavimą skolon ir paskolas:

- Spustelėkite `Borrow 5,000 from the bank`. Pinigų padaugėja, o pelno ne. Skolinimasis taip pat nėra pajamos.
- Spustelėkite `Invoice a café 1,200 for cakes`. Pelnas padidėja, nors pinigų dar negauta. **Pajamas uždirbate tada, kai parduodate, o ne tada, kai jums sumoka.**
- Spustelėkite `The café pays 1,200`. Pinigų padaugėja. Pelnas nesikeičia.
- Spustelėkite `Owner takes out 500`. Pinigų sumažėja. Pelnas nesikeičia. **Pinigai, kuriuos pasiima savininkas, nėra išlaidos.**

Pridėję atsargas:

- Spustelėkite `Buy 800 of flour on credit`. Išlaidų dar nėra: miltai yra turtas jūsų lentynoje.
- Spustelėkite `Invoice a café 1,200 for cakes`. Šį kartą pardavimas dar ir perkelia 500 vertės žaliavų iš lentynos į išlaidas, todėl pelnas padidėja 700, o ne 1,200.

::: manager Kaip tai atrodo programoje Manager
Tokių įrašų, kaip pateiktieji aukščiau, niekada nerašote patys. Užpildote įplauką, mokėjimą, pardavimo sąskaitą faktūrą arba pirkimo sąskaitą faktūrą, o Manager sukuria įrašą. Kepyklos sąskaitos `Cash & cash equivalents`, `Accounts receivable` ir `Accounts payable` yra tos, kurias Manager sukuria už jus. Žr. [Kaip Manager tvarko apskaitą už jus](/concepts/documents-not-journals/).
:::

## Tas pats pavyzdys lentelėje

Jei jums labiau patinka skaityti nei spaudinėti, štai vienas galimas kepyklos mėnesio kelias.

| Įvykis | Turtas | Įsipareigojimai | Nuosavas kapitalas | Pelnas iki šiol |
|---|--:|--:|--:|--:|
| Savininkas įneša 10,000 | 10,000 | 0 | 10,000 | 0 |
| Pasiskolinama 5,000 iš banko | 15,000 | 5,000 | 10,000 | 0 |
| Perkama krosnis už 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Skolon perkama miltų už 800 | 15,800 | 5,800 | 10,000 | 0 |
| Kavinei išrašoma 1,200 sąskaita faktūra (pyragų savikaina 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kavinė sumoka 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Sumokama 600 nuomos | 15,900 | 5,800 | 10,100 | 100 |

Kiekvienoje eilutėje turtas lygus įsipareigojimams ir nuosavam kapitalui kartu.

## Ką įsiminti

- **Balansas** yra vienos dienos nuotrauka. **Pelno (nuostolių) ataskaita** yra laikotarpio filmas.
- Turtas = Įsipareigojimai + Nuosavas kapitalas, visada.
- Pelnas yra nuosavo kapitalo prieaugis, kurį įmonė uždirbo pati.
- Pinigai ir pelnas yra skirtingi dalykai. Kodėl, paaiškinta vadove [Pelnas nėra pinigai](/concepts/profit-vs-cash/).
