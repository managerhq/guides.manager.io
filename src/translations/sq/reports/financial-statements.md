---
title: "Pasqyrat financiare"
description: "Krijoni pasqyrën e të ardhurave, bilancin, pasqyrën e rrjedhës së parasë dhe pasqyrën e ndryshimeve në kapital, me kolona krahasuese."
sourceHash: "3a6493047119"
---
Pasqyrat financiare janë raportet që u jepni pronarëve, bankave dhe autoriteteve tatimore. Ndodhen në skedën `Reports`, nën `Financial Statements`.

## Si funksionojnë raportet në Manager

Raportet ruhen, ashtu si dokumentet.

1. Klikoni emrin e një raporti. Shihni raportet e atij lloji që i keni krijuar më parë.
2. Klikoni `New Report`.
3. Plotësoni formularin dhe klikoni `Create`.

Raporti llogaritet nga e para sa herë që e hapni, prandaj pasqyron gjithmonë të dhënat tuaja aktuale. Për të bërë versionin e këtij viti, hapni atë të vitit të kaluar, klikoni `Clone` dhe ndryshoni datat.

Ajo që ruan Manager është përkufizimi i raportit: datat, titulli, kolonat dhe opsionet e tij. Shifrat nuk i ruan. Nga kjo rrjedhin dy gjëra:

- Fshirja e një raporti të ruajtur nuk humb asgjë. Mund ta krijoni përsëri dhe të merrni të njëjtat shifra, sepse transaksionet mbeten të paprekura.
- Mund ta përgatitni një raport për gjithë vitin që ditën e parë të vitit. Sa herë që e hapni, ai tregon vitin deri në atë çast.

Çdo shifër në një raport mund të klikohet për të parë transaksionet pas saj. Nga një raport mund të përdorni `Print`, të krijoni një `PDF`, ta dërgoni me `Email`, ose të përdorni `Copy to clipboard` për ta ngjitur në një tabelë llogaritëse.

## Opsionet që kanë shumica e raporteve

| Opsioni | Çfarë bën |
|---|---|
| `Title`, `Description` | Titulli në krye të raportit |
| Kolonat | Një ose më shumë periudha. Shihni më poshtë |
| `Accounting method` | `Accrual basis` ose `Cash basis`. Shihni [Fitimi nuk është para](/concepts/profit-vs-cash/) |
| `Rounding` | Rrumbullakon shifrat, për shembull në njësi të plota ose në mijëshe |
| `Groups to collapse` | Shfaq një grup llogarish si një rresht të vetëm |
| `Show account codes` | Shfaq kodet pranë emrave të llogarive |
| `Exclude zero balances` | Lë jashtë llogaritë bosh |
| `Footer` | Tekst në fund |

## Kolonat krahasuese

Një raport mund të ketë disa kolona. Çdo kolonë ka datat e veta dhe, në disa raporte, sektorin e vet.

Klikoni `Add comparative column` për të shtuar një të tillë. Përdorimet:

| Ju duhet | Kolonat |
|---|---|
| Ky vit përballë vitit të kaluar | Dy kolona me datat e secilit vit |
| Muaj pas muaji | Dymbëdhjetë kolona, një për çdo muaj |
| Degë pas dege | Një kolonë për çdo [sektor](/accountants/divisions-and-projects/), me të njëjtat data |
| Aktuale dhe kumulative | Një kolonë për muajin, një për vitin deri më sot |

## Pasqyra e të ardhurave

Të ardhurat minus shpenzimet për një periudhë. Çdo kolonë ka datat `From` dhe `To`, një emër sipas dëshirës dhe një sektor sipas dëshirës.

Paraqitja e saj, përfshirë nëntotalet si fitimi bruto, vjen nga ana e pasqyrës së të ardhurave e [planit tuaj të llogarive](/accountants/chart-of-accounts/).

Si lexohet:

