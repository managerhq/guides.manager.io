---
title: "Delspinigiai ir ankstyvo mokėjimo nuolaidos"
description: "Skaičiuokite delspinigius vėluojantiems klientams ir atsidėkokite tiems, kurie sumoka anksčiau."
sourceHash: "6f0ed76f5a3a"
---
## Delspinigiai

Delspinigiai yra papildomas mokestis už pradelstą sąskaitą faktūrą. Programoje Manager tai atskiras nedidelis dokumentas, padidinantis kliento skolą pagal tą sąskaitą faktūrą.

### Nustatymas

1. Skirtuką `Late Payment Fees` įjunkite spustelėję `Customize`.
2. Kiekvienoje sąskaitoje faktūroje, kuriai turi būti skaičiuojami delspinigiai, pažymėkite `Late payment fees` ir įveskite mėnesio procentą. Kad parinktis būtų įjungta kiekvienoje naujoje sąskaitoje faktūroje, nustatykite ją pardavimo sąskaitų faktūrų lange `Form Defaults`.

### Delspinigių priskaičiavimas

Manager delspinigių nepriskaičiuoja tyliai. Programa apskaičiuoja, kurie jau priklauso, ir paklausia jūsų.

1. Atidarykite skirtuką `Late Payment Fees`. Jei yra priklausančių delspinigių, Manager rodo pranešimą su laukiančių įrašų skaičiumi.
2. Atidarykite laukiančių įrašų sąrašą. Kiekviena eilutė yra pradelsta sąskaita faktūra su Manager apskaičiuotais delspinigiais.
3. Pažymėkite tuos, kuriuos norite priskaičiuoti, ir spustelėkite `New Late Payment Fee`.

Kaip apskaičiuojami delspinigiai:

- Pirmieji delspinigiai priklauso kitą dieną po sąskaitos faktūros apmokėjimo termino.
- Kiekvieni vėlesni delspinigiai priklauso praėjus mėnesiui nuo ankstesnių.
- Suma lygi tuo metu mokėtinam sąskaitos faktūros likučiui, padaugintam iš mėnesio procento.

::: example Delspinigiai skaičiuojami ir nuo delspinigių
100.00 sumos sąskaitai faktūrai taikomi 1.5% delspinigiai per mėnesį. Kitą dieną po apmokėjimo termino Manager pasiūlo 1.50 delspinigių, ir mokėtinas likutis tampa 101.50. Po mėnesio sąskaita faktūra vis dar neapmokėta, todėl kiti delspinigiai yra 1.5% nuo 101.50, tai yra 1.52. Kiekvieni delspinigiai skaičiuojami nuo visos skolos, įskaitant ankstesnius delspinigius.
:::

Smulkmenos, kurias verta žinoti:

- **Vienai sąskaitai faktūrai vienu metu siūlomas vienas delspinigių įrašas.** Jei sąskaita faktūra vėluoja kelis mėnesius, laukiančių įrašų sąraše rodomi tik artimiausi jos delspinigiai. Sukurkite juos, ir sąraše atsiras kiti. Kartokite, kol nebeliks laukiančių įrašų. To reikia todėl, kad kiekvieni delspinigiai priklauso nuo ankstesnių.
- **Trumpi mėnesiai.** „Po mėnesio“ skaičiuojama pagal kalendorių. Po delspinigių, kurių data spalio 31 d., eina lapkričio 30 d., paskui gruodžio 30 d.
- **Laikas skaičiuojamas nuo naujausių sąskaitos faktūros delspinigių**, įskaitant ir tuos, kuriuos įvedėte ranka. Ranka įvesti delspinigiai šios dienos data kitus automatinius nukelia per mėnesį nuo šiandien.
- **Apmokėtai sąskaitai faktūrai daugiau nieko neskaičiuojama.** Delspinigiai nustoja kauptis, kai mokėtinas likutis pasiekia nulį.
- Sąskaitai faktūrai, pažymėtai `Closed invoice`, delspinigiai nebeskaičiuojami.

::: tip Susitarimas dėl mažesnės sumos
Jei susitariate dėl mažesnių delspinigių, kad sena sąskaita faktūra būtų apmokėta, skirtuke `Late Payment Fees` ištrinkite jau priskaičiuotus delspinigius, sutartą sumą įveskite ranka kaip vieną įrašą ir sąskaitoje faktūroje nuimkite žymėjimą `Late payment fees`, kad daugiau delspinigių nebūtų siūloma.
:::

