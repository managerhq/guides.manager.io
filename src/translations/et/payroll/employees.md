---
title: "Töötajad"
description: "Lisa inimesed, kellele sa palka maksad, ja saa aru saldost, mida Manager igaühe kohta peab."
sourceHash: "8b2e4ff1237c"
---
Vahekaardil `Employees` on inimesed, kellele sa palka maksad. Igaühe kohta peab Manager jooksvat saldot: kui palju ettevõte neile võlgneb või kui palju nemad ettevõttele võlgnevad.

Lülita `Employees` sisse nupu `Customize` alt.

## Kas sul on seda vahekaarti vaja?

::: note Keda loetakse töötajaks
Selle otsustab kohalik seadus. Inimene, kellele makstakse regulaarselt, võib siiski olla osanik või füüsilisest isikust ettevõtja, kelle tasu on [omaniku väljavõte](/assets/capital-accounts/), või alltöövõtja, kes on [tarnija](/purchases/suppliers/). Sisesta inimene töötajana siis, kui see, mida talle maksad, on palk.
:::

Kui palgaarvestuse teenus või sinu raamatupidaja arvutab palgad ja peab iga inimese kohta arvestust, ei pruugi sul vahekaarte `Employees` ja `Payslips` üldse vaja minna. Kirjenda selle asemel iga palgaarvestus mõne koondsummana teenusepakkujalt saadud arvude põhjal: välja makstud palgad ning edasi makstud maksud ja muud summad. See on lihtsam valik seal, kus palgaarvestuse reeglid on keerulised või muutuvad sageli.

Kasuta neid vahekaarte siis, kui tahad, et Manager koostaks palgalipikuid ja peaks iga inimese kohta saldot.

## Töötaja lisamine

Ava `Employees`, klõpsa `New Employee`, täida vorm ja klõpsa `Create`.

| Väli | Mida see teeb |
|---|---|
| `Name` | Trükitakse palgalipikutele |
| `Code` | Valikuline: töötaja number |
| `Address` | Trükitakse palgalipikutele |
| `Email` | Kasutatakse, kui saadad palgalipikuid e-postiga |
| `Currency` | Kui töötajale makstakse välisvaluutas |
| `Division` | Kui kasutad osakondi |
| `Control account` | Kui oled töötajate jaoks loonud kohandatud kontrollkontosid |
| `Inactive` | Peidab inimese, kes on lahkunud. Tema ajalugu jääb alles. Eemalda märge, kui ta tagasi tuleb |

Kui võlgnesid töötajale palka või tema võlgnes sulle raha päeval, mil hakkasid Managerit kasutama, sisesta see kohas `Settings` → `Starting Balances` → `Employees`. Vaata [Algsaldod](/accountants/starting-balances/).

## Töötaja saldo

Iga töötaja saldo on kontol nimega `Employee clearing account`, mis on sinu bilansis kohustiste all.

| Mis juhtub | Mõju saldole |
|---|---|
| Koostad palgalipiku | Suureneb netotasu võrra: sina võlgned töötajale |
| Maksad talle palga välja | Väheneb |
| Ta esitab hüvitamiseks kulud, mille eest ise maksis | Suureneb |
| Annad talle avansi | Väheneb, võimalik et alla nulli: tema võlgneb sulle |

Loend näitab saldot ja staatust:

| `Status` | Tähendus |
|---|---|
| `Paid` | Saldo on null |
| `Unpaid` | Sina võlgned töötajale |
| `Paid in advance` | Töötaja võlgneb sulle või talle on makstud enne palgalipiku koostamist |

Klõpsa saldol, et näha selle taga olevaid palgalipikuid ja tasumisi.

Nupp `Amount to pay` loetleb kõik töötajad, kellele sa raha võlgned, ja see on palgapäeval mugav.

## Tavaline töökord

1. **Koosta** iga töötaja kohta palgaperioodi **palgalipik**. See kirjendab palgakulu ja selle, mida võlgned. Vaata [Palgalipikud](/payroll/payslips/).
2. **Maksa** igale töötajale. Kirjenda tasumine, mille real on `Employee clearing account` ja töötaja.
3. **Maksa maksuhaldurile** ja pensionifondidele summad, mille kinni pidasid.

## Avansid ja laenud töötajatele

Avansi andmiseks kirjenda tasumine kontole `Employee clearing account` → töötaja. Tema staatuseks saab `Paid in advance`. Järgmine palgalipik vähendab seda.

Pikema, paljude kuude jooksul tagasi makstava laenu jaoks võid eelistada eraldi kohandatud töötajate kontrollkontot nimega näiteks „Laenud töötajatele“, et laenud ei seguneks võlgnetava palgaga. Vaata [Kontrollkontod](/accountants/control-accounts/).

Teine võimalus on hoida laen töötaja saldost väljas ja võtta tagasimaksed tema palgast:

1. Loo kontoplaanis varakonto, näiteks „Laenud töötajatele“.
2. Kui annad laenu üle, kirjenda tasumine sellele kontole.
3. Loo kinnipidamise [palgalipiku artikkel](/payroll/payslips/), näiteks „Laenu tagasimakse“, mille kontoks on „Laenud töötajatele“.
4. Lisa see kinnipidamine igale palgalipikule, kuni laen on tagasi makstud.

Iga palgalipik vähendab siis laenu ja töötaja netotasu sama summa võrra. Tavaline konto hoiab ühte kogusummat kõigi töötajate kohta, seega sobib see ettevõttele, kus tuleb jälgida vaid mõnda laenu.

## Aruanded

| Aruanne | Mida see näitab |
|---|---|
| `Employee Summary` | Iga töötaja palgalipikute kogusummad perioodi jooksul |
| `Employee Statements (Transactions)` | Töötaja iga palgalipik ja tasumine |
| `Payslip Summary` | Iga palgalipiku artikli kogusummad perioodi jooksul |
| `Payslip Totals per Item and Employee` | Sama töötajate kaupa |
