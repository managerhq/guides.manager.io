---
title: "Sąrašai ir masiniai įrankiai"
description: "Pasirinkite stulpelius, nustatykite numatytąsias naujų įrašų reikšmes, eksportuokite į skaičiuoklę ir vienu kartu sukurkite, pakeiskite arba ištrinkite daug įrašų."
sourceHash: "38eaa623057d"
---
Keturi maži mygtukai kiekvieno sąrašo apačioje dešinėje atlieka daug darbo: `Edit columns`, `Form Defaults`, `Batch Operations` ir `Copy to clipboard`.

## Redaguoti stulpelius

Kiekvienas sąrašas gali rodyti gerokai daugiau stulpelių, nei rodo iš pradžių.

1. Spustelėkite `Edit columns`.
2. Pažymėkite stulpelius, kuriuos norite rodyti. Jų tvarką keiskite vilkdami.
3. Spustelėkite `Update`.

Kaip stulpelius galima pasirinkti ir pasirinktinius laukus, taip pat stulpelį `Timestamp`, rodantį, kada kiekvienas įrašas buvo paskutinį kartą pakeistas.

Pasirinkimas išsaugomas tam skirtukui.

## Paieška

Laukelis `Search` paslepia eilutes, kuriose nėra to, ką įvedate. Ieškoma visų rodomų stulpelių tekste: pavadinimuose, numeriuose, aprašymuose, sumose. Eilutė po sąrašu nurodo, kiek eilučių paslėpta, ir pateikia nuorodą paieškai išvalyti.

Kaip ieškoma:

- Įveskite kelis žodžius, kad susiaurintumėte rezultatą. Eilutėje turi būti jie visi, bet kokia tvarka: ir „bob ware“, ir „ware bob“ randa „Bob's Hardware“.
- Randamos ir žodžių dalys, o didžiosios ir mažosios raidės neskiriamos.
- Skaičiai ir datos lyginami kaip tekstas. „55“ randa sąskaitą faktūrą 55, bet taip pat ir likutį 1,550.00.
- Kabutės neturi ypatingos reikšmės. Jų nerašykite.
- Ieškoma visame sąraše, ne tik tame puslapyje, kuriame esate.
- Ieškoma tik rodomuose stulpeliuose. Jei norite ieškoti pagal ką nors kita, pirmiausia pridėkite tą stulpelį mygtuku `Edit columns`.
- Stulpelių sumos apačioje pakeičiamos rastų eilučių sumomis.

::: example
Klientas teiraujasi apie pirkinį, įsigytą 2015 m. pradžioje. Skirtuke `Sales Invoices` ieškokite jo pavadinimo kartu su „2015“, ir matysite tik tas sąskaitas faktūras.
:::

## Rikiavimas

Spustelėkite stulpelio antraštę, kad surikiuotumėte sąrašą pagal tą stulpelį. Spustelėkite dar kartą, kad tvarka būtų atvirkštinė.

Rikiavimas ir paieška veikia kartu: pirma surikiuokite, tada ieškokite, arba atvirkščiai, ir abu lieka galioti. `Copy to clipboard` ir paketo operacijos naudoja tokį sąrašą, kokį jį susiaurinote.

## Perėjimas nuo įrašo prie įrašo

Kai iš sąrašo atidarote įrašą mygtuku `View`, rodyklės peržiūros ekrano viršuje dešinėje perkelia jus į pirmą, ankstesnį, kitą ir paskutinį to sąrašo įrašą, negrįžtant į patį sąrašą. Tarp rodyklių matote, kur esate, pavyzdžiui, 5 / 51.

Rodyklės laikosi tokio sąrašo, koks jis buvo, kai jį palikote, įskaitant paiešką ir rikiavimo tvarką. Skirtuke `Sales Invoices` suraskite klientą, atidarykite pirmą sąskaitą faktūrą ir pereikite tik per to kliento sąskaitas faktūras.

Tikslesniems filtrams naudokite [išplėstinę užklausą](/reports/custom-reports/).

## Formų nustatymai

`Form Defaults` nustato, kokiomis reikšmėmis prasideda naujas to skirtuko įrašas. Spustelėkite šį mygtuką, užpildykite formą taip, kaip turėtų atrodyti naujas įrašas, ir spustelėkite `Update`. `Reset` išvalo numatytąsias reikšmes.

