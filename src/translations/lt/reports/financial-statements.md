---
title: "Finansinės ataskaitos"
description: "Sukurkite pelno (nuostolių) ataskaitą, balansą, pinigų srautų ataskaitą ir nuosavo kapitalo pokyčių ataskaitą su palyginamaisiais stulpeliais."
sourceHash: "3a6493047119"
---
Finansinės ataskaitos yra ataskaitos, kurias teikiate savininkams, bankams ir mokesčių administratoriams. Jos yra skirtuke `Reports`, po antrašte `Financial Statements`.

## Kaip Manager veikia ataskaitos

Ataskaitos išsaugomos kaip ir dokumentai.

1. Spustelėkite ataskaitos pavadinimą. Matysite tos rūšies ataskaitas, kurias esate sukūrę anksčiau.
2. Spustelėkite `New Report`.
3. Užpildykite formą ir spustelėkite `Create`.

Ataskaita apskaičiuojama iš naujo kiekvieną kartą, kai ją atidarote, todėl visada atspindi dabartinius jūsų duomenis. Norėdami parengti šių metų variantą, atidarykite praėjusių metų ataskaitą, spustelėkite `Clone` ir pakeiskite datas.

Manager išsaugo ataskaitos apibrėžimą: jos datas, antraštę, stulpelius ir parinktis. Skaičių ji neišsaugo. Iš to išplaukia du dalykai:

- Ištrynę išsaugotą ataskaitą nieko neprarandate. Galite sukurti ją iš naujo ir gauti tuos pačius skaičius, nes operacijos lieka nepaliestos.
- Visų metų ataskaitą galite parengti jau pirmąją metų dieną. Kiekvieną kartą ją atidarius, ji rodo metus iki šios dienos.

Kiekvieną ataskaitos skaičių galima spustelėti ir pamatyti už jo slypinčias operacijas. Ataskaitą galite spausdinti mygtuku `Print`, sukurti jos `PDF`, išsiųsti mygtuku `Email` arba mygtuku `Copy to clipboard` nukopijuoti ir įklijuoti į skaičiuoklę.

## Parinktys, bendros daugumai ataskaitų

| Parinktis | Ką ji daro |
|---|---|
| `Title`, `Description` | Ataskaitos antraštė |
| Stulpeliai | Vienas ar keli laikotarpiai. Žr. toliau |
| `Accounting method` | `Accrual basis` arba `Cash basis`. Žr. [Pelnas nėra pinigai](/concepts/profit-vs-cash/) |
| `Rounding` | Suapvalina skaičius, pavyzdžiui, iki sveikų vienetų arba tūkstančių |
| `Groups to collapse` | Sąskaitų grupę rodo kaip vieną eilutę |
| `Show account codes` | Šalia sąskaitų pavadinimų rodo kodus |
| `Exclude zero balances` | Praleidžia tuščias sąskaitas |
| `Footer` | Tekstas apačioje |

## Palyginamieji stulpeliai

Ataskaita gali turėti kelis stulpelius. Kiekvienas stulpelis turi savo datas, o kai kuriose ataskaitose ir savo skyrių.

Norėdami pridėti stulpelį, spustelėkite `Add comparative column`. Kam tai naudoti:

| Ko norite | Stulpeliai |
|---|---|
| Šiuos metus palyginti su praėjusiais | Du stulpeliai su kiekvienų metų datomis |
| Mėnuo po mėnesio | Dvylika stulpelių, po vieną kiekvienam mėnesiui |
| Filialas po filialo | Po vieną stulpelį kiekvienam [skyriui](/accountants/divisions-and-projects/), tos pačios datos |
| Laikotarpio ir sukauptų duomenų | Vienas stulpelis mėnesiui, kitas metams nuo pradžios iki šios dienos |

## Pelno (nuostolių) ataskaita

Laikotarpio pajamos atėmus išlaidas. Kiekvienas stulpelis turi datas `From` ir `To`, neprivalomą pavadinimą ir neprivalomą skyrių.

Jos išdėstymą, įskaitant tarpines sumas, tokias kaip bendrasis pelnas, lemia jūsų [sąskaitų plano](/accountants/chart-of-accounts/) pelno (nuostolių) dalis.

Kaip ją skaityti:

| Eilutė | Į kokį klausimą ji atsako |
|---|---|
| Pardavimai atėmus pardavimo savikainą = bendrasis pelnas | Ar parduodate brangiau, nei prekės jums kainuoja? |
| Bendrasis pelnas atėmus veiklos išlaidas | Ar šios maržos užtenka įmonės veiklos išlaidoms padengti? |
| `Net profit (loss)` | Kas lieka |

Ataskaita `Profit and Loss Statement by Group` rodo vienos grupės detales. Ji praverčia, kai pagrindinėje ataskaitoje ta grupė sutraukta.

## Balansas

Turtas, įsipareigojimai ir nuosavas kapitalas tam tikrą dieną. Kiekvienas stulpelis turi vieną lauką `Date`.

Išdėstymą lemia parinktis `Layout`:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

Į sąskaitą `Retained earnings` įeina visas pelnas iki ataskaitos datos. Atskiros eilutės „einamųjų metų pelnas“ nėra: tokiam išskaidymui naudokite ataskaitą „Kapitalo pokyčių išrašas“.

Ataskaita `Balance Sheet by Group` rodo vienos grupės detales.

## Grynųjų pinigų srautų ataskaita

Paaiškina, kodėl per laikotarpį pasikeitė banko likutis. Ją sudaro trys dalys:

| Dalis | Įprastas turinys |
|---|---|
| Pagrindinė veikla | Pinigai iš klientų, pinigai tiekėjams ir darbuotojams, mokesčiai |
| Investicinė veikla | Įrangos ir investicijų pirkimas bei pardavimas |
| Finansinė veikla | Gautos ir grąžintos paskolos, savininkų įnašai ir išėmimai |

Ji gali būti dviejų formų: `Direct method`, kai išvardijami gauti ir sumokėti pinigai, ir `Indirect method`, kai pradedama nuo pelno ir jis koreguojamas nepiniginiais straipsniais.

Kuriai daliai priskiriama sąskaitos apyvarta, nustatoma pačioje sąskaitoje, lauke `Cash Flow Statement`. Ataskaitos grupės kuriamos per `Settings` → `Cash Flow Statement Groups`.

## Kapitalo pokyčių išrašas

Kiekvienai nuosavo kapitalo sąskaitai per laikotarpį: likutis pradžioje, pokyčiai, likutis pabaigoje. Sąskaitos `Retained earnings` laikotarpio pelnas arba nuostolis rodomas atskira eilute. Čia matote metų pelną atskirai nuo ankstesnių metų pelno.

## Bandomasis balansas ir didžioji knyga

Po antrašte `General Ledger`:

| Ataskaita | Ką rodo |
|---|---|
| `Trial Balance` | Visos sąskaitos su debeto arba kredito likučiu. Bendra debeto suma lygi bendrai kredito sumai |
| `General Ledger Summary` | Kiekvienai sąskaitai: pradinis likutis, debeto apyvarta, kredito apyvarta, galutinis likutis |
| `General Ledger Transactions` | Visi įrašai, visų sąskaitų arba vienos |

Būtent šių ataskaitų paprašys buhalteris arba auditorius.

## Ataskaitos iš skaičių, kuriuos jau turite

Kartais reikia ataskaitos už laikotarpį, kuris niekada nebuvo įvestas į Manager: bankas prašo praėjusių metų pelno (nuostolių) ataskaitos arba norite ankstesnius metus matyti kaip palyginamuosius stulpelius. Jei žinote bendras sumas, pavyzdžiui, iš skaičiuoklės, jums nereikia įvesti kiekvienos operacijos.

1. Sukurkite vieną žurnalo įrašą, kurio data yra paskutinė laikotarpio diena.
2. Kiekvieną pajamų sąskaitą kredituokite jos laikotarpio suma, o kiekvieną išlaidų sąskaitą debetuokite jos laikotarpio suma.
3. Subalansuokite įrašą sąskaita `Retained earnings`: debetu, jei laikotarpis buvo pelningas.
4. Sukurkite to laikotarpio ataskaitą `Profit and Loss Statement`. Pakartokite tai kiekvienam ankstesniam laikotarpiui ir pridėkite juos kaip palyginamuosius stulpelius.

