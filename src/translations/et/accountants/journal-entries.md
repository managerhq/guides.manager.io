---
title: "Pearaamatu kanded"
description: "Millal pearaamatu kannet kasutada ja millal mitte, kuidas vormi täita ning levinud korrigeerimised koos näidetega."
sourceHash: "f523927e0799"
---
Pearaamatu kanne on Manageris ainus koht, kus sisestad deebeti ja kreediti ise. See on mõeldud korrigeerimiste jaoks, mida ükski teine dokument ei kata.

## Millal seda kasutada ja millal mitte

Kui asja jaoks on olemas oma vahekaart, kasuta alati seda. See annab sulle nummerduse, staatused, väljavõtted ja aruanded, mida pearaamatu kanne ei anna.

| Ära kasuta pearaamatu kannet | Kasuta selle asemel |
|---|---|
| Laekunud või tasutud raha jaoks | `Receipts`, `Payments` |
| Raha liigutamiseks oma kontode vahel | `Inter Account Transfers` |
| Müükide ja ostude jaoks, mille eest tasutakse hiljem | `Sales Invoices`, `Purchase Invoices` |
| Palkade jaoks | `Payslips` |
| Kulumi jaoks | `Depreciation Entries` |
| Laovaru kadude jaoks | `Inventory Write-offs` |
| Algsaldode jaoks | `Settings` → `Starting Balances` |

Kasuta pearaamatu kannet järgmistel juhtudel:

- Viitvõlad ja ettemaksed perioodi lõpus
- Valele kontole pandud summa parandamine, kui algset dokumenti ei saa muuta
- Kasumi jaotamine osanike kapitalikontodele
- Dividendi väljakuulutamine
- Laenule lisatud intressi kirjendamine
- Lootusetu nõude mahakandmine
- Ümberliigitamine bilansikontode vahel

## Vormi täitmine

Ava `Journal Entries` ja klõpsa `New Journal Entry`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Kuupäev, mille kohta korrigeerimine käib |
| `Reference` | Number. Märgi ruut `Automatic reference`, et Manager nummerdaks kanded sinu eest |
| `Narration` | Miks kanne tehakse. Kirjuta see inimesele, kes loeb seda kahe aasta pärast |
| `Currency` | Ainult siis, kui kanne on välisvaluutas |

Igal real on:

