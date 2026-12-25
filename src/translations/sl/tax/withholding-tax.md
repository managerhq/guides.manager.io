---
title: "Davčni odtegljaj"
description: "Kadar morajo stranke del svojega dolga do vas zadržati in ga plačati državi ali kadar morate vi enako ravnati pri dobaviteljih."
sourceHash: "342a3184fd9f"
---
V nekaterih državah mora plačnik računa zadržati določen odstotek in ga v imenu dobavitelja plačati davčnemu organu. Dobavitelj prejme manj denarja in dobi potrdilo, s katerim davek uveljavlja kot odbitek.

To ni isto kot prometni davek, DDV ali GST, ki jih urejate z [davčnimi kodami](/tax/tax-codes/). Če pri vas davčnega odtegljaja ni, to stran preskočite.

Prav tako ni isto kot davek, odtegnjen od plač zaposlenih, ki je odtegljaj na [plačilni listi](/payroll/payslips/).

Manager obvlada obe smeri.

| Smer | Kdo odtegne | Nastavitev |
|---|---|---|
| Terjatev | Vaše stranke odtegnejo od zneska, ki vam ga plačajo | `Withholding tax receivable` |
| Obveznost | Vi odtegnete od zneska, ki ga plačate dobaviteljem | `Withholding tax payable` |

## Vklop

Odprite `Settings` → `Withholding tax` in označite eno ali obe možnosti. Vsaka doda svoj bilančni konto in potrditveno polje `Withholding tax` na računih.

Davčni odtegljaj se evidentira samo na računih. Prejem ali plačilo takega potrditvenega polja nima, zato je treba prodajo z odtegljajem vnesti kot izdani račun, tudi če je plačana takoj.

## Kadar stranke odtegnejo vam

### Na računu

Na izdanem računu označite `Withholding tax` in vnesite odstotek v polje `Rate` ali znesek v polje `Amount`.

Stopnja iz polja `Rate` se uporabi na skupni znesek računa, vključno z morebitnim prometnim davkom, DDV ali GST na njem. Če je vaše pravilo drugačno, na primer odstotek od zneska pred davkom ali različne stopnje za različne vrstice, številko izračunajte sami in jo vnesite v polje `Amount`.

Skupni znesek računa se ne spremeni. Odtegnjeni del se odšteje od tega, kar vam stranka dolguje, in prenese na ločen saldo, ki se prav tako vodi po strankah: `Withholding tax receivable`.

::: example
Račun za 1,000. Stranka mora odtegniti 10 %.

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti prejemov (stranka) | 900.00 | |
| Terjatev za davčni odtegljaj (stranka) | 100.00 | |
| Prodaja | | 1,000.00 |

Stranka vam plača 900 in račun je plačan v celoti.
:::

Zavihek `Customers` ima stolpec `Withholding tax receivable`, ki kaže, koliko je vsaka stranka odtegnila, a za to še ni predložila potrdila.

[Dobropis](/sales/credit-notes/) ima enako potrditveno polje `Withholding tax`. Uporabite ga, kadar izdajate dobropis za račun, pri katerem je bil davek odtegnjen, da se zmanjša tudi odtegnjeni znesek.

### Ko prispe potrdilo

Stranka vam izroči potrdilo, ki dokazuje, da je 100 plačala davčnemu organu.

Najhitreje gre z zavihka `Customers`: kliknite številko pri stranki v stolpcu `Withholding tax receivable` in nato `New Receipt`. Stranka je že izpolnjena. Izpolnite polja `Date`, `Amount` in `Description`, kamor vpišete na primer številko potrdila.

Lahko pa z gumbom `Customize` vklopite zavihek `Withholding Tax Receipts` in kliknete `New Withholding Tax Receipt`. Na zavihku so navedena vsa potrdila, ki ste jih evidentirali.

| Konto | V breme | V dobro |
|---|--:|--:|
| Davčni odtegljaj | 100.00 | |
| Terjatev za davčni odtegljaj (stranka) | | 100.00 |

Konto `Withholding tax` je sredstvo: davek, ki je bil v vašem imenu že plačan in ga lahko pobotate s svojo davčno obveznostjo. Konto se prikaže, ko evidentirate prvo potrdilo o davčnem odtegljaju.

### Ko odbitek uveljavite v davčnem obračunu

Odbitek uveljavite v davčnem obračunu, ne v Managerju. Potem znesek, ki ste ga uveljavili, počistite s [temeljnico](/accountants/journal-entries/), ki knjiži v dobro konta `Withholding tax`. Kaj knjižite v breme, je odvisno od tega, čigav davek je bil z njim plačan:

| Davek je | V breme |
|---|---|
| Davek podjetja, na primer davek od dohodkov pravnih oseb | Konto stroškov za davek ali konto davčne obveznosti, ki ga zmanjšuje |
| Lastnikova osebna dohodnina, kot pri samostojnem podjetniku ali osebni družbi | Lastnikov kapitalski račun, kot umik kapitala |

| Konto | V breme | V dobro |
|---|--:|--:|
| Stroški davka od dohodkov | 100.00 | |
| Davčni odtegljaj | | 100.00 |

Kaj velja za vas, vam bo povedal vaš računovodja.

## Kadar vi odtegnete dobaviteljem

### Na prejetem računu

Prejeti račun vnesite v polnem znesku, z običajnimi konti in davčnimi kodami. Nato označite `Withholding tax` in vnesite stopnjo ali znesek. Odtegljaj ni vaš strošek: strošek ostane v polnem znesku, zmanjša se samo to, kar dolgujete dobavitelju.

::: example
Račun dobavitelja za 2,000. Odtegniti morate 5 %.

| Konto | V breme | V dobro |
|---|--:|--:|
| Svetovalne storitve | 2,000.00 | |
| Konti plačil (dobavitelj) | | 1,900.00 |
| Obveznosti za davčni odtegljaj (dobavitelj) | | 100.00 |

Dobavitelju plačate 1,900.
:::

Zavihek `Suppliers` ima stolpec `Withholding tax payable`.

### Plačilo davčnemu organu

Na zavihku `Suppliers` kliknite številko pri dobavitelju v stolpcu `Withholding tax payable` in nato `New Payment`. Plačilo se odpre z vrstico, v kateri so konto `Withholding tax payable`, dobavitelj in dolgovani znesek že izpolnjeni. Izberite bančni račun in shranite.

Začnete lahko tudi na zavihku `Payments`: v vrstici izberite konto `Withholding tax payable` in nato dobavitelja.

| Konto | V breme | V dobro |
|---|--:|--:|
| Obveznosti za davčni odtegljaj (dobavitelj) | 100.00 | |
| Denarna sredstva | | 100.00 |

S tem se ne spremeni to, kar dolgujete dobavitelju. Preostalih 1,900 mu plačajte kot običajno.

Če morate dobaviteljem izdati potrdilo ali jih navesti v obračunu, zaslon za vsako številko v stolpcu `Withholding tax payable` navaja vse odtegnjene in plačane zneske za tega dobavitelja.

## Kaj preverite v svoji državi

Stopnje, katera plačila so zajeta, ali se odstotek uporabi pred prometnim davkom ali po njem in kakšna so potrdila, je vse odvisno od vaše države. Vprašajte svojega računovodjo ali davčni organ, kadar izračun ni preprost odstotek računa, pa namesto polja `Rate` izpolnite polje `Amount`.
