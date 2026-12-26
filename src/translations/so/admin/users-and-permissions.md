---
title: "Isticmaalayaasha iyo oggolaanshaha"
description: "Daabacaadda server-ka iyo daabacaadda cloud-ka, qof kasta sii soo-gelid u gaar ah oo go'aami waxa uu arki karo iyo waxa uu samayn karo."
sourceHash: "51271923cc98"
---
Daabacaadda desktop-ku waxay leedahay hal isticmaale, oo wax walba samayn kara, mana laha soo-gelid. Tabka `Users` ee halkaas ku yaal wuxuu kuu sheegayaa oo keliya in isticmaalka dad badani uu u baahan yahay daabacaadda server-ka ama daabacaadda cloud-ka.

**Daabacaadda server-ka iyo daabacaadda cloud-ka**, qof kastaa wuxuu leeyahay magac isticmaale iyo eray sir ah oo u gaar ah, adiguna waxaad go'aaminaysaa waxa mid kastaa arki karo.

## Laba door

| Doorka | Wuxuu awoodaa |
|---|---|
| `Administrator` | Inuu arko ganacsi kasta. Inuu ku daro oo saaro ganacsiyo. Inuu ku daro, beddelo oo saaro isticmaalayaal |
| `Restricted user` | Inuu arko oo keliya ganacsiyada aad u qoondayso, mid kasta gudihiisana oo keliya waxa aad u oggolaato |

Tirada maamulayaasha yaree.

Isticmaalaha leh magaca isticmaale “administrator” waa mid ku dhisan. Had iyo jeer wuu jiraa, had iyo jeerna waa maamule. Maamulayaasha kale, ee aad adigu ku darto, isla awoodahaas ayay leeyihiin.

::: warning Maamulayaashu waxay arkaan ganacsi kasta
Haddii aad buugaagta xisaabaadka dhowr macmiil oo aan xiriir lahayn ku hayso hal server ama hal akoon cloud ah, shaqaalaha macmiilka ha ka dhigin maamulayaal: waxay arki lahaayeen macaamiishaada kale. Qofka ganacsi mas'uul ka ah ka dhig `Restricted user`, u qoondee ganacsigaas oo keliya, oo sii `Full access` (helitaan buuxa) ganacsigaas.
:::

## Ku dar isticmaale

1. Guji `Users` ee ku yaal baarka sare.
2. Guji `New User`.

| Goobta | Waxa la geliyo |
|---|---|
| `Name` | Magaca qofka |
| `Email address` | Waxaa loogu baahan yahay in erayga sirta ah iimayl lagu cusboonaysiiyo |
| `Username` | Waxa uu qoro si uu u soo galo. Waxaa lagu kaydiyaa xarfo yaryar |
| `Password` | Eraygiisa sirta ah ee ugu horreeya. Wuu beddeli karaa |
| `Role` (doorka) | `Administrator` ama `Restricted user` |
| `Businesses` | Isticmaale xaddidan: ganacsiyada uu furi karo |
| `Enforce multi-factor authentication` | Waxay soo-gelidda ku xirtaa kood ka yimaadda app xaqiijin (authenticator) |

3. Guji `Create`.

Isticmaale xaddidan oo ganacsi loo qoondeeyey wuu furi karaa, laakiin waxba kama arko gudihiisa ilaa aad oggolaanshihiisa dejiso.

Isticmaale khasab ma aha inuu hal qof ahaado. Koox hawlo wadaagta waxay wadaagi kartaa hal soo-gelid, laakiin markaas `History` kuuma sheegi karto midkooda isbeddel sameeyey.

## Deji oggolaanshaha

Shaashadda `Users`, guji ganacsi ku hoos yaal magaca isticmaalaha. Ama, ganacsiga gudihiisa, tag `Settings` → `User Permissions`.

Dooro `Access type`:

| Nooca helitaanka | Waxa uu siiyo |
|---|---|
| `Full access` | Wax kasta oo ganacsigaas ku jira, oo ay ku jiraan `Backup`, `History`, `Rename` iyo `Customize` |
| `Custom access` | Oo keliya waxa aad calaamadiso |

Marka aad isticmaasho `Custom access` waxaad calaamadinaysaa **tabyo** gaar ah, **warbixinno** gaar ah iyo **dejimo** gaar ah. Tab kasta waxaad u dooranaysaa heer:

| Heerka | Isticmaaluhu wuxuu awoodaa |
|---|---|
| `View` | Inuu eego |
| `View, Create` | Inuu eego oo wax ku daro |
| `View, Create, Update` | Inuu eego, wax ku daro oo wax beddelo |
| `View, Create, Update, Delete` | Wax kasta oo tabkaas ku jira |

Haddii aad siiso helitaanka `Bank and Cash Accounts`, waxaad sidoo kale isticmaalaha ku xaddidi kartaa xisaabo gaar ah.

### Cidda oggolaanshaha dejin karta

Maamulayaasha, iyo isticmaale kasta oo xaddidan oo ganacsiga ku leh `Full access`. Isticmaalaha noocaas ahi ganacsiga si buuxda ayuu u maamulaa, oo ay ku jiraan oggolaanshaha isticmaalayaashiisa kale, isagoo adeegsanaya `Settings` → `User Permissions`: guji `New User Permissions` oo si sax ah u qor `Username` ee qofka. Waxa aanu samayn karin waa inuu isticmaalayaal abuuro ama ganacsiyo u qoondeeyo. Maamule oo keliya ayaa sidaas samayn kara.