Delspinigius galite įvesti ir ranka: spustelėkite `New Late Payment Fee`, tada užpildykite laukus `Date`, `Customer`, `Sales Invoice` ir `Amount`.

### Ką jie padaro

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Gautinos sumos (klientas, pagal tą sąskaitą faktūrą) | 15.00 | |
| Delspinigiai (pajamos) | | 15.00 |

Sąskaitos faktūros mokėtinas likutis padidėja delspinigių suma. Pajamų sąskaitą `Late payment fees` į jūsų sąskaitų planą įtraukia Manager. Ją galite pervadinti arba perkelti į kitą grupę lange `Settings` → `Chart of Accounts`.

## Ankstyvo mokėjimo nuolaidos

Ankstyvo mokėjimo nuolaida yra pasiūlymas: sumokėkite per tiek ir tiek dienų ir mokėsite mažiau.

### Nuolaidos pasiūlymas

Sąskaitoje faktūroje pažymėkite `Early payment discount`. Įveskite nuolaidą procentais arba suma, o dienų skaičių nurodykite lauke `If paid within`.

Pasiūlymas spausdinamas sąskaitoje faktūroje. Jūsų apskaitoje kol kas niekas nesikeičia, nes nežinote, ar klientas juo pasinaudos.

Dienos skaičiuojamos nuo sąskaitos faktūros išrašymo datos. Procentas skaičiuojamas nuo bendros sąskaitos faktūros sumos su mokesčiu.

Tai nėra tas pats, kas stulpelis `Discount` eilutėse. Eilutės nuolaida sumažina kainą visiems ir iš karto. Ankstyvo mokėjimo nuolaida yra sąlyginė ir taikoma visai sąskaitai faktūrai.

### Kai klientas nuolaida pasinaudoja

Klientas laiku sumoka sumažintą sumą. Užregistruokite įplauką ta suma, kurią iš tikrųjų gavote.

Dabar sąskaitoje faktūroje lieka nedidelis likutis: nuolaida. Manager pastebi, kad sąskaita faktūra buvo apmokėta per nuolaidos laikotarpį, ir skirtuke `Credit Notes` įtraukia ją į laukiančių nuolaidų sąrašą. Atidarykite šį sąrašą, pažymėkite sąskaitą faktūrą ir spustelėkite `New Credit Note`. Kreditinė sąskaita panaikina likutį ir nuolaidos suma sumažina jūsų pajamas.

Kad nuolaida priklausytų, klientas iki termino turi būti sumokėjęs viską, išskyrus nuolaidą. Mažesnis dalinis mokėjimas teisės į ją nesuteikia.

::: example
300.00 sumos sąskaita faktūra plius 10% mokesčio iš viso sudaro 330.00, ir joje siūloma 5% nuolaida sumokėjus per 10 dienų. Nuolaida yra 16.50.

Klientas 8-ąją dieną sumoka 313.50. Šiai sąskaitai faktūrai užregistruojate 313.50 įplauką, ir lieka mokėti 16.50. Manager įtraukia sąskaitą faktūrą į laukiančių nuolaidų sąrašą. `New Credit Note` sukuria tokį įrašą:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Pardavimai | 15.00 | |
| Mokėtinas mokestis | 1.50 | |
| Gautinos sumos (klientas, pagal tą sąskaitą faktūrą) | | 16.50 |

Dabar sąskaitos faktūros būsena yra `Paid in full`.
:::

Kreditinės sąskaitos data yra jos sukūrimo diena. Joje naudojamos tos pačios sąskaitos ir mokesčių kodai kaip sąskaitos faktūros eilutėse, o nuolaida joms paskirstoma proporcingai, todėl sumažėja ir pajamos, ir mokestis.

::: warning Mokestis nuo nuolaidos
Daugelyje šalių ankstyvo mokėjimo nuolaida sumažina apmokestinamąją kainą, ir būtent tai padaro kreditinė sąskaita. Kai kuriose šalyse mokestis ir toliau mokamas nuo visos kainos. Jei tai taikoma jums, redaguokite kreditinę sąskaitą ir pašalinkite iš jos eilučių mokesčio kodą, kad visa nuolaida sumažintų pajamas. Kuri taisyklė galioja jums, paklauskite savo buhalterio.
:::

### Kai klientas sumoka pavėluotai

Jis skolingas visą sumą. Jei vis tiek sumokėjo sumažintą sumą, sąskaita faktūra lieka iš dalies neapmokėta. Išsireikalaukite skirtumą arba ranka išrašykite jam kreditinę sąskaitą.
