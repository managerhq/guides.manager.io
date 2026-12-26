---
title: "Goobaha, wareejinta iyo ka-tirtiridda"
description: "La soco kaydka ku jira in ka badan hal meel, u kala wareeji, oo diiwaangeli kaydka lumay, dhaawacmay ama la isticmaalay."
---
## Goobaha kaydka

Haddii aad kaydka ku hayso in ka badan hal meel, sida bakhaar iyo dukaan, ama laba bakhaar, ama gaari, Manager wuxuu la socon karaa tirada gacanta ku jirta ee mid kasta.

### Diyaari goobaha

Tag `Settings` → `Inventory Locations`. Had iyo jeer waxaa jirta hal goob oo ku dhisan, tan caadiga ah, oo aad magaceeda beddeli karto. Guji `New Inventory Location` si aad kuwo kale ugu darto. Mid kastaa waxay leedahay `Name` iyo `Code` ikhtiyaari ah.

Marka aad goobahaaga ugu horreeya ku darto, wax kasta oo aad horeba u haysatay waxay ku jiraan goobta caadiga ah. Tiri waxa meel kasta yaal, kadibna ku wareeji [wareejinta kaydka](#inventory-transfers).

Marka aad joojiso isticmaalka goob, tafatir oo calaamadee `Inactive`. Liisaska way ka baxaysaa, taariikhdeeduna way sii jiraysaa.

### Isticmaal

Marka aad yeelato in ka badan hal goob, dukumentiyada alaabta si dhab ah u dhaqaajiya waxay ku weydiinayaan halka:

| Dukumentiga | Khaanadda |
|---|---|
| Qoraalka qaadashada alaabta | `To` |
| Qoraalka dhiibista | `From` |
| Qaansheeg iib oo leh `Also acts as delivery note` | `Inventory Location` |
| Qaansheeg soo iibsasho oo leh `Also acts as goods receipt` | `Inventory Location` |
| Rasiid, bixin ama dalab kharashaad oo uu ku jiro shay kayd ah | `Inventory Location` |
| Ka-tirtirid kayd, amar wax-soo-saar | `Inventory Location` |

Haddii aad madhnaan ku dayso, goobta caadiga ah ayaa la isticmaalayaa.

### Eeg tirooyinka goob kasta

- Guji `Qty on hand` ee shayga, tabka `Inventory Items` dhexdiisa.
- `Reports` → `Inventory Quantity by Location`.

Goobuhu waxay khuseeyaan `Qty on hand` keliya. Lahaanshaha iyo kharashka waxaa loola socdaa shayga guud ahaan: celceliska kharashku waa isku mid meel kasta oo shaygu joogo.

## Wareejinta kaydka

Wareejintu kayd ayay goob ka qaaddaa oo mid kale u geysaa. Ma beddesho inta aad leedahay ama qiimaheeda, mana taabato xisaabaadkaaga.

Ku shid `Inventory Transfers` adigoo adeegsanaya `Customize`. Guji `New Inventory Transfer`.

| Khaanadda | Waxa la geliyo |
|---|---|
| `Date` | Goorta alaabtu dhaqaaqday |
| `Reference` | Ikhtiyaari |
| `From` | Goobta ay ka baxday |
| `To` | Goobta ay tagtay |
| Sadarrada | `Item`, `Qty` |

`Qty on hand` hal goob ayay ku yaraataa, tan kalena way ku kordhaa. Wadartu isma beddesho.

Wareejintu waxay dhaqaajisaa wax kasta oo si dhab ah halkaas u yaal, haddii aad weli leedahay iyo haddii aad horeba macmiil qaansheeg ugu dirtayba.

## Ka-tirtiridda kaydka

Ka-tirtiriddu (shaashadda Manager waxaa looga yeeraa "Qalabka Lagu Khasbay") waxay saartaa kayd ku baxay sabab aan iib ahayn:

- alaab dhaawacantay, wakhtigeedu dhacay ama la xaday,
- hoos-u-dhac lagu ogaaday tirinta kaydka,
- alaab ganacsigu laftiisu isticmaalay, ama loo bixiyay muunad ahaan.

Shid `Inventory Write-offs`. Guji `New Write-off`.

| Khaanadda | Waxa la geliyo |
|---|---|
| `Date` | Goorta khasaaruhu dhacay ama la ogaaday |
| `Reference` | Ikhtiyaari |
| `Inventory Location` | Halka kaydku yaallay |
| `Description` | Sababta |
| Sadarrada | `Inventory Item`, `Qty` |
| `Account` | Xisaabta kharashka ee qaadaysa kharashka. Khasaarooyinka caadiga ah, ku daa tan caadiga ah |
| `Tax Code` | Haddii xeerarkaaga canshuurtu ay u baahan yihiin canshuur lagu dallaco alaabta loo qaatay isticmaal gaar ah |
| `Project`, `Division` | Haddii aad isticmaasho |

### Waxa ay qabato

`Qty on hand` iyo `Qty owned` hoos ayay u dhacaan. Kharashka shayada, oo lagu xisaabiyay kharashkooda cutubka ee taariikhdaas, wuxuu ka baxaa `Inventory on hand`.

Ka-tirtiridda 3 xabbo oo kharashkooda cutubku yahay 6.00:

| Xisaabta | Debit | Kredit |
|---|--:|--:|
| Qalabka Lagu Khasbay | 18.00 | |
| alaabada La Hayo | | 18.00 |

### Doorashada xisaab kale

| Xaaladda | Xisaabta |
|---|---|
| Muunado la bixiyay | Xisaab kharash suuqgeyn |
| Alaab xafiiska lagu isticmaalay | Xisaabta kharashka ee ku habboon |
| Kayd loo beddelay qalab ganacsigu leeyahay | `Fixed assets, at cost`, kadibna hantida |
| Alaab uu milkiiluhu qaatay | `Capital Accounts` → milkiilaha, lacag-qaadasho shakhsi ahaan |

## Kayd aad hesho: ku-qoridda

Mararka qaarkood waxaad haysaa in ka badan inta diiwaannadaadu sheegayaan: tirin ayaa heshay xabbado dheeraad ah, iibiye ayaa keenay in ka badan inta uu qaansheegta ku qoray, ama alaab aad ka tirtirtay ayaa dib u soo muuqatay. Ma jiro tab ku-qorid ah. Isticmaal diiwaan-gelin joornaal.

1. `Journal Entries` → `New Journal Entry`.
2. Calaamadee `Column` → `Item` iyo `Column` → `Qty`.
3. Sadarka koowaad ka dooro shayga kaydka. Xisaabtu waxay noqonaysaa `Inventory on hand`. Geli `Qty` ee la helay, iyo, `Debit` ahaan (dhinaca debit-ka, bidixda diiwaanka), qiimaha xabbadahaas.
4. Sadarka labaad, isla cadadkaas kredit ahaan (dhinaca midig) ugu qor xisaabta aad u isticmaasho hagaajinta kaydka. Xisaabta ay ka-tirtiriddaadu tagto ayaa ah doorashada caadiga ah, si faa'iidada iyo khasaaraha tirinta ay hal meel isugu jaraan.

Manager qiimaha kuuma xisaabiyo. Adiga ayaa dooranaya:

| Xaaladda | Qiimaha la isticmaalo |
|---|---|
| Xabbado dheeraad ah oo tirin lagu helay | Tirada × `Average cost` ee shayga ee hadda. Celcelisku sidiisii ayuu ahaanayaa |
| Alaab hore loo tirtiray oo dib u soo muuqatay | Cadadkii ka-tirtiriddii asalka ahayd, si si sax ah loo rogo |
| Shay aan muddo dheer la soo iibsan | Tirada × qiimaha iibiyaha ee hadda, haddii xeerarkaaga xisaabaadku oggol yihiin |

Ku-qoridda 2 laambadood oo celceliskooda kharashku yahay 196.06:

| Xisaabta | Debit | Kredit |
|---|--:|--:|
| alaabada La Hayo (Laambadda miiska, Tirada 2) | 392.12 | |
| Qalabka Lagu Khasbay | | 392.12 |

Hal diiwaan-gelin joornaal ayaa dhowr shay ku-qori karta: mid kasta u dar sadar debit ah, wadartana hal sadar kredit ah.

## Tirinta kaydka

Kaydkaaga si joogto ah u tiri: ugu yaraan dhammaadka sannadka.

1. Tiirka `Qty on hand` ku dar liiska `Inventory Items`, oo guji `Copy to clipboard` si aad ugu dhejiso xaashi xisaabeed (spreadsheet) oo aad u isticmaasho xaashida tirinta.
2. Tiri.
3. Shay kasta oo tirintiisu ay **ka hoosayso** tirada Manager, farqiga u geli ka-tirtirid.
4. Shay kasta oo tirintiisu ay **ka sarrayso**, marka hore ogow sababta. Badanaa soo iibsasho ama qoraal qaadasho alaab ayaan la gelin, ama iib ayaa laba jeer la geliyay. Taas hagaaji. Haddii aadan sabab helin, dheeraadka ku-qor. Eeg [Kayd aad hesho: ku-qoridda](#stock-you-find-writing-on).
5. Socodsii `Inventory Cost Correction`.

Si aad hal mar u geliso sadarro badan oo ka-tirtirid ah, isticmaal `Batch Create`. Eeg [Liisaska iyo qalabka wadareed](/customize/lists-and-bulk-tools/).
