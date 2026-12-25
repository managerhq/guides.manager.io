---
title: "Llogaritë e veçanta"
description: "Një vend i përshtatshëm për hua, depozita garancie, garanci të mbajtura dhe çdo gjë tjetër për të cilën ju duhen shumë gjendje të veçanta."
sourceHash: "d98f10bb54f2"
---
Ndonjëherë ju duhen shumë llogari të të njëjtit lloj, secila me gjendjen e vet, që nuk janë as klientë, as furnitorë, as punonjës, as llogari bankare. Po të krijonit për secilën një llogari më vete në planin e llogarive, bilanci juaj do të mbingarkohej. Llogaritë e veçanta e zgjidhin këtë.

Një llogari e veçantë funksionon si një klient ose furnitor: ka gjendjen e vet, dhe të gjitha llogaritë e veçanta të një lloji mblidhen në një rresht të vetëm në bilanc.

## Për çfarë shërbejnë

| Përdorimi | Secila llogari e veçantë është | Llogaria e kontrollit nën |
|---|---|---|
| Hua që keni marrë | Një hua | Detyrimet |
| Hua që keni dhënë | Një huamarrës | Asetet |
| Depozita garancie që mbani nga klientë ose qiramarrës | Një klient ose qiramarrës | Detyrimet |
| Depozita garancie që keni paguar | Një qiradhënës ose furnitor | Asetet |
| Garanci të mbajtura në kontrata | Një kontratë | Asetet ose detyrimet |
| Para të mbajtura në mirëbesim për klientët | Një klient | Detyrimet |
| Llogaritë e huave të drejtorëve ose aksionarëve | Një person | Detyrimet ose asetet |
| Kartat dhuratë dhe krediti i dyqanit | Një kartë ose klient | Detyrimet |

Llogaritë e veçanta janë vetëm llogari bilanci. Nuk mund të përdoren për të ardhura ose shpenzime.

## Konfigurimi

1. Aktivizoni `Special Accounts` te `Customize`.
2. Vendosni se ku e kanë vendin në bilanc. Si parazgjedhje, çdo llogari e veçantë mblidhet në një rresht të quajtur `Special Accounts` nën asetet. Për detyrimet, ose për të ndarë lloje të ndryshme, krijoni llogari kontrolli të përshtatura: `Settings` → `Control Accounts`, për llogaritë e veçanta, `New Control Account`, me një emër si „Hua të pagueshme“ dhe me grupin e duhur të bilancit. Shihni [Llogaritë e kontrollit](/accountants/control-accounts/).
3. Klikoni `New Special Account`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Name` | Për shembull „Hua për pajisje, First Bank“ |
| `Code` | Opsionale |
| `Currency` | Nëse gjendja mbahet në valutë të huaj |
| `Tax Code` | Një kod tatimi i parazgjedhur për transaksionet në llogari, nëse ka |
| `Division` | Nëse përdorni sektorë |
| `Control account` | Llogaria e kontrollit në të cilën mblidhet |

## Përdorimi

Në çdo rresht arkëtimi, pagese, fature ose regjistrimi kontabël, zgjidhni llogarinë e kontrollit (për shembull „Hua të pagueshme“) dhe pastaj llogarinë e veçantë.

::: example Një hua
1. Llogaria e kontrollit „Hua të pagueshme“ nën detyrimet. Brenda saj, llogaria e veçantë „Hua për pajisje, First Bank“.
2. Huaja mbërrin: arkëtim prej 30,000 te „Hua të pagueshme“ → „Hua për pajisje, First Bank“.
3. Çdo muaj ktheni 900, nga të cilat 200 janë interes: pagesë me dy rreshta, 700 në llogarinë e veçantë dhe 200 në një llogari „Shpenzime interesi“.

Skeda `Special Accounts` tregon gjendjen që detyroheni ende.
:::

::: example Depozita e garancisë së një klienti
1. Llogaria e kontrollit „Depozita të mbajtura nga klientët“ nën detyrimet. Një llogari e veçantë për çdo klient.
2. Depozita merret: arkëtim në llogarinë e veçantë.
3. Depozita kthehet: pagesë në llogarinë e veçantë.
:::

::: example Para të mbajtura në mirëbesim
Një administratore pronash mbledh qiranë për pronarët e ndërtesave për të cilat kujdeset. Ajo krijon një llogari kontrolli „Fonde në mirëbesim të pagueshme“ nën detyrimet dhe një llogari të veçantë për çdo pronë. Qiraja e arkëtuar shkon në llogarinë e veçantë të pronës. Paratë që i kalohen pronarit, ose që shpenzohen për pronën, dalin prej saj. Bilanci tregon një rresht të vetëm, sado prona të administrojë ajo, kurse skeda `Special Accounts` tregon çfarë mbahet për secilën.
:::

::: example Krediti i dyqanit
1. Llogaria e kontrollit „Krediti i dyqanit“ nën detyrimet. Një llogari e veçantë për çdo kartë dhuratë ose klient.
2. Shitet një kartë dhuratë për 400: arkëtim në llogarinë e veçantë.
3. Klienti blen diçka për 500 dhe përdor kartën: një arkëtim me dy rreshta, 500 në llogarinë tuaj të shitjeve dhe −400 në llogarinë e veçantë. Klienti paguan 100 të mbeturat.

Llogaria e veçantë është sërish në zero, prandaj i njëjti kredit nuk mund të përdoret dy herë. Gjendjen e një klienti mund ta shihni në skedën `Special Accounts` edhe nëse ai e harron kartën.
:::

Kur një llogari e veçantë nuk nevojitet më, si një hua që është shlyer, ndryshojeni dhe shënoni `Inactive`. Nuk mund të fshihet për sa kohë ka transaksione që i referohen.

## Llogari e veçantë apo diçka tjetër?

| Ju duhet | Përdorni |
|---|---|
| Një ose dy hua | Mjafton një llogari e thjeshtë detyrimi në planin e llogarive |
| Shumë gjendje të të njëjtit lloj | Llogaritë e veçanta |
| Një gjendje për çdo pronar | [Llogaritë e kapitalit](/assets/capital-accounts/) |
| Një gjendje për çdo klient për mallra dhe shërbime | [Klientët](/sales/customers/) |
| Një parapagim nga një klient për një faturë | Vetë llogaria e klientit: shihni [Arkëtimi i pagesave](/sales/getting-paid/) |
