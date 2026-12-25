---
title: "Asetet fikse dhe zhvlerësimi"
description: "Regjistroni pajisjet, automjetet dhe ndërtesat, shpërndajeni koston e tyre në vitet që i përdorni dhe trajtoni shitjen ose nxjerrjen e tyre jashtë përdorimit."
sourceHash: "60f9b8881bfa"
---
Aset fiks është diçka që biznesi e blen për ta përdorur disa vjet: një automjet, një makineri, një kompjuter, mobilie, një ndërtesë. Kostoja e tij nuk është shpenzim i vitit kur e blini. Ajo shpërndahet gjatë jetës së tij të dobishme. Pjesa që ngarkohet çdo vit quhet **zhvlerësim** (në praktikën kontabël njihet edhe si amortizim).

::: owner
Blini një furgon për 20,000 dhe prisni ta përdorni pesë vjet. Po të binte e gjithë shuma 20,000 mbi fitimin e këtij viti, ky vit do të dukej shumë keq dhe katër vitet e tjera tepër mirë, ndonëse furgoni ka punuar njësoj në secilin. Zhvlerësimi i ngarkon çdo viti një pjesë.
:::

## Tri llogaritë

| Llogaria | Lloji | Mban |
|---|---|---|
| `Fixed assets, at cost` | Aset | Sa keni paguar për asetet |
| `Fixed assets, accumulated depreciation` | Aset (negativ) | Gjithë zhvlerësimin e ngarkuar deri tani |
| `Fixed assets - depreciation` | Shpenzim | Zhvlerësimin e ngarkuar në periudhë |

**Vlera në libra** = kostoja − zhvlerësimi i akumuluar. Është vlera me të cilën aseti paraqitet në bilanc.

## 1. Krijoni asetin

Aktivizoni `Fixed Assets` te `Customize`. Klikoni `New Fixed Asset`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Item code` | Opsionale: një numër aseti |
| `Item name` | Për shembull „Furgon shpërndarjeje, ABC-123“ |
| `Description` | Opsionale: numri serial, vendndodhja |
| `Depreciation rate` | Përqindje në vit. Përdoret nga tabela e llogaritjes së zhvlerësimit |
| `Division` | Nëse përdorni sektorë |
| Llogaritë e kontrollit | Nëse keni krijuar të përshtatura, për koston dhe për zhvlerësimin e akumuluar |
| `Custom depreciation expense account` | Për ta ngarkuar zhvlerësimin e këtij aseti në një llogari tjetër shpenzimi |

Nuk ka fushë për koston. Kostoja vjen nga transaksioni me të cilin e keni blerë.

## 2. Regjistroni blerjen

Në pagesën ose faturën e blerjes për asetin:

1. Në rresht, zgjidhni llogarinë `Fixed assets, at cost`.
2. Zgjidhni asetin në fushën `Fixed asset` që shfaqet.
3. Shkruani shumën.

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Asetet fikse, në kosto (Furgon shpërndarjeje) | 20,000.00 | |
| Mjetet monetare dhe ekuivalentët e tyre | | 20,000.00 |

`Acquisition cost` e asetit shfaqet tani në skedën `Fixed Assets`.

Krijimi i asetit nuk regjistron asgjë në llogaritë tuaja. Derisa të regjistroni blerjen, ai qëndron në skedën `Fixed Assets` pa kosto. Cilin dokument përdorni varet nga mënyra si keni paguar:

| Si e keni blerë | Regjistroni |
|---|---|
| E keni paguar menjëherë nga një llogari bankare ose arkë | Pagesë |
| Me kredi nga një furnitor | [Faturë blerjeje](/purchases/purchase-invoices/) |
| Dikush ka paguar nga xhepi i vet | [Kërkesë për rimbursim shpenzimesh](/purchases/expense-claims/) |
| Me një hua që e ka paguar shitësin drejtpërdrejt | [Regjistrim kontabël](/accountants/journal-entries/): debitoni `Fixed assets, at cost` → aseti, kreditoni llogarinë e huas |

::: note Kthimet e huas nuk janë pjesë e asetit
Kur një aset paguhet me hua, krijoni më parë një llogari detyrimi për huan. Kthimet shkojnë në atë llogari huaje, kurse interesi në një llogari shpenzimi. Ato nuk e ndryshojnë koston, zhvlerësimin ose vlerën në libra të asetit.
:::

Kostot e mëvonshme që e përmirësojnë asetin, si një motor i ri, shtohen në të njëjtën mënyrë. Riparimet dhe servisimi janë shpenzime të zakonshme.

Nëse e kishit asetin para se të fillonit me Manager, shkruani koston e tij dhe zhvlerësimin deri në atë datë te `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Regjistroni zhvlerësimin

