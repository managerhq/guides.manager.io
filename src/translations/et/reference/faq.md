---
title: "Sagedased küsimused ja probleemid"
navTitle: "Sagedased küsimused"
description: "Lühikesed vastused kõige sagedamini esitatavatele küsimustele, igaühe juures link põhjalikule juhendile."
sourceHash: "2faf14128f93"
---
## Alustamine

**Kas lauaarvutiversioon on tõesti tasuta?** Jah. Selles on kõik funktsioonid, ajapiirangut ei ole ja registreerima ei pea. Vaata [Mis on Manager?](/start/what-is-manager/).

**Kus mu andmed asuvad?** Iga ettevõte on omaette failis, kaustas `Manager.io`, mis asub sinu dokumentide kaustas. Vaata [Ettevõtte teisaldamine](/admin/moving-data/).

**Kus on salvestamise nupp?** Ettevõtte kui terviku jaoks seda ei olegi. Iga vorm salvestatakse siis, kui klõpsad `Create` või `Update`.

**Ma näen ainult nelja vahekaarti.** Klõpsa vahekaartide loendi all `Customize` ja märgi need, mida vajad. Vaata [Vali oma vahekaardid](/start/tabs/).

**Ma ei leia välja, mida juhend mainib.** Väljad ilmuvad siis, kui neid saab kasutada. Väli `Tax Code` eeldab, et olemas on mõni käibemaksu kood, `Currency` eeldab välisvaluutat, `Division` osakonda ja `Control account` kohandatud kontrollkontot. Teised väljad on vormil märkeruudu taga peidus.

**Kas kaks inimest saavad lauaarvutiversiooni korraga kasutada?** Ei. Kasuta serveri- või pilveversiooni. Vaata [Kasutajad ja õigused](/admin/users-and-permissions/).

## Vahekaart „Kokkuvõte“

**Mul on konto nimega „Vajadusel vali konto“.** Midagi on lõpetamata. Klõpsa saldot ja paranda iga tehing. Vaata [Selgitamata summade konto](/accountants/suspense/).

**Kasum tundub liiga suur.** Kontrolli järjest: kas kokkuvõtte periood hõlmab rohkem kui ühte aastat ([Vahekaart „Kokkuvõte“](/reports/summary/)); kas laenud või omaniku raha on kirjendatud tuluna ([Ei tulu ega kulu](/concepts/not-income-not-expense/)); kas klientide maksed on lisaks arvele kirjendatud ka müügina ([Raha laekumine](/sales/getting-paid/)); kas mõnel laoartiklil puudub ühiku omahind ([Laoartiklite omahind](/inventory/costing/)).

**Kasum tundub liiga väike.** Seadmed või laovaru on kirjendatud kuluna; tarnijatele tehtud maksed on lisaks ostuarvele kirjendatud ka kuluna; palgamaksed on lisaks palgalipikule kirjendatud ka kuluna.

**Pangakonto saldo on õige, aga kasum ei ole sama mis raha pangas.** Need on kaks eri asja. Vaata [Kasum ei ole raha](/concepts/profit-vs-cash/).

**Kuidas alustada uut majandusaastat?** Muuda vahekaardil `Summary` perioodi alguskuupäeva (väli `From`). Midagi muud ei ole vaja teha. Vaata [Aastalõpp](/accountants/year-end/).

**„Aruandeaasta kasum (kahjum)“ muutub iga päev.** See sisaldab ka tänaseni teenitud kasumit. Nii Manager töötabki. Vaata [Aastalõpp](/accountants/year-end/).

**Kontol „Ümberkanded“ on saldo.** Ülekande üks pool on puudu. Vaata [Kontodevahelised ümberkanded](/banking/transfers/).

## Pank

**Saldo Manageris ei kattu pangas oleva saldoga.** Võrdle väljavõttega saldot `Cleared balance`, mitte saldot `Actual balance`, ja seejärel saldeeri konto. Vaata [Panga saldeerimine](/banking/reconciliation/).

**Importisin väljavõtte kaks korda.** Read, mille kuupäev ja summa kattuvad juba olemasolevate panga kinnitatud tehingutega, jäetakse vahele, nii et tavaliselt ei teki ühtegi duplikaati. Vaata [Pangakonto väljavõtete importimine](/banking/import-bank-statements/).

**Kuidas kirjendada krediitkaarti?** Pangakontona, mis kuulub kohustiste kontrollkonto alla. Vaata [Panga- ja kassakontod](/banking/bank-accounts/).

**Kuidas kirjendada laenu?** Saadud raha läheb kohustiste kontole, mitte tuludesse. Vaata [Erikontod](/assets/special-accounts/).

## Müük ja ost

**Arve on endiselt tasumata, kuigi kirjendasin makse.** Tõenäoliselt kirjendati laekumine tulukontole. See peab minema kontole `Accounts receivable` → klient. Vaata [Raha laekumine](/sales/getting-paid/).

**Klient maksis ette.** Kirjenda laekumine kontole `Accounts receivable` → klient. See arvestatakse tema järgmise arve katteks. Vaata [Raha laekumine](/sales/getting-paid/).

**Kuidas kliendile raha tagastada?** Arvega müügi puhul: müügi-kreeditarve ja seejärel tasumine kontole `Accounts receivable`. Laekumisena kirjendatud sularahamüügi puhul: negatiivne laekumine. Vaata [Kreeditarved ja tagasimaksed](/sales/credit-notes/).

**Kuidas saada automaatsed arvenumbrid?** Märgi ruut `Automatic reference` ja määra see ka kohas `Form Defaults`, et see oleks alati sees. Vaata [Müügiarved](/sales/sales-invoices/).

