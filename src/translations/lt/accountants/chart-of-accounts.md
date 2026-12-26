---
title: "Sąskaitų planas"
description: "Kaip susikurti sąskaitų planą. Grupės, tarpinės sumos, sąskaitos, kurias Manager prideda pati, ir kaip išdėstymas lemia jūsų ataskaitas."
sourceHash: "ec0c81c82ef0"
---
Sąskaitų planas yra sąrašas sąskaitų, į kurias skirstomos jūsų operacijos. Programoje Manager jis kartu yra ir skirtuko `Summary`, balanso bei pelno (nuostolių) ataskaitos išdėstymas: kokią tvarką nustatote čia, tokia tvarka jie ir rodomi.

Sąskaitų planą, kuris Manager ekrane vadinamas „Sąskaitų sąrašas“, atversite čia: `Settings` → `Chart of Accounts`.

## Dvi pusės

Ekrane yra dvi sritys.

| Sritis | Kas joje yra | Mygtukai |
|---|---|---|
| `Balance Sheet` | Trys nekeičiamos antraštės: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Jūsų pajamų ir išlaidų grupės bei sąskaitos | `New Group`, `New Account`, `New Total` |

Kiekvienoje eilutėje yra mygtukas `Edit` ir rodyklės jai perkelti aukštyn arba žemyn.

Jokio „sąskaitos tipo“ rinktis nereikia. Sąskaita yra turto sąskaita todėl, kad įdėjote ją po antrašte `Assets`. Ji yra išlaidų sąskaita todėl, kad įdėjote ją į išlaidų grupę.

Antraščių `Assets` ir `Liabilities` pervadinti negalima. Antraštę `Equity` galima: spustelėkite šalia jos esantį mygtuką `Edit` ir pavadinkite ją, pavyzdžiui, „Narių lėšos“ klubui arba „Sukauptos lėšos“ labdaros organizacijai.

## Pirmiausia suplanuokite

Sąskaitų planas lemia, ką jums galės pasakyti ataskaitos, todėl prieš vesdami operacijas skirkite jam kelias minutes.

- **Pradėkite nuo formų, kurias privalote pateikti.** Jei mokesčių deklaracijoje transporto ir kelionių išlaidų prašoma atskirai, sukurkite joms atskiras sąskaitas. Daug lengviau registruoti sumas sąskaitose, atitinkančiose formą, nei skaidyti vieną sąskaitą artėjant terminui.
- **Pagalvokite, ką norėsite lyginti.** Sukurkite po vieną sąskaitą kiekvienam skaičiui, kurį norėsite matyti lygindami mėnesį su mėnesiu ar metus su metais. Nekaupkite detalių, kurių niekada nepanaudosite.
- **Kurkite ilgalaikes sąskaitas.** Sąskaitos, kurioje yra operacijų, ištrinti negalima. „Renginiai“ yra gera sąskaita. „2026 m. labdaros vakarienė“ – ne: ji bus jūsų ataskaitose dar po daugelio metų. Vienkartiniams darbams naudokite [projektą](/accountants/divisions-and-projects/) ir niekada nekurkite sąskaitos kiekvienam klientui.
- **Užsirašykite, kas kur priklauso.** Po vieną eilutę kiekvienai sąskaitai, nurodant, kokios operacijos į ją registruojamos, padės tam, kas tvarkys apskaitą po jūsų.

::: tip Išbandykite bandomojoje įmonėje
Sukurkite antrą įmonę, susikurkite joje sąskaitų planą ir įveskite keletą tipinių operacijų. Pažiūrėkite į skirtuką `Summary` ir ataskaitas. Išmesti bandomąją įmonę lengviau nei pertvarkyti tikrą apskaitą.
:::

## Pajamų arba išlaidų sąskaitos pridėjimas

1. Srityje `Profit and Loss Statement` spustelėkite `New Account`.
2. Užpildykite formą ir spustelėkite `Create`.

