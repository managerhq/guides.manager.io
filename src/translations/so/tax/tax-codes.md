---
title: "Xeerarka canshuurta"
description: "Deji canshuurta iibka, VAT ama GST. Heerarka, canshuuraha isku-dhafan, reverse charge, iyo xisaabta ay canshuurtu ku ururto."
sourceHash: "c373a0837853"
---
Haddii aad qaaddo canshuurta iibka, VAT ama GST, ama aad dib u sheegan karto canshuurta waxa aad iibsato, Manager waxaad ugu sheegtaa xeerarka canshuurta. Xeerka canshuurtu waa heer magac leh oo aad dul dhigto sadar dhaqdhaqaaq ka mid ah. Manager markaas wuxuu xisaabiyaa canshuurta, wuxuuna si joogto ah u hayaa wadarta aad ku leedahay hay'adda canshuuraha.

Haddii aanad u diiwaangashanayn canshuur noocaas ah, qaybtan ka bood. Haddii aanay jirin xeerar canshuureed, goobaha canshuurtu ma soo muuqdaan.

::: tip Marka hore hubi in dejin diyaarsan jirto
Fur `Extensions` oo ku yaal baarka sare. Dalal badan ayaa leh xirmo kuu samaysa xeerarka canshuurta ee saxda ah, mararka qaarkoodna warbixinnada bayaanka canshuurta. Eeg [Kordhinnada](/customize/extensions/).
:::

## Sida canshuurtu uga shaqayso buugaagtaada

Canshuurta aad macaamiisha ka qaaddo dakhli kuuma aha. Dowladda ayaad u ururinaysaa. Canshuurta aad iibiyeyaasha siiso, haddii aad dib u sheegan karto, kharash kuuma aha. Labaduba waxay tagaan hal xisaab oo ka mid ah bayaanka booska maaliyadeed, `Tax payable`:

- Canshuurta iibku waxay kordhisaa waxa lagugu leeyahay.
- Canshuurta iibsigu way yaraysaa.
- Dheelitirku waa waxa ay tahay inaad siiso hay'adda canshuuraha, ama waxa ay tahay inay adiga kuu soo celiyaan.

## Samee xeer canshuureed

Tag `Settings` → `Tax Codes` oo guji `New Tax Code`.

| Goobta | Waxa la geliyo |
|---|---|
| `Name` | Waxa aad arki doonto markaad dooranayso, tusaale ahaan “GST 10%” ama “VAT 20% caadi ah” |
| `Label` | Ikhtiyaari. Waxa dukumentiyada lagu daabaco halkii magaca laga daabici lahaa |
| Kiishka canshuurta (heerka canshuurta) | `Zero (0%)`, `Pass-through (100%)` ama `Custom %` |
| `Rate` | Haddii ay tahay `Custom %`: boqolleyda |
| `Account` | Halka ay canshuurtu tagto. U daa `Tax payable` haddii aanad u baahnayn xisaabo kala gooni ah |
| `Reverse charged` | Hoos ka eeg |
| `Custom sales invoice title`, `Custom credit note title` | Tusaale ahaan, haddii qaansheegyada xeerkan isticmaala ay tahay in cinwaankoodu noqdo “Qaansheegad Canshuureed” |
| `Inactive` | Wuxuu qariyaa xeer aanad dambe u isticmaalin |

### Xeerarkee ayaan u baahanahay?

Mid u samee hab kasta oo bayaankaaga canshuurtu kaa rabo inaad si gooni ah u soo sheegto. Koox caadi ah:

| Xeerka | Heerka | Waxa loo isticmaalo |
|---|---|---|
| Heerka caadiga ah | Heerka dalkaaga | Inta badan iibka iyo iibsiga |
| Heerka la dhimay | Heer ka hooseeya | Alaabta iyo adeegyada lagu canshuuro heer la dhimay |
| Heerka eberka ah | `Zero (0%)` | Lagu canshuuro 0%, sida dhoofinta. Weli waa la soo sheegaa |
| Laga dhaafay | `Zero (0%)` | Iibka canshuurta laga dhaafay, haddii bayaankaagu weydiiyo wadartooda |

