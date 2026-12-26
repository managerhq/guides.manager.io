---
title: "Pasikartojančios operacijos"
description: "Nustatykite pasikartojančias pardavimo ir pirkimo sąskaitas faktūras, algalapius ir žurnalo įrašus ir kiekvieną laikotarpį sukurkite juos keliais spustelėjimais."
sourceHash: "1a0ba54e5fab"
---
Kai kurios operacijos kiekvieną mėnesį būna tos pačios: nuoma, sąskaita faktūra už nuolatines paslaugas, atlyginimas, paskolos įmoka. Pasikartojanti operacija (Manager ekrane – „Pasikartojančios transakcijos“) yra šablonas su tvarkaraščiu. Kai ateina jos terminas, Manager jums primena ir sukuria dokumentą už jus.

## Kas gali kartotis

Pardavimo pasiūlymai, pardavimų užsakymai, pardavimo sąskaitos faktūros, pirkimų užsakymai, pirkimo sąskaitos faktūros, įplaukos, mokėjimai, pervedimai tarp sąskaitų, algalapiai ir žurnalo įrašai. Kiekviena rūšis prieinama, kai įjungtas jos skirtukas.

## Kūrimas

**Iš esamo dokumento** (lengviausia): atidarykite dokumentą mygtuku `View`, spustelėkite `Copy to` ir pasirinkite `New Recurring Sales Invoice` arba atitinkamą kitos rūšies parinktį. Manager nukopijuoja turinį, o jūs pridedate tvarkaraštį.

**Nuo pradžių:** eikite į `Settings` → `Recurring Transactions`, pasirinkite rūšį ir spustelėkite mygtuką `New Recurring …`.

### Tvarkaraštis

| Laukas | Reikšmė |
|---|---|
| Kita išdavimo data | Kokia data turi būti kitame dokumente |
| `Every` | Kaip dažnai: mėnesių, savaičių arba dienų skaičius. Kasmetiniam kartojimui nurodykite 12 mėnesių |
| Mėnesio diena | Mėnesiniams tvarkaraščiams: ta pati kiekvieno mėnesio diena arba paskutinė diena |
| Pabaiga | `Until further notice` arba konkreti data |

Likusi formos dalis yra tokia pati kaip įprasto dokumento: klientas arba tiekėjas, eilutės, sumos, mokesčių kodai. Pasikartojančiose pardavimo sąskaitose faktūrose dar nurodomas mokėjimo terminas dienomis.

## Kaip jos sukuriamos

Pasikartojančios operacijos **nesukuriamos tyliai**. Manager laukia jūsų patvirtinimo, kad niekas nebūtų įrašyta į jūsų apskaitą ar išsiųsta klientui be jūsų žinios.

1. Kai ateina šablono kita data, šalia atitinkamo skirtuko atsiranda skaičius, o skirtuke rodomas pranešimas, kad yra laukiančių pasikartojančių operacijų.
2. Spustelėkite pranešimą, kad pamatytumėte laukiančių operacijų sąrašą.
3. Pažymėkite tas, kurias norite sukurti, ir spustelėkite `Batch Create`.

Kiekvienas dokumentas:

- gauna datą, numatytą tvarkaraštyje,
- gauna kitą automatinį numerį ir
- nuo tol yra įprastas dokumentas. Jį redaguojant šablonas nesikeičia.

Tada šablono kita data pasislenka vienu intervalu į priekį.

::: tip Kaip pasivyti
Jei neatidarėte Manager tris mėnesius, mėnesinis šablonas atsilieka trimis laikotarpiais. Kiekvienas `Batch Create` paspaudimas sukuria vieną laikotarpį, todėl kartokite, kol nebeliks laukiančių operacijų.
:::

## Keitimas arba sustabdymas

Eikite į `Settings` → `Recurring Transactions`, atidarykite šabloną ir jį redaguokite. Pakeitimai taikomi nuo tol kuriamiems dokumentams. Jei norite jį sustabdyti, nustatykite pabaigos datą arba ištrinkite šabloną. Jau sukurtiems dokumentams tai įtakos neturi.

Jei norite praleisti vieną laikotarpį, pavyzdžiui, kai klientas mėnesiui pristabdo prenumeratą, redaguokite šabloną ir kitą išdavimo datą perkelkite į artimiausią datą, kuriai dokumento jau reikia.

Jei norite pakeisti tik vieną dokumentą, pirmiausia jį sukurkite, o tada redaguokite patį dokumentą.

## Kai kas nors šiek tiek keičiasi

Jei suma kaskart kitokia, kaip sąskaitoje faktūroje už elektrą, pasikartojanti operacija vis tiek sutaupo darbo: sukurkite ją iš laukiančių operacijų sąrašo, o tada pataisykite sumą dokumente.

## Idėjos

| Pasikartojantis dokumentas | Kam |
|---|---|
| Pardavimo sąskaita faktūra | Nuomininkams skaičiuojama nuoma, nuolatinių paslaugų mokesčiai, prenumeratos, priežiūros sutartys |
| Pirkimo sąskaita faktūra | Nuoma, lizingas, draudimo įmokos, programinės įrangos prenumeratos |
| Mokėjimas | Paskolų įmokos, periodiniai mokėjimo nurodymai |
| Algalapis | Fiksuotą atlyginimą gaunantys darbuotojai |
| Žurnalo įrašas | Išankstinio apmokėjimo pripažinimas sąnaudomis kas mėnesį, mėnesinis sukauptų sąnaudų įrašas |
| Pervedimas tarp sąskaitų | Reguliarus pervedimas į taupomąją arba mokesčių rezervo sąskaitą |
