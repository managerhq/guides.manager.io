---
title: "Klientų apmokėjimai"
description: "Užregistruokite kliento mokėjimą pagal sąskaitą faktūrą. Daliniai mokėjimai, vienas mokėjimas už kelias sąskaitas faktūras, avansai ir kaip Manager pats priskiria mokėjimus."
sourceHash: "1d26f8855b38"
---
Kai klientas apmoka sąskaitą faktūrą, užregistruojate įplauką. Įplauka registruojama į sąskaitą `Accounts receivable`, o ne į pardavimų sąskaitą: pardavimas jau buvo įskaičiuotas, kai išrašėte sąskaitą faktūrą. Užregistravus jį kaip pardavimą dar kartą, jis būtų įskaičiuotas dukart.

## Greitasis būdas

1. Atidarykite sąskaitą faktūrą spustelėję `View`.
2. Spustelėkite `Copy to` → `New Receipt`.
3. Manager užpildo klientą, sąskaitą, sąskaitą faktūrą ir mokėtiną likutį. Nustatykite `Date`, lauke `Received in` pasirinkite sąskaitą ir, jei tai dalinis mokėjimas, pakeiskite sumą.
4. Spustelėkite `Create`.

## Ilgasis būdas

Naujoje įplaukoje:

1. `Paid by`: `Customer`, tada pasirinkite klientą.
2. Eilutėje `Account`: `Accounts receivable`.
3. Atsiranda dar du laukai. `Customer`: pasirinkite klientą. `Invoice`: pasirinkite sąskaitą faktūrą arba palikite reikšmę `Automatic`.
4. Įveskite sumą.

## Kaip tai veikia jūsų apskaitą

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Pinigų ir pinigų ekvivalentai (banko sąskaita) | 1,100.00 | |
| Gautinos sumos (klientas) | | 1,100.00 |

Pelnui tai įtakos neturi.

## Daliniai mokėjimai

Įveskite iš tikrųjų gautą sumą. Sąskaitos faktūros būsena lieka `Coming due` arba `Overdue`, o `Balance due` sumažėja. Kitą mokėjimą užregistruokite taip pat.

## Vienas mokėjimas už kelias sąskaitas faktūras

Galite rinktis:

- kiekvienai sąskaitai faktūrai pridėkite po eilutę ir kiekvienoje nurodykite `Accounts receivable`, klientą, sąskaitą faktūrą ir jai tenkančią sumą; arba
- naudokite vieną eilutę, lauke `Invoice` palikite `Automatic` ir leiskite programai Manager paskirstyti pinigus.

Ataskaitoje `Customer Statements (Unpaid Invoices)` komanda `Copy to` → `New Receipt` sukuria įplauką su atskira eilute kiekvienai neapmokėtai sąskaitai faktūrai.

## Automatinis priskyrimas

Kai pinigai įskaitomi klientui nenurodant sąskaitos faktūros, Manager juos priskiria už jus:

1. Programa ima kliento neapmokėtas sąskaitas faktūras pagal **apmokėjimo terminą**, pradėdama nuo anksčiausio. Sąskaitos faktūros, kurių terminas ta pati diena, imamos pagal numerį.
2. Ji padengia pirmąją, o likutį perkelia kitai.
3. Tai, kas lieka apmokėjus visas sąskaitas faktūras, lieka kliento sąskaitoje kaip permoka ir panaudojama kitai jo sąskaitai faktūrai.

Jei eilutėje nurodote sąskaitą faktūrą, tai sumai ši tvarka netaikoma.

Išbandykite. Toliau pateiktas klientas turi tris neapmokėtas sąskaitas faktūras. Įveskite gautą sumą ir pažiūrėkite, kur ji nukeliauja. Tada viršuje esančiu mygtuku „+ Pridėti“ įplaukos eilutėje nurodykite sąskaitą faktūrą.

<div data-widget="allocation"></div>

Toks pat priskyrimas taikomas kreditinėms sąskaitoms, kuriose sąskaita faktūra nepasirinkta, o pirkimų pusėje jūsų mokėjimams tiekėjams.

::: tip Kada nurodyti sąskaitą faktūrą
Palikite automatinį priskyrimą, kai klientas tiesiog moka tai, ką skolingas, pradedant nuo seniausios skolos. Sąskaitą faktūrą nurodykite, kai klientas pasako, kurią apmoka, ypač jei jis ginčija senesnę.
:::

## Avansai ir išankstiniai mokėjimai

Klientas sumoka anksčiau, nei išrašėte sąskaitą faktūrą.

1. Užregistruokite įplauką į `Accounts receivable` → klientas. Sąskaitos faktūros, kurią galėtumėte pasirinkti, nėra.
2. Kliento `Status` tampa `Overpaid`, o jo likutis neigiamas: esate jam skolingi prekes arba pinigus.
3. Kai išrašote sąskaitą faktūrą, avansas jai pritaikomas automatiškai.

