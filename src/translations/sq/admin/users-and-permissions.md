---
title: "Përdoruesit dhe qasjet"
description: "Në edicionin server dhe në edicionin cloud, jepini secilit person hyrjen e vet dhe vendosni çfarë mund të shohë e të bëjë."
sourceHash: "51271923cc98"
---
Edicioni desktop ka një përdorues të vetëm, i cili mund të bëjë gjithçka, dhe nuk ka kyçje. Skeda `Users` atje ju tregon vetëm se puna me shumë përdorues kërkon edicionin server ose cloud.

Në **edicionin server dhe në edicionin cloud**, secili person ka emrin e vet të përdoruesit dhe fjalëkalimin e vet, dhe ju vendosni çfarë mund të shohë secili.

## Dy role

| Roli | Mund |
|---|---|
| `Administrator` | Të shohë çdo biznes. Të shtojë dhe të heqë biznese. Të shtojë, të ndryshojë dhe të heqë përdorues |
| `Restricted user` | Të shohë vetëm bizneset që i caktoni, dhe brenda secilit vetëm atë që i lejoni |

Mbajeni të vogël numrin e administratorëve.

Përdoruesi me emrin e përdoruesit „administrator“ është i integruar. Ai ekziston gjithmonë dhe është gjithmonë administrator. Administratorët e tjerë, që i shtoni vetë, kanë të njëjtat kompetenca.

::: warning Administratorët shohin çdo biznes
Nëse mbani librat kontabël të disa klientëve pa lidhje me njëri-tjetrin në një server ose në një llogari cloud, mos i bëni administratorë punonjësit e një klienti: ata do të shihnin klientët tuaj të tjerë. Personin përgjegjës për një biznes bëjeni `Restricted user`, caktojini vetëm atë biznes dhe jepini `Full access` në të.
:::

## Shtoni një përdorues

