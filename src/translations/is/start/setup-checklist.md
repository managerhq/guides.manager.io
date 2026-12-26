---
title: "Uppsetning fyrir alvöru"
navTitle: "Gátlisti fyrir uppsetningu"
description: "Gátlisti til að setja upp raunverulegt fyrirtæki í Manager, í þeirri röð sem kallar á minnsta endurvinnu."
sourceHash: "f716d3b98d47"
---
Farðu einu sinni í gegnum þennan lista. Flest skrefin taka eina mínútu. Hvert þeirra vísar á leiðbeiningarnar sem útskýra það.

## Áður en þú skráir nokkuð

| Skref | Hvar | Leiðbeiningar |
|---|---|---|
| Skráðu nafn, heimilisfang og merki fyrirtækisins | `Settings` → `Business Details` | [Uppsetning og stofnun fyrirtækis](/start/install/) |
| Stilltu grunngjaldmiðilinn | `Settings` → `Currencies` → `Base Currency` | [Setja upp gjaldmiðla](/currencies/setup/) |
| Stilltu snið dagsetninga og talna | `Settings` → `Date & Number Format` | |
| Kveiktu á flipunum sem þú þarft | `Customize` | [Veldu flipana þína](/start/tabs/) |
| Settu inn skattauppsetningu fyrir landið þitt, ef hún er til | `Extensions` á efstu stikunni | [Viðbætur](/customize/extensions/) |

## Byggðu upp grunninn

| Skref | Hvar | Leiðbeiningar |
|---|---|---|
| Stofnaðu tekju- og gjaldalykla | `Settings` → `Chart of Accounts` | [Lyklarammi](/accountants/chart-of-accounts/) |
| Stofnaðu skattkóða (á skjánum „VSK%“), ef þú innheimtir skatt eða færð hann endurgreiddan | `Settings` → `Tax Codes` | [Skattkóðar](/tax/tax-codes/) |
| Bættu við banka- og reiðufjárreikningum | `Bank and Cash Accounts` | [Banka- og reiðufjárreikningar](/banking/bank-accounts/) |
| Bættu við eigendunum | `Capital Accounts` | [Eigendareikningar](/assets/capital-accounts/) |
| Bættu við viðskiptamönnum og birgjum | `Customers`, `Suppliers` | [Viðskiptamenn](/sales/customers/), [Birgjar](/purchases/suppliers/) |
| Bættu við birgðavörum, ef þú ert með vörubirgðir | `Inventory Items` | [Grunnatriði birgða](/inventory/basics/) |
| Bættu við starfsmönnum og launaliðum, ef þú ert með starfsfólk | `Employees`, `Settings` → `Payslip Items` | [Starfsmenn](/payroll/employees/) |
| Bættu við rekstrarfjármunum | `Fixed Assets` | [Rekstrarfjármunir](/assets/fixed-assets/) |

## Færðu inn upphafsstöðuna

Slepptu þessu ef fyrirtækið er glænýtt.

Veldu upphafsdag, yfirleitt fyrsta dag reikningsárs eða mánaðar. Skráðu síðan það sem fyrirtækið átti og skuldaði daginn áður.

| Skref | Hvar |
|---|---|
| Staða bankareikninga | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Ógreiddir reikningar á viðskiptamenn | Skráðu hvern þeirra í `Sales Invoices` með upprunalegri dagsetningu |
| Ógreiddir reikningar frá birgjum | Skráðu hvern þeirra í `Purchase Invoices` með upprunalegri dagsetningu |
| Magn og kostnaðarverð birgða | `Settings` → `Starting Balances` → `Inventory Items` |
| Rekstrarfjármunir: kostnaðarverð og afskriftir til þessa | `Settings` → `Starting Balances` → `Fixed Assets` |
| Lán, staða eigenda og aðrir efnahagslyklar | `Settings` → `Starting Balances` |

Ítarlegar leiðbeiningar eru í [Upphafsstöður](/accountants/starting-balances/).

## Láttu skjölin líta rétt út

| Skref | Hvar | Leiðbeiningar |
|---|---|---|
| Kveiktu á sjálfvirkum reikningsnúmerum og sjálfgefnum greiðsluskilmálum | `Form Defaults` á flipanum `Sales Invoices` | [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/) |
| Bættu greiðslufyrirmælum á reikninga | `Settings` → `Footers` | [Útlitsþemu og síðufætur](/customize/themes-and-footers/) |
| Settu upp tölvupóst | `Settings` → `Email Settings` | [Tölvupóstur](/customize/email/) |

## Verndaðu vinnuna þína

| Skref | Leiðbeiningar |
|---|---|
| Taktu öryggisafrit og ákveddu hve oft þú ætlar að taka það | [Öryggisafritun og endurheimt](/admin/backup/) |
| Í netþjóns- eða skýjaútgáfunni: bættu við notendum og stilltu hvað hver þeirra má gera | [Notendur og aðgangsheimildir](/admin/users-and-permissions/) |

## Farðu yfir þetta

Opnaðu flipann `Summary`.

- Er `Cash & cash equivalents` jafnt samtölu raunverulegrar stöðu bankareikninganna þinna á upphafsdegi, að viðbættu eða frádregnu því sem þú hefur skráð síðan?
- Stemma `Accounts receivable` og `Accounts payable` við það sem viðskiptamenn skulda þér og það sem þú skuldar birgjum?
- Er þar lína sem heitir `Suspense`? Ef svo er skaltu smella á hana og laga það sem í henni er. Sjá [Biðreikningurinn](/accountants/suspense/).