Naudingiausios numatytosios reikšmės:

| Skirtukas | Numatytoji reikšmė |
|---|---|
| `Sales Invoices` | Pažymėta `Automatic reference`; jūsų įprastas terminas lauke `Due date`; poraštė su mokėjimo duomenimis; `Also acts as delivery note`, jei nenaudojate pristatymo aktų |
| `Purchase Invoices` | `Also acts as goods receipt`, jei nenaudojate prekių įplaukų |
| `Sales Quotes` | `Automatic reference`; dienų skaičius lauke `Valid for` |
| `Receipts`, `Payments` | Jūsų pagrindinė banko sąskaita |
| Bet kuris dokumentas | `Custom theme`; pasirinktinių laukų reikšmės |

Numatytosios reikšmės veikia tik naujus įrašus. Esamiems įrašams pakeisti naudokite `Batch Update`.

Ką verta žinoti:

- `Form Defaults` yra ne tik dokumentų, bet ir įrašų sąrašuose: `Customers`, `Suppliers`, `Inventory Items` ir kituose.
- Data negali būti numatytoji reikšmė. Nauji įrašai prasideda šiandienos data.
- `Clone` ir `Copy to` perkelia pradinio dokumento turinį, ir jis pakeičia numatytąsias reikšmes.

### Dokumentų numeriai

Dokumento lauke `Reference` galima įrašyti bet kokį tekstą: savo numerį, čekio numerį, tiekėjo sąskaitos faktūros numerį. Jei vietoj to pažymėsite `Automatic reference`, Manager įrašys numerį, kai spustelėsite `Create`.

Automatinis numeris yra vienetu didesnis už didžiausią numerį, jau panaudotą tos rūšies dokumentuose. Ieškodama didžiausio numerio, Manager žiūri tik į kiekvieno esamo numerio skaitmenis, o raidžių ir skyrybos ženklų nepaiso.

::: warning Priešdėliai ir automatiniai numeriai nedera
Jei paskutinės sąskaitos faktūros numerį įvedėte kaip „INV2018-45“, Manager jį skaito kaip 201845, o kitas automatinis numeris bus 201846. Tos rūšies dokumentuose, kuriuos numeruojate automatiškai, naudokite vien skaičius.
:::

Kiekviena dokumentų rūšis turi savo seką. Pardavimo sąskaitas faktūras galite numeruoti automatiškai, o pirkimo sąskaitose faktūrose toliau įrašyti pačių tiekėjų numerius.

Jei norite pradėti seką nuo konkretaus numerio, įrašykite tą numerį pirmame dokumente, o `Automatic reference` žymėkite nuo antrojo.

## Kopijuoti

`Copy to clipboard` nukopijuoja sąrašą tokį, koks jis rodomas, su jūsų stulpeliais, paieška ir rikiavimu, kad galėtumėte įklijuoti jį į skaičiuoklę. Taip iš Manager eksportuojami duomenys. Tai veikia kiekviename sąraše ir kiekvienoje ataskaitoje.

## Paketo operacijos

Išskleidžiamajame sąraše `Batch Operations` siūloma:

| Operacija | Ką daro |
|---|---|
| `Batch Create` | Sukuria daug įrašų iš skaičiuoklės eilučių |
| `Batch Update` | Pakeičia daug esamų įrašų pagal skaičiuoklės eilutes |
| `Batch Recode` | Daugelyje įrašų vienam laukui suteikia tą pačią reikšmę. Kaip perkelti įplaukų ir mokėjimų eilutes į kitą sąskaitą, žr. `Find & recode` vadove [Įplaukos ir mokėjimai](/banking/receipts-and-payments/) |
| `Batch Delete` | Ištrina jūsų pažymėtus įrašus |
| `Batch View` | Parodo daug dokumentų viename puslapyje, kad galėtumėte juos spausdinti |

::: warning Pirmiausia pasidarykite atsarginę kopiją
Paketo operacijos iš karto pakeičia daug duomenų, ir vieno veiksmo joms atšaukti nėra. Prieš didelę paketo operaciją pasidarykite [atsarginę kopiją](/admin/backup/).
:::

### Sukurti keletą