Iki tol šie pinigai nėra pajamos. Jie yra jūsų banko sąskaitoje, bet už juos esate skolingi klientui.

Į ką atkreipti dėmesį:

- **Avanso eilutėje nesirinkite lauko `Item`**, net jei avansas mokamas už prekes. Pasirinkus prekę būtų užregistruotas pardavimas. Pardavimą vėliau užregistruos sąskaita faktūra.
- **Mokestis.** Avansui paprastai nenurodomas `Tax Code`, nes dar niekas nepatiekta. Kai kurios mokesčių administravimo institucijos avansus apmokestina juos gavus. Pasitikrinkite, kokia taisyklė galioja jūsų šalyje.
- **Avansą sumoka kas nors kitas.** Lauke `Paid by` nustatykite `Other` ir įrašykite mokėtojo vardą. Tada eilutėje `Accounts receivable` galėsite pasirinkti bet kurį klientą.
- **Avansą panaudoja tik sąskaita faktūra.** Jei vėliau pardavimą užregistruosite kaip paprastą įplauką į pajamų sąskaitą, avansas liks kliento sąskaitoje nepaliestas. Išrašykite už pardavimą sąskaitą faktūrą ir užregistruokite jai įplauką tai daliai, kurios avansas nepadengė.
- **Klientas turi senesnių neapmokėtų sąskaitų faktūrų.** Taip užregistruotas avansas pirmiausia pritaikomas joms, pradedant nuo anksčiausio apmokėjimo termino, o tai gali neatitikti jūsų susitarimo. Kad taip nenutiktų, avanso neregistruokite į `Accounts receivable`, kaip aprašyta toliau.

### Avanso laikymas atskirai

Jei avanso neturi „praryti“ kitos sąskaitos faktūros arba norite, kad avansai balanse būtų rodomi atskira suma, laikykite jį [specialioje sąskaitoje](/assets/special-accounts/).

1. Sukurkite kliento avansui specialią sąskaitą, priskirtą įsipareigojimų suminei sąskaitai, pavyzdžiui, „Gauti klientų avansai“.
2. Įplauką registruokite į šią specialią sąskaitą, o ne į `Accounts receivable`. Kliento sąskaitos faktūros lieka neapmokėtos, o speciali sąskaita rodo, kiek laikote.
3. Išrašydami sąskaitą faktūrą už darbą, pridėkite joje eilutę su ta pačia specialia sąskaita ir avansu kaip neigiama suma. Sąskaitos faktūros bendra suma yra tai, ką klientas dar turi sumokėti, o speciali sąskaita vėl tampa lygi nuliui.

::: example
Klientas, turintis dvi neapmokėtas sąskaitas faktūras, sumoka 5,000 avansą už naują užsakymą. Jei avansas būtų užregistruotas į `Accounts receivable`, šie 5,000 padengtų dvi senas sąskaitas faktūras. Užregistravus į specialią sąskaitą, senos sąskaitos faktūros lieka mokėtinos. Vėliau už užsakymą išrašoma 12,000 sąskaita faktūra su antra eilute −5,000 į specialią sąskaitą, todėl sąskaitoje faktūroje prašoma sumokėti 7,000.
:::

Tai nėra privaloma. Daugumai įmonių pakanka pirmiau aprašyto paprasto būdo.

## Permokos

Jei klientas sumoka daugiau, nei yra skolingas, užregistruokite tiek, kiek gavote. Perviršis lieka jo sąskaitoje kaip permoka. Palikite ją kitai sąskaitai faktūrai arba [grąžinkite](/sales/credit-notes/).

## Kai priskyrimas nustebina

### Nauja sąskaita faktūra jau iš dalies apmokėta

Sukuriate sąskaitą faktūrą, o jos `Balance due` iš karto mažesnis už bendrą sumą. Klientas savo sąskaitoje turėjo permoką, ir Manager ją panaudojo. Paprastai tai teisinga: neturėtumėte prašyti kliento pinigų, kuriuos jau turite.

Jei permokos nesitikėjote, išsiaiškinkite, iš kur ji atsirado:

1. Spustelėkite sąskaitos faktūros `Balance due`. Sąraše matyti, kuri įplauka arba kreditinė sąskaita buvo pritaikyta.
2. Norėdami pamatyti visą vaizdą, skirtuke `Customers` spustelėkite kliento `Accounts receivable` sumą arba sukurkite jam ataskaitą `Customer Statements (Transactions)`.

Dažniausios priežastys:

| Priežastis | Kaip ištaisyti |
|---|---|
| Klientas iš tikrųjų permokėjo arba sumokėjo iš anksto | Nieko daryti nereikia. Viskas teisinga |
| Įplauka užregistruota ne tam klientui | Redaguokite įplauką ir pasirinkite reikiamą klientą |
| Vienai sąskaitai faktūrai skirtoje įplaukoje ar kreditinėje sąskaitoje palikta `Automatic`, o ta sąskaita faktūra nebuvo seniausia | Redaguokite dokumentą ir pasirinkite sąskaitą faktūrą |

### Sąskaitos faktūros būsena `Overpaid`

Sąskaitai faktūrai pritaikyta daugiau nei jos bendra suma, todėl jos `Balance due` yra neigiamas. Spustelėkite `Balance due`, kad pamatytumėte viską, kas jai pritaikyta, tada redaguokite klaidingą operaciją.

| Priežastis | Kaip ištaisyti |
|---|---|
| Klientas sumokėjo daugiau nei sąskaitos faktūros suma | Redaguokite įplauką ir padalykite ją į dvi eilutes: sąskaitos faktūros sumą su pasirinkta sąskaita faktūra ir likutį, kurio lauke `Invoice` palikta `Automatic`. Likutis priskiriamas kitoms neapmokėtoms kliento sąskaitoms faktūroms arba lieka kaip permoka |
| Įplaukoje nurodyta ne ta sąskaita faktūra | Redaguokite įplauką ir pasirinkite reikiamą |
| Kreditinėje sąskaitoje nurodyta sąskaita faktūra, kuri jau buvo apmokėta | Kliento likutis teisingas. Kad kreditas galėtų pereiti kitoms sąskaitoms faktūroms, redaguokite kreditinę sąskaitą ir išvalykite lauką `Sales Invoice` |
| Vienoje įplaukoje nurodėte vieną sąskaitą faktūrą, o klientas turėjo omenyje kitą | Žr. pavyzdį |

::: example Nurodyta ne ta sąskaita faktūra
Klientas turi dvi neapmokėtas sąskaitas faktūras: senesnę 5,000 sumai ir naujesnę 150 sumai.

1. Jis sumoka 150, nepasakęs už ką. Užregistruojate šią sumą senesnei sąskaitai faktūrai, ir dabar pagal ją lieka mokėti 4,850.
2. Jis sumoka 5,000 ir pasako, kad tai už senesnę sąskaitą faktūrą. Taip ir užregistruojate.

Dabar senesnės sąskaitos faktūros būsena yra `Overpaid` su 150 permoka, o pagal naujesnę vis dar lieka mokėti 150, nors klientas nieko neskolingas. Klaida buvo pirmoji įplauka. Redaguokite ją ir išvalykite lauką `Invoice`. Manager perkelia 150 sąskaitai faktūrai, kuriai jų dar reikia, ir abiejų būsena tampa `Paid in full`.
:::

Sąskaitos faktūros būsena `Overpaid` nereiškia, kad bendra kliento suma neteisinga. Kliento `Accounts receivable` abiem atvejais yra toks pat. Tai reiškia, kad pinigai priskirti ne tam dokumentui. Sutvarkykite tokius atvejus prieš siųsdami ataskaitas klientams.

## Apmokėjimas ne pinigais

| Situacija | Kaip užregistruoti |
|---|---|
| Klientas grąžino prekes arba susitarėte dėl sumažinimo | [Kreditinė sąskaita](/sales/credit-notes/) |
| Klientas iš mokėjimo išskaičiavo mokestį | [Išskaičiuojamasis mokestis](/tax/withholding-tax/) |
| Tai pačiai šaliai esate skolingi kaip tiekėjui ir susitariate skolas užskaityti | Žurnalo įrašas: debetas `Accounts payable` → tiekėjas, kreditas `Accounts receivable` → klientas |
| Skola niekada nebus apmokėta | Nurašykite ją: žr. [Žurnalo įrašai](/accountants/journal-entries/) |
| Bankas iš mokėjimo išskaičiavo mokestį | Dvi įplaukos eilutės: `Accounts receivable` visai sąskaitos faktūros sumai ir neigiama eilutė į banko mokesčių išlaidų sąskaitą mokesčio sumai |

## Mokėjimai, gauti importuojant banko išrašą

Kai importuojate banko išrašą, kliento mokėjimas atsiranda kaip įplauka be kategorijos. Priskirkite ją `Accounts receivable` → klientas. Reguliariai mokantiems klientams tai gali atlikti [banko taisyklė](/banking/bank-rules/).

## Kaip patikrinti, kas sumokėjo

- Skirtukas `Sales Invoices`: rikiuokite pagal `Status` arba `Days overdue`.
- Skirtukas `Customers`: stulpelis `Accounts receivable`.
- `Reports` → `Aged Receivables`.
