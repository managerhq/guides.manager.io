---
title: "Pogosta vprašanja in težave"
navTitle: "Pogosta vprašanja"
description: "Kratki odgovori na vprašanja, ki jih uporabniki zastavljajo najpogosteje, vsak s povezavo do celotnega vodnika."
sourceHash: "2faf14128f93"
---
## Prvi koraki

**Ali je namizna izdaja res brezplačna?** Da. Ima vse funkcije, brez časovne omejitve in brez registracije. Glejte [Kaj je Manager?](/start/what-is-manager/).

**Kje so moji podatki?** V datoteki, po ena za vsako podjetje, v mapi `Manager.io` znotraj vaše mape Dokumenti. Glejte [Selitev podjetja](/admin/moving-data/).

**Kje je gumb Shrani?** Za podjetje ga ni. Vsak obrazec se shrani, ko kliknete `Create` ali `Update`.

**Vidim samo štiri zavihke.** Pod zavihki kliknite `Customize` in označite tiste, ki jih potrebujete. Glejte [Izberite svoje zavihke](/start/tabs/).

**Ne najdem polja, ki ga omenja vodnik.** Polja se pojavijo, ko jih je mogoče uporabiti. Polje `Tax Code` zahteva, da obstaja vsaj ena davčna koda; `Currency` zahteva tujo valuto; `Division` zahteva oddelek; `Control account` zahteva nadzorni konto po meri. Druga polja se pokažejo, ko na obrazcu označite ustrezno potrditveno polje.

**Ali lahko namizno izdajo hkrati uporabljata dve osebi?** Ne. Uporabite strežniško ali oblačno izdajo. Glejte [Uporabniki in pravice](/admin/users-and-permissions/).

## Zavihek Povzetek

**Pojavil se je konto Nerazvrščene knjižbe.** Nekaj ni dokončano. Kliknite saldo in popravite vsako transakcijo. Glejte [Konto nerazvrščenih knjižb](/accountants/suspense/).

**Dobiček je videti veliko previsok.** Preverite po vrsti: obdobje na Povzetku zajema več kot eno leto ([Zavihek Povzetek](/reports/summary/)); posojila ali denar lastnika so zabeleženi kot prihodek ([Kaj ni ne prihodek ne strošek](/concepts/not-income-not-expense/)); plačila strank so poleg računa zabeležena še kot prodaja ([Prejemanje plačil](/sales/getting-paid/)); artikli na zalogi nimajo stroška na enoto ([Vrednotenje zalog](/inventory/costing/)).

**Dobiček je videti veliko prenizek.** Oprema ali zaloga je zabeležena kot strošek; plačila dobaviteljem so poleg prejetega računa zabeležena še kot strošek; izplačila plač so poleg plačilne liste zabeležena še kot strošek.

**Stanje na banki je pravilno, vendar dobiček ni enak znesku, ki ga imam na banki.** To sta različni stvari. Glejte [Dobiček ni denar](/concepts/profit-vs-cash/).

**Kako začnem novo poslovno leto?** Na zavihku `Summary` spremenite datum `From`. Nič drugega ni potrebno. Glejte [Zaključek leta](/accountants/year-end/).

**Prehodni konto kapitala se spreminja vsak dan.** Vključuje dosedanji dobiček. Tako deluje Manager. Glejte [Zaključek leta](/accountants/year-end/).

**Na kontu Prenosi sredstev med računi je saldo.** Manjka ena stran prenosa. Glejte [Prenosi med računi](/banking/transfers/).

## Banka

**Stanje v Managerju se ne ujema s stanjem na banki.** Z izpiskom primerjajte `Cleared balance`, ne `Actual balance`, nato račun uskladite. Glejte [Uskladitev bančnega računa](/banking/reconciliation/).

**Isti izpisek je bil uvožen dvakrat.** Vrstice z enakim datumom in zneskom, kot ju imajo že obstoječe obdelane transakcije, se preskočijo, zato se običajno nič ne podvoji. Glejte [Uvoz bančnih izpiskov](/banking/import-bank-statements/).

**Kako zabeležim kreditno kartico?** Kot bančni račun na nadzornem kontu obveznosti. Glejte [Bančni in gotovinski računi](/banking/bank-accounts/).

**Kako zabeležim posojilo?** Prejeti denar gre na konto obveznosti, ne med prihodke. Glejte [Razčlenitveni konti](/assets/special-accounts/).

## Prodaja in nabava

**Račun je po vnosu plačila še vedno prikazan kot neplačan.** Prejem je bil verjetno zabeležen na konto prihodkov. Zabeležen bi moral biti na `Accounts receivable` → stranka. Glejte [Prejemanje plačil](/sales/getting-paid/).

**Stranka je plačala vnaprej.** Prejem zabeležite na `Accounts receivable` → stranka. Upošteval se bo pri njenem naslednjem računu. Glejte [Prejemanje plačil](/sales/getting-paid/).

**Kako stranki vrnem denar?** Pri prodaji z računom: dobropis, nato plačilo na `Accounts receivable`. Pri gotovinski prodaji, zabeleženi kot prejem: negativen prejem. Glejte [Dobropisi in vračila](/sales/credit-notes/).

**Kako dobim samodejne številke računov?** Označite `Automatic reference` in to nastavite v `Form Defaults`, da je vedno vklopljeno. Glejte [Izdani računi](/sales/sales-invoices/).

