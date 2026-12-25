---
title: "Fundi i vitit dhe fitimi i mbajtur"
description: "Manager nuk ka regjistrim mbylljeje. Si funksionon fitimi i mbajtur, çfarë duhet bërë në fund të një viti financiar dhe një listë kontrolli."
navTitle: "Fundi i vitit"
sourceHash: "44fa56712d7b"
---
Në shumë sisteme kontabiliteti ju „mbyllni vitin“: një proces e kalon fitimin e vitit në fitimin e mbajtur dhe i kthen në zero llogaritë e të ardhurave dhe të shpenzimeve. Manager nuk ka një proces të tillë, sepse nuk i nevojitet.

## Si funksionon

Çdo shumë e kontabilizuar në një llogari të ardhurash ose shpenzimesh llogaritet gjithashtu, në të njëjtin çast, te llogaria `Retained earnings` në bilancin e gjendjes.

Pra:

- **Bilanci i gjendjes përfshin gjithmonë fitimin deri në atë datë.** Në çfarëdo date, llogaria `Retained earnings` është gjithë fitimi dhe humbja e regjistruar ndonjëherë deri në atë datë, plus gjithçka që është kontabilizuar drejtpërdrejt te `Retained earnings`.
- **Pasqyra e të ardhurave thjesht mbledh një interval datash.** Për 1 janar deri më 31 dhjetor ajo tregon atë vit. Një vit i ri nis nga zeroja sepse ju kërkoni data të tjera.

::: owner
Mendoni për një makinë. Kilometrazhi tregon çdo kilometër të përshkuar ndonjëherë: ky është fitimi i mbajtur. Numëruesi i pjesshëm i kilometrave tregon kilometrat që nga çasti kur vendosët të filloni numërimin: kjo është pasqyra e të ardhurave. Të nisësh një vit të ri është si të shtypësh butonin e numëruesit të pjesshëm. Kilometrazhit nuk i ndodh asgjë.
:::

Në skedën `Summary`, rreshti `Net profit (loss)` në të djathtë është tashmë brenda llogarisë `Retained earnings` në të majtë.

## Çfarë do të thotë „kalimi në vitin e ri“ në Manager

Një gjë të vetme: ndryshoni datat që shikoni.

1. Në skedën `Summary` klikoni `Edit`.
2. Shënoni kutinë `Show balances for specified period`.
3. Te `From` vendosni ditën e parë të vitit të ri financiar.
4. Klikoni `Update`.

Për raportet, krijoni një raport të ri, ose klononi atë të vitit të kaluar dhe ndryshojini datat.

## Si ta shihni fitimin e vitit veçmas nga vitet e mëparshme

Bilanci i gjendjes tregon një shifër të vetme `Retained earnings`. Për të parë si përbëhet ajo, përdorni `Reports` → `Statement of Changes in Equity`. Për fitimin e mbajtur, ky raport tregon gjendjen në fillim të periudhës, fitimin ose humbjen e periudhës, lëvizjet e tjera dhe gjendjen në fund.

## Kalimi i fitimit te pronarët

Çfarë ndodh me fitimin varet nga lloji i biznesit. Asgjë nga këto nuk bëhet automatikisht.

| Biznesi | Çfarë ndodh zakonisht | Si |
|---|---|---|
| Tregtar individual | Fitimi i përket pronarit. Shumë e lënë te `Retained earnings`; disa e kalojnë në llogarinë e kapitalit të pronarit | Regjistrim kontabël: debitoni `Retained earnings`, kreditoni `Capital Accounts` → pronari |
| Ortakëri | Fitimi ndahet ndërmjet ortakëve sipas marrëveshjes | Regjistrim kontabël: debitoni `Retained earnings`, kreditoni llogarinë e kapitalit të çdo ortaku |
| Shoqëri | Fitimi mbetet te `Retained earnings` derisa të shpallet një dividend | Regjistrim kontabël: debitoni `Retained earnings`, kreditoni një llogari „Dividendë për t'u paguar“ |

Shembuj të zgjidhur gjenden te [Regjistrimet kontabël](/accountants/journal-entries/).

## Një organizim më i thjeshtë për tregtarët individualë

Nëse jeni pronari i vetëm, i gjithë fitimi është i juaji, dhe po kështu gjithçka që ndodhet te `Retained earnings`. Atëherë mund të bëni fare pa llogaritë e kapitalit dhe pa kalimet e fundvitit.

1. Shkoni te `Settings` → `Chart of Accounts`, klikoni `Edit` pranë `Retained earnings` dhe riemërtojeni, për shembull „Kapitali i pronarit“.
2. Kur futni para në biznes, regjistrojeni arkëtimin kundrejt kësaj llogarie. Kur tërhiqni para, regjistrojeni pagesën kundrejt saj.
3. Jepuni këtyre rreshtave një përshkrim të njëjtë gjithmonë, si „Tërheqje“ dhe „Fonde të futura“.

Bilanci i gjendjes ka atëherë një rresht të vetëm kapitali. Për të parë sa keni tërhequr këtë vit, krijoni një raport `Statement of Changes in Equity` për vitin: lëvizjet në llogari mblidhen sipas përshkrimit, kështu që të gjithë rreshtat me përshkrimin „Tërheqje“ shfaqen si një shifër e vetme pranë fitimit të vitit.

Kjo i përshtatet vetëm një biznesi me një pronar. Me ortakë ose aksionarë ju duhet të dini pjesën e secilit, dhe pikërisht për këtë shërbejnë [llogaritë e kapitalit](/assets/capital-accounts/).

## Lista e kontrollit për fundin e vitit

| Hapi | Udhëzuesi |
|---|---|
| Barazoni çdo llogari bankare me pasqyrën e saj bankare në datën e fundit të vitit | [Barazimi bankar](/banking/reconciliation/) |
| Zeroni llogarinë `Suspense` dhe transaksionet bankare të pakategorizuara | [Llogaria „Në pritje“](/accountants/suspense/) |
| Shqyrtoni raportin `Aged Receivables`. Fshini nga librat borxhet që nuk do të paguhen | [Klientët](/sales/customers/) |
| Shqyrtoni raportin `Aged Payables`. Kontrolloni për fatura furnitorësh që nuk janë regjistruar ende | [Furnitorët](/purchases/suppliers/) |
| Numëroni stokun. Shlyeni mungesat. Ekzekutoni `Inventory Cost Correction` | [Kostoja e stokut](/inventory/costing/) |
| Regjistroni zhvlerësimin e vitit | [Asetet fikse dhe zhvlerësimi](/assets/fixed-assets/) |
| Regjistroni shpenzimet e përllogaritura dhe parapagimet | [Regjistrimet kontabël](/accountants/journal-entries/) |
| Vendosni kurset e këmbimit për datën e fundit të vitit, nëse keni valuta të huaja | [Konfigurimi i valutave](/currencies/setup/) |
| Kontrolloni llogarinë `Tax payable` kundrejt deklaratave tuaja tatimore | [Raportet tatimore](/tax/tax-reports/) |
| Nxirrni pasqyrën e të ardhurave, bilancin e gjendjes dhe bilancin vërtetues | [Pasqyrat financiare](/reports/financial-statements/) |
| Bëni një kopje rezervë dhe ruajeni | [Kopja rezervë dhe rikthimi](/admin/backup/) |
| Caktojeni datën e mbylljes në datën e fundit të vitit | [Data e mbylljes](/accountants/lock-date/) |
| Kalojeni periudhën e skedës `Summary` në vitin e ri | Më sipër |
