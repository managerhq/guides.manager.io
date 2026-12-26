---
title: "Mokėjimai tiekėjams"
description: "Užregistruokite tiekėjų sąskaitų faktūrų apmokėjimą, dalinius mokėjimus, išankstinius mokėjimus ir užskaitas."
sourceHash: "f6985db32757"
---
Apmokėdami tiekėjo sąskaitą faktūrą, registruojate mokėjimą į sąskaitą `Accounts payable`. Išlaidos buvo pripažintos tada, kai įvedėte pirkimo sąskaitą faktūrą, todėl mokėjimo negalima dar kartą priskirti išlaidų sąskaitai.

## Greitasis būdas

1. Atidarykite pirkimo sąskaitą faktūrą spustelėję `View`.
2. Spustelėkite `Copy to` → `New Payment`.
3. Manager užpildo tiekėją, sąskaitą, sąskaitą faktūrą ir mokėtiną likutį. Nurodykite `Date` ir lauke `Paid from` pasirinkite sąskaitą.
4. Spustelėkite `Create`.

## Ilgasis būdas

Naujame mokėjime:

1. `Payee`: `Supplier`, ir pasirinkite tiekėją.
2. Eilutėje `Account`: `Accounts payable`. Tada pasirinkite `Supplier` ir `Invoice` arba palikite `Automatic`.
3. Įveskite sumą.

## Ką jis padaro

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Mokėtinos sumos (tiekėjas) | 550.00 | |
| Pinigų ir pinigų ekvivalentai (banko sąskaita) | | 550.00 |

## Kelios sąskaitos faktūros vienu mokėjimu

Kiekvienai sąskaitai faktūrai pridėkite po eilutę arba naudokite vieną eilutę, lauke `Invoice` palikę `Automatic`. Automatinis priskyrimas veikia taip pat kaip klientams: pinigai skiriami tiekėjo neapmokėtoms sąskaitoms faktūroms pagal apmokėjimo terminą. Taisyklę ir pavyzdį, kurį galite išbandyti, rasite vadove [Klientų apmokėjimai](/sales/getting-paid/).

Jei norite sumokėti viską, ką esate skolingi vienam tiekėjui, nurodydami kiekvieną sąskaitą faktūrą: atidarykite `Reports` → `Supplier Statements (Unpaid Invoices)`, peržiūrėkite tiekėjo ataskaitą ir spustelėkite `Copy to` → `New Payment`. Mokėjime kiekvienai neapmokėtai sąskaitai faktūrai yra po eilutę. Pašalinkite eilutes, kurių nemokate, lauke `Paid from` pasirinkite sąskaitą ir spustelėkite `Create`.

## Daliniai mokėjimai

Įveskite, kiek sumokėjote. Likusi suma lieka sąskaitos faktūros lauke `Balance due`.

## Išankstinis mokėjimas

Kai kurie tiekėjai prieš pristatydami prekes nori gauti avansą.

1. Užregistruokite mokėjimą į `Accounts payable` → tiekėjas, nenurodydami sąskaitos faktūros.
2. Tiekėjo būsena tampa `Overpaid`: jis skolingas jums prekes arba pinigus.
3. Kai gausite jo sąskaitą faktūrą ir ją įvesite, avansas jai bus pritaikytas automatiškai.

Registruodami avansą:

- Nepasirinkite `Item`, net jei avansas mokamas už atsargas. Dar niekas nenupirkta. Prekes užregistruoja pirkimo sąskaita faktūra.
- Lauką `Tax Code` palikite tuščią, nebent pagal jūsų mokesčių taisykles apmokestinamas pats avansas. Jei nesate tikri, pasiteiraukite savo buhalterio.

Taip pat tinka registruoti viešbučio užstatą, išankstinį mokėjimą komunalinių paslaugų įmonei arba nuomininko užstatą, sumokėtą nuomotojui, jei tik tiekėjas vėliau išrašys jums sąskaitą faktūrą. Avansą panaudoja tik pirkimo sąskaita faktūra. Paprastas mokėjimas į išlaidų sąskaitą jo nepanaudoja, ir avansas taip ir lieka.