Naudokite šią operaciją klientams, tiekėjams, atsargų prekėms, pradinėms sąskaitoms ar bet kam kitam, ką turite skaičiuoklėje, importuoti.

1. Skirtuke pasirinkite `Batch Operations` → `Batch Create`.
2. Spustelėkite `Copy to clipboard`. Taip nukopijuojamos **stulpelių antraštės**, kurių tikisi Manager.
3. Įklijuokite į skaičiuoklę. Kiekvienam laukui gausite po vieną antraštę.
4. Kiekvienam įrašui užpildykite po eilutę. Nereikalingus stulpelius palikite tuščius.
5. Pažymėkite antraštes ir savo eilutes, nukopijuokite jas ir įklijuokite į laukelį programoje Manager.
6. Spustelėkite `Next`. Manager parodys, ką suprato.
7. Patikrinkite ir spustelėkite `Batch Create`.

Patarimai:

- Kur stulpelis nurodo kitą įrašą, pavyzdžiui, klientą sąskaitoje faktūroje, galite įrašyti to įrašo **pavadinimą arba kodą**.
- Nežinote, ko tikimasi stulpelyje? Sukurkite vieną įrašą ranka, užpildę viską, tada atidarykite `Batch Update` ir nukopijuokite jį. Ta eilutė bus jūsų pavyzdys.
- Antraščių eilutę palikite tiksliai tokią, kokią pateikė Manager.
- Pirmiausia išbandykite su trimis eilutėmis.
- Datos ir skaičiai turi būti tokio formato, koks nustatytas skiltyje `Settings` → `Date & Number Format`.

### Atnaujinti keletą

Tas pats kelias pirmyn ir atgal, tik pradedama nuo esamų duomenų.

1. Pasirinkite `Batch Update`. Jei norite keisti tik dalį įrašų, pirmiausia susiaurinkite sąrašą laukeliu `Search` arba išplėstine užklausa.
2. `Copy to clipboard` nukopijuoja įrašus su visais jų laukais, įskaitant rakto stulpelį, kuris identifikuoja kiekvieną įrašą.
3. Įklijuokite į skaičiuoklę ir pakeiskite, ką reikia. **Nekeiskite ir neištrinkite rakto stulpelio**, palikite ir visus kitus stulpelius, net tuos, kurių nekeičiate. Eilutes, kurių keisti nenorite, galite ištrinti.
4. Nukopijuokite viską atgal, spustelėkite `Next`, peržiūrėkite ir spustelėkite `Batch Update`.

Tipiniai panaudojimo atvejai: naujos visų prekių pardavimo kainos; suminė sąskaita daugeliui klientų; `Also acts as delivery note` pažymėjimas visose ankstesnėse sąskaitose faktūrose.

`Batch Update` negali pridėti įrašų, nes nauja eilutė neturi rakto. Jiems naudokite `Batch Create`.

### Partijos perkodavimas

Visuose jūsų pasirinktuose įrašuose vienam laukui suteikia vieną reikšmę. Tipinis panaudojimo atvejis: operacijų perkėlimas iš vienos sąskaitos į kitą, kai sujungiate dvi sąskaitas.

### Ištrinti keletą

Pažymėkite įrašus ir patvirtinkite. Įrašų, kuriuos saugo [užrakinimo data](/accountants/lock-date/), ir įrašų, nuo kurių priklauso kiti įrašai, ištrinti negalima.

Tipiniai panaudojimo atvejai: banko išrašo, importuoto du kartus arba ne į tą sąskaitą, pašalinimas ir pavyzdinių įrašų išvalymas. Pirmiausia pasinaudokite laukeliu `Search`, kad sąraše liktų tik tos eilutės, kurias ketinate ištrinti.

### Partijos peržiūra

Parodo pasirinktus dokumentus vieną po kito viename puslapyje. Išspausdinkite puslapį, ir išspausdinsite juos visus: mėnesio sąskaitas faktūras, vieno atlyginimų mokėjimo algalapius, dienos pristatymo aktus. Jei norite gauti juos visus viename PDF faile, spausdinkite ir pasirinkite savo kompiuterio spausdintuvą „Įrašyti kaip PDF“.

::: example
Klientas nustojo mokėti. Skirtuke `Sales Invoices` ieškokite jo pavadinimo, pasirinkite `Batch View`, pažymėkite pradelstas sąskaitas faktūras ir išspausdinkite vieną kopijų rinkinį, kurį išsiųsite kartu su priminimu.
:::

