---
title: "Kaip veikia kelios valiutos"
description: "Pagrindinės užsienio valiutų programoje Manager idėjos ir sąskaita faktūra eurais, su kuria galite eksperimentuoti."
sourceHash: "e65e509fb28f"
---
Jei visada dirbate tik viena valiuta, šį skyrių praleiskite. Jei turite banko sąskaitą kita valiuta arba klientų ar tiekėjų, kurie sąskaitas faktūras išrašo ir moka kita valiuta, skaitykite toliau.

## Trys idėjos

### 1. Viena pagrindinė valiuta

Jūsų apskaita tvarkoma viena valiuta, jūsų **pagrindine valiuta**. Visos ataskaitos sudaromos ja. Bet kuri suma kita valiuta apskaitoje perskaičiuojama į pagrindinę valiutą.

### 2. Likučiai, kurie iš tikrųjų yra užsienio valiuta

Kai kurių dalykų likutis iš tikrųjų yra kita valiuta: banko sąskaitoje eurais laikomi eurai, o klientas, kuriam sąskaitas faktūras išrašote eurais, jums skolingas eurus. Manager greta saugo **sumą užsienio valiuta** ir jos **vertę pagrindine valiuta**.

Užsienio valiuta gali būti:

- banko ir grynųjų pinigų sąskaitos
- klientai
- tiekėjai
- darbuotojai
- specialios sąskaitos

Visa kita visada yra pagrindine valiuta: jūsų pajamų ir išlaidų sąskaitos, atsargos, ilgalaikis turtas, kapitalo sąskaitos ir kitos balanso sąskaitos.

### 3. Valiutų kursai keičiasi, todėl keičiasi ir vertės

Euras, kurį jums skolingi, kiekvieną dieną vertas skirtingo dolerių skaičiaus. Todėl:

- Kai operacija įvyksta, ji perskaičiuojama **tos dienos kursu** ir jos vertė pagrindine valiuta užfiksuojama.
- Kai žiūrite ataskaitą, kiekvienas dar nepadengtas likutis užsienio valiuta rodomas **naujausiu kursu, galiojančiu ataskaitos dieną arba anksčiau**.
- Skirtumas yra **valiutos kurso pasikeitimo pelnas arba nuostolis**.

Šį perkainojimą Manager atlieka pats kiekvieną kartą, kai atidaroma ataskaita. Jums niekada nereikia jo registruoti.

## Išbandykite

Jūsų apskaita tvarkoma JAV doleriais. Klientui išrašote sąskaitą faktūrą už 1,000 eurų. Pavyzdys prasideda nuo dviejų valiutos kursų: sąskaitos faktūros išrašymo dienos ir apmokėjimo dienos. Pakeiskite juos.

Tada pavyzdžio viršuje esančiu mygtuku „+ Pridėti“ tarp jų pridėkite mėnesio pabaigos ataskaitą, o po to sąskaitą faktūrą, kuri lieka neapmokėta.

<div data-widget="currency"></div>

Ką verta išbandyti:

- Nustatykite vienodus kursus. Nėra nei pelno, nei nuostolio.
- Padidinkite apmokėjimo dienos kursą. Eurai virsta didesniu dolerių kiekiu, nei užregistravote kaip pardavimo pajamas: tai pelnas.
- Pridėję mėnesio pabaigos ataskaitą, padidinkite sausio pabaigos kursą. Skola verta daugiau dolerių: sausį atsiranda pelnas, nors niekas dar nesumokėta. Tai **nerealizuotas** pelnas.
- Dar kartą pakeiskite apmokėjimo dienos kursą. Kai klientas sumoka, pelną galutinai nulemia tai, kiek iš tikrųjų gauta. Tai **realizuotas** pelnas.
- Pridėję neapmokėtą sąskaitą faktūrą, nuimkite varnelę nuo `The customer pays in February`. Skola lieka nepadengta ir toliau perkainojama.

## Tas pats pavyzdys skaičiais

| Data | Įvykis | Kursas (1 EUR =) | Apskaitoje |
|---|---|--:|---|
| Sausio 10 d. | Sąskaita faktūra už 1,000 EUR | 1.10 USD | Gautina suma ir pardavimo pajamos: 1,100 USD |
| Sausio 31 d. | Mėnesio pabaiga | 1.12 USD | Gautina suma rodoma kaip 1,120 USD. Sausio pelnas: 20 |
| Vasario 15 d. | Klientas sumoka; jūsų bankas konvertuoja į 1,150 USD | 1.15 USD | Banko sąskaita padidėja 1,150 USD. Gautina suma padengta. Vasario pelnas: 30 |

Bendras pelnas: 50, tai yra gauti 1,150 atėmus 1,100, užregistruotus kaip pardavimo pajamos.

## Kas nulemia dokumento valiutą

Daugumoje dokumentų valiutos nesirenkate. Ją lemia tai, kam arba kokiai sąskaitai dokumentas skirtas.

| Dokumentas | Jo valiuta yra ta, kuri nustatyta |
|---|---|
| Pardavimo pasiūlymas, užsakymas, sąskaita faktūra; kreditinė sąskaita | Klientui |
| Pirkimo pasiūlymas, užsakymas, sąskaita faktūra; debetinis dokumentas | Tiekėjui |
| Įplauka, mokėjimas | Banko arba grynųjų pinigų sąskaitai |
| Algalapis | Darbuotojui |
| Žurnalo įrašas, avanso apyskaita | Ją pasirenkate formoje |

Taigi, jei norite kam nors išrašyti sąskaitą faktūrą eurais, sukurkite jį kaip klientą, kurio valiuta yra euras.

## Kur patenka pelnas ir nuostoliai

Į vieną pelno (nuostolių) ataskaitos sąskaitą: `Foreign exchange gains (losses)`. Manager ją prideda, kai sukuriate pirmąją užsienio valiutą.

## Ką jums reikia padaryti

1. Nustatykite pagrindinę valiutą ir pridėkite užsienio valiutas. Žr. [Valiutų nustatymas](/currencies/setup/).
2. Reguliariai įvedinėkite valiutų kursus: bent kiekvieno mėnesio ir metų pabaigoje.
3. Banko sąskaitoms, klientams ir tiekėjams nurodykite jų valiutą.
4. Operacijas įvedinėkite kaip įprasta. Žr. [Operacijos užsienio valiuta](/currencies/transactions/).

Kaip suprasti pelno ir nuostolių skaičius, aprašyta vadove [Valiutos kurso pelnas ir nuostoliai](/currencies/gains-and-losses/).
