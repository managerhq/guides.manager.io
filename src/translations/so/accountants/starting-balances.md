---
title: "Haraayada bilowga"
description: "Sida ganacsi hore u jiray loogu soo geliyo Manager. Doorashada taariikhda bilowga iyo gelinta wixii aad haysatay iyo wixii lagugu lahaa maalintaas."
sourceHash: "54928ee58f72"
---
Ganacsi cusub ma laha wax la soo geliyo: ka bood tilmaan-bixiyahan. Ganacsi hore u jiray wuxuu leeyahay haraayo bangi, qaansheegyo aan la bixin, kayd, qalab iyo deymo maalinta uu bilaabo isticmaalka Manager. Kuwaasi waa haraagiisa bilowga.

## Dooro taariikh bilow

Dooro maalinta dhaqdhaqaaq kasta laga bilaabo lagu gelin doono Manager. Maalinta ugu horraysa ee sannad maaliyadeed ayaa ugu fudud, sababtoo ah tirooyinka waxaad ka qaadan kartaa bayaanka booska maaliyadeed ee xiritaanka sannadkii hore. Maalinta ugu horraysa ee bil kastana way shaqaysaa.

Haraagaaga bilowgu waa haraayada **dhammaadka maalinta ka horraysa**.

Manager ma laha goob taariikhda bilowga ah. Haraaga bilowga si fudud ayaa loo dhigaa ka hor dhaqdhaqaaq kasta oo taariikh leh. Taariikhdaada bilowga waxaad ku ilaalinaysaa inaadan gelin dhaqdhaqaaqyo caadi ah oo taariikhdoodu ka horrayso.

## Halka haraaga bilowga lagu geliyo

Tag `Settings` → `Starting Balances`. Shaashaddu waxay taxaysaa qayb nooc kasta oo xisaab ah oo mid yeelan karta. Fur qayb oo guji `New Starting Balance`.

| Qaybta | Waxa aad geliso |
|---|---|
| `Bank and Cash Accounts` | Xisaabta iyo `Cleared balance` keeda: haraaga ku yaal bayaanka bangiga bilowga |
| `Sales Invoices` | Qaansheeg qayb ahaan la bixiyey ka hor bilowga: qaansheegta iyo `Partial payment` |
| `Purchase Invoices` | Isla sidaas, qaansheegyada iibiyeyaasha |
| `Inventory Items` | Tirooyinka iyo `Average cost` ee shay kasta |
| `Fixed Assets` (hantida joogtada ah) | `Acquisition cost` iyo `Accumulated depreciation` ee hanti kasta |
| `Intangible Assets` | Qiimaha lagu helay iyo qiimo-dhimista la isku daray (amortization) |
| `Investments` | Tirada iyo `Market price` |
| `Employees` | Haddii haraagu yahay `Debit` ama `Credit`, iyo lacagta |
| `Capital Accounts` | `Debit` ama `Credit`, iyo lacagta |
| `Special Accounts` | `Debit` ama `Credit`, iyo lacagta |
| `Balance Sheet Accounts` | Xisaabaha aad adigu samaysay: `Debit` ama `Credit`, iyo lacagta |
| `Exchange Rates` | Sarifka lacag shisheeye kasta bilowga |

Xisaabaha dakhliga iyo kharashku ma laha haraa bilow. Waxay ka bilaabmaan eber.

::: tip Debit mise kredit?
Hantidu waa debit. Deymaha iyo raasumaalku waa kredit. Sidaas darteed deyn lagugu leeyahay waa kredit. Mushahar aad shaqaale u hayso waa kredit. Lacag shaqaale kuu hayo waa debit.
:::

## Xisaabaha bangiga

Haraaga ku muujisan bayaanka bangiga dhammaadka maalinta ka horraysa taariikhdaada bilowga ku geli `Cleared balance`.

