---
title: "Išskaičiuojamasis mokestis"
description: "Kai klientai privalo išskaičiuoti dalį jums mokėtinos sumos ir sumokėti ją valstybei arba kai jūs privalote tą patį daryti su tiekėjais."
sourceHash: "342a3184fd9f"
---
Kai kuriose šalyse sąskaitos faktūros mokėtojas privalo išskaičiuoti tam tikrą procentą ir tiekėjo vardu sumokėti jį mokesčių administratoriui. Tiekėjas gauna mažiau pinigų ir pažymą, pagal kurią šį mokestį gali įskaityti.

Tai nėra pardavimo mokestis, PVM ar GST, kurie tvarkomi [mokesčių kodais](/tax/tax-codes/). Jei jūsų šalyje išskaičiuojamojo mokesčio (mokesčio prie pajamų šaltinio) nėra, šį puslapį praleiskite.

Tai taip pat nėra mokestis, išskaičiuojamas iš darbuotojų atlyginimo: šis yra atskaitymas [algalapyje](/payroll/payslips/).

Manager tvarko abi kryptis.

| Kryptis | Kas išskaičiuoja | Nustatymas |
|---|---|---|
| Gautinas | Jūsų klientai išskaičiuoja iš to, ką jums moka | `Withholding tax receivable` |
| Mokėtinas | Jūs išskaičiuojate iš to, ką mokate tiekėjams | `Withholding tax payable` |

## Įjungimas

Eikite į `Settings` → `Withholding tax` ir pažymėkite vieną arba abu. Kiekvienas prideda savo balanso sąskaitą ir žymimąjį langelį `Withholding tax` sąskaitose faktūrose.

Išskaičiuojamasis mokestis registruojamas tik sąskaitose. Įplauka arba mokėjimas tokio žymimojo langelio neturi, todėl pardavimą, kuriam taikomas išskaičiavimas, reikia įvesti kaip pardavimo sąskaitą faktūrą, net jei jis apmokamas iš karto.

## Kai klientai išskaičiuoja iš jūsų

### Sąskaitoje faktūroje

Pardavimo sąskaitoje faktūroje pažymėkite `Withholding tax` ir lauke `Rate` įveskite tarifą procentais arba lauke `Amount` įveskite sumą.

Tarifas lauke `Rate` taikomas visai sąskaitos faktūros sumai, įskaitant joje esantį pardavimo mokestį, PVM arba GST. Jei jūsų taisyklė kitokia, pavyzdžiui, procentas nuo sumos be mokesčio arba skirtingi tarifai skirtingoms eilutėms, apskaičiuokite sumą patys ir įveskite ją lauke `Amount`.

Bendra sąskaitos faktūros suma nesikeičia. Išskaičiuota dalis atimama iš kliento skolos jums ir perkeliama į atskirą likutį, taip pat vedamą pagal klientus: `Withholding tax receivable`.

::: example
Sąskaita faktūra už 1,000. Klientas privalo išskaičiuoti 10%.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Gautinos sumos (klientas) | 900.00 | |
| Gautinas išskaičiuojamasis mokestis (klientas) | 100.00 | |
| Pardavimai | | 1,000.00 |

Klientas jums sumoka 900, ir sąskaita faktūra yra visiškai apmokėta.
:::

Skirtuke `Customers` yra stulpelis `Withholding tax receivable`, rodantis, kiek kiekvienas klientas išskaičiavo ir dar nepatvirtino pažyma.

[Kreditinė sąskaita](/sales/credit-notes/) turi tokį patį žymimąjį langelį `Withholding tax`. Naudokite jį, kai kredituojate sąskaitą faktūrą, iš kurios buvo išskaičiuotas mokestis, kad sumažėtų ir išskaičiuota suma.

### Kai gaunate pažymą

Klientas duoda jums pažymą, įrodančią, kad jis sumokėjo tuos 100 mokesčių administratoriui.

Greičiausia tai padaryti iš skirtuko `Customers`: stulpelyje `Withholding tax receivable` spustelėkite kliento sumą, tada `New Receipt`. Klientas jau įrašytas. Užpildykite laukus `Date`, `Amount` ir `Description`, pastarajame įrašykite, pavyzdžiui, pažymos numerį.

