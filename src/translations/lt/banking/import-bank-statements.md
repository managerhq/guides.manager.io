---
title: "Banko išrašų importavimas"
description: "Atsisiųskite išrašo failą iš savo banko, importuokite jį ir paverskite eilutes kategorizuotomis įplaukomis ir mokėjimais."
sourceHash: "620e975c6a2b"
---
Užuot kiekvieną įplauką ir mokėjimą rašę ranka, galite atsisiųsti failą iš savo banko ir leisti Manager juos sukurti. Tada nurodote, kam buvo skirta kiekviena operacija.

## 1. Atsisiųskite failą iš savo banko

Savo internetinėje bankininkystėje ieškokite „eksportuoti“ arba „atsisiųsti operacijas“. Jei siūloma, pasirinkite vieną iš šių formatų:

| Formatas | Failo plėtinys | Pastabos |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Patikimas |
| QIF | `.qif` | Patikimas |
| MT940 | `.sta`, `.swi`, `.940` | Patikimas |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Patikimas |
| IIF | `.iif` | Patikimas |
| CSV | `.csv` | Veikia, jei faile yra antraščių eilutė. Žr. toliau |

PDF išrašų importuoti negalima.

### Jei naudojate CSV

CSV failas yra paprasta lentelė, o bankai ją išdėsto skirtingai. Manager reikia:

- Pirmosios eilutės su stulpelių antraštėmis.
- Datos stulpelio, kurio antraštė, pavyzdžiui, ``Date`` arba ``Transaction Date``.
- Sumos stulpelio, kurio antraštė, pavyzdžiui, ``Amount``. Arba dviejų stulpelių: ``Debit`` ir ``Credit``.
- Jei norite, dar ``Description``, ``Payee`` ir ``Reference``.

Jei jūsų banko faile antraštės kitokios, atidarykite jį skaičiuoklėje, pervadinkite antraštes ir vėl išsaugokite kaip CSV.

CSV failas nepasako, ar 03/04 yra balandžio 3 d., ar kovo 4 d. Manager tai nustato iš visų faile esančių datų. Failas, apimantis tik pirmąsias dvylika mėnesio dienų, neduoda jam jokios užuominos, todėl tokį failą importavę patikrinkite datas. CSV naudokite tik tada, kai jūsų bankas nesiūlo nė vieno kito formato.

## 2. Importuokite

1. Atidarykite skirtuką `Bank and Cash Accounts`.
2. Spustelėkite `Import bank statement`.
3. Pasirinkite banko sąskaitą ir failą. Spustelėkite `Next`.
4. Manager parodo suvestinę: likutį prieš importą ir po jo, kiek operacijų bus importuota ir kiek jų atpažinta kaip jau importuotos.
5. Spustelėkite `Import`.

Pradėti galite ir iš pačios sąskaitos: spustelėkite jos sumą stulpelyje `Cleared balance`, tada `Import bank statement`. Tuomet sąskaita jau būna parinkta.

Gauti pinigai tampa įplauka. Išleisti pinigai tampa mokėjimu. Kiekviena operacija sukuriama be sąskaitos, todėl yra **nekategorizuota**.

Kiekviena operacija turi datą, aprašymą ir nuorodą iš išrašo ir laikoma banko įvykdyta jos pačios datos dieną. Kas mokėjo arba kam sumokėta, paliekama tuščia, nes išrašas nepasako, ar vardas yra klientas, tiekėjas, ar nė vienas iš jų. Lauką `Paid by` arba `Payee` užpildykite banko taisykle arba redaguodami operaciją.

### Persidengiantys išrašai nekelia pavojaus

Jei failo eilutės data ir suma sutampa su toje banko sąskaitoje jau esančios įvykdytos operacijos data ir suma, Manager laiko ją jau importuota ir praleidžia. Todėl kiekvieną savaitę galite atsisiųsti „paskutines 30 dienų“ ir nesukurti dublikatų.

