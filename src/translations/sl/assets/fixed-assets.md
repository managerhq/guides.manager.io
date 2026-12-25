---
title: "Opredmetena sredstva in amortizacija"
description: "Zabeležite opremo, vozila in zgradbe, razporedite njihovo nabavno vrednost na leta uporabe ter uredite njihovo prodajo ali odtujitev."
sourceHash: "60f9b8881bfa"
---
Opredmeteno (osnovno) sredstvo je nekaj, kar podjetje kupi, da bi to uporabljalo več let: vozilo, stroj, računalnik, pohištvo, zgradba. Njegova nabavna vrednost ni strošek leta, v katerem ga kupite. Razporedi se na dobo koristnosti. Del, ki se vsako leto prenese med stroške, se imenuje **amortizacija**.

::: owner
Kupite dostavno vozilo za 20,000 in pričakujete, da ga boste uporabljali pet let. Če bi celotnih 20,000 bremenilo letošnji dobiček, bi bilo letošnje leto videti zelo slabo, naslednja štiri pa predobro, čeprav je vozilo vsako leto opravilo enako dela. Amortizacija vsakemu letu pripiše njegov del.
:::

## Trije konti

| Konto | Vrsta | Vsebuje |
|---|---|---|
| `Fixed assets, at cost` | Sredstvo | Koliko ste plačali za sredstva |
| `Fixed assets, accumulated depreciation` | Sredstvo (negativno) | Vso doslej obračunano amortizacijo |
| `Fixed assets - depreciation` | Strošek | Amortizacijo, obračunano v obdobju |

**Knjigovodska vrednost** = nabavna vrednost − nabrana amortizacija. To je vrednost, po kateri je sredstvo izkazano v bilanci stanja.

## 1. Ustvarite sredstvo

Zavihek `Fixed Assets` vključite z gumbom `Customize`. Kliknite `New Fixed Asset`.

| Polje | Kaj vnesete |
|---|---|
| `Item code` | Neobvezno: inventarna številka sredstva |
| `Item name` | Na primer »Dostavno vozilo, ABC-123« |
| `Description` | Neobvezno: serijska številka, lokacija |
| `Depreciation rate` | Odstotek na leto. Uporablja ga razpredelnica za izračun amortizacije |
| `Division` | Če uporabljate oddelke |
| Nadzorni konti | Če ste ustvarili lastne, za nabavno vrednost in za nabrano amortizacijo |
| `Custom depreciation expense account` | Če želite amortizacijo tega sredstva knjižiti na drug konto stroškov |

Polja za nabavno vrednost ni. Nabavna vrednost izhaja iz transakcije, s katero ste sredstvo kupili.

## 2. Zabeležite nakup

Na plačilu ali prejetem računu za sredstvo:

1. V vrstici izberite konto `Fixed assets, at cost`.
2. V polju `Fixed asset`, ki se prikaže, izberite sredstvo.
3. Vnesite znesek.

| Konto | V breme | V dobro |
|---|--:|--:|
| Nabavna vrednost opred. sred. (dostavno vozilo) | 20,000.00 | |
| Denarna sredstva | | 20,000.00 |

Na zavihku `Fixed Assets` je zdaj pri sredstvu prikazan `Acquisition cost`.

Z ustvarjanjem sredstva se na vaših kontih ne zabeleži nič. Dokler ne vnesete nakupa, je sredstvo na zavihku `Fixed Assets` brez nabavne vrednosti. Kateri dokument uporabite, je odvisno od tega, kako ste plačali:

| Kako ste ga kupili | Zabeležite |
|---|---|
| Plačano takoj z bančnega ali gotovinskega računa | Plačilo |
| Na odlog plačila pri dobavitelju | [Prejeti račun](/purchases/purchase-invoices/) |
| Nekdo je plačal iz svojega žepa | [Zahtevek za povračilo stroškov](/purchases/expense-claims/) (v Managerju »plačani izdatek«) |
| S posojilom, ki je bilo izplačano neposredno prodajalcu | [Temeljnica](/accountants/journal-entries/): v breme `Fixed assets, at cost` → sredstvo, v dobro konta posojila |

::: note Odplačila posojila niso del sredstva
Kadar sredstvo plačate s posojilom, najprej ustvarite konto obveznosti za posojilo. Odplačila gredo na ta konto posojila, obresti pa na konto stroškov. Ne spreminjajo nabavne vrednosti, amortizacije ali knjigovodske vrednosti sredstva.
:::

Poznejši stroški, ki sredstvo izboljšajo, na primer nov motor, se dodajo na enak način. Popravila in servisi so običajni stroški.