| Laukas | Ką jis daro |
|---|---|
| `Name` | Kaip sąskaita vadinama ekrane ir ataskaitose |
| `Code` | Neprivalomas. Jei naudojate kodus, sąrašuose sąskaita rodoma kaip „Kodas - Pavadinimas“ |
| `Group` | Kurioje grupėje ji yra. Sąskaita be grupės rodoma po antrašte `Uncategorized` |
| `Cash Flow Statement` | Ar judėjimas priskiriamas pagrindinei, investicinei ar finansinei veiklai |
| `Autofill` → `Line description` | Tekstas, įrašomas į eilutę pasirinkus šią sąskaitą |
| `Autofill` → `Tax Code` | Mokesčio kodas, įrašomas į eilutę pasirinkus šią sąskaitą. Rodomas, kai turite bent vieną mokesčio kodą |
| `Inactive` | Paslepia sąskaitą sąrašuose, nepaliesdamas jos istorijos |

::: tip Pradėkite nuo nedaugelio sąskaitų
Sąskaitą kurkite tada, kai jos sumą norėtumėte matyti ataskaitoje. „Transporto išlaidos“ yra naudinga sąskaita. Atskira sąskaita kiekvienai transporto priemonei – retai: tam naudokite [projektus arba skyrius](/accountants/divisions-and-projects/) arba pasirinktinį lauką.
:::

## Grupės ir sumos pelno (nuostolių) pusėje

Grupės surenka sąskaitas po antrašte su tarpine suma. Kurdami grupę nurodote, ar tai `Income group`, `Expense group`, ar kitos grupės pogrupis (`Subgroup of`).

Mygtukas `New Total` tarp grupių įterpia kaupiamosios sumos eilutę. Taip gaunama kelių pakopų ataskaita:

| Eilutė | Rūšis |
|---|---|
| Pardavimai | Pajamų grupė |
| Pardavimo savikaina | Išlaidų grupė |
| **Bendrasis pelnas** | Suma |
| Veiklos išlaidos | Išlaidų grupė |
| **Veiklos pelnas** | Suma |
| Kitos pajamos | Pajamų grupė |
| Finansinės išlaidos | Išlaidų grupė |
| **Grynasis pelnas (nuostolis)** | Galutinė suma, ji yra visada. Galite ją pervadinti |

## Balanso sąskaitos pridėjimas

Srityje `Balance Sheet` spustelėkite `New Account`. Laukai tokie patys. Savo balanso sąskaitas naudokite tam, kam Manager neturi specialios funkcijos, pavyzdžiui, paskolai, būsimųjų laikotarpių sąnaudoms, sukauptoms sąnaudoms ar sumokėtam užstatui.

Mygtuku `New Group` kurkite antraštes, tokias kaip „Trumpalaikis turtas“ ir „Ilgalaikis turtas“. Grupės gali būti kitų grupių viduje.

Prieš kurdami balanso sąskaitą patikrinkite, ar Manager tam jau neturi funkcijos:

| Kam | Vietoj paprastos sąskaitos naudokite |
|---|---|
| Banko sąskaitos, grynieji pinigai, kredito kortelės | Skirtuką `Bank and Cash Accounts` |
| Pinigai, kuriuos skolingi klientai | `Customers` ir `Sales Invoices` |
| Pinigai, kuriuos esate skolingi tiekėjams | `Suppliers` ir `Purchase Invoices` |
| Įranga ir transporto priemonės | `Fixed Assets` |
| Atsargos | `Inventory Items` |
| Savininkų įnašai ir išimtos lėšos | `Capital Accounts` |
| Daug tos pačios rūšies paskolų ar užstatų | `Special Accounts` |
| Darbuotojams mokėtinas darbo užmokestis | `Employees` ir `Payslips` |

Kiekviena šių funkcijų saugo atskirą kiekvienos banko sąskaitos, kliento, turto vieneto ar asmens likutį, o paprasta sąskaita to negali.

