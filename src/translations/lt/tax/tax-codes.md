---
title: "Mokesčių kodai"
description: "Nustatykite pardavimo mokestį, PVM arba GST. Tarifai, sudėtiniai mokesčiai, atvirkštinis apmokestinimas ir sąskaita, kurioje kaupiamas mokestis."
sourceHash: "c373a0837853"
---
Jei taikote pardavimo mokestį, PVM arba GST arba galite susigrąžinti pirkimų mokestį, apie tai Manager pranešate mokesčių kodais. Mokesčio kodas yra pavadinimą turintis tarifas, kurį priskiriate operacijos eilutei. Tada Manager apskaičiuoja mokestį ir nuolat seka, kiek esate skolingi mokesčių administratoriui.

Jei nesate įregistruoti kaip nė vieno tokio mokesčio mokėtojas, šį skyrių praleiskite. Kai mokesčių kodų nėra, mokesčių laukai nerodomi.

::: tip Pirmiausia patikrinkite, ar nėra paruošto nustatymo
Viršutinėje juostoje atidarykite `Extensions`. Daugeliui šalių yra paketas, kuris už jus sukuria tinkamus mokesčių kodus, o kartais ir mokesčių deklaracijų ataskaitas. Žr. [Plėtiniai](/customize/extensions/).
:::

## Kaip mokestis veikia jūsų apskaitoje

Mokestis, kurį priskaičiuojate klientams, nėra jūsų pajamos. Jūs jį surenkate valstybei. Mokestis, kurį sumokate tiekėjams, jei galite jį susigrąžinti, nėra jūsų išlaidos. Abu patenka į vieną balanso sąskaitą `Tax payable`:

- Pardavimų mokestis padidina jūsų skolą.
- Pirkimų mokestis ją sumažina.
- Likutis yra suma, kurią turite sumokėti mokesčių administratoriui arba kurią jis turi jums grąžinti.

## Mokesčio kodo kūrimas

Eikite į `Settings` → `Tax Codes` ir spustelėkite `New Tax Code`.

| Laukas | Ką įvesti |
|---|---|
| `Name` | Pavadinimas, kurį matysite rinkdamiesi kodą, pavyzdžiui, „GST 10%“ arba „PVM 20% standartinis“ |
| `Label` | Neprivaloma. Tai, kas spausdinama dokumentuose vietoj pavadinimo |
| Mokesčio tarifas | `Zero (0%)`, `Pass-through (100%)` arba `Custom %` |
| `Rate` | Kai pasirinkta `Custom %`: procentas |
| `Account` | Kur įrašomas mokestis. Palikite `Tax payable`, nebent jums reikia atskirų sąskaitų |
| `Reverse charged` | Žr. toliau |
| `Custom sales invoice title`, `Custom credit note title` | Jei, pavyzdžiui, sąskaitos faktūros su šiuo kodu privalo turėti antraštę „PVM sąskaita faktūra“ |
| `Inactive` | Paslepia kodą, kurio nebenaudojate |

### Kokių kodų man reikia?

Sukurkite po vieną kodą kiekvienam apmokestinimo atvejui, kurį mokesčių deklaracijoje reikia nurodyti atskirai. Tipinis rinkinys:

| Kodas | Tarifas | Kam |
|---|---|---|
| Standartinis tarifas | Jūsų šalies tarifas | Dauguma pardavimų ir pirkimų |
| Lengvatinis tarifas | Mažesnis tarifas | Prekės ir paslaugos, apmokestinamos lengvatiniu tarifu |
| Nulinis tarifas | `Zero (0%)` | Apmokestinama 0% tarifu, pavyzdžiui, eksportas. Vis tiek deklaruojama |
| Neapmokestinama | `Zero (0%)` | Neapmokestinamas tiekimas, jei deklaracijoje prašoma jo bendros sumos |

Nulinio tarifo kodas mokesčio neapskaičiuoja, tačiau operacija rodoma mokesčių ataskaitose. Eilutė visai be mokesčio kodo į mokesčių ataskaitas neįtraukiama. Tuo ir skiriasi „apmokestinama 0% tarifu“ nuo „su mokesčiais nesusiję“.

## Keli tarifai viename kode

Kai kur tam pačiam pardavimui taikomi du mokesčiai, pavyzdžiui, federalinis ir valstijos. Pasirinkite `Custom %`, tada `Multiple rates` ir kiekvienai sudedamajai daliai pridėkite eilutę su jos laukais `Name`, `Rate` ir `Account`. Tarifai sudedami, o ataskaitose rodoma kiekviena sudedamoji dalis.

Kiekviena sudedamoji dalis skaičiuojama nuo pačios eilutės sumos. Jei vienas mokestis skaičiuojamas nuo sumos su kitu mokesčiu, tai sudedamajai daliai įveskite efektyvųjį tarifą.

Jei sudedamosios dalys mokamos skirtingoms institucijoms arba skirtingomis datomis, kiekvienai sudedamajai daliai priskirkite atskirą įsipareigojimų sąskaitą. Tada ekrane `Summary` matysite, kiek esate skolingi kiekvienai institucijai, o kiekvienai iš jų mokėsite mokėjimu į jos sąskaitą.

::: example Valstijos, apygardos ir viešojo transporto mokestis
Pardavimą valstija apmokestina 4%, apygarda – 1.5%, o viešojo transporto rajonas – 0.75%. Vienas kodas „Pardavimo mokestis 6.25%“ turi tris sudedamąsias dalis, kurios registruojamos sąskaitose „Mokėtinas valstijos pardavimo mokestis“, „Mokėtinas apygardos pardavimo mokestis“ ir „Mokėtinas transporto mokestis“.