| Rreshti | Pyetja së cilës i përgjigjet |
|---|---|
| Shitjet minus koston e shitjeve = fitimi bruto | A shisni më shtrenjt sesa ju kushtojnë mallrat? |
| Fitimi bruto minus shpenzimet operative | A e mbulon ky marzh koston e drejtimit të biznesit? |
| `Net profit (loss)` | Çfarë mbetet |

`Profit and Loss Statement by Group` tregon hollësitë e një grupi, gjë e dobishme kur raporti kryesor e ka atë grup të mbledhur në një rresht.

## Bilanci i gjendjës

Asetet, detyrimet dhe kapitali në një datë. Çdo kolonë ka një fushë të vetme `Date`.

`Layout` përcakton renditjen:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` përfshin gjithë fitimin deri në datën e raportit. Nuk ka një rresht të veçantë „fitimi i vitit aktual“: për këtë ndarje përdorni raportin „Pasqyra e ndryshimeve në ekuitet“.

`Balance Sheet by Group` tregon hollësitë e një grupi.

## Pasqyra e rrjedhjës së parasë

Shpjegon pse ndryshoi gjendja bankare gjatë një periudhe, në tri pjesë:

| Pjesa | Përmbajtja tipike |
|---|---|
| Aktivitetet operative | Paratë nga klientët, paratë për furnitorët dhe punonjësit, tatimi |
| Aktivitetet investuese | Blerja dhe shitja e pajisjeve dhe investimeve |
| Aktivitetet financuese | Huatë e marra dhe të kthyera, kontributet dhe tërheqjet e pronarëve |

Ka dy forma: `Direct method`, që rendit paratë e arkëtuara dhe të paguara, dhe `Indirect method`, që nis nga fitimi dhe e rregullon për zërat që nuk janë para.

Në cilën pjesë bien lëvizjet e një llogarie caktohet te vetë llogaria, në fushën `Cash Flow Statement`. Grupet për këtë pasqyrë krijohen te `Settings` → `Cash Flow Statement Groups`.

## Pasqyra e ndryshimeve në ekuitet

Për çdo llogari kapitali gjatë një periudhe: gjendja në fillim, lëvizjet, gjendja në fund. Për `Retained earnings` ajo e tregon fitimin ose humbjen e periudhës si rresht më vete. Këtu e shihni fitimin e vitit të ndarë nga ai i viteve të mëparshme.

## Bilanci vërtetues dhe libri i madh

Nën `General Ledger`:

| Raporti | Tregon |
|---|---|
| `Trial Balance` | Çdo llogari me gjendjen e saj debitore ose kreditore. Totali i debive është i barabartë me totalin e kredive |
| `General Ledger Summary` | Për çdo llogari: gjendjen e çeljes, debitë, kreditë, gjendjen e mbylljes |
| `General Ledger Transactions` | Çdo regjistrim, për të gjitha llogaritë ose për një |

Këto janë ato që do t'ju kërkojë një kontabilist ose auditues.

## Pasqyra nga shifra që i keni tashmë

Ndonjëherë ju duhet një pasqyrë për një periudhë që nuk është regjistruar kurrë në Manager: një bankë kërkon pasqyrën e të ardhurave të vitit të kaluar, ose i doni vitet e mëparshme si kolona krahasuese. Nëse i dini totalet, për shembull nga një tabelë llogaritëse, nuk keni pse të regjistroni çdo transaksion.

1. Krijoni një regjistrim kontabël me datën e ditës së fundit të periudhës.
2. Kreditoni çdo llogari të ardhurash me totalin e saj për periudhën dhe debitoni çdo llogari shpenzimesh me totalin e saj.
3. Balancojeni regjistrimin kundrejt `Retained earnings`: me debi, nëse periudha doli me fitim.
4. Krijoni raportin `Profit and Loss Statement` për atë periudhë. Përsëriteni për çdo periudhë të mëparshme dhe shtojini si kolona krahasuese.

Bilanci nuk preket, sepse fitimi është gjithsesi pjesë e `Retained earnings`. Shihni [Regjistrimet kontabël](/accountants/journal-entries/).

## Buxhetet dhe parashikimet

Nën `Forecasts` në skedën `Reports` ka dy raporte. Ato funksionojnë ndryshe.

### Buxheti

Buxheti është një plan për një periudhë, të cilin e krahasoni me atë që ndodhi në të vërtetë. Ai shkruhet drejtpërdrejt në raport.

1. Klikoni `Profit and Loss Statement (Actual vs Budget)`, pastaj `New Report`.
2. Plotësoni `From` dhe `To`, zgjidhni një vlerë te `Accounting method` dhe një sektor te `Division`, nëse buxheti është për një sektor.
3. Shtoni një rresht për çdo llogari të ardhurash dhe shpenzimesh që po buxhetoni, me shumën për periudhën te `Amount`. Të ardhurat vendosini si numër pozitiv dhe shpenzimet si numra negativë.
4. Sipas dëshirës, shënoni `Exclude zero balances` dhe `Round decimals`. Klikoni `Create`.

Raporti i tregon shifrat faktike dhe ato të buxhetuara krah për krah për atë periudhë. Një raport mban një buxhet. Për një buxhet për çdo muaj, krijoni të parin, pastaj përdorni `Clone` për çdo muaj pasues dhe ndryshoni datat dhe shumat.

Ndërtoni fillimisht [planin tuaj të llogarive](/accountants/chart-of-accounts/): mund të buxhetoni vetëm për llogari që ekzistojnë.

### Parashikimi

Një parashikim i projekton të ardhurat dhe shpenzimet në të ardhmen, duke u nisur nga një shumë fillestare dhe një normë rritjeje.

1. Shkoni te `Settings` → `Forecasts` dhe klikoni `New Forecast`.
2. Te `Date` vendosni datën e shumës së parë të parashikuar dhe te `Repeat` zgjidhni sa shpesh përsëritet, nga `Every day` deri te `Every year`, ose `Never` për një shumë të vetme.
3. Nëse përsëritet, plotësoni `Growth`: përqindjen me të cilën çdo shumë është më e madhe se e mëparshmja. Për rënie përdorni një shifër negative.
4. Shtoni një rresht për çdo llogari, me shumën e saj fillestare te `Amount`. Të ardhurat janë pozitive, shpenzimet negative.
5. Shkoni te `Reports` → `Forecast Profit & Loss Statement` → `New Report` dhe shtoni një kolonë për çdo periudhë që doni të shihni. Ky raport shfaqet pasi të keni një parashikim.

::: example
Një parashikim me datë 1 prill, `Every month`, `Growth` 5%, me shitje 10,000, jep 10,000 në prill, 10,500 në maj dhe 11,025 në qershor.
:::

Çfarë duhet të dini:

- **Çdo parashikim llogaritet në çdo raport parashikimi.** Nuk mund të zgjidhni se cilët përdor një raport. Shënoni `Inactive` te një parashikim për ta lënë jashtë.
- Këtë mund ta përdorni në favorin tuaj. Bëni një parashikim për të ardhurat që rriten me 5% dhe një tjetër për shpenzimet që rriten me 2%, dhe raporti i bashkon.
- Përshtateni `Repeat` me kolonat që keni ndër mend të raportoni. Për kolona mujore, vendosni shuma mujore që përsëriten `Every month`.

Kur të jeni të kënaqur me një parashikim, shkruajini shifrat e tij në një raport buxheti, për t'i ndjekur rezultatet faktike përballë tij.

## Ndarja e pasqyrave me të tjerët

Jepuni raporteve tituj të qartë dhe përfshini periudhën. Nëse dërgoni të njëjtën paketë çdo muaj, mbani një raport të ruajtur të secilit lloj dhe klonojeni çdo muaj.