::: warning Nekurkite savo sąskaitos „Gautinos sumos“
Jei sukursite paprastą sąskaitą tokiu pavadinimu, Manager negalės susieti pardavimo sąskaitų faktūrų su klientais, suskirstyti skolų pagal senumą ar priskirti avanso arba permokos sąskaitai faktūrai. Tas pats pasakytina apie savadarbę sąskaitą „Mokėtinos sumos“. Pridėkite klientą arba tiekėją, ir atsiras tikroji sąskaita.
:::

## Sąskaitos, kurias Manager prideda už jus

Kai pradedate naudoti kurią nors funkciją, jai reikalingos sąskaitos atsiranda sąskaitų plane. Galite jas pervadinti, suteikti joms kodą ir perkelti į kitą grupę. Ištrinti jų negalima, kol funkcija naudojama. Pervadintos įtaisytosios sąskaitos pirminis pavadinimas šiame ekrane tebėra rodomas perbrauktas šalia naujojo, tad visada galite suprasti, kas tai per sąskaita. Pavyzdžiai:

| Sąskaita | Atsiranda, kai |
|---|---|
| `Retained earnings` | Visada |
| `Cash & cash equivalents` | Pridedate banko arba grynųjų pinigų sąskaitą |
| `Accounts receivable` | Pridedate klientą |
| `Accounts payable` | Pridedate tiekėją |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Pridedate atsargų prekę |
| `Tax payable` | Pridedate mokesčio kodą su tarifu |
| `Employee clearing account` | Pridedate darbuotoją |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Pridedate ilgalaikio turto vienetą |
| `Capital Accounts` | Pridedate kapitalo sąskaitą |
| `Foreign exchange gains (losses)` | Pridedate užsienio valiutą |

Visas sąrašas pateiktas vadove [Integruotosios sąskaitos](/reference/built-in-accounts/).

::: tip Įtaisytąsias sąskaitas sutvarkykite iš anksto
Įtaisytoji sąskaita atsiranda tik tada, kai jos funkcijoje yra bent vienas įrašas. Jei norite ją išdėstyti, pervadinti ir suteikti kodą dar prieš pradėdami, pridėkite vieną įrašą dabar: banko sąskaitą, klientą, ilgalaikio turto vienetą. Sąskaita atsiras, ir galėsite ją sutvarkyti.
:::

## Tvarkos nustatymas

Sąskaitas ir grupes perkelkite kiekvienos eilutės rodyklėmis. Tvarka čia yra tvarka skirtuke `Summary` ir finansinėse ataskaitose. Įprasta turtą dėstyti nuo likvidžiausio iki mažiausiai likvidaus (bankas, gautinos sumos, atsargos, ilgalaikis turtas), o įsipareigojimus – nuo anksčiausio iki vėliausio mokėjimo termino.

## Sąskaitų plano keitimas vėliau

- **Pervadinti arba perkelti** sąskaitą saugu bet kada. Ankstesnių laikotarpių ataskaitose naudojamas naujas pavadinimas ir vieta, nes didžioji knyga kaskart sudaroma iš naujo.
- **Sujungti** dvi sąskaitas: sujungimo mygtuko nėra. Skirtukuose, kuriuose yra operacijų, naudokite funkciją `Batch Recode` arba paiešką su perkodavimu, kad perkeltumėte operacijas iš vienos sąskaitos į kitą, tada ištrinkite tuščiąją. Žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).
- **Ištrinti** sąskaitą galima tik tada, kai ji niekur nenaudojama. Kitu atveju pažymėkite ją `Inactive`.

## Paruošti sąskaitų planai

Jei nenorite pradėti nuo nulio, pažiūrėkite į skiltį `Extensions` viršutinėje juostoje. Ten yra sąskaitų plano kūrimo įrankis, o kai kuriuose šalių paketuose yra ir sąskaitų planas. Žr. [Plėtiniai](/customize/extensions/).
