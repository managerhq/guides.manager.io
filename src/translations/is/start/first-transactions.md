---
title: "Fyrstu færslurnar þínar"
description: "Hálftíma yfirferð. Bættu við bankareikningi, skráðu greiðslu og innborgun, gerðu reikning á viðskiptamann, fáðu greitt og lestu niðurstöðuna á flipanum Samantekt."
sourceHash: "a1d2e2c4a81c"
---
Þessi yfirferð leiðir nýtt, tómt fyrirtæki í gegnum það sem flest fyrirtæki gera í hverri viku. Notaðu prufufyrirtæki ef þú vilt: stofnaðu eitt sem heitir „Æfing“ á skjánum `Businesses` og fjarlægðu það á eftir. Sjá [Æfðu þig í prufufyrirtæki](/start/practice-business/).

## 1. Kveiktu á flipunum

Smelltu á `Customize` og hakaðu við `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` og `Sales Invoices`. Smelltu á `Update`.

## 2. Bættu við bankareikningi

1. Opnaðu `Bank and Cash Accounts` og smelltu á `New Bank or Cash Account`.
2. Sláðu inn í reitinn `Name` það sem þú kallar reikninginn, til dæmis „Tékkareikningur fyrirtækisins“.
3. Smelltu á `Create`.

Reikningurinn byrjar á núlli. Ef raunverulegi reikningurinn þinn á þegar inneign læturðu Manager vita af því undir `Settings` → `Starting Balances`. Sjá [Upphafsstöður](/accountants/starting-balances/). Í þessari yfirferð skaltu láta hann standa á núlli.

Líttu nú á flipann `Summary`. Ný lína hefur birst undir `Assets`: `Cash & cash equivalents`. Manager bætti þeim lykli við fyrir þig.

## 3. Skráðu fé sem eigandinn lagði inn

Þú getur ekki eytt af tómum reikningi, svo skráðu fyrst peninga eigandans.

1. Kveiktu á flipanum `Capital Accounts` með `Customize`, opnaðu hann, smelltu á `New Capital Account`, sláðu inn nafn eigandans og smelltu á `Create`.
2. Opnaðu `Receipts` og smelltu á `New Receipt`.
3. Stilltu reitinn `Date`. Veldu bankareikninginn þinn í reitnum `Received in`.
4. Veldu `Capital Accounts` í reitnum `Account` í fyrstu línunni og veldu síðan eigandann.
5. Sláðu inn 5,000 sem fjárhæð. Smelltu á `Create`.

Á `Summary` stendur `Cash & cash equivalents` í 5,000.00 og sömuleiðis `Capital Accounts` undir `Equity`. Hagnaðurinn er enn núll: peningar eigandans eru ekki tekjur.

## 4. Stofnaðu gjaldalykil og greiddu reikning

Manager kemur ekki með tilbúnum lista yfir tekju- og gjaldalykla. Þú stofnar þá sem fyrirtækið þitt þarf.

1. Farðu í `Settings` → `Chart of Accounts`.
2. Smelltu á `New Account` þeim megin sem `Profit and Loss Statement` er.
3. Gefðu lyklinum heitið „Leiga“ og smelltu á `Create`. Gerðu það sama fyrir „Sala“ og „Skrifstofuvörur“.

Greiddu nú leiguna:

1. Opnaðu `Payments` og smelltu á `New Payment`.
2. Stilltu reitinn `Date` og veldu bankareikninginn í reitnum `Paid from`.
3. Veldu `Other` í reitnum `Payee` og sláðu inn nafn leigusalans.
4. Veldu `Rent` í reitnum `Account` í línunni og sláðu inn 800.
5. Smelltu á `Create`.

`Summary` sýnir nú `Rent` 800.00 undir gjöldum, tap upp á 800.00 og 4,200.00 í bankanum.

## 5. Gerðu reikning á viðskiptamann

1. Opnaðu `Customers`, smelltu á `New Customer`, sláðu inn nafn og smelltu á `Create`.
2. Opnaðu `Sales Invoices` og smelltu á `New Sales Invoice`.
3. Stilltu reitinn `Issue date` og veldu viðskiptamanninn í reitnum `Customer`.
4. Í línunni skaltu slá inn texta í reitinn `Description`, velja `Sales` í reitnum `Account`, slá inn 1 í reitinn `Qty` og 1,500 í reitinn `Unit price`.
5. Smelltu á `Create`.

Nú sérðu reikninginn eins og viðskiptamaðurinn mun sjá hann. Notaðu `Print`, `PDF` eða `Email` til að senda hann.

Athugaðu `Summary`: `Accounts receivable` stendur í 1,500.00 og `Sales` í 1,500.00. Þú ert með 700.00 í hagnað og staðan í bankanum hefur ekki breyst. Salan telst frá dagsetningu reikningsins, hvort sem þú hefur fengið greitt eða ekki.

Í listanum `Sales Invoices` sýnir reikningurinn 1,500.00 í dálkinum `Balance due`.

## 6. Fáðu greitt

1. Opnaðu reikninginn með `View`.
2. Smelltu á `Copy to` og síðan á `New Receipt`.
3. Manager fyllir út viðskiptamanninn, lykilinn `Accounts receivable`, reikninginn og fjárhæðina sem enn er ógreidd. Veldu bankareikninginn í reitnum `Received in` og stilltu reitinn `Date`.
4. Smelltu á `Create`.

Staða reikningsins er nú `Paid in full`. Á `Summary` er `Accounts receivable` aftur komið í núll og í bankanum eru 5,700.00. Hagnaðurinn er enn 700.00, því greiðslan breytti aðeins einni eign (kröfu sem þú áttir) í aðra (peninga).

## 7. Lestu niðurstöðuna

Flipinn `Summary` ætti að sýna:

| Efnahagsreikningur | | Rekstrarreikningur | |
|---|--:|---|--:|
| Banki | 5,700.00 | Sala | 1,500.00 |
| Eigendareikningar | 5,000.00 | Leiga | 800.00 |
| Óráðstafað eigið fé | 700.00 | Hagnaður (tap) | 700.00 |

`Retained earnings` er heiti Manager á hagnaði sem fyrirtækið hefur haldið eftir. Það er alltaf jafnt öllum hagnaði til þessa, svo efnahagsreikningurinn stemmir: 5,700 í eignum, 5,000 frá eigandanum að viðbættum 700 sem fyrirtækið aflaði.

Smelltu á hvaða tölu sem er. Hver þeirra opnar færslurnar sem liggja að baki henni.

## Það sem þú hefur lært

- Peningar inn eru **innborgun**. Peningar út eru **greiðsla**. Hvor um sig þarf banka- eða reiðufjárreikning og lykil sem segir fyrir hvað hún var.
- **Sölureikningur** skráir tekjur daginn sem þú gerir reikninginn, og kröfu á viðskiptamanninn. **Innborgun** á móti `Accounts receivable` gerir kröfuna upp.
- Suma lykla stofnar Manager. Tekju- og gjaldalykla stofnar þú.
- `Summary` sýnir alltaf núverandi stöðu. Það þarf hvorki að bóka neitt sérstaklega né loka neinu.

## Hvert næst

- [Uppsetning fyrir alvöru](/start/setup-checklist/)
- [Banka- og reiðufjárreikningar](/banking/bank-accounts/)
- [Sölureikningar](/sales/sales-invoices/)
- [Bókhald á tíu mínútum](/concepts/the-big-picture/), ef orðin hér að ofan voru ný fyrir þér
