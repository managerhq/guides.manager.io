---
title: "Suminės sąskaitos"
description: "Balanso eilutės, kuriose susumuojami jūsų klientai, tiekėjai, banko sąskaitos ir kitos pagalbinės knygos, ir kaip jas išskaidyti."
sourceHash: "9ddcd3f29660"
---
Suminė sąskaita yra viena balanso eilutė, atstovaujanti daugeliui atskirų likučių. Manager ekranuose ji vadinama ir „Suminė sąskaita“, ir „Kontrolės sąskaita“.

::: owner
Eilutė `Accounts receivable` jūsų balanse rodo, kad klientai jums iš viso skolingi 12,400. Ji nerodo, kas būtent. Tai rodo skirtukas `Customers`: kiekvienas klientas turi savo likutį, o visų likučių suma yra 12,400. Balanso eilutė yra suminė sąskaita. Už jos esantis klientų sąrašas vadinamas pagalbine knyga.
:::

## Suminės sąskaitos, kurias sukuria Manager

| Pagalbinė knyga (skirtukas) | Numatytoji suminė sąskaita | Kur ji yra |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Turtas |
| `Customers` | `Accounts receivable` | Turtas |
| `Suppliers` | `Accounts payable` | Įsipareigojimai |
| `Inventory Items` | `Inventory on hand` | Turtas |
| `Fixed Assets` | `Fixed assets, at cost` ir `Fixed assets, accumulated depreciation` | Turtas |
| `Intangible Assets` | `Intangible assets, at cost` ir `Intangible assets, accumulated amortization` | Turtas |
| `Investments` | `Investments` | Turtas |
| `Employees` | `Employee clearing account` | Įsipareigojimai |
| `Capital Accounts` | `Capital Accounts` | Kapitalas |
| `Special Accounts` | `Special Accounts` | Turtas |

Kiekviena atsiranda, kai jos skirtuke pridedate pirmąjį įrašą.

## Suminės sąskaitos naudojimas operacijoje

Kai eilutėje pasirenkate suminę sąskaitą, Manager paklausia, kurią subsąskaitą turite omenyje:

- Pasirinkus sąskaitą `Accounts receivable`, prašoma užpildyti lauką `Customer` ir, jei norite, lauką `Invoice`.
- Pasirinkus sąskaitą `Accounts payable`, prašoma užpildyti lauką `Supplier` ir, jei norite, lauką `Invoice`.
- Pasirinkus sąskaitą `Fixed assets, at cost`, prašoma užpildyti lauką `Fixed asset`.
- Pasirinkus sąskaitą `Capital Accounts`, prašoma nurodyti kapitalo sąskaitą.
- Pasirinkus sąskaitą `Employee clearing account`, prašoma užpildyti lauką `Employee`.

Jei subsąskaitą paliekate tuščią, Manager negali žinoti, kieno likutį keisti, ir užregistruoja sumą sąskaitoje `Suspense`.

## Kodėl gali prireikti daugiau nei vienos

Pagal numatytuosius nustatymus kiekvienai pagalbinei knygai tenka viena eilutė. Kartais to nepakanka:

| Situacija | Kokias savo sumines sąskaitas sukurti |
|---|---|
| Kredito kortelė yra skola, o ne turtas | Įsipareigojimų suminę sąskaitą „Kredito kortelės“ banko sąskaitoms |
| Norite, kad kiekvienas bankas būtų rodomas atskira eilute | Po vieną suminę sąskaitą kiekvienam bankui |
| Susijusioms šalims suteiktos ir iš jų gautos paskolos, tvarkomos kaip specialios sąskaitos | „Suteiktos paskolos“ turto dalyje ir „Gautos paskolos“ įsipareigojimų dalyje |
| Transporto priemonės ir mašinos rodomos atskirai | „Transporto priemonės, įsigijimo kaina“, „Mašinos ir įrenginiai, įsigijimo kaina“ ir atitinkamas sukaupto nusidėvėjimo sąskaitas |
| Žaliavos ir pagaminta produkcija rodomos atskirai | Dvi atsargų sumines sąskaitas |
| Prekybos ir ne prekybos gautinos sumos | Dvi klientų sumines sąskaitas |
| Mokėtinas darbo užmokestis ir paskolos darbuotojams | Dvi darbuotojų sumines sąskaitas |

## Savo suminės sąskaitos sukūrimas

1. Eikite į `Settings` → `Control Accounts`.
2. Pasirinkite, kokios rūšies pagalbinei knygai ji skirta.
3. Spustelėkite `New Control Account`.
4. Užpildykite lauką `Name`, jei norite – lauką `Code`, ir lauke `Group` pasirinkite balanso grupę, kuriai ji priklauso. Spustelėkite `Create`.

## Įrašų priskyrimas jai

Kai pagalbinei knygai yra sukurta bent viena jūsų suminė sąskaita, kiekvieno tos pagalbinės knygos įrašo formoje atsiranda laukas `Control account`.

1. Atverkite įrašą mygtuku `Edit`: banko sąskaitą, klientą, ilgalaikio turto vienetą ir pan.
2. Lauke `Control account` pasirinkite suminę sąskaitą.
3. Spustelėkite `Update`.

Jei lauką paliekate tuščią, įrašas lieka numatytojoje suminėje sąskaitoje. Ilgalaikis turtas turi du laukus: vieną įsigijimo kainai, kitą sukauptam nusidėvėjimui.

Visos įrašo operacijos, buvusios ir būsimos, iš karto persikelia į naują suminę sąskaitą. Jei numatytosios suminės sąskaitos nebenaudoja nė vienas įrašas, ji dingsta iš sąskaitų plano. Ji vis tiek lieka numatytoji: naujas įrašas su tuščiu lauku `Control account` ją sugrąžina.

::: example Ilgalaikis turtas pagal kategorijas
Įmonė nori, kad žemė ir pastatai, transporto priemonės ir baldai būtų atskirose eilutėse, kiekviena su savo sukauptu nusidėvėjimu.

1. Skiltyje `Settings` → `Control Accounts` sukurkite tris sumines sąskaitas ilgalaikio turto įsigijimo kainai: „Žemė ir pastatai“, „Transporto priemonės“ ir „Baldai“.
2. Sukurkite dar tris sukauptam nusidėvėjimui: „Žemė ir pastatai, sukauptas nusidėvėjimas“ ir tokias pačias kitoms dviem.
3. Visas šešias įdėkite į tą pačią balanso grupę, kad kiekviena įsigijimo kainos eilutė būtų šalia savo nusidėvėjimo eilutės.
4. Skirtuke `Fixed Assets` redaguokite kiekvieną turto vienetą ir pasirinkite dvi jo sumines sąskaitas.
:::

::: example Kredito kortelė
1. `Settings` → `Control Accounts`, rūšis – banko sąskaitos, `New Control Account`, pavadinimas „Kredito kortelės“, grupė `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, pavadinimas „Įmonės Visa“, `Control account` – „Kredito kortelės“.
3. Pirkimus kortele registruokite kaip mokėjimus iš sąskaitos „Įmonės Visa“. Kortelės skolos padengimą registruokite kaip pervedimą tarp sąskaitų iš savo banko sąskaitos į „Įmonės Visa“.

Kortelės likutis dabar rodomas tarp įsipareigojimų.
:::

## Kai jos nebereikia

Atverkite suminę sąskaitą mygtuku `Edit` ir pažymėkite `Inactive`. Ji paslepiama pasirinkimo sąrašuose, o jos istorija išlieka. Neaktyviomis galima padaryti tik jūsų pačių sukurtas sumines sąskaitas, bet ne įtaisytąsias.
