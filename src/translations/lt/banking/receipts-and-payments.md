---
title: "Įplaukos ir mokėjimai"
description: "Registruokite gaunamus ir išleidžiamus pinigus. Visi formų laukai ir išnagrinėti dažniausi atvejai."
sourceHash: "1afc8d0c0824"
---
**Įplauka** registruoja pinigus, patenkančius į banko arba grynųjų pinigų sąskaitą. **Mokėjimas** registruoja pinigus, išeinančius iš jos. Šiais dviem dokumentais užregistruojama didžioji dalis to, ką apskaito maža įmonė.

Abi formos yra viena kitos veidrodinis atspindys, todėl šiame vadove aprašoma įplauka ir pažymima, kuo skiriasi mokėjimas.

## Įplaukos registravimas

Atidarykite skirtuką `Receipts` ir spustelėkite `New Receipt`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Diena, kurią gauti pinigai |
| `Reference` | Neprivaloma: įplaukos numeris arba nuoroda iš banko išrašo |
| `Paid by` | Kas mokėjo: `Customer`, `Supplier` arba `Other`. Pasirinkę `Other` galite įrašyti bet kokį vardą |
| `Received in` | Banko arba grynųjų pinigų sąskaita, į kurią pateko pinigai |
| `Cleared` | Tik sąskaitoms, kuriose gali būti laukiančių operacijų. Žr. [Banko ir grynųjų pinigų sąskaitos](/banking/bank-accounts/) |
| `Description` | Neprivalomas visos įplaukos apibūdinimas |

Toliau eina eilutės. Kiekviena eilutė nurodo, už ką gauta atitinkama pinigų dalis.

| Stulpelis | Ką įvesti |
|---|---|
| `Item` | Neprivaloma. Atsargų arba ne atsargų prekė. Užpildo likusią eilutės dalį |
| `Account` | Už ką gauti pinigai |
| `Description` | Neprivalomos smulkesnės detalės |
| `Qty`, `Unit price` | Rodomi, jei įjungiate šiuos stulpelius. Kitu atveju yra tik vienas laukas `Amount` |
| `Tax Code` | Rodomas, kai turite mokesčių kodų |
| `Project`, `Division` | Rodomi, jei juos naudojate ir sąskaita juos leidžia |

Spustelėkite `Add line`, jei vieną įplauką norite išskaidyti kelioms sąskaitoms. Baigę spustelėkite `Create`.

**Mokėjime** vietoj `Paid by` yra `Payee`, o vietoj `Received in` yra `Paid from`. Visa kita yra taip pat.

## Sąskaitos pasirinkimas

Sąskaita atsako į klausimą „už ką buvo šie pinigai?“.

| Situacija | Kurią sąskaitą pasirinkti |
|---|---|
| Pardavimas už grynuosius | Jūsų pardavimo pajamų sąskaita, arba pasirinkite atsargų prekę |
| Klientas apmoka sąskaitą faktūrą | `Accounts receivable`, tada klientas, tada sąskaita faktūra |
| Apmokate tiekėjo sąskaitą faktūrą | `Accounts payable`, tada tiekėjas, tada sąskaita faktūra |
| Apmokate sąskaitą faktūrą, kurios niekada neįvedėte kaip pirkimo sąskaitos faktūros | Išlaidų sąskaita: nuoma, elektra, degalai |
| Savininkas įneša arba pasiima pinigų | `Capital Accounts`, tada savininkas |
| Išmokate darbuotojui darbo užmokestį | `Employee clearing account`, tada darbuotojas |
| Perkate įrangą | `Fixed assets, at cost`, tada turto vienetas |
| Mokate mokesčius valstybei | `Tax payable` |
| Gauta arba grąžinta paskola | Paskolos sąskaita |
| Gautos banko palūkanos, sumokėti banko mokesčiai | Pajamų sąskaita, išlaidų sąskaita |

Jei nesate tikri, ar tai apskritai pajamos arba išlaidos, perskaitykite [Kas nėra nei pajamos, nei išlaidos](/concepts/not-income-not-expense/).

Jei lauką `Account` paliksite tuščią, suma pateks į sąskaitą `Suspense`, kol grįšite ir pasirinksite sąskaitą.

## Mokesčiai įplaukose ir mokėjimuose

Įplaukų ir mokėjimų sumos laikomos sumomis **su** mokesčiu, nebent nurodote kitaip. Jei gavote 110, o mokesčio kodas yra 10%, įveskite 110, ir Manager apskaičiuos, kad 100 yra pajamos, o 10 yra mokestis.

Pažymėkite `Amounts are tax exclusive`, jei įvedamos sumos yra be mokesčio.

Sąskaitose faktūrose yra priešingai: ten sumos yra be mokesčio, nebent pažymite `Amounts are tax inclusive`. Žr. [Mokestis operacijose](/tax/tax-on-transactions/).

## Parinktys po eilutėmis

| Parinktis | Ką ji daro |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Prideda šiuos stulpelius prie eilučių |
| `Amounts are tax exclusive` | Mokestis pridedamas prie sumų |
| `Fixed total` | Įvedate bendrą sumą, kuri iš tikrųjų pajudėjo banke. Jei eilučių suma kitokia, skirtumas patenka į sąskaitą `Suspense`. Praverčia, kai žinote bendrą sumą, bet dar nesate jos išskaidę |
| `Custom title` | Pakeičia spausdinamo dokumento antraštę |
| `Footers` | Prideda tekstą spausdinamo dokumento apačioje |

## Išnagrinėti pavyzdžiai

### Pardavimas už grynuosius

Klientas nusiperka prekių už 55.00 su 10% mokesčiu ir sumoka grynaisiais.

- `Received in`: Parduotuvės kasa. `Paid by`: `Other`.
- Eilutė: `Account` Pardavimai, `Tax Code` 10%, suma 55.00.

