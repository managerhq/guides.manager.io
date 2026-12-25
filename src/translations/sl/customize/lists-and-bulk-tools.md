---
title: "Seznami in orodja za množično obdelavo"
description: "Izberite stolpce, nastavite privzete vrednosti za nove zapise, izvozite v preglednico ter ustvarite, spremenite ali izbrišite veliko zapisov hkrati."
sourceHash: "38eaa623057d"
---
Štirje majhni gumbi desno spodaj na vsakem seznamu opravijo veliko dela: `Edit columns`, `Form Defaults`, `Batch Operations` in `Copy to clipboard`.

## Urejanje stolpcev

Vsak seznam lahko prikaže veliko več stolpcev, kot jih prikazuje na začetku.

1. Kliknite `Edit columns`.
2. Označite stolpce, ki naj bodo prikazani. Njihov vrstni red spremenite z vlečenjem.
3. Kliknite `Update`.

Kot stolpci so na voljo tudi nastavljiva polja. Prav tako stolpec `Timestamp`, ki kaže, kdaj je bil posamezni zapis nazadnje spremenjen.

Izbira se shrani za ta zavihek.

## Iskanje

Iskalno polje `Search` skrije vrstice, ki ne vsebujejo tega, kar vpišete. Išče po besedilu vseh prikazanih stolpcev: po nazivih, številkah, opisih, zneskih. Vrstica pod seznamom pove, koliko vrstic je skritih, in vsebuje povezavo za počiščenje iskanja.

Kako poteka ujemanje:

- Vpišite več besed, da zožite rezultat. Vrstica mora vsebovati vse, v poljubnem vrstnem redu: tako »bob ware« kot »ware bob« najdeta »Bob's Hardware«.
- Ujemajo se tudi deli besed, velike in male črke pa ne igrajo vloge.
- Številke in datumi se primerjajo kot besedilo. »55« najde račun 55, pa tudi saldo 1,550.00.
- Narekovaji nimajo posebnega pomena. Izpustite jih.
- Iskanje zajame celoten seznam, ne samo strani, na kateri ste.
- Iskanje poteka samo po prikazanih stolpcih. Če želite iskati po čem drugem, najprej z gumbom `Edit columns` dodajte ustrezni stolpec.
- Vsote stolpcev na dnu se spremenijo v vsote najdenih vrstic.

::: example
Stranka sprašuje o nečem, kar je kupila v začetku leta 2015. Na zavihku `Sales Invoices` poiščite njeno ime skupaj z »2015«, da vidite samo te račune.
:::

## Razvrščanje

Kliknite glavo stolpca, da seznam razvrstite po tem stolpcu. Kliknite jo znova, da vrstni red obrnete.

Razvrščanje in iskanje delujeta skupaj: najprej razvrstite in nato iščite ali obratno, oboje ostane v veljavi. `Copy to clipboard` in množične operacije uporabijo seznam, kakor ste ga zožili.

## Pomikanje med zapisi

Ko zapis s seznama odprete z gumbom `View`, vas puščice desno zgoraj na zaslonu za ogled popeljejo na prvi, prejšnji, naslednji in zadnji zapis tega seznama, ne da bi se vračali nanj. Med puščicami vidite, kje ste, na primer 5 / 51.

Puščice sledijo seznamu, kakršen je bil, ko ste ga zapustili, vključno z iskanjem in vrstnim redom. Na zavihku `Sales Invoices` poiščite stranko, odprite prvi račun in se pomikajte samo med računi te stranke.

Za natančnejše filtre uporabite [napredne poizvedbe](/reports/custom-reports/).

## Privzete vrednosti obrazca

Gumb `Form Defaults` določa, s čim se začne nov zapis na tem zavihku. Kliknite ga, izpolnite obrazec tako, kot naj bo videti nov zapis, in kliknite `Update`. Gumb `Reset` privzete vrednosti počisti.

Najkoristnejše privzete vrednosti:

| Zavihek | Privzeta vrednost |
|---|---|
| `Sales Invoices` | Označeno polje `Automatic reference`; vaš običajni plačilni rok v polju `Due date`; noga s podatki za plačilo; `Also acts as delivery note`, če ne uporabljate dostavnic |
| `Purchase Invoices` | `Also acts as goods receipt`, če ne uporabljate dobavnic |
| `Sales Quotes` | `Automatic reference`; število dni v polju `Valid for` |
| `Receipts`, `Payments` | Vaš glavni bančni račun |
| Kateri koli dokument | `Custom theme`; vrednosti nastavljivih polj |

Privzete vrednosti vplivajo samo na nove zapise. Obstoječe spremenite z orodjem `Batch Update`.

Dobro je vedeti:

- Gumb `Form Defaults` je poleg dokumentov tudi na seznamih zapisov: `Customers`, `Suppliers`, `Inventory Items` in tako naprej.
- Datum ne more biti privzeta vrednost. Novi zapisi se začnejo z današnjim datumom.
- `Clone` in `Copy to` preneseta vsebino izvirnega dokumenta, ki tako nadomesti privzete vrednosti.

