---
title: "Dažni klausimai ir problemos"
navTitle: "Dažni klausimai"
description: "Trumpi atsakymai į dažniausiai užduodamus klausimus, kiekvienas su nuoroda į išsamų vadovą."
sourceHash: "2faf14128f93"
---
## Darbo pradžia

**Ar darbalaukio leidimas tikrai nemokamas?** Taip. Jame yra visos funkcijos, be laiko apribojimo ir be registracijos. Žr. [Kas yra Manager?](/start/what-is-manager/).

**Kur yra mano duomenys?** Kiekviena įmonė saugoma atskirame faile, aplanke `Manager.io`, esančiame jūsų dokumentų aplanke. Žr. [Įmonės perkėlimas](/admin/moving-data/).

**Kur yra išsaugojimo mygtukas?** Visai įmonei skirto tokio mygtuko nėra. Kiekviena forma išsaugoma, kai spustelėjate `Create` arba `Update`.

**Matau tik keturis skirtukus.** Po skirtukais spustelėkite `Customize` ir pažymėkite tuos, kurių jums reikia. Žr. [Pasirinkite skirtukus](/start/tabs/).

**Nerandu lauko, kuris minimas vadove.** Laukai atsiranda tada, kai juos galima naudoti. Laukui `Tax Code` reikia, kad būtų sukurtas mokesčio kodas; laukui `Currency` reikia užsienio valiutos; laukui `Division` reikia skyriaus; laukui `Control account` reikia pasirinktinės kontrolinės sąskaitos. Kiti laukai atsiranda pažymėjus žymimąjį langelį formoje.

**Ar darbalaukio leidimu vienu metu gali naudotis du žmonės?** Ne. Naudokite serverio arba debesijos leidimą. Žr. [Naudotojai ir teisės](/admin/users-and-permissions/).

## Skirtukas „Santrauka“

**Atsirado sąskaita, pavadinta „Tranzitinė sąskaita“.** Kažkas neužbaigta. Spustelėkite likutį ir sutvarkykite kiekvieną operaciją. Žr. [Tranzitinė sąskaita](/accountants/suspense/).

**Pelnas atrodo gerokai per didelis.** Iš eilės patikrinkite: ar santraukos laikotarpis neapima daugiau nei vienų metų ([Skirtukas „Santrauka“](/reports/summary/)); ar paskolos arba savininko pinigai neužregistruoti kaip pajamos ([Nei pajamos, nei išlaidos](/concepts/not-income-not-expense/)); ar klientų mokėjimai neužregistruoti kaip pardavimai, nors pardavimas jau užregistruotas sąskaita faktūra ([Klientų apmokėjimai](/sales/getting-paid/)); ar nėra atsargų prekių be vieneto savikainos ([Atsargų savikainos skaičiavimas](/inventory/costing/)).

**Pelnas atrodo gerokai per mažas.** Įranga arba atsargos užregistruotos kaip išlaidos; mokėjimai tiekėjams užregistruoti kaip išlaidos, nors išlaidos jau užregistruotos pirkimo sąskaita faktūra; darbo užmokesčio mokėjimai užregistruoti kaip išlaidos, nors išlaidos jau užregistruotos algalapiu.

**Banko likutis teisingas, bet pelnas nesutampa su tuo, ką turiu banke.** Tai skirtingi dalykai. Žr. [Pelnas nėra pinigai](/concepts/profit-vs-cash/).

**Kaip pradėti naujus finansinius metus?** Skirtuke `Summary` pakeiskite datą `From`. Nieko daugiau nereikia. Žr. [Metų pabaiga](/accountants/year-end/).

**Sąskaitos „Nepaskirstytosios pajamos“ likutis keičiasi kasdien.** Į jį įeina iki šios dienos uždirbtas pelnas. Taip Manager veikia. Žr. [Metų pabaiga](/accountants/year-end/).

**Sąskaitoje „Pervedimai tarp sąskaitų“ yra likutis.** Trūksta vienos pervedimo pusės. Žr. [Pervedimai tarp sąskaitų](/banking/transfers/).

## Bankas

**Likutis programoje Manager nesutampa su banko likučiu.** Su išrašu lyginkite `Cleared balance`, o ne `Actual balance`, tada atlikite suderinimą. Žr. [Banko sąskaitos suderinimas](/banking/reconciliation/).

