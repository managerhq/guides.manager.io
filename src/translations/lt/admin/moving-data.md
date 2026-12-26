---
title: "Įmonės perkėlimas ir kur laikomi jūsų duomenys"
navTitle: "Įmonės perkėlimas"
description: "Kur Manager laiko jūsų duomenis, kaip perkelti įmonę į kitą kompiuterį ar kitą leidimą ir kaip ja dalytis su savo buhalteriu."
sourceHash: "5a6219c20207"
---
## Kur yra jūsų duomenys

Kiekviena įmonė yra vienas failas su plėtiniu `.manager`, pavadintas įmonės vardu. Visi leidimai naudoja tą patį formatą.

Darbalaukio ir serverio leidimuose failai laikomi **duomenų aplanke**. Pagal numatytuosius nustatymus tai aplankas `Manager.io` jūsų dokumentų aplanke.

| Duomenų aplanke | Kas laikoma |
|---|---|
| ``Businesses`` | Po vieną `.manager` failą kiekvienai įmonei |
| ``Blobs``, ``Packs`` | Priedų turinys |
| ``Trash`` | Jūsų pašalintos įmonės |
| ``Users`` | Naudotojų paskyros (serverio leidimas) |

Ekranas `Businesses` kaskart atsiverdamas pateikia `.manager` failus, kuriuos randa aplanke ``Businesses``. Pačioje programoje jokie jūsų apskaitos duomenys nelaikomi.

Ankstesnių versijų diegimai duomenis gali laikyti ne ten, o jūsų sistemos programų duomenų aplanke. Jei Manager jūsų įmones randa ten, jis ir toliau naudoja tą aplanką.

### Duomenų aplanko keitimas (darbalaukio leidimas)

Naudokitės meniu: `File` → `Change Data Folder...`. Pasirinkite aplanką ir paleiskite Manager iš naujo. `File` → `Reset Data Folder` grąžina numatytąjį aplanką.

Pakeitus aplanką, jūsų failai neperkeliami. Senojo aplanko turinį į naująjį nukopijuokite patys, kai Manager uždarytas.

Kodėl verta jį keisti: kad duomenys būtų kitame diske arba aplanke, kurį sinchronizuoja debesijos saugykla.

::: warning Vienu metu tik viename kompiuteryje
Sinchronizuodami duomenų aplanką, turite kopiją kitoje vietoje. Tačiau dėl to Manager netampa kelių naudotojų programa. Niekada neatverkite tos pačios įmonės dviejuose kompiuteriuose vienu metu: gausite viena kitai prieštaraujančias kopijas. Jei vienu metu turi dirbti keli žmonės, naudokite serverio arba debesijos leidimą.
:::

## Įmonės perkėlimas į kitą kompiuterį

1. Senajame kompiuteryje: atverkite įmonę, spustelėkite `Backup`, pažymėkite `Attachments`, jei naudojate priedus, ir išsaugokite failą.
2. Perkelkite failą į naująjį kompiuterį.
3. Naujajame kompiuteryje: įdiekite Manager, tada pasirinkite `Add Business` → `Import Business` ir nurodykite failą.

Tai veikia tarp „Windows“, „macOS“ ir „Linux“.

Naujajame kompiuteryje Manager versija turi būti ta pati arba naujesnė. Jei abejojate, pirmiausia įdiekite ten naujausią versiją.

## Perkėlimas tarp leidimų

Tais pačiais dviem žingsniais įmonė perkeliama tarp darbalaukio, serverio ir debesijos leidimų bet kuria kryptimi:

1. `Backup` ten, kur įmonė yra dabar.
2. `Add Business` → `Import Business` ten, kur ji turi atsidurti.

| Iš → į | Pastabos |
|---|---|
| Darbalaukio → debesijos arba serverio | Po to pridėkite naudotojus savo komandai. Darbalaukio kopijos nebenaudokite arba ją pašalinkite, kad niekas neįvestų duomenų ne ten |
| Debesijos arba serverio → darbalaukio | Naudotojų paskyros nėra įmonės failo dalis, o darbalaukio leidime prisijungimų nėra |
| Serverio → debesijos arba iš vieno serverio → į kitą | Naudotojų paskyros neperkeliamos: sukurkite jas iš naujo. Kiekvienam naudotojo vardui nustatytos teisės laikomos įmonėje, todėl jos vėl galioja, kai tik įmonė priskiriama naudotojui tuo pačiu naudotojo vardu |

## Darbas su savo buhalteriu

| Susitarimas | Kaip |
|---|---|
| Abu naudojate darbalaukio leidimą | Nusiųskite atsarginę kopiją. Jūsų buhalteris ją importuoja, padirba ir atsiunčia atsarginę kopiją atgal, o jūs ją importuojate. **Tuo metu duomenis vesti gali tik vienas iš jūsų**, nes dviejų kopijų sujungti negalima |
| Naudojate debesijos arba serverio leidimą | Pridėkite savo buhalterį kaip naudotoją. Abu dirbate toje pačioje įmonėje, jei norite – vienu metu |
| Jūsų buhalteriui reikia tik pasižiūrėti | Nusiųskite atsarginę kopiją. Buhalteris ją importuoja, peržiūri ir atsiunčia jums sąrašą pakeitimų, kuriuos reikia padaryti |

Jei ieškote buhalterio, išmanančio Manager, žr. katalogą svetainėje [www.manager.io](https://www.manager.io/accountants/).

## Įmonės kopijavimas

Jei norite išbandyti ką nors rizikinga arba pradėti naują įmonę su tokia pačia sąranka kaip esamos:

1. Pasidarykite atsarginę kopiją.
2. Importuokite ją. Ji atsiranda kaip antra įmonė su skaičiumi po pavadinimo.
3. Pervadinkite ją: atverkite ir viršuje šalia pavadinimo spustelėkite `Rename`.

Skiltyje `Extensions` taip pat yra įrankis, kuriuo sąranka be operacijų nukopijuojama iš vienos įmonės į kitą.

## Įmonės pervadinimas

Atverkite ją ir šalia pavadinimo spustelėkite `Rename`. Failas diske taip pat pervadinamas.

Taip pakeičiamas tik pavadinimas sąraše `Businesses`. Sąskaitose faktūrose ir ataskaitose spausdinamas pavadinimas yra `Business Name`, kurį rasite pasirinkę `Settings` → `Business Details`; ten jį ir keiskite. Nė vienas iš šių pakeitimų nepaliečia nei jūsų apskaitos duomenų, nei anksčiau padarytų atsarginių kopijų.

## Failas, kuris neatsiveria

| Pranešimas | Reikšmė | Ką daryti |
|---|---|---|
| Reikalinga naujesnė versija | Failą paskutinį kartą išsaugojo naujesnis Manager nei tas, kurį naudojate | Atnaujinkite Manager |
| Duomenų bazė sugadinta | Failas pažeistas, dažniausiai dėl disko gedimo arba nutrūkusio sinchronizavimo | Atkurkite naujausią atsarginę kopiją. Pranešime taip pat paaiškinta atkūrimo procedūra techniškai išprususiems naudotojams |