Manager užregistruoja 50.00 pardavimo pajamų ir 5.00 mokėtino mokesčio.

Pardavimas už grynuosius nebūtinai apmokamas banknotais ir monetomis. Tai bet koks pardavimas, kai klientas sumoka iš karto, todėl sąskaitos faktūros nereikia. Parduotuvė, kurioje daug smulkių pardavimų, gali įvesti vieną įplauką visos dienos pajamoms, o ne po vieną kiekvienam pardavimui.

::: note Ko pardavimas už grynuosius neapima
Įplauka, kuri iš karto priskiriama pajamų sąskaitai arba prekei, niekada nepaliečia sąskaitos `Accounts receivable`. Todėl ji nepanaudoja kliento permokos, kurią jis pas jus turi, ir nerodoma kliento ataskaitoje, net jei lauke `Paid by` pasirenkate klientą. Jei jums reikia vieno arba kito, išrašykite pardavimo sąskaitą faktūrą ir užregistruokite įplauką jai. Tas pats galioja perkant iš tiekėjo paprastu mokėjimu.
:::

### Klientas apmoka sąskaitą faktūrą

Greitasis būdas: atidarykite sąskaitą faktūrą, spustelėkite `Copy to` → `New Receipt`, pasirinkite banko sąskaitą, spustelėkite `Create`. Žr. [Klientų apmokėjimai](/sales/getting-paid/).

### Vienas mokėjimas už kelis dalykus

Sumokate 1,340 ūkinių prekių parduotuvei: 900 už medžiagas užsakymui, 240 už įrankius ir 200 už valymo priemones.

- Trys eilutės, kiekviena su savo sąskaita ir suma.

Banko išraše matyti vienas 1,340 nurašymas, tas pats ir programoje Manager, o jūsų išlaidos išskaidytos teisingai.

### Tiekėjo grąžinti pinigai

- `Paid by`: `Supplier`, pasirinkite tiekėją.
- Eilutė: ta pati išlaidų sąskaita, kuriai buvo priskirtas pradinis pirkimas. Grąžinta suma sumažina šias išlaidas.

Jei pradinis pirkimas buvo pirkimo sąskaita faktūra su debetiniu dokumentu, vietoj to naudokite `Accounts payable` ir tiekėją. Žr. [Debetiniai dokumentai](/purchases/debit-notes/).

### Neįvykdytas mokėjimas

Kliento čekis grąžinamas neapmokėtas arba bankas atsiima įmoką. Žr. [Neapmokėti čekiai ir atšaukti mokėjimai](/banking/bounced-payments/).

## Sąrašai

Sąrašuose `Receipts` ir `Payments` rodoma data, kada operaciją įvykdė bankas, nuoroda, kas mokėjo arba kam sumokėta, banko sąskaita, aprašymas, naudotos sąskaitos ir suma. Mygtuku `Search` raskite operaciją pagal sumą, vardą arba nuorodą.

Pervedimų tarp sąskaitų šiuose sąrašuose nėra. Jie turi savo skirtuką. Visos trys operacijų rūšys rodomos kartu, kai skirtuke `Bank and Cash Accounts` spustelite sąskaitos likutį.

## Daugelio eilučių perkėlimas į kitą sąskaitą

`Find & recode`, esantis skirtukų `Receipts` ir `Payments` apačioje, pakeičia sąskaitą arba mokesčio kodą daugelyje eilučių vienu kartu.

1. Spustelėkite `Find & recode`. Manager parodo įplaukų eilutes (arba mokėjimų eilutes), kiekvieną atskiroje sąrašo eilutėje, todėl vieną išskaidytos operacijos eilutę galima pakeisti neliečiant kitų.
2. Rašykite paieškos laukelyje, kad susiaurintumėte sąrašą. Ieškoma pagal datą, banko sąskaitą, aprašymą, sąskaitą ir mokesčio kodą.
3. Pažymėkite eilutes, kurias reikia pakeisti.
4. Apačioje pasirinkite naują `Account`, naują mokesčio kodą arba abu. Tai, ką paliekate tuščią, lieka nepakeista.
5. Spustelėkite `Bulk Update`.

Eilutės su preke arba paslauga nerodomos, nes jų sąskaitą lemia pati prekė arba paslauga.

::: example Vienos pajamų sąskaitos skaidymas į tris
Maitinimo paslaugų teikėja visus pardavimus registravo vienoje sąskaitoje „Pardavimai“. Dabar ji nori atskirai matyti vestuves ir privačius renginius. Ji pervadina „Pardavimai“ į „Maitinimas įmonėms“, prideda dvi pajamų sąskaitas, per `Find & recode` suranda vestuvių įplaukas, jas pažymi ir perkelia į „Vestuvės“. Tada tą patį padaro su privačiais renginiais.
:::

Tai taip pat greitas būdas ištaisyti padėtį, kai [banko taisyklė](/banking/bank-rules/) importuotas eilutes nukreipė į ne tą sąskaitą arba kai jūsų buhalteris metų pabaigoje nusprendžia, kad visa mokėjimų grupė turi būti kitoje išlaidų sąskaitoje.

## Įplaukos ir mokėjimai, kurių nereikia rašyti ranka

- **Importuoti banko išrašai** sukuria įplaukas ir mokėjimus už jus. Žr. [Banko išrašų importavimas](/banking/import-bank-statements/).
- **Pasikartojančias** įplaukas ir mokėjimus, pavyzdžiui, nuomą, galima nustatyti vieną kartą. Žr. [Pasikartojančios operacijos](/customize/recurring-transactions/).
- **Kopijuoti į** sąskaitoje faktūroje užpildo jai skirtą įplauką arba mokėjimą.