Xeer heerkiisu eber yahay wax canshuur ah ma xisaabiyo, laakiin dhaqdhaqaaqu wuxuu ka muuqdaa warbixinnada canshuurta. Sadar aan haba yaraatee lahayn xeer canshuureed waa laga tagaa warbixinnada canshuurta. Taasi waa farqiga u dhexeeya “lagu canshuuro 0%” iyo “aan canshuur shaqo ku lahayn”.

## Heerar badan oo hal xeer ku jira

Meelaha qaarkood laba canshuurood ayaa laga qaadaa isla iibka, sida canshuur federaal ah iyo mid gobol. Dooro `Custom %`, dabadeed `Multiple rates`, oo qayb kasta u dar sadar leh `Name`, `Rate` iyo `Account` u gaar ah. Heerarka waa la isku daraa, warbixinnaduna qayb kasta way muujiyaan.

Qayb kasta waxaa lagu xisaabiyaa cadadka sadarka oo keliya. Haddii canshuur lagu dul qaado canshuur kale, qaybtaas u geli heerka dhabta ah ee ka dhasha.

Haddii qaybaha la siiyo hay'ado kala duwan, ama taariikho kala duwan la bixiyo, qayb kasta sii xisaab deymeed u gaar ah. `Summary` markaas wuxuu muujinayaa waxa hay'ad kastaa kugu leedahay, mid kastana waxaad ku bixinaysaa bixin ku socota xisaabteeda.

::: example Canshuurta gobolka, degmada iyo gaadiidka
Iib waxaa lagu canshuuraa 4% oo gobolka ah, 1.5% oo degmada ah iyo 0.75% oo ah degmada gaadiidka. Hal xeer, “Canshuurta iibka 6.25%”, ayaa leh saddex qaybood, oo ku dhacaya “Canshuurta iibka gobolka ee la bixinayo”, “Canshuurta iibka degmada ee la bixinayo” iyo “Canshuurta gaadiidka ee la bixinayo”.

Iibka lagu geeyo degmada dibaddeeda ma laha canshuurta degmada. Kuwaas u samee xeer labaad, “Canshuurta iibka 4.75%”, oo leh qaybaha gobolka iyo gaadiidka oo keliya, kuna dhacaya isla labadaas xisaabood.
:::

U samee hal xeer isku-dar kasta oo qaybo ah oo dhici kara. Marka heerka hal qayb is beddelo, samee xeerar cusub oo leh heerka cusub, isla xisaabihiina hayso.

## Mareegga (100%)

Marka la isticmaalo `Pass-through (100%)`, cadadka sadarka oo dhan waa canshuur. Isticmaal marka aad canshuur keligeed bixiso iyada oo aan cadad saafi ahi la socon, sida VAT-ga soo dejinta ee la siiyo kastamka ama wakiilka xamuulka.

## Reverse charge

Nidaamka reverse charge (canshuurta uu iibsaduhu isagu xisaabiyo) waxaad wax ku iibsataa iyada oo aan canshuur lagaa qaadin, waana inaad canshuurta adigu xisaabiso, sidii adiga oo ah iibiyaha iyo iibsadaha labadaba. Waxay ku badan tahay adeegyada dibadda laga iibsado.

Ka calaamadee `Reverse charged` xeer `Custom %` ah. Manager markaas wuxuu xisaabiyaa canshuurta, laba jeerna wuu diiwaangeliyaa: mar sidii canshuur lagugu leeyahay, marna sidii canshuur aad sheegan karto. Labaduba way is tirtiraan gudaha `Tax payable`, cadadka aad iibiyaha siiso isma beddelo, labada tiro-na waxay ka muuqdaan warbixinnadaada canshuurta.

::: example Software dibadda lagaga iibsaday 1,000, leh reverse charge 5% ah
| Xisaab | Debit | Kredit |
|---|--:|--:|
| Kharashka kombiyuutarka | 1,000.00 | |
| Canshuur la bixi karo | 50.00 | |
| Canshuur la bixi karo | | 50.00 |
| Deyn Lagugu Leeyahay | | 1,000.00 |

Iibiyaha waxaad siinaysaa 1,000. 50-ka waxaa xeerkan loogu soo sheegaa canshuur iib iyo canshuur iibsi labadaba.
:::

