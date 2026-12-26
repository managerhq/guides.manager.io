---
title: "Žurnalo įrašai"
description: "Kada naudoti žurnalo įrašą, o kada ne, kaip užpildyti formą, ir dažni koregavimai su pavyzdžiais."
sourceHash: "f523927e0799"
---
Žurnalo įrašas yra vienintelė vieta programoje Manager, kur debetą ir kreditą įvedate patys. Jis skirtas koregavimams, kurių neapima joks kitas dokumentas.

## Kada jį naudoti, o kada ne

Jei yra tam skirtas skirtukas, visada naudokite jį. Jis suteikia numeraciją, būsenas, išrašus ir ataskaitas, kurių žurnalo įrašas neduoda.

| Žurnalo įrašo nenaudokite | Vietoj jo naudokite |
|---|---|
| Gautiems arba sumokėtiems pinigams | `Receipts`, `Payments` |
| Pinigų perkėlimui tarp savo sąskaitų | `Inter Account Transfers` |
| Pardavimams ir pirkimams skolon | `Sales Invoices`, `Purchase Invoices` |
| Darbo užmokesčiui | `Payslips` |
| Nusidėvėjimui | `Depreciation Entries` |
| Atsargų praradimams | `Inventory Write-offs` |
| Pradiniams likučiams | `Settings` → `Starting Balances` |

Žurnalo įrašą naudokite:

- sukauptoms sumoms ir išankstiniams apmokėjimams laikotarpio pabaigoje
- sumai, užregistruotai ne toje sąskaitoje, pataisyti, kai negalite redaguoti pirminio dokumento
- pelnui paskirstyti į partnerių kapitalo sąskaitas
- dividendams paskelbti
- prie paskolos pridėtoms palūkanoms užregistruoti
- beviltiškai skolai nurašyti
- sumoms perkelti iš vienos balanso sąskaitos į kitą

## Formos pildymas

Atverkite `Journal Entries` ir spustelėkite `New Journal Entry`.

| Laukas | Ką įvesti |
|---|---|
| `Date` | Datą, kuriai taikomas koregavimas |
| `Reference` | Numerį. Pažymėkite `Automatic reference`, kad Manager numeruotų įrašus už jus |
| `Narration` | Kodėl įrašas daromas. Rašykite tam, kas jį skaitys po dvejų metų |
| `Currency` | Tik jei įrašas yra užsienio valiuta |

Kiekvienoje eilutėje yra:

