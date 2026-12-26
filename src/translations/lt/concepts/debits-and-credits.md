---
title: "Debetas ir kreditas"
description: "Ką reiškia šie du žodžiai, viena taisyklė, tinkanti visiems atvejams, ir testas, padedantis ją įsiminti."
sourceHash: "a68ec4320b0d"
---
Debetas ir kreditas yra dvi kiekvieno įrašo pusės. Žmones jie painioja, nes kasdienėje kalboje šie žodžiai vartojami kitaip („kreditavome jūsų sąskaitą“ skamba kaip gera žinia). Apskaitoje jie nereiškia nei gero, nei blogo. Jie tėra **kairė** ir **dešinė**.

## Taisyklė

Įraše išvardijamos sąskaitos ir kiekvienos jų suma įrašoma į debeto arba į kredito pusę. Debetų suma turi būti lygi kreditų sumai.

Kuri pusė sąskaitą didina, priklauso nuo sąskaitos rūšies:

| Sąskaitos rūšis | Didina | Mažina |
|---|---|---|
| Turtas | Debetas | Kreditas |
| Išlaidos | Debetas | Kreditas |
| Įsipareigojimai | Kreditas | Debetas |
| Nuosavas kapitalas | Kreditas | Debetas |
| Pajamos | Kreditas | Debetas |

Vienas būdas tai įsiminti: **turtas ir išlaidos rodo, kur pinigai nukeliavo, todėl jie yra debeto pusėje. Įsipareigojimai, nuosavas kapitalas ir pajamos rodo, iš kur pinigai atėjo, todėl jie yra kredito pusėje.**

<div data-widget="dc-rule"></div>

## Iš kur atsiranda ši taisyklė

Lentelė nėra atsitiktinė. Pradėkite nuo apskaitos lygybės:

Turtas = Įsipareigojimai + Nuosavas kapitalas

Pelnas priklauso savininkams, todėl, kol jis neįskaičiuotas į nuosavą kapitalą, pajamos dešiniąją pusę didina, o išlaidos ją mažina:

Turtas = Įsipareigojimai + Nuosavas kapitalas + Pajamos − Išlaidos

Perkelkite išlaidas į kitą pusę:

**Turtas + Išlaidos = Įsipareigojimai + Nuosavas kapitalas + Pajamos**

Kairėje esančių rūšių sąskaitas didina debetas, kuris reiškia „kairė“. Dešinėje esančių rūšių sąskaitas didina kreditas, kuris reiškia „dešinė“. Kadangi kiekviename įraše debetai lygūs kreditams, abi pusės lieka lygios po kiekvienos operacijos.

## Kaip skaityti įrašą

Štai 1,200 pardavimas skolon, užrašytas kaip įrašas:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Gautinos sumos | 1,200.00 | |
| Pardavimai | | 1,200.00 |

Skaitykite taip: „Klientas mums skolingas 1,200 daugiau (turtas padidėjo, todėl debetas). Uždirbome 1,200 (pajamos padidėjo, todėl kreditas).“

O štai klientas sumoka:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Pinigų ir pinigų ekvivalentai | 1,200.00 | |
| Gautinos sumos | | 1,200.00 |

„Banko likutis padidėjo (turto debetas). Klientas mums nebeskolingas (turto kreditas, kad jis sumažėtų).“

## Kodėl banko išrašas atrodo atvirkščias

Jūsų banko išraše įnešti pinigai rodomi kaip kreditas. Jūsų apskaitoje jie rodomi kaip debetas. Abu teisingi. Išrašas parašytas banko požiūriu: jūsų indėlis yra pinigai, kuriuos bankas skolingas jums, taigi banko įsipareigojimas, o įsipareigojimus didina kreditas. Jūsų apskaitoje tie patys pinigai yra turtas.

## Pasipraktikuokite

Dešimt kasdienių įvykių. Kiekvienam pasirinkite debetuojamą sąskaitą ir kredituojamą sąskaitą.

<div data-widget="dc-quiz"></div>

## Ar man to reikia, kad naudočiausi Manager?

Kasdieniam darbui – ne. Kai registruojate nuomos mokėjimą, Manager žino, kad banko sąskaita mažėja, o išlaidos didėja. Jūs pasirenkate sąskaitą, o puses programa nustato pati.

To reikia trijose vietose:

- **Žurnalo įrašai**, kuriuose debetus ir kreditus įvedate patys. Žr. [Žurnalo įrašai](/accountants/journal-entries/).
- Kai kurių sąskaitų **pradiniai likučiai**, kur Manager klausia, ar likutis yra debetinis, ar kreditinis. Turtas yra debetinis. Įsipareigojimai ir nuosavas kapitalas yra kreditiniai.
- **Didžiosios knygos skaitymas.** Spustelėkite bet kurį skaičių skirtuke `Summary`, ir Manager išvardys jį sudarančias operacijas su stulpeliais `Debit` ir `Credit`.

::: tip Greitas patikrinimas
Jei abejojate, kuriai pusei priklauso suma, paklauskite savęs, kas nutiko banko sąskaitai, nes su ja paprasta: gaunami pinigai yra debetas, išleidžiami pinigai yra kreditas. Kitai sąskaitai tenka priešinga pusė.
:::