1. Klikoni `Users` në shiritin e sipërm.
2. Klikoni `New User`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Name` | Emri i personit |
| `Email address` | Nevojitet për rivendosjen e fjalëkalimit me email |
| `Username` | Çfarë shkruan personi për t'u kyçur. Ruhet me shkronja të vogla |
| `Password` | Fjalëkalimi i tij i parë. Mund ta ndryshojë vetë |
| `Role` | `Administrator` ose `Restricted user` |
| `Businesses` | Për një përdorues me qasje të kufizuar: cilat biznese mund të hapë |
| `Enforce multi-factor authentication` | Kërkon gjatë kyçjes një kod nga një aplikacion autentikimi |

3. Klikoni `Create`.

Një përdorues me qasje të kufizuar, të cilit i është caktuar një biznes, mund ta hapë atë, por nuk sheh asgjë brenda derisa t'i vendosni qasjet.

Një përdorues nuk është e thënë të jetë një person i vetëm. Një ekip që ndan detyrat mund të ndajë edhe një hyrje, por atëherë `History` nuk ju tregon dot se cili prej tyre e ka bërë një ndryshim.

## Vendosni qasjet

Në ekranin `Users`, klikoni një biznes nën emrin e përdoruesit. Ose, brenda biznesit, shkoni te `Settings` → `User Permissions`.

Zgjidhni `Access type`:

| Lloji i qasjes | Jep |
|---|---|
| `Full access` | Gjithçka në atë biznes, përfshirë `Backup`, `History`, `Rename` dhe `Customize` |
| `Custom access` | Vetëm atë që shënoni |

Me `Custom access` shënoni **skeda** të veçanta, **raporte** të veçanta dhe **konfigurime** të veçanta. Për secilën skedë zgjidhni një nivel:

| Niveli | Përdoruesi mund |
|---|---|
| `View` | Të shikojë |
| `View, Create` | Të shikojë dhe të shtojë |
| `View, Create, Update` | Të shikojë, të shtojë dhe të ndryshojë |
| `View, Create, Update, Delete` | Të bëjë gjithçka në atë skedë |

Nëse jepni qasje te `Bank and Cash Accounts`, mund ta kufizoni përdoruesin edhe në llogari të caktuara.

### Kush mund t'i vendosë qasjet

Administratorët, dhe çdo përdorues me qasje të kufizuar që ka `Full access` në biznes. Një përdorues i tillë e drejton biznesin plotësisht, përfshirë qasjet e përdoruesve të tjerë të tij, te `Settings` → `User Permissions`: klikoni `New User Permissions` dhe shkruani saktësisht `Username` të personit. Ajo që nuk mund të bëjë është të krijojë përdorues ose t'u caktojë biznese. Këtë e bën vetëm një administrator.

Qasjet ruhen brenda biznesit, sipas emrit të përdoruesit. Mund t'i përgatitni para se përdoruesit t'i jepet biznesi. Ato hyjnë në fuqi kur një administrator ia cakton.

Një përdorues me `Custom access` nuk mund ta hapë `User Permissions`. Nëse një përdorues me qasje të pakufizuar e ndryshon qasjen e vet në `Custom access`, nuk mund ta kthejë më mbrapsht. Këtë duhet ta bëjë një administrator.

### Shembuj

| Personi | Qasjet |
|---|---|
| Një asistent shitjesh që lëshon fatura | `Customers`: Shiko, Krijo, Përditëso. `Sales Invoices` dhe `Sales Quotes`: Shiko, Krijo, Përditëso. Asgjë tjetër |
| Një punonjës magazine | `Inventory Items`: Shiko. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Shiko, Krijo |
| Një përgjegjës prodhimi | `Inventory Items`: Shiko. `Production Orders`: Shiko, Krijo |
| Një kontrollues i kredisë që ndjek pagesat | `Customers` dhe `Sales Invoices`: Shiko. `Receipts`: Shiko, Krijo. `Credit Notes` dhe `Late Payment Fees`: Shiko, Krijo, Përditëso. Raporti i vjetërsisë së llogarive të arkëtueshme. Pa `Summary` |
| Dikush që kujdeset për të dhënat e personelit | Vetëm `Employees` |
| Një mbajtës i kontabilitetit | Shumica e skedave me Shiko, Krijo, Përditëso, Fshij. Raportet. Pa `Settings` → `Lock Date` |
| Kontabilisti juaj | `Full access` |
| Një pronar që do vetëm të shikojë | `Summary` dhe raportet: Shiko |

`View, Create` pa `Update` u përshtatet regjistrimeve që nuk duhen ndryshuar pasi futen, si arkëtimet: personi mund të shtojë një, por duhet t'i kërkojë dikujt tjetër ta korrigjojë. Skedat e ndjeshme, si `Capital Accounts` dhe `Payslips`, mund t'u lihen pronarëve.

Një person që nuk ka qasje në një skedë nuk e sheh atë skedë. Një person pa qasje te `Summary` dhe te raportet nuk mund ta shohë fitimin tuaj.

## Kontrolloni çfarë sheh një përdorues

Në ekranin `Users`, `Impersonate` ju kyç si ai përdorues, që të shihni saktësisht çfarë sheh ai. Dilni për t'u kthyer në llogarinë tuaj.

## Kyçja

Përdoruesit shkojnë tek adresa e serverit tuaj ose e llogarisë suaj cloud, shkruajnë emrin e përdoruesit, klikojnë `Next`, pastaj shkruajnë fjalëkalimin dhe klikojnë `Login`.

### Autentikimi me shumë faktorë

Kur `Enforce multi-factor authentication` është shënuar, përdoruesit i shfaqet një kod QR në kyçjen e radhës. Ai e skanon me një aplikacion autentikimi në telefon. Që nga ai çast, për t'u kyçur duhet edhe kodi gjashtëshifror nga aplikacioni.

Aktivizojeni të paktën për administratorët.

### Fjalëkalimet

- Përdoruesit e ndryshojnë fjalëkalimin e vet duke klikuar emrin e tyre në shiritin e sipërm.
- Një administrator mund t'i vendosë kujtdo një fjalëkalim të ri në ekranin `Users`.
- Në edicionin server, në ekranin e kyçjes shfaqet një lidhje `Forgot password?`, nëse serveri është konfiguruar të dërgojë email. Shihni [Edicioni server](/admin/server-edition/).

## Kur dikush largohet

Fshini përdoruesin e tij në ekranin `Users`, ose ndryshojini fjalëkalimin. Ajo që ka futur mbetet, dhe `History` vazhdon ta tregojë emrin e tij pranë saj.

## Kush çfarë ka bërë

`History`, lart djathtas në çdo biznes, regjistron çdo krijim, ndryshim dhe fshirje, me emrin e përdoruesit dhe kohën. Shihni [Historiku, përditësimet dhe mirëmbajtja](/admin/history-and-updates/).

## Logoja juaj në ekranin e kyçjes

Në ekranin `Users`, butoni me figurë pranë `New User` ju lejon të ngarkoni një logo që shfaqet në faqen e kyçjes. Skedari duhet të jetë një PNG më i vogël se 1 MB.

Ka një logo kyçjeje për të gjithë instalimin. Atë e sheh çdo përdorues i çdo biznesi, prandaj një zyrë kontabiliteti që i mban klientët e vet në serverin e saj mund të shfaqë aty logon e vet. Ajo nuk ka të bëjë fare me logon e shtypur në dokumentet e një biznesi, e cila vendoset te `Settings` → `Business Details`.

## Klientët që shohin faturat e veta

Ky është një funksion tjetër: portali i klientit. Shihni [Klientët](/sales/customers/).