### Številke dokumentov

V polje `Reference` na dokumentu lahko vpišete poljubno besedilo: svojo številko, številko čeka, številko dobaviteljevega računa. Če namesto tega označite `Automatic reference`, Manager številko vpiše sam, ko kliknete `Create`.

Samodejna številka je za ena večja od najvišje številke, ki je bila na tej vrsti dokumenta že uporabljena. Pri iskanju najvišje Manager v vsaki obstoječi številki upošteva samo števke, črke in ločila pa prezre.

::: warning Predpone in samodejne številke ne gredo skupaj
Če ste zadnji račun vpisali kot »INV2018-45«, ga Manager prebere kot 201845, naslednja samodejna številka pa je 201846. Na vsaki vrsti dokumenta, ki jo številčite samodejno, uporabljajte gole številke.
:::

Vsaka vrsta dokumenta ima svoje zaporedje. Izdane račune lahko številčite samodejno, na prejete račune pa še vedno vpisujete številke dobaviteljev.

Če želite zaporedje začeti pri določeni številki, jo vpišite na prvi dokument, od drugega naprej pa označite `Automatic reference`.

## Kopiranje v odložišče

`Copy to clipboard` kopira seznam, kakor je prikazan, z vašimi stolpci, iskanjem in razvrstitvijo, da ga lahko prilepite v preglednico. Tako izvažate iz Managerja. Deluje na vsakem seznamu in v vsakem poročilu.

## Množične operacije

Spustni seznam `Batch Operations` ponuja:

| Operacija | Kaj naredi |
|---|---|
| `Batch Create` | Ustvari veliko zapisov iz vrstic preglednice |
| `Batch Update` | Spremeni veliko obstoječih zapisov iz vrstic preglednice |
| `Batch Recode` | Na veliko zapisih spremeni eno polje na isto vrednost. Za premik vrstic prejemov in plačil na drug konto glejte `Find & recode` v vodniku [Prejemi in plačila](/banking/receipts-and-payments/) |
| `Batch Delete` | Izbriše zapise, ki jih označite |
| `Batch View` | Prikaže veliko dokumentov na eni strani, za tiskanje |

::: warning Najprej naredite varnostno kopijo
Množične operacije spremenijo veliko naenkrat in jih ni mogoče razveljaviti z enim korakom. Pred obsežno množično operacijo naredite [varnostno kopijo](/admin/backup/).
:::

### Množično ustvarjanje

Uporabite ga za uvoz strank, dobaviteljev, artiklov na zalogi, začetnih računov ali česar koli drugega, kar imate v preglednici.

1. Na zavihku izberite `Batch Operations` → `Batch Create`.
2. Kliknite `Copy to clipboard`. S tem kopirate **glave stolpcev**, ki jih pričakuje Manager.
3. Prilepite v preglednico. Dobite po eno glavo za vsako polje.
4. Za vsak zapis izpolnite eno vrstico. Stolpce, ki jih ne potrebujete, pustite prazne.
5. Izberite glave in svoje vrstice, jih kopirajte in prilepite v polje v Managerju.
6. Kliknite `Next`. Manager pokaže, kaj je razbral.
7. Preverite in nato kliknite `Batch Create`.

Nasveti:

- Kjer se stolpec nanaša na drug zapis, na primer na stranko na računu, lahko vpišete **naziv ali kodo** tega zapisa.
- Niste prepričani, kaj stolpec pričakuje? Ročno ustvarite en zapis z vsemi izpolnjenimi polji, nato odprite `Batch Update` in ga kopirajte ven. Ta vrstica je vaš vzorec.
- Vrstico z glavami ohranite natanko takšno, kot vam jo je dal Manager.
- Najprej poskusite s tremi vrsticami.
- Datumi in številke naj bodo v zapisu, nastavljenem pod `Settings` → `Date & Number Format`.

### Množično posodabljanje

Ista pot tja in nazaj, le da izhajate iz obstoječih podatkov.

1. Izberite `Batch Update`. Če želite samo nekatere zapise, seznam najprej zožite z iskalnim poljem `Search` ali z napredno poizvedbo.
2. `Copy to clipboard` kopira zapise z vsemi njihovimi polji, vključno s stolpcem s ključem, ki določa posamezni zapis.
3. Prilepite v preglednico in spremenite, kar potrebujete. **Stolpca s ključem ne spreminjajte in ne brišite**, ohranite pa tudi vse druge stolpce, tudi tiste, ki jih ne spreminjate. Vrstice, ki jih ne želite spremeniti, lahko izbrišete.
4. Vse kopirajte nazaj, kliknite `Next`, preglejte in kliknite `Batch Update`.

Značilne uporabe: nove prodajne cene za vse artikle; nadzorni konto za veliko strank; označitev polja `Also acts as delivery note` na vseh preteklih računih.