Manager nuk e llogarit zhvlerësimin automatikisht. Zhvlerësimin e regjistroni ju, zakonisht një herë në vit ose një herë në muaj.

Aktivizoni `Depreciation Entries`. Klikoni `New Depreciation Entry`.

| Fusha | Çfarë të shkruani |
|---|---|
| `Date` | Dita e fundit e periudhës |
| `Reference`, `Description` | Opsionale |
| Rreshtat | `Fixed asset` dhe `Amount` për secilin aset |

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Asetet Fikse - zhvlerësimi | 4,000.00 | |
| Asetet fikse, Zhvlerësimi i akumuluar (Furgon shpërndarjeje) | | 4,000.00 |

Manager mbledh atë që shkruani. Në skedën `Fixed Assets`, klikoni shifrën `Depreciation` të një aseti për të parë çdo regjistrim të bërë për të.

::: example Metoda lineare, mujore
Një makinë paketimi kushton 10,500 dhe pritet të zgjasë 10 vjet, pra 120 muaj. Çdo muaj shkruani 10,500 ÷ 120 = 87.50.
:::

### Lërini Manager-it llogaritjen

`Reports` → `Depreciation Calculation Worksheet` i llogarit shumat për ju.

1. Klikoni `New Report` dhe shkruani periudhën.
2. Për secilin aset tregon zhvlerësimin që llogarit, zhvlerësimin që e keni regjistruar tashmë për periudhën dhe diferencën.
3. Klikoni `New Depreciation Entry` në raport. Manager plotëson një regjistrim zhvlerësimi me diferencat, me datën e ditës së fundit të periudhës. Kontrolloni shifrat, ndryshoni ato që duhen dhe klikoni `Create`.

Tabela përdor metodën e **vlerës së mbetur**: në çdo periudhë ajo zbaton `Depreciation rate` të asetit mbi vlerën në libra në fillim të periudhës, në përpjesëtim me numrin e ditëve. Asetet e blera gjatë periudhës zhvlerësohen nga dita kur i keni blerë.

Dy gjëra që duhen ditur:

- **Punoni sipas radhës së datave.** Tabela niset nga vlera në libra e secilit aset në ditën e parë të periudhës. Nëse zhvlerësimi i një periudhe më të hershme nuk është regjistruar ende, ajo vlerë në libra është tepër e lartë, dhe po ashtu edhe rezultati. Regjistroni më parë periudhat e mëhershme.
- **Norma është për 365 ditë.** Zhvlerësimi i një dite është norma vjetore ÷ 365, prandaj një vit i brishtë del fare pak më i lartë se një vit i zakonshëm.

### Krahasimi i dy metodave

| Metoda | Ngarkesa e çdo viti | Ecuria |
|---|---|---|
| Lineare | Kostoja × norma | E njëjtë çdo vit, deri në zero |
| Vlera e mbetur | Vlera në libra × norma | Më e madhe në fillim, më e vogël më vonë, asnjëherë plotësisht zero |

<div data-widget="depreciation"></div>

Nëse përdorni metodën lineare, ose çdo metodë që e parashikojnë rregullat tuaja tatimore, llogaritini shumat vetë dhe shkruajini në regjistrimin e zhvlerësimit. Tabela është lehtësi, jo detyrim.

## Lexoni skedën Asetet Fikse

| Kolona | Kuptimi |
|---|---|
| `Acquisition cost` | Totali i asaj që keni paguar |
| `Depreciation` | Zhvlerësimi i akumuluar |
| `Book value` | Kostoja minus zhvlerësimi |
| `Status` | `Active` ose `Disposed` (i nxjerrë jashtë përdorimit) |

`Reports` → `Fixed Asset Summary` tregon koston, zhvlerësimin dhe vlerën në libra për një periudhë: një regjistër i aseteve fikse.

## 4. Shitni ose nxirrni jashtë përdorimit një aset

Kur një aset shitet, nxirret jashtë përdorimit, humbet ose dhurohet, hiqeni nga bilanci. Përndryshe kostoja dhe zhvlerësimi i akumuluar vazhdojnë të rriten me asete që nuk i keni më.

Veproni në këtë radhë:

1. **Ngarkoni zhvlerësimin** deri në datën e daljes nga përdorimi, nëse kjo është politika juaj.
2. **Nëse e keni shitur, regjistroni më parë shitjen.** Regjistroni një arkëtim (ose një faturë shitjeje, nëse blerësi paguan më vonë) me datë jo më të vonshme se data e daljes nga përdorimi. Në rresht zgjidhni llogarinë `Fixed assets, at cost` dhe pastaj asetin, dhe shkruani çmimin e shitjes. Kjo e pakëson vlerën me të cilën aseti figuron në librat tuaj.
3. **Shënojeni si të nxjerrë jashtë përdorimit.** Ndryshoni asetin, shënoni `Disposed fixed asset`, shkruani datën te `Date of disposal` dhe klikoni `Update`.