Pardavimams, pristatomiems už apygardos ribų, apygardos mokestis netaikomas. Jiems sukurkite antrą kodą „Pardavimo mokestis 4.75%“ tik su valstijos ir transporto dalimis, registruojamomis tose pačiose dviejose sąskaitose.
:::

Sukurkite po vieną kodą kiekvienam galimam sudedamųjų dalių deriniui. Kai pasikeičia vienos dalies tarifas, sukurkite naujus kodus su nauju tarifu ir palikite tas pačias sąskaitas.

## Pereinamasis (100%)

Pasirinkus `Pass-through (100%)`, visa eilutės suma yra mokestis. Naudokite tai, kai mokate vien mokestį, be sumos be mokesčio, pavyzdžiui, importo PVM, mokamą muitinei arba ekspeditoriui.

## Atvirkštinis apmokestinimas

Taikant atvirkštinį apmokestinimą, jūs perkate ką nors be priskaičiuoto mokesčio ir mokestį turite apskaityti patys, tarsi būtumėte ir pardavėjas, ir pirkėjas. Taip dažnai būna perkant paslaugas iš užsienio.

Kode su `Custom %` pažymėkite `Reverse charged`. Tada Manager apskaičiuoja mokestį ir užregistruoja jį du kartus: kartą kaip mokėtiną mokestį ir kartą kaip atskaitomą. Sąskaitoje `Tax payable` jie vienas kitą panaikina, tiekėjui mokama suma nesikeičia, o abu skaičiai rodomi jūsų mokesčių ataskaitose.

::: example Programinė įranga, pirkta iš užsienio už 1,000, taikant 5% atvirkštinį apmokestinimą
| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Kompiuterių išlaidos | 1,000.00 | |
| Mokėtinas mokestis | 50.00 | |
| Mokėtinas mokestis | | 50.00 |
| Mokėtinos sumos | | 1,000.00 |

Tiekėjui sumokate 1,000. Tie 50 pagal šį kodą deklaruojami ir kaip pardavimų mokestis, ir kaip pirkimų mokestis.
:::

Nulinio tarifo kodas paliktų tą patį likutį, tačiau mokesčių deklaracijose paprastai prašoma abiejų skaičių. Tam ir skirtas atvirkštinio apmokestinimo kodas.

## Fiksuoto tarifo schemos

Pagal fiksuoto tarifo schemą klientams priskaičiuojate standartinį tarifą, bet mokesčių administratoriui sumokate mažesnį procentą, o pirkimų mokesčio neatskaitote. Skirtumas lieka jums kaip pajamos.

Nustatykite tai kaip `Multiple rates` kodą su dviem sudedamosiomis dalimis:

| Sudedamoji dalis | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Mokestis, kurį mato klientas | Pavyzdžiui, „GST“ | 10 | Jūsų mokesčio sąskaita |
| Dalis, kuri lieka jums | Palikite tuščią | -3 | Ta pati mokesčio sąskaita |

Klientui priskaičiuojama 10%. Mokesčio sąskaitoje lieka tik 7%. Likę 3% pridedami prie eilutėje nurodytos pajamų sąskaitos.

::: example 100 vertės pardavimas pagal šį kodą
| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Gautinos sumos | 110.00 | |
| Pardavimai | | 103.00 |
| Mokėtinas mokestis | | 7.00 |
:::

Abi sudedamosios dalys skaičiuojamos nuo sumos be mokesčio. Jei jūsų schemoje procentas nurodomas kaip bendros sumos su mokesčiu dalis, pirmiausia jį perskaičiuokite. Taikydami tokią schemą, pirkimams mokesčio kodo nenaudokite: įveskite juos su mokesčiu, įskaičiuotu į savikainą.

## Atskiros mokesčių sąskaitos

Pagal numatytuosius nustatymus kiekvienas kodas registruojamas sąskaitoje `Tax payable`. Jei jums reikia atskirų likučių, pavyzdžiui, dviem skirtingiems mokesčiams, mokamiems dviem institucijoms, sukurkite įsipareigojimų sąskaitas savo [sąskaitų plane](/accountants/chart-of-accounts/) ir pasirinkite jas mokesčio kodo lauke `Account`.

## Kad mokesčių kodai užsipildytų patys

Retai kada norisi kiekvienoje eilutėje mokesčio kodą rinktis ranka.

| Kam nustatyti numatytąjį kodą | Kur | Poveikis |
|---|---|---|
| Sąskaitai | `Settings` → `Chart of Accounts` → sąskaita → `Autofill` → `Tax Code` | Pasirinkus sąskaitą eilutėje, kodas įrašomas automatiškai |
| Atsargų arba ne atsargų prekei | Prekė → `Autofill` → `Tax Code` | Pasirinkus prekę, kodas įrašomas automatiškai |

## Tarifo keitimas

Kai valstybė pakeičia tarifą, naujam tarifui **sukurkite naują mokesčio kodą**, o senąjį pažymėkite `Inactive`. Esamo kodo tarifo neredaguokite: taip būtų perskaičiuotas mokestis visose ankstesnėse operacijose, kuriose jis naudotas.

Neaktyvus kodas nebesiūlomas, kai eilutėje renkatės mokesčio kodą. Ankstesnėse operacijose jis išlieka, o jei kodas vėl pradedamas naudoti, žymą `Inactive` galite nuimti. Panaudoto kodo ištrinti negalima. Jei senąjį kodą pervadinsite, pavyzdžiui, į „GST 10% (iki 2025 m.)“, senas ataskaitas bus lengviau skaityti.

## Toliau

- [Mokestis operacijose](/tax/tax-on-transactions/): sumos su mokesčiu ir be mokesčio.
- [Mokesčių ataskaitos](/tax/tax-reports/): skaičiai jūsų deklaracijai ir mokesčio sumokėjimas.
