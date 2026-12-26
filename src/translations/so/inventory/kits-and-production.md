---
title: "Xirmooyinka iyo amarrada wax-soo-saarka"
description: "Dhowr shay u iibi sidii hal xirmo, agabkana u beddel alaab dhammaatay."
sourceHash: "874ed90b192b"
---
Laba astaamood ayaa qabta shayada ka samaysan shayo kale. Hal dhinac ayay ku kala duwan yihiin: **xirmadu** lafteedu weligeed kaydka kuma jirto, halka **amarka wax-soo-saarku** uu sameeyo shay cusub oo kaydka ku jira. Shaashadda Manager xirmada waxaa looga yeeraa “Dhisme Alaabta”.

| | Xirmo kayd | Amar wax-soo-saar |
|---|---|---|
| Waxa uu yahay | Xirmo loo iibiyo sidii hal sadar | Diiwaanka wax la sameeyay |
| Ma leeyahay tiro kayd oo u gaar ah | Maya | Haa: shayga la dhammeeyay |
| Goorta ay qaybuhu kaydka ka baxaan | Xilliga iibka | Xilliga wax-soo-saarka |
| Waxa uu ku fiican yahay | Xirmooyinka hadiyadaha, xirmooyinka bilowga, xirmooyinka la isku dhejiyo marka la iibinayo | Warshadaynta, isku-dhejinta kaydka loo diyaarinayo, dib-u-baakadaynta |

## Xirmooyinka kaydka

### Abuur xirmo

Tag `Settings` → `Inventory Kits`, oo guji `New Inventory Kit`.

| Goob | Waxa la geliyo |
|---|---|
| `Item code`, `Item name` | Sida xirmadu uga muuqato dukumentiyada |
| `Unit Name` | Ikhtiyaari |
| `Bill of materials` | Shayada kaydka ee ku jira hal xirmo iyo tirada mid kasta |
| Goobaha `Autofill` | Faahfaahinta, qiimaha iibka iyo xeerka canshuurta ee caadiga ah |
| `Custom income account` | Haddii iibka xirmada loo baahan yahay inuu tago meel aan ahayn `Inventory - sales` |

### Iibi xirmo

Xirmada ka dooro `Item` ee ku yaal qaansheeg iib, amar iib ama qiimayn iib. Macmiilku wuxuu arkaa hal sadar oo hal qiime leh.

Gadaasha, tirada qayb kastaa waxay hoos ugu dhacdaa tirada ay xirmadiiba ka kooban tahay oo lagu dhuftay tirada xirmooyinka la iibiyay, kharashka qayb kastaana wuxuu u gudbaa kharashka iibka.

::: example
“Xirmada bilowga kafeega” waxay ka kooban tahay 1 shiidaha kafeega iyo 2 kiish oo bun ah, waxaana lagu iibiyaa 90. Waxaad iibisaa 3 xirmo.

- Dakhliga: 270.
- Kaydka: shiidayaashu 3 ayay yaraanayaan, kiishashka bunkuna 6.
- Kharashka iibka: 3 × kharashka cutubka ee shiidaha + 6 × kharashka cutubka ee bunka.
:::

Ma jirto tallaabo isku-dhejin ah, xirmada lafteedana wax laga tiriyo ma jiro.

## Amarrada wax-soo-saarka

Amarka wax-soo-saarku wuxuu leeyahay: “taariikhdan waxaan isticmaalnay agabkan, waxaanan samaynay intan oo shaygaas ah”.

### Diyaarinta

1. Abuur shayo kayd ah oo agabka iyo badeecada dhammaatay ah.
2. Ku shid `Production Orders` adigoo adeegsanaya `Customize`.

### Diiwaangeli wax-soo-saarka

Guji `New Production Order`.

| Goob | Waxa la geliyo |
|---|---|
| `Date` | Goorta wax-soo-saarku dhammaaday |
| `Reference` | Ikhtiyaari |
| `Inventory Location` | Halka ay ka dhacday. Agabka goobtan ayaa laga qaadaa, alaabta dhammaatayna halkan ayaa la dhigaa |
| `Description` | Ikhtiyaari |
| `Finished item`, `Qty` | Waxa aad samaysay iyo imisa |
| `Bill of materials` | Agab kasta iyo tirada **guud** ee loo isticmaalay dhammaan dufcadda, ee ma aha xabbadiiba |
| `Add non-inventory cost into production` | Calaamadee si aad ugu darto kharashaad aan agab ahayn. Sadar kastaa wuxuu leeyahay `Account` iyo `Amount` |

### Waxa uu qabto

- Tirada agab kastaa hoos ayay u dhacdaa.
- Tirada shayga la dhammeeyay kor ayay u kacdaa.
- Kharashka agabka, oo lagu xisaabiyay kharashaadkooda cutubka ee taariikhdaas, oo lagu daray kharash kasta oo aad ku dartay, wuxuu noqdaa kharashka alaabta dhammaatay.