| Veerg | Mida sisestada |
|---|---|
| `Account` | Konto. Kontrollkontod küsivad klienti, tarnijat, töötajat, vara ja nii edasi |
| `Description` | Valikuline täpsustus rea kohta |
| `Debit` või `Credit` | Summa, ainult ühel poolel |
| `Tax Code` | Ainult siis, kui rida peab kajastuma maksuaruannetes. Vaata [Käibemaksu koodiga read](#lines-with-a-tax-code) |
| `Project`, `Division` | Kui sa neid kasutad ja konto neid lubab |

Ridade lisamiseks klõpsa `Add line`. Kandel peab olema vähemalt kaks rida.

**Deebet peab võrduma kreeditiga.** Töö ajal näitab Manager vahet real `Out of balance`. Loendis näitab veerg `Status` väärtust `Balanced` või `Unbalanced`. Tasakaalustamata kande vahe konteeritakse kontole `Suspense`, nii et raamatupidamine tervikuna on ikkagi tasakaalus.

Valikud ridade all:

- `Column` → `Item`, `Description`, `Qty`: lisaveerud kannete jaoks, mis liigutavad laoartikleid, näiteks [leitud laovaru arvelevõtmine](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: kas käibemaksu koodiga read loetakse maksuaruannetes müükideks või ostudeks.
- `Cash transaction for cash flow statement purposes`: märgi ruut, kui kanne tähistab raha liikumist.

### Käibemaksu koodiga read

Pearaamatu kandes on käibemaksu koodiga summa alati summa **koos** maksuga. Manager jagab selle osadeks: netoosa läheb rea kontole ja maksuosa maksukontole, samale poolele. Käibemaksu koodita read konteeritakse täies ulatuses.

Kui mõnel real on käibemaksu kood, ilmub valik `For tax purposes, this is`. Vali `sale or sale adjustment` või `purchase or purchase adjustment`, et maks jõuaks maksuaruannetes õigele poolele.

::: example Maksustatud kulu tõstmine põhivarasse
Uue veoauto raam maksis 100.00 koos 10% maksuga ja see kirjendati sõidukikuluna, kusjuures maks arvati sisendmaksuna maha. Sinu raamatupidaja otsustab, et kogu 100.00, maks kaasa arvatud, kuulub veoauto soetusmaksumusse ja maksu ei saa maha arvata.

| Konto | Käibemaksu kood | Deebet | Kreedit |
|---|---|--:|--:|
| Põhivarade soetusmaksumus → veoauto | | 100.00 | |
| Liiklusvahendite kulud | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Veoauto soetusmaksumus suureneb 100.00 võrra. Kulu väheneb 90.91 võrra, mis sinna algselt konteeritigi, ja maha arvatud maks 9.09 storneeritakse.
:::

## Näited

Summad on näitlikud. Kontonimed, mis ei ole Manageri sisseehitatud kontode nimed, on kontod, mille looksid ise.

### Kulu kirjendamine viitvõlana

Detsembris tarbitud elektri eest, 400, esitatakse arve jaanuaris.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Elekter | 400.00 | |
| Viitvõlad | | 400.00 |

Kuupäev on 31. detsember. Kui arve jaanuaris saabub, sisesta ostuarve kontole „Viitvõlad“, mitte kontole `Electricity`.

### Ettemakse kirjendamine

Sa maksid 1. oktoobril 1,200 aastase kindlustuse eest ja kirjendasid tasumise kontole „Ettemakstud kulud“. Seisuga 31. detsember on kolm kuud ära kasutatud.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Kindlustus | 300.00 | |
| Ettemakstud kulud | | 300.00 |

### Lootusetu nõude mahakandmine

Klient ei tasu kunagi arvet 1042 summas 950.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Lootusetud nõuded | 950.00 | |
| Laekumata müügiarved → klient → arve 1042 | | 950.00 |

Arve kuvatakse seejärel tasutuna. Tulu jääb sinna, kuhu see algselt kirjendati, nii et sinu müüginäitajad kajastavad müüki endiselt, ja kulu kontol „Lootusetud nõuded“ tasandab selle.

Mahakandmine on raha jaoks, mida sa ei saa kätte. Tagastatud kaup, hinnaalandused ja garantiiga seotud tagasimaksed on [kreeditarved](/sales/credit-notes/), mitte lootusetud nõuded.

**Kui arve sisaldas maksu**, sõltub kanne sinu maksureeglitest. Küsi oma raamatupidajalt, kumb kehtib. Võtame arve summas 350.00 pluss 10% maksu, kokku 385.00.

*Maks tuleb ikkagi tasuda, kuigi sulle ei makstud.* Kanna maha kogu 385.00 ilma käibemaksu koodita. Maks 35.00 saab osaks sinu kahjust.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Lootusetud nõuded | 385.00 | |
| Laekumata müügiarved → klient → arve | | 385.00 |

*Maksu saab tagasi küsida.* Sisesta samad summad, pane rea „Lootusetud nõuded“ käibemaksu koodiks arve käibemaksu kood ja määra valiku `For tax purposes, this is` väärtuseks `sale or sale adjustment`. Manager konteerib 350.00 kontole „Lootusetud nõuded“ ja võtab 35.00 maha kontolt `Tax payable`.

| Konto | Käibemaksu kood | Deebet | Kreedit |
|---|---|--:|--:|
| Lootusetud nõuded | 10% | 385.00 | |
| Laekumata müügiarved → klient → arve | | | 385.00 |

**Kui klient siiski maksab**, ära kustuta mahakandmist. Tee päeval, mil sellest teada saad, vastupidine kanne: deebet `Accounts receivable` kliendi ja arvega, kreedit „Lootusetud nõuded“, sama käibemaksu koodiga, kui seda kasutasid. Arve on jälle tasumata ja sa kirjendad laekumise sellele tavapärasel viisil.

### Kliendi võla tasaarvestamine sinu võlaga talle

Üks ettevõte on nii sinu klient kui ka tarnija. Tema on sulle müügiarve alusel võlgu 1,000 ja sina oled talle ostuarve alusel võlgu 200. Lepite kokku, et tasaarvestate need omavahel.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Maksmata ostuarved → tarnija → ostuarve | 200.00 | |
| Laekumata müügiarved → klient → müügiarve | | 200.00 |

Summa on kahest saldost väiksem. Ostuarve kuvatakse tasutuna ja müügiarvel on jäänud laekuda 800.

Kui tegu on mitme arvega, jäta mõlemal real välja `Invoice` väärtuseks `Automatic`. Manager seob summa kõigepealt kõige varasema maksetähtajaga arvetega.

Pearaamatu kanne on ettevõttesisene kirje, mille puhul ei ole teisele poolele midagi saata, seega leppige tasaarvestus kokku kirjalikult. Kui eelistad dokumente vahetada, väljasta talle kui kliendile [kreeditarve](/sales/credit-notes/) ja sisesta tema kui tarnija kohta [ostu-kreeditarve](/purchases/debit-notes/), kumbki tasaarvestatava summa ulatuses.

### Intressi lisamine laenule

Pank lisas sinu laenujäägile 85 intressi.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Intressikulu | 85.00 | |
| Pangalaen | | 85.00 |

### Kasumi jaotamine osanike vahel

Aasta kasum 60,000 jaotatakse kahe osaniku vahel võrdselt.

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Aruandeaasta kasum (kahjum) | 60,000.00 | |
| Kapitalikontod → Osanik A → Kasumi jaotamine | | 30,000.00 |
| Kapitalikontod → Osanik B → Kasumi jaotamine | | 30,000.00 |

Vaata [Kapitalikontod](/assets/capital-accounts/).

### Dividendi väljakuulutamine

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Aruandeaasta kasum (kahjum) | 10,000.00 | |
| Väljamaksmata dividendid | | 10,000.00 |

Selle hilisem väljamaksmine on tasumine kontole „Väljamaksmata dividendid“.

## Korduvad pearaamatu kanded

Kande jaoks, mida teed iga kuu, näiteks ettemakse kuludesse kandmine, seadista korduv pearaamatu kanne kohas `Settings` → `Recurring Transactions`. Vaata [Korduvad tehingud](/customize/recurring-transactions/).

## Kande storneerimine

Manageris ei ole „storneerimise“ nuppu. Viitvõla storneerimiseks järgmises perioodis ava kanne nupuga `View`, klõpsa `Clone`, muuda kuupäeva ning vaheta deebet- ja kreeditsumma omavahel.