**Tą patį išrašą importavau du kartus.** Eilutės, kurių data ir suma sutampa su jau esamų banko patvirtintų operacijų data ir suma, praleidžiamos, todėl dažniausiai niekas nepadvigubėja. Žr. [Banko išrašų importavimas](/banking/import-bank-statements/).

**Kaip užregistruoti kredito kortelę?** Kaip banko sąskaitą, priskirtą įsipareigojimų suminei sąskaitai. Žr. [Banko ir grynųjų pinigų sąskaitos](/banking/bank-accounts/).

**Kaip užregistruoti paskolą?** Gauti pinigai registruojami įsipareigojimų sąskaitoje, o ne pajamose. Žr. [Specialios sąskaitos](/assets/special-accounts/).

## Pardavimai ir pirkimai

**Užregistravus mokėjimą, sąskaita faktūra vis tiek rodoma kaip neapmokėta.** Tikriausiai įplauka buvo užregistruota pajamų sąskaitoje. Ji turi būti užregistruota sąskaitoje `Accounts receivable` → klientas. Žr. [Klientų apmokėjimai](/sales/getting-paid/).

**Klientas sumokėjo iš anksto.** Įplauką užregistruokite sąskaitoje `Accounts receivable` → klientas. Ji bus pritaikyta kitai to kliento sąskaitai faktūrai. Žr. [Klientų apmokėjimai](/sales/getting-paid/).

**Kaip grąžinti pinigus klientui?** Jei pardavimui buvo išrašyta sąskaita faktūra: kreditinė sąskaita, tada mokėjimas, priskirtas sąskaitai `Accounts receivable`. Jei pardavimas už grynuosius buvo užregistruotas kaip įplauka: neigiama įplauka. Žr. [Kreditinės sąskaitos ir pinigų grąžinimas](/sales/credit-notes/).

**Kaip gauti automatinius sąskaitų faktūrų numerius?** Pažymėkite `Automatic reference` ir nustatykite tai per `Form Defaults`, kad ši parinktis būtų įjungta visada. Žr. [Pardavimo sąskaitos faktūros](/sales/sales-invoices/).

**Automatinis sąskaitos faktūros numeris peršoko iki milžiniško skaičiaus.** Kurios nors ankstesnės sąskaitos faktūros numeryje yra raidžių arba skyrybos ženklų, pavyzdžiui, „INV2018-45“. Manager skaito tik skaitmenis, todėl toks numeris laikomas skaičiumi 201845. Pakeiskite tą numerį paprastu skaičiumi. Žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).

**Kaip sąskaitose faktūrose nurodyti savo banko rekvizitus?** Naudokite poraštę. Žr. [Temos ir poraštės](/customize/themes-and-footers/).

**Ar su el. paštu siunčiama sąskaita faktūra galiu išsiųsti ir kitų failų?** Taip. Pirmiausia pridėkite juos prie sąskaitos faktūros, tada pažymėkite juos el. laiško siuntimo ekrane. Žr. [El. paštas](/customize/email/).

**Ar galiu matyti, ar klientas atidarė mano el. laišką?** Ne. Skiltyje `Emails` rodoma, kas, kam ir kada buvo išsiųsta.

**Ar el. laiško šablone galiu įrašyti kliento vardą?** Ne. Vienintelė vietos rezervavimo žymė yra `{{reference}}`, dokumento numeris. Žr. [El. paštas](/customize/email/).

**Kaip nurašyti beviltišką skolą?** Žr. [Žurnalo įrašai](/accountants/journal-entries/).

**Kaip užregistruoti nuolaidą?** Sąskaitoje faktūroje įjunkite nuolaidos stulpelį. Jei sąskaita faktūra jau išrašyta, išrašykite kreditinę sąskaitą.

## Atsargos

**Turimas kiekis niekada nesikeičia.** Pardavimo sąskaitose faktūrose pažymėkite `Also acts as delivery note`, o pirkimo sąskaitose faktūrose `Also acts as goods receipt`, arba naudokite pristatymo aktus ir prekių įplaukas. Žr. [Kiekiai, kuriuos seka Manager](/inventory/quantities/).

**Pardavimo savikaina lygi nuliui.** Paleiskite `Inventory Cost Correction`. Žr. [Atsargų savikainos skaičiavimas](/inventory/costing/).

**Sąskaitoje „Neigiamos atsargos išvalymas“ yra likutis.** Žr. [Atsargų problemos](/inventory/troubleshooting/).