::: example
Waxaad samaysaa 100 dhalo oo malmalaado ah adigoo isticmaalaya 40 kg oo miro ah (kharashka cutubka 2.00), 30 kg oo sonkor ah (kharashka cutubka 1.00) iyo 100 dhalo (kharashka cutubka 0.50). Waxaad ku dartaa 60 oo shaqo ah.

| | Tirada | Qiimaha cutubka | Kharashka |
|---|--:|--:|--:|
| Miro | 40 | 2.00 | 80.00 |
| Sonkor | 30 | 1.00 | 30.00 |
| Dhalooyin | 100 | 0.50 | 50.00 |
| Shaqo (kharash lagu daray) | | | 60.00 |
| **100 dhalo oo malmalaado ah** | | | **220.00** |

Dhalo kasta oo malmalaado ah waxay ku kacaysaa 2.20.
:::

### Ku darista shaqada iyo kharashaadka guud

`Add non-inventory cost into production` waxay cadad ka saartaa xisaab kale waxayna ku dartaa kharashka alaabta dhammaatay. Tusaalaha, 60 waxaa kredit ahaan (dhinaca midig ee diiwaanka) loogu qoraa xisaabta aad doorato, oo caadi ahaan ah xisaabtaada kharashka mushaharka, waxayna qayb ka noqotaa `Inventory on hand`. Kharashkaas mushaharku markaas wuxuu bayaanka faa'iidada iyo khasaaraha ku gaaraa kharash iib ahaan marka malmalaadada la iibiyo, ee ma aha mushahar ahaan markii la bixiyay.

### Kaddib socodsii Saxidda Qiimaha Hantida

Kharashka shay la dhammeeyay wuxuu ku xiran yahay kharashaadka cutubka ee agabkiisa, kharashka cutubka ee shayga la dhammeeyay laftiisana waxaa dejisa `Inventory Cost Correction`. Socodsii kaddib markaad geliso amarro wax-soo-saar. Waxay maaraysaa silsiladaha, halkaas oo waxa ka soo baxa hal amar wax-soo-saar uu agab u yahay mid kale. Eeg [Kharash-xisaabinta kaydka](/inventory/costing/).

### Dayactirka iyo hagaajinta shay kaydka ku jira

Amar wax-soo-saar wuxuu sidoo kale kharash ku dari karaa shay aad horeba u haysatay, isagoon wax dheeraad ah ka samayn. Shayga u geli `Finished item` ahaan, `Qty` na ka dhig 0. Qaybaha la isticmaalay ku tax `Bill of materials`, shaqadana ku dar adigoo adeegsanaya `Add non-inventory cost into production`.

Qaybuhu kaydka way ka baxaan. Kharashkooda, iyo shaqada, waxaa lagu daraa qiimaha shayga la dhammeeyay. Tiradiisu sideedii ayay ahaanaysaa, sidaas darteed celceliskiisa kharashku wuu kacaa.

::: example
Ganacsade baabuur ayaa baabuur kasta oo iib ah u haya sidii shay kayd ah, qaybaha dayactirkana sidoo kale shayo kayd ah ayuu u hayaa. Ka hor inta aan la iibin baabuur la isticmaalay, garaashku wuxuu ku xiraa laba taayir oo cusub oo kaydka laga soo qaaday, wuxuuna ku bixiyaa 80 oo shaqo ah. Amarka wax-soo-saarku wuxuu baabuurka u leeyahay shayga la dhammeeyay oo tiradiisu tahay 0, laba taayir oo ku jira liiska agabka, iyo 80 oo kharash lagu daray ah. Taayirradu kaydka way ka baxaan, kharashka baabuurkuna wuxuu kordhaa kharashka taayirrada oo lagu daray 80. Marka baabuurka la iibiyo, kharashkaas oo dhan wuxuu noqdaa kharashka iibka.
:::

### Waxyaabaha ay tahay inaad ogaato

- Wax-soo-saarka hal tallaabo ayaa lagu diiwaangeliyaa. Ma jirto marxalad gaar ah oo “shaqo socota” ah: amarka wax-soo-saarka geli marka alaabtu dhammaato.
- Haddii agabka dhab ahaan la isticmaalay uu ka duwan yahay habka diyaarinta, geli waxa dhab ahaan la isticmaalay.
- Si aad dib ugu baakadayso, tusaale ahaan si aad jawaan 25 kg ah ugu qaybiso kiishash 1 kg ah, isticmaal amar wax-soo-saar: agabku waa 1 jawaan, shayga la dhammeeyayna waa 25 kiish.

## Kee ayaan isticmaalaa?

- Alaabta dhammaatay armaajada ayaad ku haysaa oo waxaad rabtaa inaad ogaato imisa ay yihiin: amar wax-soo-saar.
- Xirmada waxaad isku dhejisaa keliya marka la dalbado: xirmo.
