---
title: "Užrakinimo data"
description: "Neleiskite pridėti, keisti ar trinti užbaigto laikotarpio operacijų."
sourceHash: "39a4e0c0ca23"
---
Kadangi Manager ataskaitas sudaro iš jūsų dokumentų, pakeitus seną dokumentą pasikeičia ir senos ataskaitos. Tai naudinga, kol laikotarpis atviras, ir pavojinga, kai jo ataskaitos jau pateiktos. Užrakinimo data apsaugo užbaigtus laikotarpius. Manager ekrane ji vadinama „Fiksuota data“.

## Nustatykite ją

1. Eikite į `Settings` → `Lock Date`.
2. Pažymėkite `Lock accounting periods`.
3. Lauke `Until` įveskite paskutinę laikotarpio, kurį norite apsaugoti, dieną.
4. Spustelėkite `Update`.

Kol užrakinimo data nustatyta, įmonės lango viršuje rodoma spyna. Užveskite ant jos žymeklį, kad pamatytumėte datą. Spustelėkite ją, kad patektumėte tiesiai į formą `Lock Date`.

## Ką ji blokuoja

Operacijų, datuotų **užrakinimo dieną arba anksčiau**, negalima:

- sukurti,
- ištrinti arba
- redaguoti taip, kad pasikeistų apskaitos duomenys.

Užrakintoje operacijoje vis dar galite taisyti tai, kas skaičiams įtakos neturi, pavyzdžiui, aprašymą.

Ji taip pat blokuoja:

- valiutų kursus ir atsargų vieneto kainas, datuotus užrakintame laikotarpyje,
- užrakintų operacijų trynimą funkcija `Batch Delete`,
- importuojamas banko išrašo eilutes, datuotas užrakinimo dieną arba anksčiau, – jos praleidžiamos.

Funkcija `Inventory Cost Correction` perskaičiuoja tik datas po užrakinimo datos.

## Kada ją perkelti

| Kada | Kokią užrakinimo datą nustatyti |
|---|---|
| Pateikėte laikotarpio mokesčių deklaraciją | Paskutinę to laikotarpio dieną |
| Jūsų buhalteris baigė metų ataskaitas | Metų pabaigos datą |
| Baigėte ir patikrinote mėnesį | Paskutinę to mėnesio dieną, jei norite kontroliuoti kiekvieną mėnesį |

## Užrakinto laikotarpio keitimas

Jei užrakintame laikotarpyje būtinai turite ką nors pataisyti:

1. Eikite į `Settings` → `Lock Date` ir perkelkite datą atgal arba nuimkite žymę.
2. Atlikite pakeitimą.
3. Vėl nustatykite užrakinimo datą.

Kol užraktas išjungtas, spyna rodoma atrakinta – kaip priminimas vėl jį įjungti.

Užrakinimo data saugo nuo atsitiktinių klaidų, tačiau tai nėra saugumo barjeras: ją gali pakeisti kiekvienas, kas gali atverti nustatymą `Lock Date`. Serverio ir debesijos leidimuose šią teisę suteikite tik tiems žmonėms, kuriems jos reikia. Žr. [Naudotojai ir teisės](/admin/users-and-permissions/).

::: warning Pagalvokite prieš atrakindami
Jei laikotarpio skaičiai jau pateikti mokesčių administratoriui, bankui ar akcininkams, po pakeitimo apskaita nebesutaps su tuo, kas buvo pateikta. Dažnai geriau pataisymą atlikti dabartiniame laikotarpyje ir pažymėti, kodėl.
:::
