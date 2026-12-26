---
title: "Atsargų savikainos skaičiavimas"
description: "Kaip Manager apskaičiuoja, kiek jums kainavo parduotos prekės. Vidutinė savikaina, vieneto savikainos ir „Inventoriaus sąnaudų koregavimas“, kurį turite paleisti."
sourceHash: "88594c6d35e8"
---
Kai parduodate prekę, Manager turi žinoti, kiek ta prekė jums kainavo, kad galėtų parodyti pelną. Jei tą pačią prekę skirtingu metu pirkote skirtingomis kainomis, kuri kaina taikoma?

## Vidutinė savikaina

Manager naudoja **slankųjį svertinį vidurkį**. Visi prekės vienetai laikomi vienu bendru kiekiu. Kiekvienas pirkimas prie jo prideda savo kiekį ir savo savikainą. Vieno vieneto savikaina yra bendra viso kiekio savikaina, padalyta iš kiekio. Kiekvienas pardavimas išima vienetus pagal šį vidurkį.

::: example
Perkate 10 vienetų po 5.00, o paskui 10 po 7.00. Turite 20 vienetų, kurie kainavo 120.00, todėl vidurkis yra 6.00. Parduodate 8: jų savikaina yra 48.00. Jums lieka 12 vienetų po 6.00, jų vertė 72.00.
:::

Išbandykite. Pirkite skirtingomis kainomis, parduokite ir stebėkite vidurkį.

<div data-widget="average-cost"></div>

Į ką atkreipti dėmesį:

- Pirkimas nauja kaina pakeičia visų turimų atsargų vidurkį.
- Pardavimas vidurkio nekeičia.
- Pardavimo kaina su savikaina neturi nieko bendra.

## Kur Manager laiko savikainą: vieneto savikainos

Manager kiekvienos prekės vieneto savikainą saugo kaip datuotą sąrašą, esantį `Settings` → `Inventory Unit Costs`. Kiekvienas įrašas turi laukus `Date`, `Inventory Item` ir `Unit cost` (vieneto savikaina jūsų pagrindine valiuta; ekrane šis laukas vadinamas taip pat kaip vieneto pardavimo kainos laukas).

Kai prekę parduodate, nurašote arba sunaudojate gamyboje, Manager suranda prekės vieneto savikainą, galiojančią **operacijos dieną arba anksčiau**, ir naudoja naujausią. Įrašas galioja tol, kol jį pakeičia vėlesnės datos įrašas.

| Jei | Tada |
|---|---|
| Prekė turi vieneto savikainą pardavimo dieną arba anksčiau | Pardavimo savikaina = kiekis × ta vieneto savikaina |
| Prekė visai neturi vieneto savikainos | Pardavimo savikaina = nulis. Kiekiai vis tiek juda. Kol to neištaisysite, jūsų pelnas bus rodomas per didelis |

## Inventoriaus sąnaudų koregavimas

Vieneto savikainos **nėra** atnaujinamos automatiškai kiekvieną kartą, kai perkate. Jas atnaujinate paleisdami `Inventory Cost Correction`.

Ši funkcija datų tvarka peržiūri kiekvieną kiekvienos prekės pirkimą, pardavimą, nurašymą ir gamybos užsakymą, kiekviename taške apskaičiuoja slankųjį vidurkį ir palygina rezultatą su jūsų turimomis vieneto savikainomis. Tada parodo, ką siūlo pakeisti.

### Kaip paleisti

1. Eikite į `Settings` → `Inventory Unit Costs` ir spustelėkite `Inventory Cost Correction`. Arba skirtuke `Inventory Items` spustelėkite `Recalculate` virš stulpelio `Total cost`.
2. Manager pagal prekes išvardija vieneto savikainas, kurias sukurtų, atnaujintų arba ištrintų.
3. Tas, su kuriomis sutinkate, palikite pažymėtas ir spustelėkite `Apply Changes`.

Jūsų ataskaitos pasikeičia iš karto: pardavimo savikaina, pelnas ir atsargų vertė skaičiuojami pagal naujas vieneto savikainas.

### Kada paleisti

- Prieš žiūrėdami laikotarpio pelną: bent kartą per mėnesį.
- Įvedę arba pataisę pirkimus, datuotus praeityje.
- Įvedę gamybos užsakymus.
- Metų pabaigoje, prieš užrakindami laikotarpį.