**Samodejna številka računa je skočila na ogromno število.** Eden od prejšnjih računov ima številko s črkami ali ločili, na primer »INV2018-45«. Manager prebere samo števke, zato jo šteje kot 201845. To številko spremenite v navadno število. Glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).

**Kako na račune dodam svoje bančne podatke?** Z nogo. Glejte [Teme in noge](/customize/themes-and-footers/).

**Ali lahko z računom, poslanim po elektronski pošti, pošljem še druge datoteke?** Da. Najprej jih priložite računu, nato jih označite na zaslonu za pošiljanje elektronske pošte. Glejte [Elektronska pošta](/customize/email/).

**Ali lahko vidim, ali je stranka odprla moje e-sporočilo?** Ne. `Emails` prikazuje, kaj je bilo poslano, komu in kdaj.

**Ali lahko v predlogo e-sporočila vstavim ime stranke?** Ne. Edina spremenljivka je `{{reference}}`, številka dokumenta. Glejte [Elektronska pošta](/customize/email/).

**Kako odpišem neizterljivo terjatev?** Glejte [Temeljnice](/accountants/journal-entries/).

**Kako zabeležim popust?** Na računu vklopite stolpec za popust. Po izdaji računa izdajte dobropis.

## Zaloge

**Količina na zalogi se nikoli ne spremeni.** Na izdanih računih označite `Also acts as delivery note`, na prejetih računih pa `Also acts as goods receipt`, ali pa uporabljajte dostavnice in dobavnice. Glejte [Količine, ki jih spremlja Manager](/inventory/quantities/).

**Nabavna vrednost prodanega blaga je nič.** Zaženite `Inventory Cost Correction`. Glejte [Vrednotenje zalog](/inventory/costing/).

**Na kontu Odprava negativnih zalog je saldo.** Glejte [Težave z zalogami](/inventory/troubleshooting/).

**Kakšna je razlika med količino na zalogi in količino v lasti?** Na zalogi je tisto, kar je fizično pri vas. V lasti je tisto, kar vam pripada. Glejte [Količine, ki jih spremlja Manager](/inventory/quantities/).

## Davek

**Davek se prišteva, čeprav ga moje cene že vključujejo.** Na računu označite `Amounts are tax inclusive`. Glejte [Davek na transakcijah](/tax/tax-on-transactions/).

**Kako zabeležim plačilo davčne obveznosti?** Kot plačilo na `Tax payable`, brez davčne kode. Glejte [Davčna poročila](/tax/tax-reports/).

**Davčna stopnja se je spremenila.** Ustvarite novo davčno kodo. Stare ne spreminjajte. Glejte [Davčne kode](/tax/tax-codes/).

**Del stroška je zaseben.** Razdelite ga na dve vrstici: poslovni del z davčno kodo, zasebni del brez nje, knjižen na lastnika. Glejte [Davek na transakcijah](/tax/tax-on-transactions/).

**Kupujem v tujini in davek moram obračunati jaz.** Uporabite davčno kodo, pri kateri je označeno `Reverse charged`. Glejte [Davčne kode](/tax/tax-codes/).

**Stranka je plačala manj, ker je odtegnila davek.** Odtegljaj zabeležite na izdanem računu, ne na prejemu. Glejte [Davčni odtegljaj](/tax/withholding-tax/).

## Plače

**Konto Zaposleni kar naprej narašča.** Izplačila plač se verjetno beležijo na konto stroškov. Zabeležena bi morala biti na `Employee clearing account` → zaposleni. Glejte [Plačilne liste](/payroll/payslips/).

**Ali Manager izračuna davke in prispevke od plač?** Ne. Zneske vnesete sami. Glejte [Plačilne liste](/payroll/payslips/).

## Valute

**Saldo v tuji valuti kaže ogromen dobiček ali izgubo.** Menjalni tečaj manjka ali je vnesen obrnjeno. Glejte [Tečajni dobički in izgube](/currencies/gains-and-losses/).

**Kako izdam račun v drugi valuti?** Pri stranki nastavite `Currency`. Glejte [Nastavitev valut](/currencies/setup/).

## Podatki

**Kako naredim varnostno kopijo?** Z gumbom `Backup` zgoraj desno v podjetju. Glejte [Varnostno kopiranje in obnovitev](/admin/backup/).

**Nekaj je bilo pomotoma izbrisano.** Poglejte v `History`. Glejte [Zgodovina in posodobitve](/admin/history-and-updates/).

**Kako pošljem poslovne knjige svojemu računovodji?** Kot datoteko varnostne kopije ali pa ga dodajte kot uporabnika. Glejte [Selitev podjetja](/admin/moving-data/).

**Ali lahko uvozim podatke iz preglednice?** Da, s funkcijo `Batch Create`. Glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).

**Ali lahko izvozim v preglednico?** Da: z gumbom `Copy to clipboard` na katerem koli seznamu ali poročilu.

**Ali lahko v polje za znesek vpišem račun?** Da. Vpišite `1200/12` ali `(40+25)*2` in Manager uporabi rezultat. Glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).

**Iskanje ne najde ničesar, čeprav vem, da zapis obstaja.** Iskanje pregleduje samo prikazane stolpce. Stolpec dodajte z `Edit columns`. Glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).


**Manager sporoča, da je potrebna novejša različica.** Datoteko je shranila novejša različica. Posodobite program. Glejte [Zgodovina in posodobitve](/admin/history-and-updates/).

## Še vedno ne gre?

Po teh vodnikih iščite s poljem na vrhu strani ali vprašajte na [forumu](https://forum.manager.io).