Če ste sredstvo imeli že pred začetkom dela z Managerjem, njegovo nabavno vrednost in dotedanjo amortizacijo vnesite pod `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Zabeležite amortizacijo

Manager amortizacije ne obračunava samodejno. Amortizacijo vnesete sami, običajno enkrat na leto ali enkrat na mesec.

Vključite zavihek `Depreciation Entries`. Kliknite `New Depreciation Entry`.

| Polje | Kaj vnesete |
|---|---|
| `Date` | Zadnji dan obdobja |
| `Reference`, `Description` | Neobvezno |
| Vrstice | `Fixed asset` in `Amount` za vsako sredstvo |

| Konto | V breme | V dobro |
|---|--:|--:|
| Opredmetena sredstva - amortizacija | 4,000.00 | |
| Opredmetena sredstva, nabrana amortizacija (dostavno vozilo) | | 4,000.00 |

Manager sešteva, kar vnesete. Na zavihku `Fixed Assets` kliknite znesek v stolpcu `Depreciation` pri sredstvu, da vidite vse vnose zanj.

::: example Enakomerna časovna amortizacija, mesečno
Pakirni stroj stane 10,500 in naj bi zdržal 10 let, kar je 120 mesecev. Vsak mesec vnesete 10,500 ÷ 120 = 87.50.
:::

### Izračun prepustite Managerju

`Reports` → `Depreciation Calculation Worksheet` izračuna zneske namesto vas.

1. Kliknite `New Report` in vnesite obdobje.
2. Za vsako sredstvo prikaže amortizacijo, ki jo izračuna, amortizacijo, ki ste jo za obdobje že vnesli, in razliko.
3. Na poročilu kliknite `New Depreciation Entry`. Manager izpolni vnos amortizacije z razlikami in z datumom zadnjega dne obdobja. Preverite zneske, po potrebi katerega spremenite in kliknite `Create`.

Razpredelnica uporablja **metodo padajočega salda**: v vsakem obdobju stopnjo iz polja `Depreciation rate` uporabi za knjigovodsko vrednost sredstva na začetku obdobja, sorazmerno s številom dni. Sredstva, kupljena med obdobjem, se amortizirajo od dneva nakupa.

Vedeti morate dvoje:

- **Delajte po vrstnem redu datumov.** Razpredelnica izhaja iz knjigovodske vrednosti vsakega sredstva na prvi dan obdobja. Če amortizacija za prejšnje obdobje še ni vnesena, je ta knjigovodska vrednost previsoka, prav tako pa tudi rezultat. Najprej vnesite prejšnja obdobja.
- **Stopnja velja za 365 dni.** Amortizacija enega dne je letna stopnja ÷ 365, zato je znesek v prestopnem letu malenkost višji kot v navadnem.

### Primerjava dveh metod

| Metoda | Znesek za posamezno leto | Vzorec |
|---|---|---|
| Enakomerna časovna amortizacija | Nabavna vrednost × stopnja | Vsako leto enako, vse do nič |
| Metoda padajočega salda | Knjigovodska vrednost × stopnja | Sprva več, pozneje manj, nikoli povsem nič |

<div data-widget="depreciation"></div>

Če uporabljate enakomerno časovno amortizacijo ali katerokoli metodo, ki jo predpisujejo vaši davčni predpisi, zneske izračunajte sami in jih vpišite v vnos amortizacije. Razpredelnica je pripomoček, ne obveznost.

## Branje zavihka Opredmetena sredstva

| Stolpec | Pomen |
|---|---|
| `Acquisition cost` | Skupni znesek, ki ste ga plačali |
| `Depreciation` | Nabrana amortizacija |
| `Book value` | Nabavna vrednost minus amortizacija |
| `Status` | `Active` ali `Disposed` |

`Reports` → `Fixed Asset Summary` prikaže nabavno vrednost, amortizacijo in knjigovodsko vrednost za obdobje: register opredmetenih sredstev.

## 4. Prodajte ali odtujite sredstvo

Ko je sredstvo prodano, zavrženo, izgubljeno ali podarjeno, ga odstranite iz bilance stanja. To je odtujitev sredstva, ki jo Manager na zaslonu imenuje »odpis«. Sicer nabavna vrednost in nabrana amortizacija še naprej naraščata s sredstvi, ki jih nimate več.

Naredite to v tem vrstnem redu:

1. **Obračunajte amortizacijo** do datuma odtujitve, če je to v skladu z vašo usmeritvijo.
2. **Če ste sredstvo prodali, najprej zabeležite prodajo.** Vnesite prejem (ali izdani račun, če kupec plača pozneje) z datumom odtujitve ali zgodnejšim datumom. V vrstici izberite konto `Fixed assets, at cost` in nato sredstvo ter vnesite prodajno ceno. S tem se zmanjša vrednost, po kateri je sredstvo izkazano v vaših knjigah.
3. **Označite ga kot odtujeno.** Uredite sredstvo, označite `Disposed fixed asset`, vnesite `Date of disposal` in kliknite `Update`.

Na datum odtujitve Manager odstrani vse, kar je za sredstvo ostalo na kontih `Fixed assets, at cost` in `Fixed assets, accumulated depreciation`, razliko pa prenese na konto stroškov `Fixed assets - loss on disposal`. Če želite uporabiti drug konto, ga izberite v polju `Account`, ki se prikaže ob datumu.

Ker je bila prodajna cena od sredstva že odšteta, je znesek, ki pride na konto `Fixed assets - loss on disposal`, knjigovodska vrednost minus prodajna cena: vaša izguba pri prodaji. Če ste sredstvo prodali za več, kot znaša knjigovodska vrednost, je to negativen strošek, torej dobiček. Če ste sredstvo zavrgli in zanj niste dobili ničesar, je to celotna knjigovodska vrednost.

::: example
Dostavno vozilo je stalo 20,000 in ima 12,000 nabrane amortizacije, zato je njegova knjigovodska vrednost 8,000. Prodate ga za 9,500.

Prejem:

| Konto | V breme | V dobro |
|---|--:|--:|
| Denarna sredstva | 9,500.00 | |
| Nabavna vrednost opred. sred. (dostavno vozilo) | | 9,500.00 |

Odtujitev, ki jo knjiži Manager:

| Konto | V breme | V dobro |
|---|--:|--:|
| Opredmetena sredstva, nabrana amortizacija (dostavno vozilo) | 12,000.00 | |
| Nabavna vrednost opred. sred. (dostavno vozilo) | | 10,500.00 |
| Opredmetena sredstva - odpis | | 1,500.00 |

Knjižba 1,500 v dobro konta stroškov: dobiček pri prodaji v višini 1,500.
:::

::: warning Prodajo zabeležite, preden označite polje
Odtujenega sredstva na novih transakcijah ni več mogoče izbrati, v odtujitev pa so vključeni samo zneski z datumom odtujitve ali zgodnejšim datumom. Če ste sredstvo že označili kot odtujeno, odstranite kljukico, vnesite prodajo in polje znova označite ali pa prejem zabeležite neposredno na konto `Fixed assets - loss on disposal`. Dobiček je v obeh primerih enak.
:::

`Reports` → `Fixed Asset Summary` prikaže celotno zgodbo za obdobje. Za vsako sredstvo so nakupi prikazani v stolpcu `Acquisition cost`, prodaja, zabeležena na zgoraj opisani način, v stolpcu `Consideration received`, zneski, odstranjeni ob odtujitvi, pa v stolpcu `Profit (loss)`. Prodaja, zabeležena neposredno na konto `Fixed assets - loss on disposal`, v tem poročilu ni prikazana, ker ni bila knjižena na sredstvo.

Odtujeno sredstvo ostane na zavihku `Fixed Assets` s statusom `Disposed`, njegova zgodovina pa se ohrani.

## Odpis celotne nabavne vrednosti v prvem letu

Nekateri davčni predpisi dovoljujejo, da celotno nabavno vrednost sredstva odbijete v letu nakupa. Sredstvo vseeno ustvarite in nakup zabeležite, kot je opisano zgoraj. Nato vnesite amortizacijo za celotno nabavno vrednost. Sredstvo ostane v vašem registru s knjigovodsko vrednostjo nič, kar je tudi prav: še vedno ga imate v lasti, in če ga pozneje prodate, je prodajna cena dobiček.

Če takšni predpisi zahtevajo, da sredstvo ostane v uporabi določeno število let, to spremljajte z [nastavljivimi polji](/customize/custom-fields/) na opredmetenih sredstvih, na primer z datumom začetka uporabe, uporabljeno metodo in datumom izteka obdobja. Prikazana kot stolpci zavihek `Fixed Assets` spremenijo v register, ki ga lahko preverite, preden karkoli odpišete.

## Predmeti majhne vrednosti

Večina podjetij določi prag, pod katerim je nakup preprosto strošek, tudi če predmet zdrži več let: spenjač, stol. Ta prag lahko določajo že vaši davčni predpisi.