**Kuo skiriasi turimas kiekis ir priklausantis kiekis?** Turimas kiekis yra tai, kas fiziškai yra pas jus. Priklausantis kiekis yra tai, kas jums priklauso. Žr. [Kiekiai, kuriuos seka Manager](/inventory/quantities/).

## Mokesčiai

**Mokestis pridedamas, nors mano kainos jau su mokesčiu.** Sąskaitoje faktūroje pažymėkite `Amounts are tax inclusive`. Žr. [Mokestis operacijose](/tax/tax-on-transactions/).

**Kaip užregistruoti mokesčio sumokėjimą?** Mokėjimas, priskirtas sąskaitai `Tax payable`, be mokesčio kodo. Žr. [Mokesčių ataskaitos](/tax/tax-reports/).

**Pasikeitė mokesčio tarifas.** Sukurkite naują mokesčio kodą. Senojo neredaguokite. Žr. [Mokesčių kodai](/tax/tax-codes/).

**Dalis išlaidų yra asmeninės.** Padalykite jas į dvi eilutes: verslo dalis su mokesčio kodu, asmeninė dalis be kodo, priskirta savininkui. Žr. [Mokestis operacijose](/tax/tax-on-transactions/).

**Perku iš užsienio ir mokestį turiu apskaičiuoti pats.** Naudokite mokesčio kodą, kuriame pažymėta parinktis `Reverse charged`. Žr. [Mokesčių kodai](/tax/tax-codes/).

**Klientas sumokėjo mažiau, nes išskaičiavo mokestį.** Išskaičiuotą mokestį užregistruokite pardavimo sąskaitoje faktūroje, o ne įplaukoje. Žr. [Išskaičiuojamasis mokestis](/tax/withholding-tax/).

## Darbo užmokestis

**Sąskaitos „Darbuotojo sąskaita“ likutis vis auga.** Tikriausiai darbo užmokesčio mokėjimai registruojami išlaidų sąskaitoje. Jie turi būti registruojami sąskaitoje `Employee clearing account` → darbuotojas. Žr. [Algalapiai](/payroll/payslips/).

**Ar Manager apskaičiuoja darbo užmokesčio mokesčius?** Ne. Sumas įvedate patys. Žr. [Algalapiai](/payroll/payslips/).

## Valiuta

**Likutis užsienio valiuta rodo milžinišką pelną arba nuostolį.** Trūksta valiutos kurso arba jis įvestas atvirkščiai. Žr. [Valiutos kurso pelnas ir nuostoliai](/currencies/gains-and-losses/).

**Kaip išrašyti sąskaitą faktūrą kita valiuta?** Nustatykite kliento lauką `Currency`. Žr. [Valiutų nustatymas](/currencies/setup/).

## Duomenys

**Kaip pasidaryti atsarginę kopiją?** Mygtukas `Backup` įmonės lango viršuje dešinėje. Žr. [Atsarginės kopijos ir atkūrimas](/admin/backup/).

**Per klaidą kažką ištryniau.** Pažiūrėkite skiltyje `History`. Žr. [Istorija ir naujinimai](/admin/history-and-updates/).

**Kaip nusiųsti savo apskaitą buhalteriui?** Nusiųskite atsarginės kopijos failą arba pridėkite buhalterį kaip naudotoją. Žr. [Įmonės perkėlimas](/admin/moving-data/).

**Ar galiu importuoti duomenis iš skaičiuoklės?** Taip, naudodami `Batch Create`. Žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).

**Ar galiu eksportuoti į skaičiuoklę?** Taip: mygtukas `Copy to clipboard` bet kuriame sąraše arba ataskaitoje.

**Ar sumos lauke galiu įvesti skaičiavimo veiksmą?** Taip. Įveskite `1200/12` arba `(40+25)*2`, ir Manager panaudos rezultatą. Žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).

**Paieška nieko neranda, nors žinau, kad įrašas yra.** Ieškoma tik rodomuose stulpeliuose. Pridėkite stulpelį naudodami `Edit columns`. Žr. [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/).


**Manager praneša, kad reikalinga naujesnė versija.** Failas buvo išsaugotas naujesne versija. Atnaujinkite programą. Žr. [Istorija ir naujinimai](/admin/history-and-updates/).

## Vis dar nepavyksta?

Ieškokite šiuose vadovuose naudodami puslapio viršuje esantį paieškos laukelį arba klauskite [forume](https://forum.manager.io).
