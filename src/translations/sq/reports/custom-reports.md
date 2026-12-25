---
title: "Raportet e përshtatura dhe pyetjet e avancuara"
navTitle: "Raportet e përshtatura"
description: "Ndërtoni raportin tuaj nga libri i madh, ose pamjen tuaj të çdo liste, duke zgjedhur kolonat, filtrat, renditjen dhe grupimin."
sourceHash: "1ab2f21e90d6"
---
Kur asnjë raport i integruar nuk i përgjigjet pyetjes suaj, Manager ka dy mjete që ju lejojnë të hartoni raportin tuaj. Të dyja kanë të njëjtat katër blloqe ndërtimi:

| Blloku | Përcakton |
|---|---|
| `Select` | Cilat kolona shfaqen |
| `Where` | Cilët rreshta përfshihen |
| `Order by` | Si bëhet renditja |
| `Group by` | Sipas çfarë nxirren totalet |

`Select` është gjithmonë i pranishëm. Tre të tjerët janë kuti: shënoni njërin për të shtuar rreshtat e tij.

| | Raportet e përshtatura | Pyetjet e avancuara |
|---|---|---|
| Punojnë mbi | Transaksionet e librit të madh: çdo regjistrim në biznes | Rreshtat e një skede, si p.sh. faturat e shitjeve ose klientët |
| Gjenden te | `Reports` → `Custom Reports` | Lista rënëse pranë `Search` në çdo listë |
| Të mira për | „Shpenzimet sipas furnitorit“, „shitjet sipas projektit dhe muajit“ | „Faturat e papaguara mbi 1,000“, „klientët në një qytet“ |

## Pyetjet e avancuara

Një pyetje e avancuar është një pamje e ruajtur e një liste.

### Krijimi

1. Hapni skedën, për shembull `Sales Invoices`.
2. Hapni listën rënëse pranë kutisë `Search` dhe klikoni `New Advanced Query`.
3. Jepini një emër te `Name`.
4. Te `Select`, zgjidhni kolonat.
5. Sipas dëshirës, shtoni kushte, renditje dhe grupim.
6. Klikoni `Create`.

Pyetja ruhet për atë skedë. Zgjidheni nga e njëjta listë rënëse sa herë që ju duhet.

### Kushtet

Çdo kusht krahason një kolonë me një vlerë: e barabartë me, përmban, më e madhe se, është bosh e kështu me radhë. Që një rresht të shfaqet, duhet të plotësohen të gjitha kushtet.

### Grupimi

Gruponi sipas një kolone për të marrë një rresht për çdo vlerë. Për kolonat numerike nxirret totali.

### Shembuj

| Skeda | Pyetja | Konfigurimi |
|---|---|---|
| `Sales Invoices` | Të vonuarat sipas klientit | Ku: `Status` është `Overdue`. Grupo sipas: `Customer`. Zgjedh: `Customer`, `Balance due` |
| `Sales Invoices` | Faturat e këtij muaji | Ku: `Issue date` është brenda muajit. Rendit sipas: `Issue date` |
| `Payments` | Pagesat për një përfitues | Ku: `Payee` përmban emrin |
| `Inventory Items` | Artikujt për t'u riporositur | Ku: `Qty to order` është më e madhe se 0. Zgjedh: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Klientët që e kanë kaluar limitin | Ku: `Available credit` është më i vogël se 0 |

Fushat e përshtatura mund të përdoren si kolona, kushte dhe grupe. Kjo është arsyeja kryesore për t'i shtuar: shihni [Fushat e përshtatura](/customize/custom-fields/).

Përdorni `Copy to clipboard` për ta çuar rezultatin në një tabelë llogaritëse.

## Raportet e përshtatura

Një raport i përshtatur kërkon në librin e madh: në çdo debi dhe kredi që Manager e nxjerr nga dokumentet tuaja.

### Krijimi

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Vendosni një emër te `Name` dhe periudhën te `From` dhe `To`.
3. Zgjidhni një vlerë te `Accounting method`.
4. Ndërtoni pyetjen me `Select` dhe, sipas dëshirës, me kushte, renditje dhe grupim.
5. Klikoni `Create`.

Çdo rresht te `Select` bëhet një kolonë. Nëse emri i fushës është i gjatë, shkruani një titull më të shkurtër për të te `Alias`. Kur është shënuar `Group by`, mund të shënoni edhe `Groups to collapse`, që e shfaq çdo grup si një rresht të vetëm totali.

### Çfarë mund të pyesni

Çdo regjistrim i librit të madh njeh datën, llogarinë, shumën, dokumentin nga i cili ka ardhur dhe, sipas rastit, klientin, furnitorin, artikullin e stokut, projektin, sektorin dhe kodin tatimor. Kështu mund të pyesni gjëra si:

| Pyetja | Grupo sipas | Ku |
|---|---|---|
| Shpenzimet sipas furnitorit | Furnitori | Llogaria është në grupet tuaja të shpenzimeve |
| Shitjet sipas projektit | Projekti | Llogaria është llogaria juaj e shitjeve |
| Shpenzimet sipas sektorit dhe llogarisë | Sektori, llogaria | – |

Filloni me një përzgjedhje të vogël dhe një periudhë të shkurtër, shikoni rezultatin, pastaj përmirësojeni.

Dy gjëra i ngatërrojnë shpesh përdoruesit:

- **Rreshtat janë regjistrime, jo dokumente.** Një faturë shitjeje për një artikull stoku regjistrohet në llogaritë e arkëtueshme, shitjet, tatimin, stokun dhe koston e shitjeve, prandaj pa një kusht ajo shfaqet disa herë. Shtoni një kusht `Where` mbi llogarinë, për të mbajtur vetëm regjistrimet që doni.
- **Kushtet lidhen me „dhe“.** Një regjistrim duhet t'i plotësojë të gjitha. Nuk ka „ose“: për të marrë „këtë ose atë“, përjashtoni gjithçka tjetër.

Për të bërë një variant të një raporti, hapeni me `View`, klikoni `Clone` dhe ndryshoni kopjen.

## Kur të përdoret cili

| Ju duhet | Përdorni |
|---|---|
| Një grup tjetër kolonash në një listë | `Edit columns`: shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/) |
| Një listë dokumentesh e filtruar ose me totale | Një pyetje të avancuar |
| Totalet e lëvizjeve të llogarive sipas një dimensioni | Një raport të përshtatur |
| Pasqyrat standarde | [Raportet e integruara](/reports/all-reports/) |