Retais atvejais ta pati patikra gali praleisti eilutę, kuri nėra dublikatas. Jei tą pačią dieną buvo įvykdytos dvi skirtingos tos pačios sumos operacijos ir vieną iš jų jau buvote įvedę ranka, Manager negali atskirti, kuri iš dviejų yra kuri failo eilutė. Prieš spustelėdami `Import` patikrinkite, kiek operacijų atpažinta kaip jau importuotos, o po importo palyginkite `Cleared balance` su išrašu.

### Užrakinimo data

Eilutės, kurių data yra [užrakinimo data](/accountants/lock-date/) arba ankstesnė, praleidžiamos.

## 3. Kategorizuokite

Po importo skirtuko `Bank and Cash Accounts` stulpeliuose `Uncategorized Receipts` ir `Uncategorized Payments` rodomas operacijų skaičius. Kol jų nesutvarkysite, jų sumos lieka sąskaitoje `Suspense`.

Spustelėkite skaičių. Manager parodo tos sąskaitos nekategorizuotas operacijas.

Kiekvienai eilutei yra trys galimybės:

| Situacija | Ką daryti |
|---|---|
| Tinka banko taisyklė | Manager parodo taisyklės siūlomą sąskaitą. Pažymėkite eilutę |
| Netinka jokia taisyklė, o tokios operacijos kartosis | Iš eilutės sukurkite taisyklę. Į ją iš karto įrašomas eilutės aprašymas. Žr. [Banko taisyklės](/banking/bank-rules/) |
| Vienkartinė operacija | Atidarykite operaciją mygtuku `Edit` ir pasirinkite sąskaitą |

Pažymėję eilutes, kurių pasiūlymai teisingi, spustelėkite `Batch Update`. Manager pritaiko siūlomas sąskaitas visoms joms vienu kartu.

Pakartokite tą patį su mokėjimais.

## 4. Sutvarkykite ypatingas eilutes

Kai kurios eilutės nėra paprastos pajamos ar išlaidos.

| Eilutė išraše | Kaip ją kategorizuoti |
|---|---|
| Klientas apmoka sąskaitą faktūrą | `Accounts receivable` → klientas. Sąskaitos faktūros parinkimą palikite automatinį arba ją pasirinkite patys |
| Jūs apmokate tiekėjo sąskaitą faktūrą | `Accounts payable` → tiekėjas |
| Pervedimas į kitą jūsų sąskaitą arba iš jos | `Inter Account Transfers`. Žr. [Pervedimai tarp sąskaitų](/banking/transfers/) |
| Išmokėtas darbo užmokestis | `Employee clearing account` → darbuotojas |
| Savininko išėmimai arba įnašai | `Capital Accounts` → savininkas |
| Viena įmoka, dengianti kelias sąskaitas faktūras | Redaguokite įplauką ir kiekvienai sąskaitai faktūrai pridėkite po eilutę |

::: warning Neužregistruokite du kartus
Jei kliento mokėjimui jau įvedėte įplauką ranka, o paskui tas pats mokėjimas atkeliauja su importu kita data, turėsite jį du kartus. Konkrečioje sąskaitoje arba veskite mokėjimus ranka, arba pasikliaukite importu. Jei darote ir viena, ir kita, pasirūpinkite, kad ranka įvestos operacijos įvykdymo banke data ir suma sutaptų su išrašu, kad Manager atpažintų eilutę kaip jau importuotą.
:::

::: tip Importas taupo rašymą, bet ne tikrinimą
Peržiūrėkite, kas buvo importuota ir kaip kategorizuota. Taisyklė gali tikti operacijai, apie kurią ją rašydami negalvojote.
:::

## 5. Patikrinkite likutį

Baigę kategorizuoti, palyginkite sąskaitos `Cleared balance` su galutiniu likučiu savo banko išraše. Jie turi būti lygūs. Tada tai oficialiai užfiksuokite atlikdami [banko sąskaitos suderinimą](/banking/reconciliation/).

## Importo atšaukimas

Jei importavote ne tą failą arba ne į tą sąskaitą, atidarykite `History` įmonės lango viršuje dešinėje ir atšaukite importą ten. Arba skirtukuose `Receipts` ir `Payments` mygtuku `Batch Delete` pašalinkite importo sukurtas operacijas.
