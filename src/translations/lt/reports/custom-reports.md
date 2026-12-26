---
title: "Pasirinktinės ataskaitos ir išplėstinės užklausos"
navTitle: "Pasirinktinės ataskaitos"
description: "Susikurkite savo ataskaitą iš didžiosios knygos arba savo bet kurio sąrašo rodinį, pasirinkdami stulpelius, filtrus, rikiavimą ir grupavimą."
sourceHash: "1ab2f21e90d6"
---
Kai į jūsų klausimą neatsako nė viena integruotoji ataskaita, Manager turi du įrankius, kuriais galite susikurti savo. Abu sudaryti iš tų pačių keturių blokų:

| Blokas | Ką lemia |
|---|---|
| `Select` | Kuriuos stulpelius rodyti |
| `Where` | Kurias eilutes įtraukti |
| `Order by` | Kaip rikiuoti |
| `Group by` | Pagal ką sumuoti |

Blokas `Select` yra visada. Kiti trys yra žymimieji langeliai: pažymėkite kurį nors, kad pridėtumėte jo eilutes.

| | Pasirinktinės ataskaitos | Išplėstinės užklausos |
|---|---|---|
| Su kuo dirba | Didžiosios knygos operacijos: visi įmonės įrašai | Vieno skirtuko eilutės, pavyzdžiui, pardavimo sąskaitos faktūros arba klientai |
| Kur rasti | `Reports` → `Custom Reports` | Išskleidžiamasis sąrašas šalia `Search` bet kuriame sąraše |
| Kam tinka | „Išlaidos pagal tiekėjus“, „pardavimai pagal projektus ir mėnesius“ | „Neapmokėtos sąskaitos faktūros, didesnės nei 1,000“, „vieno miesto klientai“ |

## Išplėstinės užklausos

Išplėstinė užklausa yra išsaugotas sąrašo rodinys.

### Sukurkite užklausą

1. Atidarykite skirtuką, pavyzdžiui, `Sales Invoices`.
2. Atidarykite išskleidžiamąjį sąrašą šalia laukelio `Search` ir spustelėkite `New Advanced Query`.
3. Užpildykite lauką `Name`.
4. Bloke `Select` pasirinkite stulpelius.
5. Jei reikia, pridėkite sąlygų, rikiavimą ir grupavimą.
6. Spustelėkite `Create`.

Užklausa išsaugoma tam skirtukui. Kai tik jos prireikia, pasirinkite ją iš to paties išskleidžiamojo sąrašo.

### Sąlygos

Kiekviena sąlyga palygina stulpelį su reikšme: lygu, turi, daugiau už, tuščia ir pan. Kad eilutė būtų rodoma, turi būti tenkinamos visos sąlygos.

### Grupavimas

Sugrupuokite pagal stulpelį, kad kiekvienai reikšmei gautumėte po vieną eilutę. Skaitiniai stulpeliai sumuojami.

### Pavyzdžiai

| Skirtukas | Užklausa | Sąranka |
|---|---|---|
| `Sales Invoices` | Pradelstos sąskaitos faktūros pagal klientus | Kur `Status` yra `Overdue`. Grupuoti pagal `Customer`. Pasirinkti `Customer`, `Balance due` |
| `Sales Invoices` | Šio mėnesio sąskaitos faktūros | Kur `Issue date` patenka į šį mėnesį. Rikiuoti pagal `Issue date` |
| `Payments` | Mokėjimai vienam gavėjui | Kur `Payee` turi gavėjo pavadinimą |
| `Inventory Items` | Prekės, kurias reikia užsakyti | Kur `Qty to order` yra daugiau už 0. Pasirinkti `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Klientai, viršiję savo limitą | Kur `Available credit` yra mažiau už 0 |

Pasirinktinius laukus galima naudoti kaip stulpelius, sąlygas ir grupes. Tai pagrindinė priežastis juos pridėti: žr. [Pasirinktiniai laukai](/customize/custom-fields/).

Norėdami perkelti rezultatą į skaičiuoklę, naudokite `Copy to clipboard`.

## Pasirinktinės ataskaitos

Pasirinktinė ataskaita teikia užklausą didžiajai knygai: visiems debeto ir kredito įrašams, kuriuos Manager išveda iš jūsų dokumentų.

### Sukurkite ataskaitą

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Užpildykite lauką `Name` ir nurodykite laikotarpį laukuose `From` ir `To`.
3. Pasirinkite `Accounting method`.
4. Sudarykite užklausą naudodami `Select` ir, jei reikia, sąlygas, rikiavimą ir grupavimą.
5. Spustelėkite `Create`.

Kiekviena bloko `Select` eilutė tampa stulpeliu. Jei lauko pavadinimas ilgas, lauke `Alias` įrašykite trumpesnę stulpelio antraštę. Pažymėję `Group by`, taip pat galite pažymėti `Groups to collapse`: tada kiekviena grupė rodoma kaip viena sumos eilutė.

### Ko galite paklausti

Kiekvienas didžiosios knygos įrašas žino savo datą, sąskaitą, sumą, dokumentą, iš kurio atsirado, ir, jei taikoma, klientą, tiekėją, atsargų prekę, projektą, skyrių ir mokesčio kodą. Todėl galite klausti, pavyzdžiui:

| Klausimas | Grupuoti pagal | Kur |
|---|---|---|
| Išlaidos pagal tiekėjus | Tiekėjas | Sąskaita priklauso jūsų išlaidų grupėms |
| Pardavimai pagal projektus | Projektas | Sąskaita yra jūsų pardavimų sąskaita |
| Išlaidos pagal skyrius ir sąskaitas | Skyrius, sąskaita | – |

Pradėkite nuo nedidelės atrankos ir trumpo laikotarpio, pažiūrėkite į rezultatą, tada tikslinkite.

Du dalykai dažnai suklaidina:

- **Eilutės yra įrašai, o ne dokumentai.** Viena pardavimo sąskaita faktūra už atsargų prekę sukuria įrašus gautinų sumų, pardavimų, mokesčio, atsargų ir pardavimo savikainos sąskaitose, todėl be sąlygos ji rodoma kelis kartus. Pridėkite bloko `Where` sąlygą sąskaitai, kad liktų tik jums reikalingi įrašai.
- **Sąlygos jungiamos jungtuku „ir“.** Įrašas turi atitikti kiekvieną iš jų. Jungtuko „arba“ nėra: norėdami gauti „tai arba tai“, verčiau atmeskite visa kita.

Norėdami sukurti ataskaitos variantą, atidarykite ją mygtuku `View`, spustelėkite `Clone` ir pakeiskite kopiją.

## Kada ką naudoti

| Ko norite | Ką naudoti |
|---|---|
| Kitokio sąrašo stulpelių rinkinio | `Edit columns`: žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/) |
| Filtruoto arba susumuoto dokumentų sąrašo | Išplėstinę užklausą |
| Sąskaitų apyvartos sumų pagal kokį nors pjūvį | Pasirinktinę ataskaitą |
| Standartinių ataskaitų | [Integruotąsias ataskaitas](/reports/all-reports/) |