**Automaatne arvenumber hüppas tohutult suureks.** Mõne varasema arve numbris on tähti või kirjavahemärke, näiteks „INV2018-45“. Manager loeb ainult numbreid, nii et selle väärtuseks saab 201845. Muuda see number tavaliseks arvuks. Vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).

**Kuidas lisada arvetele oma pangarekvisiidid?** Jaluse abil. Vaata [Kujundused ja jalused](/customize/themes-and-footers/).

**Kas saan e-kirjaga saadetavale arvele lisada teisi faile?** Jah. Lisa need kõigepealt arvele manusena ja märgi siis e-kirja saatmise aknas. Vaata [E-post](/customize/email/).

**Kas ma näen, kas klient avas mu e-kirja?** Ei. `Emails` näitab, mis saadeti, kellele ja millal.

**Kas saan e-kirja malli lisada kliendi nime?** Ei. Ainus kohatäide on `{{reference}}`, dokumendi number. Vaata [E-post](/customize/email/).

**Kuidas kanda maha lootusetu nõue?** Vaata [Pearaamatu kanded](/accountants/journal-entries/).

**Kuidas kirjendada allahindlust?** Lülita arvel sisse allahindluse veerg. Kui arve on juba esitatud, koosta müügi-kreeditarve.

## Ladu

**„Kaupa laos“ ei muutu kunagi.** Märgi müügiarvetel ruut `Also acts as delivery note` ja ostuarvetel ruut `Also acts as goods receipt` või kasuta saatelehti ja kauba sissetulekuid. Vaata [Kogused, mida Manager jälgib](/inventory/quantities/).

**Müüdud kaupade kulu on null.** Käivita `Inventory Cost Correction`. Vaata [Laoartiklite omahind](/inventory/costing/).

**Kontol „Negative inventory clearing“ on saldo.** Vaata [Laoarvestuse probleemid](/inventory/troubleshooting/).

**Mis vahe on kogustel „Kaupa laos“ ja „Kogus laos“?** „Kaupa laos“ on see, mis on füüsiliselt sinu käes. „Kogus laos“ on see, mis kuulub sulle. Vaata [Kogused, mida Manager jälgib](/inventory/quantities/).

## Maks

**Maks lisatakse juurde, kuigi mu hinnad juba sisaldavad seda.** Märgi arvel ruut `Amounts are tax inclusive`. Vaata [Maks tehingutel](/tax/tax-on-transactions/).

**Kuidas kirjendada maksuvõla tasumist?** Tasumisena kontole `Tax payable`, ilma käibemaksu koodita. Vaata [Maksuaruanded](/tax/tax-reports/).

**Maksumäär muutus.** Loo uus käibemaksu kood. Vana ära muuda. Vaata [Käibemaksu koodid](/tax/tax-codes/).

**Osa kulust on isiklik.** Jaga see kaheks reaks: ettevõtlusega seotud osa käibemaksu koodiga ja isiklik osa ilma koodita, kirjendatuna omanikule. Vaata [Maks tehingutel](/tax/tax-on-transactions/).

**Ostan välismaalt ja pean maksu ise arvestama.** Kasuta käibemaksu koodi, millel on märgitud `Reverse charged`. Vaata [Käibemaksu koodid](/tax/tax-codes/).

**Klient maksis vähem, sest pidas maksu kinni.** Kirjenda kinnipidamine müügiarvel, mitte laekumisel. Vaata [Kinnipeetav maks](/tax/withholding-tax/).

## Palgaarvestus

**Konto „Töötasude võlg“ saldo aina kasvab.** Tõenäoliselt lähevad palgamaksed kulukontole. Need peavad minema kontole `Employee clearing account` → töötaja. Vaata [Palgalipikud](/payroll/payslips/).

**Kas Manager arvutab palgamakse?** Ei. Summad sisestad sa ise. Vaata [Palgalipikud](/payroll/payslips/).

## Valuuta

**Välisvaluutas saldo näitab tohutut kasumit või kahjumit.** Vahetuskurss puudub või on sisestatud tagurpidi. Vaata [Kursikasumid ja -kahjumid](/currencies/gains-and-losses/).

**Kuidas esitada arvet teises valuutas?** Määra kliendile `Currency`. Vaata [Valuutade seadistamine](/currencies/setup/).

## Andmed

**Kuidas teha varukoopiat?** `Backup`, ettevõtte vaates üleval paremal. Vaata [Varundamine ja taastamine](/admin/backup/).

**Kustutasin midagi kogemata.** Vaata kohta `History`. Vaata [Ajalugu ja uuendused](/admin/history-and-updates/).

**Kuidas saata raamatupidamine oma raamatupidajale?** Saada varukoopia fail või lisa ta kasutajaks. Vaata [Ettevõtte teisaldamine](/admin/moving-data/).

**Kas saan andmeid tabelarvutusest importida?** Jah, funktsiooniga `Batch Create`. Vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).

**Kas saan andmeid tabelarvutusse eksportida?** Jah: `Copy to clipboard` igas loendis ja aruandes.

**Kas saan summa väljale tehte kirjutada?** Jah. Kirjuta `1200/12` või `(40+25)*2` ja Manager kasutab tulemust. Vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).

**Otsing ei leia midagi, kuigi tean, et kirje on olemas.** Otsing vaatab ainult kuvatud veerge. Lisa veerg valikuga `Edit columns`. Vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/).


**Manager ütleb, et vaja on uuemat versiooni.** Fail on salvestatud uuema versiooniga. Uuenda programmi. Vaata [Ajalugu ja uuendused](/admin/history-and-updates/).

## Ikka veel hädas?

Otsi nendest juhenditest lehe ülaosas oleva otsingukasti abil või küsi [foorumist](https://forum.manager.io).
