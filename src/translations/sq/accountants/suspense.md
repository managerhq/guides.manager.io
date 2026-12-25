---
title: "Llogaria „Në pritje“"
description: "Çfarë është llogaria „Në pritje“, çfarë e bën një shumë të përfundojë në të dhe si ta zeroni."
sourceHash: "a7119c5a9774"
---
Llogaria `Suspense` është vendi ku Manager e vendos një shumë kur nuk e di se ku bën pjesë ajo. Ajo ju lejon ta ruani një punë të papërfunduar pa u prishur balanci i librave. Manager përdor të njëjtin emër, „Në pritje“, edhe për statusin e transaksioneve bankare që banka nuk i ka përpunuar ende. Ky udhëzues flet vetëm për llogarinë.

Ajo shfaqet në skedën `Summary`, nën `Equity`, vetëm kur ka gjendje. **Një komplet i përfunduar librash nuk ka rresht të llogarisë „Në pritje“.**

Llogarinë `Suspense` nuk mund ta krijoni, ta riemërtoni, ta zhvendosni ose ta fshini, dhe ajo nuk renditet në planin e llogarive. Kudo që një formular shfaq emrin e llogarisë `Suspense` me ngjyrë gri në një fushë llogarie bosh, aty do të shkojë shuma derisa të zgjidhni diçka.

## Çfarë e bën një shumë të përfundojë te llogaria „Në pritje“

| Shkaku | Si ta rregulloni |
|---|---|
| Një rresht në një arkëtim, pagesë ose faturë nuk ka as `Account` dhe as `Item` | Hapni dokumentin dhe zgjidhni llogarinë |
| Transaksione bankare të importuara që nuk janë kategorizuar ende | Kategorizojini: shihni [Importimi i pasqyrave bankare](/banking/import-bank-statements/) |
| Një rresht përdor një llogari kontrolli, por nënllogaria mungon, për shembull `Accounts receivable` pa klient ose `Fixed assets, at cost` pa aset | Zgjidhni klientin, furnitorin, asetin, punonjësin ose nënllogarinë tjetër |
| Një regjistrim kontabël në të cilin debitë dhe kreditë nuk janë të barabarta | Korrigjoni regjistrimin |
| Një arkëtim ose pagesë me kutinë `Fixed total` të shënuar, ku shuma e rreshtave nuk përputhet me totalin | Rregulloni rreshtat ose totalin |
| Një arkëtim ose pagesë pa llogari bankare të zgjedhur | Zgjidhni llogarinë |
| Një artikull jo-stok që nuk ka llogari të caktuar | Caktojani llogarinë artikullit te `Settings` → `Non-inventory Items` |
| Një artikull i listëpagesës që nuk ka llogari të caktuar | Caktoni llogarinë te `Settings` → `Payslip Items` |
| Një kërkesë për rimbursim shpenzimesh ku nuk është zgjedhur asgjë te `Paid by` | Hapni kërkesën dhe zgjidhni kush ka paguar |

## Zerojeni

1. Në skedën `Summary`, klikoni gjendjen e llogarisë `Suspense`.
2. Manager rendit çdo transaksion që kontribuon në të.
3. Hapeni secilin me `Edit` dhe plotësojeni.

Kur të rregullohet i fundit, rreshti zhduket.

::: warning Mos e zeroni llogarinë „Në pritje“ me një regjistrim kontabël
Një regjistrim kontabël që e kalon gjendjen diku tjetër e zhduk rreshtin dhe e lë çdo transaksion me të meta ashtu siç ishte. Atëherë si bilanci i gjendjes, ashtu edhe pasqyra e të ardhurave janë të gabuara, dhe problemet gjenden shumë më vështirë. Rregulloni vetë transaksionet.
:::

::: tip Shumë njëherësh
Nëse dhjetëra transaksione ndodhen te llogaria „Në pritje“ për të njëjtën arsye, për shembull qindra rreshta bankarë të importuar, mos i rregulloni një nga një. Përdorni [rregullat bankare](/banking/bank-rules/) për rreshtat e importuar, ose `Batch Update` për gjithçka tjetër. Shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/).
:::

## A duhet të kontabilizoj ndonjëherë me qëllim te llogaria „Në pritje“?

Ndonjëherë, për pak kohë. Nëse mbërrijnë para dhe nuk e dini ende se për çfarë janë, regjistrimi i tyre pa llogari është më i mirë se hamendësimi: ato do të qëndrojnë te llogaria `Suspense`, ku nuk mund t'i harroni. Kthehuni dhe rregullojeni sapo ta merrni vesh.

Mos e përdorni si vend të përhershëm për asgjë, dhe zerojeni përpara se të nxirrni raporte për një deklaratë tatimore ose për kontabilistin tuaj.