Në datën e daljes nga përdorimi Manager heq gjithçka që ka mbetur për asetin te `Fixed assets, at cost` dhe te `Fixed assets, accumulated depreciation`, dhe diferencën e kalon në llogarinë e shpenzimit `Fixed assets - loss on disposal`. Për të përdorur një llogari tjetër, zgjidheni në fushën `Account` që shfaqet pranë datës.

Meqë çmimi i shitjes është hequr tashmë nga aseti, shuma që arrin te `Fixed assets - loss on disposal` është vlera në libra minus çmimi i shitjes: humbja juaj nga shitja. Nëse e keni shitur për më shumë se vlera në libra, ajo është shpenzim negativ, pra fitim. Nëse e keni nxjerrë asetin jashtë përdorimit dhe nuk keni marrë asgjë, ajo është e gjithë vlera në libra.

::: example
Furgoni ka kushtuar 20,000 dhe ka 12,000 zhvlerësim të akumuluar, pra vlera e tij në libra është 8,000. E shisni për 9,500.

Arkëtimi:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Mjetet monetare dhe ekuivalentët e tyre | 9,500.00 | |
| Asetet fikse, në kosto (Furgon shpërndarjeje) | | 9,500.00 |

Dalja nga përdorimi, e bërë nga Manager:

| Llogaria kontabël | Debitim | Kreditim |
|---|--:|--:|
| Asetet fikse, Zhvlerësimi i akumuluar (Furgon shpërndarjeje) | 12,000.00 | |
| Asetet fikse, në kosto (Furgon shpërndarjeje) | | 10,500.00 |
| Asetet Fikse - humbja në rregullime | | 1,500.00 |

Një kredi prej 1,500 në një llogari shpenzimi: fitim prej 1,500 nga shitja.
:::

::: warning Regjistroni shitjen para se të shënoni kutinë
Një aset i nxjerrë jashtë përdorimit nuk mund të zgjidhet më në transaksione të reja, dhe në daljen nga përdorimi përfshihen vetëm shumat me datë jo më të vonshme se data e daljes. Nëse e keni nxjerrë tashmë asetin jashtë përdorimit, ose hiqni shenjën nga kutia, regjistroni shitjen dhe shënojeni sërish, ose regjistroni arkëtimin drejtpërdrejt te `Fixed assets - loss on disposal`. Shifra e fitimit është e njëjtë në të dyja rastet.
:::

`Reports` → `Fixed Asset Summary` tregon gjithë historinë për një periudhë. Për secilin aset, blerjet shfaqen nën `Acquisition cost`, një shitje e regjistruar si më sipër nën `Consideration received`, dhe shumat e hequra në daljen nga përdorimi nën `Profit (loss)`. Një shitje e regjistruar drejtpërdrejt te `Fixed assets - loss on disposal` nuk shfaqet në këtë raport, sepse nuk është regjistruar në aset.

Një aset i nxjerrë jashtë përdorimit mbetet në skedën `Fixed Assets` me statusin `Disposed`, dhe historiku i tij ruhet.

## Shlyerja e gjithë kostos në vitin e parë

Disa rregulla tatimore ju lejojnë ta zbritni gjithë koston e një aseti në vitin kur e blini. Megjithatë krijojeni asetin dhe regjistroni blerjen si më sipër. Pastaj bëni një regjistrim zhvlerësimi për gjithë koston. Aseti mbetet në regjistrin tuaj me vlerë në libra zero, dhe pikërisht kjo duhet: ju e zotëroni ende, dhe nëse e shisni më vonë, çmimi i shitjes është fitim.

Nëse këto rregulla kërkojnë që aseti të mbetet në përdorim për një numër vitesh, mbajeni nën vëzhgim me [fusha të përshtatura](/customize/custom-fields/) tek asetet fikse, për shembull data e vënies në përdorim, metoda e përdorur dhe data kur mbaron periudha. Të shfaqura si kolona, ato e kthejnë skedën `Fixed Assets` në një regjistër që mund ta kontrolloni para se të nxirrni diçka jashtë përdorimit.

## Artikujt me vlerë të vogël

Shumica e bizneseve caktojnë një prag nën të cilin një blerje është thjesht shpenzim, edhe nëse zgjat me vite: një kapëse letrash, një karrige. Rregullat tuaja tatimore mund ta caktojnë këtë prag për ju.