Haddii jeegag aad qortay ama dhigaallo aad samaysay aysan weli ku jirin bayaanka, mid kasta u geli bixin ama rasiid caadi ah, oo taariikhdiisu tahay markii la qoray, kana tag isagoo sugaya. Eeg [Is-waafajinta bangiga](/banking/reconciliation/).

Si aad u hubiso, eeg tabka `Bank and Cash Accounts`. `Cleared balance` waa inuu la mid noqdaa bayaanka, `Actual balance`-na waa inuu la mid noqdaa haraaga buugaagtaadii hore, iyadoo `Pending deposits` iyo `Pending withdrawals` ay sameeyaan farqiga.

## Macaamiisha iyo iibiyeyaasha

Macmiil ma laha hal “haraa furitaan”. Manager wuxuu u baahan yahay inuu ogaado qaansheegyada aan la bixin, si bixinnada loo waafajin karo, bayaannada iyo warbixinnada da'da deymuhuna sax u noqdaan.

1. Qaansheeg kasta oo aan la bixin bilowga, ku samee tabka `Sales Invoices` isagoo wata taariikhdiisii soo-saarka, taariikhdiisii bixinta iyo tixraaciisii **asalka ahaa**.
2. Haddii qaansheeg qayb ahaan la bixiyey, tag `Settings` → `Starting Balances` → `Sales Invoices`, guji `New Starting Balance`, dooro qaansheegta oo lacagta hore loo helay ku geli `Partial payment`.

Isla sidaas ku samee iibiyeyaasha adigoo isticmaalaya `Purchase Invoices`.

Macmiil hore kuu sii bixiyey, ama aad lacag-celin u haysay, waxaa loo geliyaa ogeysiis kredit ahaan.

::: warning Qaansheegyada hore iyo faa'iidada sannadkan
Qaansheeg taariikhdeedu ka horrayso taariikhdaada bilowga waxay dakhligeeda ku sidataa taariikhdaas hore. Haddii tabkaaga `Summary` uu muujinayo wakhtiga oo dhan, dakhligaasi wuxuu ku jiraa tirada faa'iidada. Si aad uga saarto, muddada Soo Koobidda ka dhig sannadkaaga maaliyadeed ee hadda: tabka `Summary` guji `Edit`, calaamadee `Show balances for specified period` oo deji taariikhaha. Eeg [Tabka Soo Koobid](/reports/summary/).
:::

## Kaydka

Shay kasta, gudaha `Settings` → `Starting Balances` → `Inventory Items`:

1. Dooro `Inventory Item`.
2. Calaamadee `Qty on hand` oo geli tirada goob kasta ku taal.
3. Haddii aad soo iibsatay alaab aan weli soo gaarin, calaamadee `Qty to receive` oo iibiye ahaan u geli. Haddii aad iibisay alaab aadan weli dhiibin, calaamadee `Qty to deliver` oo macmiil ahaan u geli.
4. Geli `Average cost` ee cutubkiiba. Manager wuxuu muujinayaa `Qty owned` iyo `Total cost`.

Kaddib shayga ku dar qiime cutub si iibkaaga ugu horreeya uu kharash u qaato: eeg [Kharash-xisaabinta kaydka](/inventory/costing/).

::: warning Qaansheegyada hore iyaguna kaydka way dhaqaajiyaan
Qaansheeg aan la bixin oo aad ku geliso taariikhdeedii asalka ahayd weli waxay tirisaa alaabteeda kaydka. Qaansheeg iib oo hore waxay cutubyadeeda ka saartaa kaydka, qaansheeg iibsasho oo horena waxay cutubyadeeda gelisaa kaydka, iyagoo ku dul socda haraaga bilowga. Sidaas darteed tirada bilowga ee shay waa tirada **ka horraysa** qaansheegyadaas:

- wixii aad tirisay ku dar cutubyada ku jira qaansheegyada iibka ee hore ee aan la bixin, oo
- ka reeb cutubyada ku jira qaansheegyada iibsashada ee hore ee aan la bixin.

