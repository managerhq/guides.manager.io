---
title: "Starfsmenn"
description: "Bættu við fólkinu sem þú greiðir laun og áttaðu þig á stöðunni sem Manager heldur fyrir hvern og einn."
sourceHash: "8b2e4ff1237c"
---
Flipinn `Employees` geymir fólkið á launaskrá hjá þér. Fyrir hvern starfsmann heldur Manager hlaupandi stöðu: það sem reksturinn skuldar honum, eða það sem hann skuldar rekstrinum.

Kveiktu á flipanum `Employees` með `Customize`.

## Þarftu þennan flipa?

::: note Hver telst starfsmaður
Landslög ráða því. Sá sem fær greitt reglulega getur samt verið sameigandi eða einstaklingur með eigin rekstur, og þá eru greiðslurnar [úttektir eiganda](/assets/capital-accounts/), eða undirverktaki, sem er [birgir](/purchases/suppliers/). Skráðu mann sem starfsmann þegar það sem þú greiðir honum eru laun.
:::

Ef launaþjónusta eða bókarinn þinn reiknar launin og heldur skrár um hvern og einn þarftu ef til vill hvorki `Employees` né `Payslips`. Skráðu þá hverja launakeyrslu sem fáeinar heildarfjárhæðir, eftir tölunum sem þjónustan lætur þig fá: útborguð laun, og skatta og aðrar fjárhæðir sem skilað er. Þetta er einfaldari kosturinn þar sem launareglur eru flóknar eða breytast oft.

Notaðu flipana þegar þú vilt að Manager útbúi launaseðla og haldi stöðu fyrir hvern og einn.

## Bæta við starfsmanni

Opnaðu `Employees`, smelltu á `New Employee`, fylltu út spjaldið og smelltu á `Create`.

| Reitur | Hvað hann gerir |
|---|---|
| `Name` | Prentast á launaseðla |
| `Code` | Valfrjálst: starfsmannanúmer |
| `Address` | Prentast á launaseðla |
| `Email` | Notað þegar þú sendir launaseðla í tölvupósti |
| `Currency` | Ef starfsmaðurinn fær greitt í erlendum gjaldmiðli |
| `Division` | Ef þú notar víddir |
| `Control account` | Ef þú hefur stofnað sérsniðna safnlykla fyrir starfsmenn |
| `Inactive` | Felur þann sem er hættur. Saga hans helst. Taktu hakið af ef hann kemur aftur |

Ef þú skuldaðir starfsmanni laun, eða hann skuldaði þér peninga, daginn sem þú byrjaðir að nota Manager skaltu skrá það undir `Settings` → `Starting Balances` → `Employees`. Sjá [Upphafsstöður](/accountants/starting-balances/).

## Staða starfsmannsins

Staða hvers starfsmanns er geymd á lykli sem heitir `Employee clearing account` og birtist í efnahagsreikningnum þínum undir skuldum.

| Hvað gerist | Áhrif á stöðuna |
|---|---|
| Þú gefur út launaseðil | Hækkar um útborguð laun: þú skuldar honum |
| Þú greiðir honum launin | Lækkar |
| Hann krefst endurgreiðslu á útgjöldum sem hann lagði út fyrir | Hækkar |
| Þú greiðir honum fyrirfram | Lækkar, hugsanlega undir núll: hann skuldar þér |

Listinn sýnir stöðuna í fjárhæð og auk þess greiðslustöðu:

| `Status` | Merking |
|---|---|
| `Paid` | Staðan er núll |
| `Unpaid` | Þú skuldar starfsmanninum |
| `Paid in advance` | Starfsmaðurinn skuldar þér, eða hefur fengið greitt á undan launaseðli |

Smelltu á stöðu til að sjá launaseðlana og greiðslurnar á bak við hana.

Hnappurinn `Amount to pay` telur upp alla starfsmenn sem þú skuldar peninga, sem kemur sér vel á útborgunardegi.

## Venjulegt verklag

1. **Stofnaðu launaseðil** fyrir hvern starfsmann fyrir launatímabilið. Hann skráir launakostnaðinn og það sem þú skuldar. Sjá [Launaseðlar](/payroll/payslips/).
2. **Greiddu** hverjum starfsmanni. Skráðu greiðslu með `Employee clearing account` og starfsmanninum á línunni.
3. **Greiddu skattyfirvöldum** og lífeyrissjóðum fjárhæðirnar sem þú dróst af launum.

## Fyrirframgreiðslur og lán til starfsmanna

Til að greiða fyrirfram skaltu skrá greiðslu á `Employee clearing account` → starfsmanninn. Greiðslustaða hans verður `Paid in advance`. Næsti launaseðill lækkar fyrirframgreiðsluna.

Fyrir lengra lán sem er endurgreitt á mörgum mánuðum gætirðu frekar viljað sérstakan sérsniðinn safnlykil fyrir starfsmenn sem heitir til dæmis „Lán til starfsmanna“, svo lán blandist ekki ógreiddum launum. Sjá [Safnlyklar](/accountants/control-accounts/).

Önnur leið er að halda láninu utan við stöðu starfsmannsins og taka endurgreiðslurnar af launum hans:

1. Stofnaðu eignalykil í lyklarammanum, til dæmis „Lán til starfsmanna“.
2. Þegar þú afhendir lánið skaltu skrá greiðslu á þann lykil.
3. Stofnaðu [launalið](/payroll/payslips/) fyrir frádrátt, til dæmis „Endurgreiðsla láns“, með „Lán til starfsmanna“ sem lykil.
4. Bættu frádrættinum við hvern launaseðil þar til lánið er endurgreitt.

Hver launaseðill lækkar þá lánið og útborguð laun starfsmannsins um sömu fjárhæð. Venjulegur lykill geymir eina samtölu fyrir allt starfsfólk, svo þetta hentar rekstri sem þarf aðeins að fylgjast með fáeinum lánum.

## Skýrslur

| Skýrsla | Sýnir |
|---|---|
| `Employee Summary` | Samtölur launaseðla fyrir hvern starfsmann á tímabili |
| `Employee Statements (Transactions)` | Alla launaseðla og greiðslur starfsmanns |
| `Payslip Summary` | Samtölur hvers launaliðar á tímabili |
| `Payslip Totals per Item and Employee` | Það sama sundurliðað eftir starfsmönnum |