`Batch Update` ne more dodajati zapisov, ker nova vrstica nima ključa. Zanje uporabite `Batch Create`.

### Množično prekodiranje

Na vseh izbranih zapisih nastavi eno polje na eno vrednost. Značilna uporaba: premik transakcij z enega konta na drugega, ko dva konta združite.

### Množično brisanje

Označite zapise in potrdite. Zapisov, ki jih varuje [datum zaklepanja](/accountants/lock-date/), in zapisov, od katerih so odvisni drugi zapisi, ni mogoče izbrisati.

Značilne uporabe: odstranitev bančnega izpiska, ki je bil uvožen dvakrat ali na napačen račun, in čiščenje vzorčnih zapisov. Najprej uporabite `Search`, da bodo navedene samo vrstice, ki jih nameravate izbrisati.

### Množični ogled

Prikaže izbrane dokumente enega za drugim na eni sami strani. Natisnite stran, da natisnete vse: račune enega meseca, plačilne liste enega obračuna plač, dostavnice tistega dne. Če želite vse skupaj v enem PDF-ju, natisnite in izberite tiskalnik »Shrani kot PDF« na svojem računalniku.

::: example
Stranka je prenehala plačevati. Na zavihku `Sales Invoices` poiščite njeno ime, izberite `Batch View`, označite zapadle račune in natisnite en komplet kopij, ki ga pošljete skupaj z opominom.
:::

## Podvajanje in kopiranje v drug dokument

Na zaslonu za ogled dokumenta:

- `Clone` začne nov dokument iste vrste z enako vsebino.
- `Copy to` iz njega začne dokument druge vrste: iz ponudbe naročilo, iz naročila račun, iz računa dobropis, iz računa prejem, iz katerega koli dokumenta ponavljajočo se transakcijo.

Nobeden ničesar ne shrani, dokler ne kliknete `Create`, zato lahko novi dokument prej spremenite.

Dvojnik prevzame vse razen številke. Številka je na začetku prazna ali pa nastavljena na `Automatic reference`, če je to privzeta vrednost vašega obrazca, zato dvojnik nikoli ne ponovi številke izvirnika. Pred shranjevanjem preverite datum.

`Copy to` navede samo tiste vrste dokumentov, katerih zavihek je vklopljen. Ko artikle kopirate s prodajnega dokumenta na nabavnega ali obratno, na novem dokumentu preverite cene in konte.

Tudi poročila imajo gumb `Clone`. Ta kopira nastavitve poročila, ne njegovih številk: podvojite poročilo prejšnjega obdobja in spremenite datuma.

## Računanje v številskih poljih

Številska polja na obrazcih, kot so `Qty`, `Unit price` in `Amount`, namesto števila sprejmejo tudi izračun. Vpišite `3*12.5`, `1200/12` ali `(40+25)*2` in Manager uporabi rezultat. Uporabljajte `+`, `-`, `*`, `/` in oklepaje, enačaja pa ne.

Vsote na obrazcu se posodabljajo med tipkanjem. Če izračun ni popoln ali ni veljaven, je polje označeno kot napačno, dokler ga ne popravite. Shrani se samo rezultat: ko zapis pozneje urejate, vidite število, ne izračuna.

## Priloge

Na zaslonu za ogled dokumenta in zapisov, kot so stranke, dobavitelji in artikli na zalogi, lahko priložite datoteke: skeniran račun, podpisano pogodbo, fotografijo potrdila o plačilu.

- Prilogo dodate tako, da na dnu zaslona za ogled kliknete `New Attachment` in izberete datoteko, ali pa datoteko povlečete na to območje.
- Kliknite ime priloge, da jo odprete. Če jo odstranite iz zapisa, izvirna datoteka na vašem računalniku ostane nedotaknjena.
- `Attachments` zgoraj desno v podjetju navaja vse priložene datoteke skupaj z zapisom, ki mu pripadajo. Tam z gumbom `Edit` prilogo preimenujete.
- Ko dokument pošljete [po elektronski pošti](/customize/email/), lahko z njim pošljete tudi njegove priloge.

Priložene datoteke so shranjene ločeno od drugih podatkov vašega podjetja. Ko delate [varnostno kopijo](/admin/backup/), označite `Attachments`, sicer bodo izpuščene.

## Mape

Nekatere datoteke ne spadajo k nobeni posamezni transakciji: letna davčna napoved, najemna pogodba, zavarovalna polica. Mapa je mesto, kamor jih lahko priložite.

Z gumbom `Customize` vklopite zavihek `Folders`, kliknite `New Folder` in v polje `Description` vpišite opis, na primer »Davčni dokumenti 2025«. Nato mapo odprite z gumbom `View` in priložite datoteke kot pri vsakem drugem zapisu.

Mapa nima nobenega vpliva na vaše konte. Če želite o posamezni mapi zabeležiti več, dodajte [nastavljivo polje](/customize/custom-fields/), postavljeno na mape, in ga prikažite kot stolpec.