Haddii alaabta hore loo dhiibay ama loo helay, qaansheegta hore ka calaamadee `Also acts as delivery note` ama `Also acts as goods receipt`. Kaddib hubi in `Qty on hand` ee tabka `Inventory Items` uu la mid yahay wixii dhab ahaan khaanadda saarnaa taariikhdaada bilowga.
:::

## Hantida joogtada ah

Marka hore hanti kasta ku samee tabka `Fixed Assets`. Kaddib hoosta `Starting Balances` → `Fixed Assets` geli `Acquisition cost` keedii asalka ahaa iyo `Accumulated depreciation` ilaa taariikhda bilowga. Farqigu waa qiimaheeda buugga.

## Wax kasta oo kale oo ku jira bayaanka booska maaliyadeed

Deymo, canshuur lagugu leeyahay, kharashaad la galay oo aan la bixin, lacago hore loo bixiyey: xisaabta ku samee liiska xisaabaha, kaddibna haraageeda ku geli hoosta `Balance Sheet Accounts`.

`Tax payable`, habka ugu fudud waa inaad wixii hay'adda canshuuruhu kugu lahayd bilowga u geliso kredit ahaan xisaabtaas.

## Sida ay isu dheelli tirto

Haraa kasta oo bilow ahi dhinaciisa kale si toos ah ayuu ugu diiwaangeliyaa `Retained earnings`. Weligaa ma gelinaysid tiro dheelli-tir, waxbana “dheelli-tirnaan kama baxsana” inta aad shaqada dhexda ku jirto.

Marka aad wax walba geliso, `Retained earnings` waxay la mid tahay hantida oo laga jaray deymaha iyo raasumaalka milkiilayaasha ee bilowga, taas oo ah waxa ay tahay inay ahaato.

## Hubi shaqadaada

1. Fur `Reports` → `Balance Sheet`, samee warbixin taariikhdeedu tahay maalinta ka horraysa taariikhdaada bilowga.
2. Sadar sadar u barbar dhig bayaanka booska maaliyadeed ee xiritaanka ee nidaamkaagii hore.
3. Wadarta `Accounts receivable` barbar dhig liiskaagii hore ee qaansheegyada macaamiisha ee aan la bixin, `Accounts payable`-na barbar dhig qaansheegyada iibiyeyaasha ee aan la bixin.

Haddii `Retained earnings` ay ka duwan tahay nidaamkii hore, wax baa maqan ama dhinac khaldan la geliyey, ama bayaankii hore ee booska maaliyadeed ma dheelli tirnayn. Raadi sababta oo sax haraagaas bilowga. Ha ku diiwaangelin sixid `Retained earnings` si aad tirooyinka ugu khasabto inay is waafaqaan: taasi khaladka way qarinaysaa, xisaab kalena way khaldanaanaysaa.

## Haddii nidaamkaagii hore uu soo saari karo miisaanka tijaabada

U isticmaal liis-hubin ahaan. Sadar kasta oo bayaanka booska maaliyadeed ah oo ku yaal waa inuu ku dhammaadaa Manager isagoo soo maraya mid ka mid ah qaybaha kor ku xusan. Sadarrada faa'iidada iyo khasaaraha ee ku yaal miisaanka tijaabada ee dhammaadka sannadka hore ayay ugu jiraan dakhliga harsan, lamana geliyo.

Haddii aad bilowdo sannad dhexdiis oo aad rabto in dakhliga iyo kharashaadka sannadkan ilaa hadda ay ku jiraan Manager, ama geli dhaqdhaqaaqyadii tan iyo markii sannadku bilaabmay, ama diiwaangeli hal diiwaangelin joornaal oo taariikhdeedu tahay maalinta ka horraysa taariikhdaada bilowga, oo leh wadarta sannadka ilaa hadda ee xisaab kasta oo dakhli iyo kharash ah, kuna dheelli tiran `Retained earnings`.