Arba mygtuku `Customize` įjunkite skirtuką `Withholding Tax Receipts` ir spustelėkite `New Withholding Tax Receipt`. Skirtuke rodomos visos jūsų užregistruotos pažymos.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Išskaičiuojamasis mokestis | 100.00 | |
| Gautinas išskaičiuojamasis mokestis (klientas) | | 100.00 |

`Withholding tax` yra turtas: jūsų vardu jau sumokėtas mokestis, kurį galite įskaityti į savo mokėtiną mokestį. Sąskaita atsiranda, kai užregistruojate pirmą išskaičiuojamojo mokesčio pažymą.

### Kai įskaitote mokestį mokesčių deklaracijoje

Mokestis įskaitomas mokesčių deklaracijoje, o ne programoje Manager. Po to įskaitytą sumą nurašykite [žurnalo įrašu](/accountants/journal-entries/), kuriuo kredituojama sąskaita `Withholding tax`. Ką debetuoti, priklauso nuo to, kieno mokestis juo buvo sumokėtas:

| Mokestis yra | Debetas |
|---|---|
| Įmonės mokestis, pavyzdžiui, pelno mokestis | Mokesčio išlaidų arba mokestinio įsipareigojimo sąskaita, kurią jis sumažina |
| Savininko gyventojų pajamų mokestis, kaip individualios įmonės arba ūkinės bendrijos atveju | Savininko kapitalo sąskaita, kaip savininko išėmimas |

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Pelno mokesčio išlaidos | 100.00 | |
| Išskaičiuojamasis mokestis | | 100.00 |

Kuris variantas tinka jums, pasakys jūsų buhalteris.

## Kai jūs išskaičiuojate iš tiekėjų

### Pirkimo sąskaitoje faktūroje

Įveskite pirkimo sąskaitą faktūrą visa jos verte, su įprastomis sąskaitomis ir mokesčių kodais. Tada pažymėkite `Withholding tax` ir įveskite tarifą arba sumą. Išskaičiavimas nėra jūsų išlaidos: išlaidos lieka visos sumos, o sumažėja tik jūsų skola tiekėjui.

::: example
Tiekėjo sąskaita faktūra už 2,000. Privalote išskaičiuoti 5%.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Konsultacijų išlaidos | 2,000.00 | |
| Mokėtinos sumos (tiekėjas) | | 1,900.00 |
| Mokėtina priešlaikinė mokesčio suma (tiekėjas) | | 100.00 |

Tiekėjui sumokate 1,900.
:::

Skirtuke `Suppliers` yra stulpelis `Withholding tax payable`.

### Sumokėjimas mokesčių administratoriui

Skirtuko `Suppliers` stulpelyje `Withholding tax payable` spustelėkite tiekėjo sumą, tada `New Payment`. Atidaromas mokėjimas, kuriame jau užpildyta eilutė: sąskaita `Withholding tax payable`, tiekėjas ir mokėtina suma. Pasirinkite banko sąskaitą ir išsaugokite.

Taip pat galite pradėti nuo skirtuko `Payments`: eilutėje pasirinkite sąskaitą `Withholding tax payable`, tada tiekėją.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Mokėtina priešlaikinė mokesčio suma (tiekėjas) | 100.00 | |
| Pinigų ir pinigų ekvivalentai | | 100.00 |

Tai nekeičia jūsų skolos tiekėjui. Likusius 1,900 sumokėkite jam kaip įprasta.

Jei privalote tiekėjams išduoti pažymą arba išvardyti juos deklaracijoje, ekrane, kuris atsidaro spustelėjus sumą stulpelyje `Withholding tax payable`, rodoma kiekviena to tiekėjo išskaičiuota ir sumokėta suma.

## Ką reikia pasitikslinti savo šalyje

Tarifai, kokiems mokėjimams taikomas išskaičiavimas, ar procentas skaičiuojamas nuo sumos be pardavimo mokesčio, ar su juo, ir kaip atrodo pažymos – visa tai priklauso nuo jūsų šalies. Pasiteiraukite savo buhalterio arba mokesčių administratoriaus, o kai skaičiavimas nėra paprastas sąskaitos faktūros procentas, vietoj lauko `Rate` pildykite lauką `Amount`.
