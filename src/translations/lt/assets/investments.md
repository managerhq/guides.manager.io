---
title: "Investicijos"
description: "Užregistruokite verslo turimas akcijas ir kitus vertybinius popierius ir rodykite juos rinkos verte."
sourceHash: "7a347889c95d"
---
Skirtukas `Investments` skirtas vertybiniams popieriams, kurie priklauso verslui: akcijoms, fondų vienetams, obligacijoms. Manager seka kiekvieno iš jų kiekį ir balanse rodo juos rinkos verte.

Jis neskirtas terminuotiesiems indėliams ar taupomosioms sąskaitoms, kurios yra [banko sąskaitos](/banking/bank-accounts/), ir paties verslo įrangai, kuri yra [ilgalaikis turtas](/assets/fixed-assets/).

## Parengimas

1. Skirtuką `Investments` įjunkite spustelėję `Customize`.
2. Spustelėkite `New Investment`. Įveskite `Name` ir, jei norite, `Code`, pavyzdžiui, vertybinio popieriaus biržos simbolį.

Atsiranda dvi sąskaitos: `Investments` (turtas) ir `Investment gains (losses)` (pajamos).

## Pirkimas

Užregistruokite mokėjimą.

1. Įjunkite kiekio stulpelį: pažymėkite `Column` → `Qty`.
2. Eilutėje pasirinkite sąskaitą `Investments`, tada investiciją.
3. Įveskite nupirktą `Qty` ir kainą.

## Pardavimas

Taip pat užregistruokite įplauką: sąskaita `Investments`, investicija, parduotas `Qty` ir kaina. Kiekį įveskite kaip teigiamą skaičių. Mokėjimas prideda vienetų prie jūsų turimo kiekio, o įplauka juos atima.

## Tarpininkavimo ir kiti mokesčiai

Pardavimo mokestis sumažina pinigų sumą, kurią gaunate. Pridėkite jį prie įplaukos kaip antrą eilutę, į išlaidų sąskaitą, pavyzdžiui, „Tarpininkavimo mokesčiai“, su **neigiama** suma.

::: example
Parduodate 10 akcijų po 75.00, o tarpininkas pasilieka 15.00. Įplaukoje yra eilutė su 10 akcijų po 75.00 į `Investments` ir eilutė su −15.00 į „Tarpininkavimo mokesčiai“. Bendra suma, 735.00, yra tai, kas pasiekia jūsų banko sąskaitą.
:::

Pirkimo mokestis yra antra, teigiama mokėjimo eilutė. Ar jis registruojamas į išlaidų sąskaitą, ar pridedamas prie investicijos įsigijimo kainos, įrašant jį į `Investments` → investicija, priklauso nuo jūsų mokesčių ir apskaitos taisyklių. Pasiteiraukite savo buhalterio.

## Rinkos kainos

Eikite į `Settings` → `Investment Market Prices` ir spustelėkite `New Investment Market Price`. Įveskite `Date`, `Investment` ir vieneto kainą. Jei kaina nurodyta užsienio valiuta, pasirinkite valiutą.

Pridėkite kainą kaskart, kai norite atnaujinti įvertinimą, pavyzdžiui, kiekvieno mėnesio arba metų pabaigoje.

## Kaip vertinamos investicijos

Balanse kiekviena investicija rodoma taip: **kiekis × naujausia rinkos kaina**, kurios data yra ataskaitos diena arba ankstesnė.

Skirtumas tarp šios vertės ir to, ką sumokėjote, patenka į `Investment gains (losses)` pelno (nuostolių) ataskaitoje. Kaip ir užsienio valiutų atveju, Manager tai apskaičiuoja kaskart, kai sudaroma ataskaita. Perkainojimo įrašų jums daryti niekada nereikia.

Skirtukas `Investments` kiekvienai investicijai rodo `Qty`, `Market price` ir `Market value`.

::: example
Perkate 100 akcijų po 20.00: įsigijimo kaina 2,000. Metų pabaigoje rinkos kaina yra 23.00.

- Balansas: `Investments` 2,300.
- Pelno (nuostolių) ataskaita: `Investment gains (losses)` 300.

Kitais metais parduodate visas 100 po 22.00 ir gaunate 2,200. Tais metais rodomas 100 nuostolis. Per dvejus metus pelnas yra 200, tiek iš tikrųjų ir uždirbote.
:::

`Reports` → `Realized investment gains (losses)` rodo tą pelno dalį, kuri gauta iš faktinių pardavimų.

Kol investicijai nėra rinkos kainos, kurios data yra ataskaitos diena arba ankstesnė, ji rodoma ta suma, kurią už ją sumokėjote.

## Dividendai ir palūkanos

Užregistruokite įplauką į pajamų sąskaitą, pavyzdžiui, „Dividendų pajamos“. Ji nekeičia investicijos kiekio ar vertės.