Oggolaanshaha waxaa lagu kaydiyaa ganacsiga gudihiisa, iyadoo lagu xirayo magaca isticmaalaha. Waad diyaarin kartaa ka hor inta aan isticmaalaha ganacsiga la siin. Wuxuu dhaqan galaa marka maamule u qoondeeyo.

Isticmaale leh `Custom access` ma furi karo `User Permissions`. Haddii isticmaale helitaan buuxa leh uu helitaankiisa u beddelo `Custom access`, dib uma beddeli karo. Maamule ayaa ku qasban inuu sameeyo.

### Tusaalooyin

| Qofka | Oggolaanshaha |
|---|---|
| Kaaliye iib oo qaansheegyo sameeya | `Customers`: Eeg, Samee, Casriyee. `Sales Invoices` iyo `Sales Quotes`: Eeg, Samee, Casriyee. Wax kale ma jiraan |
| Shaqaale bakhaar | `Inventory Items`: Eeg. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Eeg, Samee |
| Maareeye wax-soo-saar | `Inventory Items`: Eeg. `Production Orders`: Eeg, Samee |
| Kormeere deymeed oo bixinnada daba gala | `Customers` iyo `Sales Invoices`: Eeg. `Receipts`: Eeg, Samee. `Credit Notes` iyo `Late Payment Fees`: Eeg, Samee, Casriyee. Warbixinta “Da'da Deynta Kaa Maqan” (deymaha macaamiisha lagu leeyahay oo loo kala saaray da'dooda). `Summary` ma leh |
| Qof ilaaliya diiwaannada shaqaalaha | `Employees` oo keliya |
| Buug-haye | Tabyada intooda badan oo leh Eeg, Samee, Casriyee, Baabi'i. Warbixinnada. `Settings` → `Lock Date` ma leh |
| Xisaabiyahaaga | `Full access` |
| Milkiile doonaya inuu eego oo keliya | `Summary` iyo warbixinnada: Eeg |

`View, Create` oo aan lahayn `Update` waxay ku habboon tahay diiwaanno aan la beddelin marka la geliyo kaddib, sida rasiidyada: qofku mid wuu ku dari karaa, laakiin waa inuu qof kale ka codsadaa inuu saxo. Tabyada xasaasiga ah, sida `Capital Accounts` iyo `Payslips`, waxaa loo dayn karaa milkiilayaasha.

Qof aan tab helitaan u lahayn ma arko tabkaas. Qof aan helitaan u lahayn `Summary` iyo warbixinnada ma arki karo faa'iidadaada.

## Hubi waxa isticmaale arko

Shaashadda `Users`, `Impersonate` waxay kuu soo gelinaysaa adigoo ah isticmaalahaas, si aad si sax ah u aragto waxa uu arko. Ka bax si aad ugu noqoto akoonkaaga.

## Soo gelidda

Isticmaalayaashu waxay tagaan cinwaanka server-kaaga ama akoonkaaga cloud-ka, waxay geliyaan magacooda isticmaale, waxay gujiyaan `Next`, kadibna waxay geliyaan eraygooda sirta ah oo gujiyaan `Login`.

### Xaqiijinta dhowr-tallaabo ah

Marka `Enforce multi-factor authentication` la calaamadiyo, isticmaalaha waxaa la tusaa kood QR ah soo-gelidda xigta. Wuxuu ku sawiraa (scan) app xaqiijin oo taleefankiisa ku jira. Wixii markaas ka dambeeya, soo-gelidda waxaa sidoo kale loo baahan yahay koodka lixda god ah ee app-ka ka yimaadda.

Ugu yaraan maamulayaasha u shid.

### Erayada sirta ah

- Isticmaalayaashu iyagaa beddela eraygooda sirta ah iyagoo gujinaya magacooda ku yaal baarka sare.
- Maamule wuxuu qof kasta uga dejin karaa eray sir ah oo cusub shaashadda `Users`.
- Daabacaadda server-ka, xiriiriye `Forgot password?` ah ayaa ka soo muuqda shaashadda soo-gelidda haddii server-ka loo habeeyey inuu iimayl diro. Eeg [Daabacaadda server-ka](/admin/server-edition/).

## Marka qof baxo

Ka tirtir isticmaalihiisa shaashadda `Users`, ama beddel eraygiisa sirta ah. Wixii uu geliyey way sii jirayaan, `History` wali waxay muujinaysaa magaciisa oo ku xiran.

## Yaa maxay sameeyey

`History`, oo ku taal geeska kore ee midig ee ganacsi kasta, waxay diiwaangelisaa abuuris, isbeddel iyo tirtirid kasta, iyadoo ay la socdaan magaca isticmaalaha iyo waqtiga. Eeg [Taariikhda, cusboonaysiinta iyo dayactirka](/admin/history-and-updates/).

## Astaantaada oo ku taal shaashadda soo-gelidda

Shaashadda `Users`, badhanka sawirka ee ku xiga `New User` wuxuu kuu oggolaanayaa inaad soo geliso astaan (logo) lagu muujiyo bogga soo-gelidda. Faylku waa inuu ahaado PNG ka yar 1 MB.

Rakibaadda oo dhan waxaa u jirta hal astaan soo-gelid. Isticmaale kasta oo ganacsi kasta ka tirsan wuu arkaa, sidaas darteed xafiis xisaabeed oo macaamiishiisa martigeliya wuxuu halkaas ku muujin karaa astaantiisa. Wax xiriir ah lama laha astaanta ku daabacan dukumentiyada ganacsi, taas oo lagu dejiyo `Settings` → `Business Details`.

## Macaamiisha eegaya qaansheegyadooda

Taasi waa sifo kale: bog macaamiil (customer portal). Eeg [Macaamiisha](/sales/customers/).