## Nuolaidos už ankstyvą apmokėjimą

Tiekėjas siūlo 5% nuolaidą, jei sumokėsite per 10 dienų. Jūs ja pasinaudojate. Nuolaida yra kainos sumažinimas, ir apie ją reikia pranešti programai Manager, kitaip 5% sąskaitos faktūros liks neapmokėti.

Sąskaita faktūra 300.00 sumai plius 10% mokestis yra 330.00. Jūs sumokate 313.50. Nuolaida yra 16.50.

**Su debetiniu dokumentu.** Įveskite tiekėjui [debetinį dokumentą](/purchases/debit-notes/), lauke `Purchase Invoice` pasirinkę sąskaitą faktūrą:

- Eilutė: ta pati išlaidų sąskaita kaip ir sąskaitoje faktūroje arba atskira sąskaita, pavyzdžiui, „Gautos nuolaidos“, jei norite matyti, kiek sutaupote. `Unit price` 16.50, tas pats `Tax Code` ir pažymėta `Amounts are tax inclusive`.

Sąskaitos faktūros likutis sumažėja iki 313.50. Sumokėkite šią sumą.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Mokėtinos sumos (tiekėjas) | 16.50 | |
| Išlaidų sąskaita | | 15.00 |
| Mokėtinas mokestis | | 1.50 |

**Be debetinio dokumento.** Nuolaidą įrašykite pačiame mokėjime kaip antrą eilutę su neigiama suma:

| Eilutė | Sąskaita | Mokesčio kodas | Suma |
|---|---|---|--:|
| 1 | `Accounts payable` → tiekėjas → sąskaita faktūra | | 330.00 |
| 2 | Išlaidų sąskaita | 10% | −16.50 |

Bendra mokėjimo suma yra 313.50, sąskaita faktūra visiškai apmokėta, o apskaitos įrašai tokie patys.

Jei sąskaitos faktūros eilutėms taikyti skirtingi mokesčio tarifai, kiekvienam tarifui naudokite atskirą nuolaidos eilutę.

::: warning Ar nuolaida sumažina mokestį?
Daugelyje šalių nuolaida už ankstyvą apmokėjimą sumažina kainą, todėl sumažina ir mokestį, kurį galite atskaityti, kaip parodyta aukščiau. Kai kuriose šalyse nesumažina. Tada nuolaidos eilutėje mokesčio kodo nenurodykite. Pasitikrinkite, kokia taisyklė galioja jūsų šalyje.
:::

## Tiekėjas suteikia jums kreditą

Jei tiekėjas sumažina jūsų skolą, įveskite [debetinį dokumentą](/purchases/debit-notes/). Jei jis grąžina pinigus, užregistruokite įplauką iš tiekėjo į `Accounts payable`.

## Užskaita su kliento likučiu

Kai ta pati šalis yra ir klientas, ir tiekėjas ir jūs susitariate abu likučius užskaityti, naudokite žurnalo įrašą:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Mokėtinos sumos → tiekėjas | 300.00 | |
| Gautinos sumos → klientas | | 300.00 |

## Mokėjimų planavimas

`Reports` → `Aged Payables` rodo neapmokėtas sąskaitas faktūras pagal jų senumą. Skirtuke `Purchase Invoices` rūšiuokite pagal stulpelį `Due date` arba `Days overdue`.

## Mokėjimai, atsirandantys importavus banko išrašą

Jei mokate per internetinę bankininkystę ir importuojate išrašą, mokėjimas atsiranda be kategorijos. Priskirkite jį `Accounts payable` → tiekėjas. Tiekėjams, kuriems mokate reguliariai, tai gali atlikti [banko taisyklė](/banking/bank-rules/).