Xeer heerkiisu eber yahay isla dheelitirkaas ayuu reebi lahaa, laakiin bayaannada canshuurtu badanaa waxay weydiiyaan labada tiro. Taas ayaa xeerka reverse charge loo isticmaalaa.

## Nidaamyada heerka go'an

Nidaamka heerka go'an (flat rate scheme) macaamiisha waxaad ka qaaddaa heerka caadiga ah, laakiin hay'adda canshuuraha waxaad siisaa boqolley ka hoosaysa, mana sheegatid canshuurta iibsiga. Farqiga adigaa iska leh oo dakhli kuu ah.

Tan u deji xeer `Multiple rates` ah oo leh laba qaybood:

| Qaybta | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Canshuurta uu macmiilku arko | Tusaale ahaan “GST” | 10 | Xisaabtaada canshuurta |
| Qaybta aad haysanayso | Madhnaan ku daa | -3 | Isla xisaabta canshuurta |

Macmiilka waxaa laga qaadaa 10%. Kaliya 7% ayaa ku hara xisaabta canshuurta. 3%-ka kale waxaa lagu daraa xisaabta dakhliga ee sadarka ku taal.

::: example Iib 100 ah oo xeerkan lagu sameeyay
| Xisaab | Debit | Kredit |
|---|--:|--:|
| Deyn Kaa Maqan | 110.00 | |
| Iibinta | | 103.00 |
| Canshuur la bixi karo | | 7.00 |
:::

Labada qaybood waxaa lagu xisaabiyaa cadadka canshuurta ka hor. Haddii nidaamkaagu boqolleydiisa ku sheego saami ka mid ah wadarta ay canshuurtu ku jirto, marka hore u beddel. Nidaam noocaas ah, iibsiga ha ku isticmaalin xeer canshuureed: geli iyada oo canshuurtu ku jirto kharashka.

## Xisaabo canshuureed oo kala gooni ah

Sida caadiga ah xeer kastaa wuxuu ku dhacaa `Tax payable`. Haddii aad u baahan tahay dheelitirro kala gooni ah, tusaale ahaan laba canshuurood oo kala duwan oo la siiyo laba hay'adood, xisaabo deymeed ka samee [liiska xisaabaha](/accountants/chart-of-accounts/) oo ka dooro `Account` ee xeerka canshuurta.

## Xeerarka canshuurta ka dhig kuwo is-buuxiya

Marar dhif ah ayaad rabtaa inaad sadar kasta gacanta ugu doorato xeer canshuureed.

| Qiimaha caadiga ah ku deji | Halka | Saamaynta |
|---|---|---|
| Xisaab | `Settings` → `Chart of Accounts` → xisaabta → `Autofill` → `Tax Code` | Doorashada xisaabta ee sadarka ayaa xeerka buuxisa |
| Shay kayd ah ama shay aan kayd ahayn | Shayga → `Autofill` → `Tax Code` | Doorashada shayga ayaa xeerka buuxisa |

## Beddelidda heer

Marka dowladdu heer beddesho, heerka cusub **u samee xeer canshuureed oo cusub**, kii horena ka dhig `Inactive`. Ha tafatirin heerka xeerka jira: taasi waxay dib u xisaabin lahayd canshuurta dhaqdhaqaaq kasta oo hore oo isticmaalay.

Xeer aan shaqaynayn mar dambe laguuma soo bandhigo markaad sadar u dooranayso xeer canshuureed. Dhaqdhaqaaqyadii hore way haystaan, waadna ka saari kartaa calaamadda `Inactive` haddii xeerka dib loo isticmaalo. Xeer la isticmaalay lama tirtiri karo. Haddii xeerkii hore magac kale loo bixiyo, tusaale ahaan “GST 10% (ilaa 2025)”, warbixinnadii hore way sahlanaanayaan in la akhriyo.

## Xiga

- [Canshuurta dhaqdhaqaaqyada](/tax/tax-on-transactions/): cadadyada ay canshuurtu ku jirto iyo kuwa aanay ku jirin.
- [Warbixinnada canshuurta](/tax/tax-reports/): tirooyinka bayaankaaga, iyo bixinta canshuurta.