Balansui tai įtakos neturi, nes pelnas ir taip yra sąskaitos `Retained earnings` dalis. Žr. [Žurnalo įrašai](/accountants/journal-entries/).

## Biudžetai ir prognozės

Skirtuke `Reports`, po antrašte `Forecasts`, yra dvi ataskaitos. Jos veikia skirtingai.

### Biudžetas

Biudžetas yra vieno laikotarpio planas, kurį lyginate su tuo, kas įvyko iš tikrųjų. Jis įvedamas pačioje ataskaitoje.

1. Spustelėkite `Profit and Loss Statement (Actual vs Budget)`, tada `New Report`.
2. Užpildykite laukus `From` ir `To`, pasirinkite `Accounting method`, o jei biudžetas skirtas vienam skyriui, ir lauką `Division`.
3. Pridėkite eilutę kiekvienai pajamų ir išlaidų sąskaitai, kuriai sudarote biudžetą, ir lauke `Amount` nurodykite jos laikotarpio sumą. Pajamas įveskite kaip teigiamą skaičių, o išlaidas kaip neigiamus skaičius.
4. Jei norite, pažymėkite `Exclude zero balances` ir `Round decimals`. Spustelėkite `Create`.

Ataskaita greta rodo to laikotarpio faktinius ir biudžeto skaičius. Vienoje ataskaitoje yra vienas biudžetas. Jei norite biudžeto kiekvienam mėnesiui, sukurkite pirmąjį, tada kiekvienam tolesniam mėnesiui padarykite kopiją mygtuku `Clone` ir pakeiskite datas bei sumas.

Pirmiausia susikurkite [sąskaitų planą](/accountants/chart-of-accounts/): biudžetą galite sudaryti tik toms sąskaitoms, kurios yra.

### Prognozė

Prognozė numato būsimas pajamas ir išlaidas pagal pradinę sumą ir augimo tempą.

1. Eikite į `Settings` → `Forecasts` ir spustelėkite `New Forecast`.
2. Lauke `Date` įveskite pirmosios prognozės sumos datą, o lauke `Repeat` pasirinkite, kaip dažnai ji kartojasi: nuo `Every day` iki `Every year`, arba `Never`, jei suma vienkartinė.
3. Jei ji kartojasi, užpildykite lauką `Growth`: tai procentas, kuriuo kiekviena suma didesnė už ankstesnę. Mažėjimui nurodykite neigiamą skaičių.
4. Pridėkite eilutę kiekvienai sąskaitai ir lauke `Amount` nurodykite jos pradinę sumą. Pajamos yra teigiamos, išlaidos neigiamos.
5. Eikite į `Reports` → `Forecast Profit & Loss Statement` → `New Report` ir pridėkite stulpelį kiekvienam laikotarpiui, kurį norite matyti. Ši ataskaita atsiranda, kai turite bent vieną prognozę.

::: example
Prognozė, kurios data yra balandžio 1 d., pasikartojimas `Every month`, `Growth` 5%, o pardavimai 10,000, duoda 10,000 balandį, 10,500 gegužę ir 11,025 birželį.
:::

Ką verta žinoti:

- **Kiekviena prognozė įskaičiuojama į kiekvieną prognozės ataskaitą.** Negalite pasirinkti, kurias prognozes ataskaita naudoja. Kad prognozė nebūtų įtraukiama, pažymėkite joje `Inactive`.
- Tuo galite pasinaudoti. Sukurkite vieną prognozę pajamoms, augančioms 5%, ir kitą išlaidoms, augančioms 2%, ir ataskaita jas sujungs.
- Lauko `Repeat` reikšmę derinkite su stulpeliais, kuriuos ketinate rodyti ataskaitoje. Mėnesio stulpeliams įveskite mėnesio sumas, kurios kartojasi `Every month`.

Kai prognozė jus tenkina, jos skaičius įveskite į biudžeto ataskaitą, kad galėtumėte su ja lyginti faktinius rezultatus.

## Dalijimasis ataskaitomis

Ataskaitoms duokite aiškias antraštes ir nurodykite laikotarpį. Jei kas mėnesį siunčiate tą patį ataskaitų rinkinį, laikykite po vieną išsaugotą kiekvienos rūšies ataskaitą ir kas mėnesį darykite jos kopiją.
