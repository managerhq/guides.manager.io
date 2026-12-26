---
title: "Hoe Manager die boeke vir jou hou"
navTitle: "Hoe Manager die boeke hou"
description: "Jy teken aan wat gebeur het as 'n kwitansie, betaling of faktuur. Manager omskep dit in dubbelinskrywing. Hier is hoe die twee verband hou."
sourceHash: "1e9c951303ec"
---
Ouer rekeningkundige stelsels, en die meeste handboeke, begin by die joernaal: jy skryf 'n inskrywing en boek dit dan na die grootboek oor. Manager werk andersom. Jy teken aan **wat gebeur het**, met die soort dokument wat 'n besigheid reeds het, en Manager lei die inskrywing daaruit af.

## Jy teken dokumente aan

| Wat gebeur het | Wat jy in Manager invoer | Oortjie |
|---|---|---|
| Geld het in 'n bank- of kontantrekening aangekom | 'n Kwitansie | `Receipts` |
| Geld het 'n bank- of kontantrekening verlaat | 'n Betaling | `Payments` |
| Jy het geld tussen jou eie rekeninge geskuif | 'n Tussenrekening-oorplasing | `Inter Account Transfers` |
| Jy het 'n kliënt gefaktureer wat later sal betaal | 'n Verkoopsfaktuur | `Sales Invoices` |
| 'n Verskaffer het jou gefaktureer en jy sal later betaal | 'n Aankoopsfaktuur | `Purchase Invoices` |
| Jy het 'n kliënt 'n terugbetaling gegee of verminder wat die kliënt skuld | 'n Kredietnota | `Credit Notes` |
| 'n Verskaffer het verminder wat jy skuld | 'n Debietnota | `Debit Notes` |
| Iemand het 'n besigheidskoste uit eie sak betaal | 'n Uitgawe-eis | `Expense Claims` |
| Jy het 'n werknemer se betaling uitgewerk | 'n Betaalstrokie | `Payslips` |
| Enigiets wat nêrens anders pas nie | 'n Joernaalinskrywing | `Journal Entries` |

Elke oortjie word eers aangeskakel wanneer jy dit nodig het. 'n Besigheid wat vir kontant verkoop en geen voorraad het nie, gebruik dalk `Bank and Cash Accounts`, `Receipts` en `Payments` en niks anders nie. Sien [Kies jou oortjies](/start/tabs/).

## Manager maak die inskrywings

Elke dokument het 'n vaste patroon. 'n Paar voorbeelde, elkeen vir 'n bedrag van 100 sonder belasting:

**'n Betaling vir huur uit die bankrekening**

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Huur | 100.00 | |
| Kontant en kontantekwivalente | | 100.00 |

**'n Verkoopsfaktuur vir konsultasiewerk**

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge ontvangbaar | 100.00 | |
| Konsultasie-inkomste | | 100.00 |

**'n Kwitansie van daardie kliënt, wat die faktuur betaal**

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Kontant en kontantekwivalente | 100.00 | |
| Rekeninge ontvangbaar | | 100.00 |

Op die dokumente het jy net gekies “watter bankrekening”, “watter kliënt” en “watter inkomste- of uitgawerekening”. Die ander kant het uit die soort dokument gevolg.

Die volledige lys is in [Wat elke transaksie boek](/reference/postings/).

## Die grootboek is altyd op datum

Manager stoor nie grootboekinskrywings nie. Dit werk hulle uit jou dokumente uit elke keer as dit 'n syfer wys. Drie nuttige dinge volg hieruit:

- **Daar is geen “boek”-stap nie.** 'n Dokument raak die verslae die oomblik wanneer jy dit stoor.
- **Wysiging maak alles reg.** As jy die bedrag, datum of rekening op 'n ou faktuur verander, weerspieël elke verslag die verandering. Daar is niks om terug te skryf en weer in te voer nie.
- **Skrap verwyder dit werklik.** 'n Geskrapte dokument laat geen spoor in die rekeninge nie.

Dié vryheid is die rede waarom Manager ook 'n [sluitdatum](/accountants/lock-date/) het: sodra 'n tydperk finaal is, sluit jy dit sodat niemand dit per ongeluk verander nie.

## Sien die inskrywings agter enige getal

Op die oortjie `Summary` is elke saldo 'n skakel. Klik op die syfer langs `Accounts receivable` en Manager wys wie die geld skuld. Klik op 'n kliënt se saldo en dit lys die fakture en kwitansies waaruit dit bestaan. Klik op die syfer langs 'n uitgawerekening en jy sien elke transaksie daarin, met die kolomme `Debit` en `Credit`.

Wanneer 'n getal verkeerd lyk, is dit hoe jy uitvind hoekom: klik daarop, en hou aan klik totdat jy by die dokument uitkom.

## Rekeninge wat jy nooit hoef te skep nie

Sommige rekeninge verskyn vanself wanneer jy 'n funksie begin gebruik:

| Wanneer jy dit byvoeg | Voeg Manager hierdie rekening by |
|---|---|
| 'n Bank- of kontantrekening | `Cash & cash equivalents` |
| 'n Kliënt | `Accounts receivable` |
| 'n Verskaffer | `Accounts payable` |
| 'n Voorraaditem | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| 'n Werknemer | `Employee clearing account` |
| 'n Vaste bate | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| 'n Belastingkode | `Tax payable` |

Elkeen is 'n enkele lyn op die balansstaat wat baie kleiner saldo's saamtel. `Accounts receivable` is die totaal wat alle kliënte skuld; die bedrag vir elke kliënt is op die oortjie `Customers`. Rekenmeesters noem dit **kontrolerekeninge**. Jy kan hulle hernoem, en jy kan hulle verdeel, maar jy kan hulle nie skrap terwyl die funksie in gebruik is nie. Meer in [Kontrolerekeninge](/accountants/control-accounts/).

Die inkomste- en uitgawerekeninge ontwerp jy self. Sien [Tabel van rekeninge](/accountants/chart-of-accounts/).

## Wanneer Manager nie weet waar om iets te plaas nie

As jy 'n lyn stoor sonder om 'n rekening te kies, gaan die bedrag na 'n rekening met die naam `Suspense`. Dit verskyn net op die oortjie `Summary` wanneer daar iets in is. Behandel dit as 'n doenlysie: klik op die saldo, maak elke transaksie oop en kies die regte rekening. 'n Voltooide stel boeke het geen saldo in `Suspense` nie. Sien [Die Opskort-rekening](/accountants/suspense/).