| Stulpelis | Ką įvesti |
|---|---|
| `Account` | Sąskaitą. Suminės sąskaitos prašo nurodyti klientą, tiekėją, darbuotoją, turto vienetą ir pan. |
| `Description` | Neprivalomą eilutės paaiškinimą |
| `Debit` arba `Credit` | Sumą, tik vienoje pusėje |
| `Tax Code` | Tik jei eilutė turi būti rodoma mokesčių ataskaitose. Žr. [Eilutės su mokesčio kodu](#lines-with-a-tax-code) |
| `Project`, `Division` | Jei juos naudojate ir sąskaita juos leidžia |

Norėdami pridėti daugiau eilučių, spustelėkite `Add line`. Įrašui reikia bent dviejų.

**Debeto suma turi būti lygi kredito sumai.** Kol dirbate, Manager rodo skirtumą kaip `Out of balance`. Sąraše stulpelis `Status` rodo `Balanced` arba `Unbalanced`. Bet koks nesubalansuoto įrašo skirtumas registruojamas sąskaitoje `Suspense`, kad visa apskaita vis tiek būtų subalansuota.

Parinktys po eilutėmis:

- `Column` → `Item`, `Description`, `Qty`: papildomi stulpeliai įrašams, kurie keičia atsargų prekių kiekį, pavyzdžiui, [rastų atsargų užpajamavimui](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: ar eilutės su mokesčio kodu mokesčių ataskaitose laikomos pardavimais, ar pirkimais.
- `Cash transaction for cash flow statement purposes`: pažymėkite, jei įrašas atspindi pinigų judėjimą.

### Eilutės su mokesčio kodu

Žurnalo įraše suma su mokesčio kodu visada yra suma **su** mokesčiu. Manager ją išskaido: suma be mokesčio patenka į eilutės sąskaitą, o mokesčio dalis – į mokesčio sąskaitą, toje pačioje pusėje. Eilutės be mokesčio kodo registruojamos visa suma.

Kai bent viena eilutė turi mokesčio kodą, atsiranda laukas `For tax purposes, this is`. Pasirinkite `sale or sale adjustment` arba `purchase or purchase adjustment`, kad mokestis patektų į reikiamą mokesčių ataskaitų pusę.

::: example Apmokestintų išlaidų perkėlimas į ilgalaikį turtą
Naujam sunkvežimiui skirtas krovinių laikiklis kainavo 100.00 su 10% mokesčiu ir buvo užregistruotas kaip transporto išlaidos, o mokestis atskaitytas. Jūsų buhalteris nusprendžia, kad visi 100.00, įskaitant mokestį, priklauso sunkvežimio įsigijimo kainai ir mokesčio atskaityti negalima.

| Sąskaita | Mokesčio kodas | Debetas | Kreditas |
|---|---|--:|--:|
| Ilgalaikiai turto objektai, įsigijimo kaina → sunkvežimis | | 100.00 | |
| Transporto išlaidos | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Sunkvežimio įsigijimo kaina padidėja 100.00. Išlaidos sumažėja 90.91, tai yra tiek, kiek iš pradžių į jas ir buvo užregistruota, o 9.09 atskaityto mokesčio anuliuojama.
:::

## Pavyzdžiai

Sumos yra pavyzdinės. Sąskaitų pavadinimai, išskyrus Manager integruotąsias sąskaitas, yra sąskaitos, kurias susikurtumėte patys.

### Sukauptų sąnaudų registravimas

Už gruodį suvartotą elektrą, 400, sąskaita faktūra bus išrašyta sausį.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Elektros energijos išlaidos | 400.00 | |
| Sukauptos sąnaudos | | 400.00 |

Data – gruodžio 31 d. Kai sausį gaunate sąskaitą faktūrą, pirkimo sąskaitą faktūrą registruokite sąskaitoje „Sukauptos sąnaudos“, o ne `Electricity`.

### Išankstinio apmokėjimo registravimas

Spalio 1 d. sumokėjote 1,200 už metų draudimą ir užregistravote mokėjimą sąskaitoje „Būsimųjų laikotarpių sąnaudos“. Gruodžio 31 d. trys mėnesiai jau panaudoti.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Draudimas | 300.00 | |
| Būsimųjų laikotarpių sąnaudos | | 300.00 |

### Beviltiškos skolos nurašymas

Klientas niekada neapmokės sąskaitos faktūros 1042, kurios suma 950.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Beviltiškos skolos | 950.00 | |
| Gautinos sumos → klientas → sąskaita faktūra 1042 | | 950.00 |

Tada sąskaita faktūra rodoma kaip apmokėta. Pajamos lieka ten, kur buvo užregistruotos iš pradžių, todėl jūsų pardavimų skaičiai vis dar rodo pardavimą, o išlaidos sąskaitoje „Beviltiškos skolos“ jį panaikina.

Nurašymas skirtas pinigams, kurių negalite išieškoti. Grąžintos prekės, kainos sumažinimai ir pinigų grąžinimas pagal garantiją yra [kreditinės sąskaitos](/sales/credit-notes/), o ne beviltiškos skolos.

**Jei sąskaitoje faktūroje buvo mokestis**, įrašas priklauso nuo jūsų mokesčių taisyklių. Paklauskite savo buhalterio, kuris variantas taikomas. Tarkime, sąskaita faktūra yra 350.00 plius 10% mokestis, iš viso 385.00.

*Mokestis vis tiek mokėtinas, nors jums ir nebuvo sumokėta.* Nurašykite visus 385.00 be mokesčio kodo. 35.00 mokesčio tampa jūsų nuostolio dalimi.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Beviltiškos skolos | 385.00 | |
| Gautinos sumos → klientas → sąskaita faktūra | | 385.00 |

*Mokestį galima susigrąžinti.* Įveskite tas pačias sumas, eilutėje „Beviltiškos skolos“ nurodykite sąskaitos faktūros mokesčio kodą ir lauke `For tax purposes, this is` pasirinkite `sale or sale adjustment`. Manager užregistruoja 350.00 sąskaitoje „Beviltiškos skolos“ ir sumažina `Tax payable` 35.00.

| Sąskaita | Mokesčio kodas | Debetas | Kreditas |
|---|---|--:|--:|
| Beviltiškos skolos | 10% | 385.00 | |
| Gautinos sumos → klientas → sąskaita faktūra | | | 385.00 |

**Jei klientas vis dėlto sumoka**, nurašymo neištrinkite. Tą dieną, kai apie tai sužinote, padarykite priešingą įrašą: debetuokite sąskaitą `Accounts receivable`, nurodydami klientą ir sąskaitą faktūrą, kredituokite „Beviltiškos skolos“, su tuo pačiu mokesčio kodu, jei jį naudojote. Sąskaita faktūra vėl tampa neapmokėta, ir įplauką jai užregistruojate įprastu būdu.

### Kliento skolos jums ir jūsų skolos jam įskaitymas

Įmonė yra ir jūsų klientas, ir jūsų tiekėjas. Ji jums skolinga 1,000 pagal pardavimo sąskaitą faktūrą, o jūs jai skolingi 200 pagal pirkimo sąskaitą faktūrą. Susitariate vieną sumą įskaityti į kitą.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Mokėtinos sumos → tiekėjas → pirkimo sąskaita faktūra | 200.00 | |
| Gautinos sumos → klientas → pardavimo sąskaita faktūra | | 200.00 |

Suma yra mažesnysis iš dviejų likučių. Pirkimo sąskaita faktūra rodoma kaip apmokėta, o pagal pardavimo sąskaitą faktūrą lieka gauti 800.

Jei yra kelios sąskaitos faktūros, abiejose eilutėse lauke `Invoice` palikite reikšmę `Automatic`. Manager pirmiausia priskiria sumą sąskaitoms faktūroms su anksčiausiais apmokėjimo terminais.

Žurnalo įrašas yra vidinis dokumentas, kitai šaliai nieko nesiunčiama, todėl dėl įskaitymo su ja susitarkite raštu. Jei verčiau norite apsikeisti dokumentais, išrašykite jai kaip klientui [kreditinę sąskaitą](/sales/credit-notes/) ir įveskite jai kaip tiekėjui [debetinį dokumentą](/purchases/debit-notes/), abu įskaitomai sumai.

### Palūkanų pridėjimas prie paskolos

Bankas prie jūsų paskolos likučio pridėjo 85 palūkanų.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Palūkanų išlaidos | 85.00 | |
| Banko paskola | | 85.00 |

### Pelno padalijimas partneriams

Metų pelnas, 60,000, po lygiai padalijamas dviem partneriams.

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Nepaskirstytosios pajamos | 60,000.00 | |
| Investuotojų sąskaitos → Partneris A → Pelno dalis | | 30,000.00 |
| Investuotojų sąskaitos → Partneris B → Pelno dalis | | 30,000.00 |

Žr. [Kapitalo sąskaitos](/assets/capital-accounts/).

### Dividendų paskelbimas

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Nepaskirstytosios pajamos | 10,000.00 | |
| Mokėtini dividendai | | 10,000.00 |

Vėlesnis jų išmokėjimas yra mokėjimas, registruojamas sąskaitoje „Mokėtini dividendai“.

## Pasikartojantys žurnalo įrašai

Įrašui, kurį darote kas mėnesį, pavyzdžiui, išankstinio apmokėjimo daliai pripažinti sąnaudomis, nustatykite pasikartojantį žurnalo įrašą skiltyje `Settings` → `Recurring Transactions`. Žr. [Pasikartojančios operacijos](/customize/recurring-transactions/).

## Atvirkštinis įrašas

Mygtuko „atvirkštinis įrašas“ Manager neturi. Norėdami kitą laikotarpį panaikinti sukauptą sumą atvirkštiniu įrašu, atverkite įrašą mygtuku `View`, spustelėkite `Clone`, pakeiskite datą ir sukeiskite debeto ir kredito sumas vietomis.