## Klonavimas ir „Kopijuoti į“

Dokumento peržiūros ekrane:

- `Clone` pradeda naują tos pačios rūšies dokumentą su tuo pačiu turiniu (klonuoja jį).
- `Copy to` iš jo pradeda kitos rūšies dokumentą: iš pasiūlymo – užsakymą, iš užsakymo – sąskaitą faktūrą, iš sąskaitos faktūros – kreditinę sąskaitą, iš sąskaitos faktūros – įplauką, iš bet kurio dokumento – pasikartojančią operaciją.

Nė vienas iš jų nieko neišsaugo, kol nespustelite `Create`, todėl naują dokumentą pirmiausia galite pakeisti.

Klonas nukopijuoja viską, išskyrus numerį. Numeris lieka tuščias arba, jei tokia jūsų formos numatytoji reikšmė, pažymima `Automatic reference`, todėl klonas niekada nepakartoja originalo numerio. Prieš išsaugodami patikrinkite datą.

`Copy to` rodo tik tas dokumentų rūšis, kurių skirtukas įjungtas. Kai prekės kopijuojamos iš pardavimo dokumento į pirkimo dokumentą arba atvirkščiai, naujame dokumente patikrinkite kainas ir sąskaitas.

Ataskaitos taip pat turi `Clone`. Kopijuojami ataskaitos nustatymai, o ne jos skaičiai: klonuokite praėjusio laikotarpio ataskaitą ir pakeiskite datas.

## Skaičiavimai skaičių laukuose

Formų skaičių laukai, tokie kaip `Qty`, `Unit price` ir `Amount`, vietoj skaičiaus priima skaičiavimą. Įrašykite `3*12.5`, `1200/12` arba `(40+25)*2`, ir Manager naudos rezultatą. Naudokite `+`, `-`, `*`, `/` ir skliaustus, o lygybės ženklo nerašykite.

Formos sumos atnaujinamos jums rašant. Jei skaičiavimas nebaigtas arba neteisingas, laukas žymimas kaip klaidingas, kol jį pataisote. Išsaugomas tik rezultatas: vėliau redaguodami įrašą matysite skaičių, o ne skaičiavimą.

## Priedai

Dokumento, taip pat tokių įrašų kaip klientai, tiekėjai ir atsargų prekės, peržiūros ekrane galite prisegti failus: nuskaitytą sąskaitą faktūrą, pasirašytą sutartį, kvito nuotrauką.

- Kad pridėtumėte failą, peržiūros ekrano apačioje spustelėkite `New Attachment` ir pasirinkite failą arba nuvilkite failą į tą sritį.
- Spustelėkite priedo pavadinimą, kad jį atidarytumėte. Pašalinus priedą iš įrašo, pradinis failas jūsų kompiuteryje lieka nepaliestas.
- `Attachments` įmonės lango viršuje dešinėje rodo visus prisegtus failus ir įrašus, kuriems jie priklauso. Ten mygtuku `Edit` galite pervadinti failą.
- Kai dokumentą siunčiate [el. paštu](/customize/email/), kartu galite išsiųsti ir jo priedus.

Prisegti failai saugomi atskirai nuo kitų jūsų įmonės duomenų. Darydami [atsarginę kopiją](/admin/backup/), pažymėkite `Attachments`, antraip jie nebus įtraukti.

## Aplankai

Kai kurie failai nepriklauso jokiai konkrečiai operacijai: metų mokesčių deklaracija, nuomos sutartis, draudimo polisas. Aplankas yra vieta jiems prisegti.

Mygtuku `Customize` įjunkite skirtuką `Folders`, spustelėkite `New Folder` ir lauke `Description` įrašykite aprašymą, pavyzdžiui, „2025 m. mokesčių dokumentai“. Tada atidarykite aplanką mygtuku `View` ir prisekite failus kaip prie bet kurio kito įrašo.

Aplankas neturi jokios įtakos jūsų apskaitai. Jei apie kiekvieną aplanką norite įrašyti daugiau, pridėkite [pasirinktinį lauką](/customize/custom-fields/), įdėtą į aplankus, ir rodykite jį kaip stulpelį.