### Kodėl tai nevyksta automatiškai

Vieno pirkimo pakeitimas gali pakeisti kiekvieno vėlesnio tos prekės pardavimo savikainą ir visko, kas iš jos pagaminta, savikainą. Jei tai vyktų tyliai kiekvieną kartą, kai išsaugote dokumentą, praėjusių laikotarpių skaičiai keistųsi be įspėjimo. Paleisdami koregavimą patys, jūs sprendžiate, kada skaičiai pasikeičia.

Koregavimas atsižvelgia į [užrakinimo datą](/accountants/lock-date/): užrakinto laikotarpio vieneto savikainos nekeičiamos.

### Vieneto savikainas galite nustatyti ir ranka

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Tai praverčia taikant normatyvinę savikainą arba norint suteikti prekei pirmąją savikainą tą dieną, kai pradedate dirbti.

## Tas pats pavyzdys su datomis

| Data | Dokumentas | Kiekis | Vertė | Priklausantis kiekis | Iš viso, galutinė suma | Vidurkis |
|---|---|--:|--:|--:|--:|--:|
| Kovo 1 d. | Pirkimo sąskaita faktūra, 10 po 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| Kovo 8 d. | Pirkimo sąskaita faktūra, 10 po 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| Kovo 15 d. | Pardavimo sąskaita faktūra, 8 po 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` prekei sukuria vieną vieneto savikainą: kovo 15 d., 6.00. Tada kovo 15 d. pardavimas užregistruojamas taip:

| Sąskaita | Debetas | Kreditas |
|---|--:|--:|
| Gautinos sumos | 96.00 | |
| Inventoriaus pardavimas | | 96.00 |
| Atsargų kaina | 48.00 | |
| Atsargos | | 48.00 |

Kol koregavimo nepaleidote, prekė neturi vieneto savikainos ir paskutinės dvi eilutės lygios nuliui.

## Kas įeina į savikainą

| Dokumentas | Poveikis savikainai |
|---|---|
| Pirkimo sąskaita faktūra, mokėjimas arba avanso apyskaita su preke | Eilutės sumą, perskaičiuotą į pagrindinę valiutą dokumento valiutos kursu, prideda prie `Inventory on hand` |
| `Freight-in` pirkimo sąskaitoje faktūroje | Gabenimo, muito ir panašias išlaidas prideda prie tos sąskaitos faktūros atsargų prekių, paskirstydamas jas proporcingai kiekvienos eilutės vertei |
| Pirkimo eilutė su preke ir tuščiu lauku `Qty` | Sumą prideda prie prekės vertės, nekeisdama kiekio. Žr. [Kai už gabenimą sąskaitą faktūrą išrašo kas nors kitas](#freight-billed-by-someone-else) |
| Debetinis dokumentas | Atima grąžintą sumą |
| Gamybos užsakymas | Gatavo gaminio savikaina yra sunaudotos medžiagos ir visos kitos jūsų pridėtos išlaidos. Žr. [Rinkiniai ir gamybos užsakymai](/inventory/kits-and-production/) |
| Pradinis likutis | Priklausantis kiekis × jūsų įvesta vidutinė savikaina |

Mokestis, kurį galite susigrąžinti, į savikainą neįeina.

### Žymimojo langelio „Transportavimo išlaidos apmokamos pardavėjo“ pavyzdys

Pirkimo sąskaitoje faktūroje yra dvi eilutės: prekė A už 600 ir prekė B už 400. Gabenimas kainuoja 100. Pažymėkite `Freight-in` ir pridėkite 100 eilutę.

- Prekės A savikaina tampa 600 + 60 = 660.
- Prekės B savikaina tampa 400 + 40 = 440.

### Kai už gabenimą sąskaitą faktūrą išrašo kas nors kitas

`Freight-in` veikia tik tada, kai gabenimas įtrauktas į tą pačią pirkimo sąskaitą faktūrą kaip ir prekės. Dažnai taip nėra: vežėjas, muitinės tarpininkas arba muitinė sąskaitą faktūrą jums išrašo atskirai arba jūs jiems sumokate iš karto.

Šias išlaidas prie prekių pridėkite patys. Pirkimo sąskaitoje faktūroje arba mokėjime už gabenimą:

1. Pridėkite eilutę ir pasirinkite atsargų prekę, kuriai išlaidos priklauso.
2. Išvalykite lauką `Qty`, kad jis būtų tuščias.
3. Išlaidas įveskite kaip sumą, o aprašyme nurodykite, kas tai yra.

Suma pridedama prie prekės vertės sąskaitoje `Inventory on hand`. Kiekis nesikeičia, todėl prekės vidutinė savikaina padidėja. Kiekvienai prekei, kuriai tenka dalis išlaidų, pridėkite po vieną eilutę.

::: example
Iš tiekėjo perkate 100 vienetų po 4.00. Kurjeris už jų pristatymą jums išrašo 20.00 sąskaitą faktūrą. Kurjerio sąskaitoje faktūroje pridėkite eilutę su preke, be kiekio, ir 20.00. Dabar prekę sudaro 100 vienetų, kurie kainavo 420.00: vidurkis 4.20.
:::

Tokia pati eilutė tinka ir paties tiekėjo sąskaitoje faktūroje vietoj `Freight-in`, kai išlaidų nereikėtų skirstyti proporcingai vertei. Sunkiai pigiai prekei gali tekti didesnė gabenimo išlaidų dalis nei lengvai brangiai. Kaip paskirstyti, sprendžiate jūs.

Šių dviejų dokumentų datos gali skirtis. Papildomos išlaidos skaičiuojamos nuo gabenimo dokumento datos. Po to paleiskite `Inventory Cost Correction`.

## Kada pripažįstama savikaina

Pardavimo savikaina registruojama **sąskaitos faktūros datą** (arba įplaukos datą, jei parduodama už grynuosius), o ne pristatymo datą. Pajamos ir jų savikaina patenka į tą patį laikotarpį.

## Pradiniam likučiui taip pat reikia vieneto savikainos

Pradinis likutis nustato kiekį ir vertę, nuo kurių pradedate. Vieneto savikainos jis nesukuria. Įvedę pradinius likučius, arba paleiskite `Inventory Cost Correction`, kai jau turėsite keletą operacijų, arba kiekvienai prekei pridėkite vieneto savikainą, datuotą jūsų pradžios data ir lygią jos pradinei vidutinei savikainai.

## Laukas „Vertinimo metodas“

Kiekviena prekė turi lauką `Valuation method` su pasirinkimais `First in, first out`, `Weighted average cost` ir `Manual`. Jis nurodo, kurį metodą prekei taikote, ir gali būti rodomas kaip stulpelis. `Inventory Cost Correction` skaičiuoja slankųjį svertinį vidurkį.

Ataskaita `Inventory Costing Calculation Worksheet` gali įvertinti jūsų atsargų likutį tam tikrą dieną metodu „pirmas įeina, pirmas išeina“ arba svertinio vidurkio metodu. Tai skaičiavimo priemonė, ji jūsų sąskaitų nekeičia.

## Buhalteriams

::: accountant
- Taikoma nuolatinė atsargų apskaita. Pirkimai kapitalizuojami atsargų suminėje sąskaitoje; pardavimo savikaina pripažįstama pardavimo dieną pagal datuotą vieneto savikainą.
- Vieneto savikaina yra pagrindinių duomenų laiko eilutė, o ne operacijų lygmens sluoksnis. Pakeitus arba ištrynus vieneto savikainos įrašą, iš naujo įkainojami visi jo galiojimo laikotarpio išdavimai.
- Koregavimas kiekvieną prekę peržiūri chronologiškai, kaupia einamąjį kiekį ir vertę, kiekvieną dieną, kurią buvo išdavimų, nustato vieneto savikainą, lygią vertei ÷ kiekiui, ir sujungia iš eilės einančias vienodas savikainas. Jis kartojamas tol, kol gamybos užsakymų grandinės konverguoja.
- Išdavimai, dėl kurių kiekis taptų mažesnis už nulį, įkainojami tada, kai vėlesni gavimai atkuria neneigiamą kiekį.
- Sudarant ataskaitą, bet kurios prekės, kurios priklausantis kiekis yra nulinis arba neigiamas ir kuri turi likutinę vertę, ši vertė perkeliama į `Negative inventory clearing`. Žr. [Atsargų problemos](/inventory/troubleshooting/).
- `Inventory Value Summary` turėtų sutapti su atsargų suminėmis sąskaitomis balanse.
:::
