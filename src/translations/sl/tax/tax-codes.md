---
title: "Davčne kode"
description: "Nastavite prometni davek, DDV ali GST. Stopnje, sestavljeni davki, obrnjena davčna obveznost in konto, na katerem se davek zbira."
sourceHash: "c373a0837853"
---
Če zaračunavate prometni davek, DDV ali GST ali če lahko davek od svojih nakupov dobite povrnjen, to Managerju sporočite z davčnimi kodami. Davčna koda, ki jo Manager na zaslonu imenuje preprosto »Davek«, je poimenovana stopnja, ki jo določite vrstici transakcije. Manager nato izračuna davek in sproti vodi, koliko dolgujete davčnemu organu.

Če niste zavezanec za noben tak davek, to poglavje preskočite. Dokler ni nobene davčne kode, se polja za davek ne prikažejo.

::: tip Najprej preverite, ali obstaja pripravljena nastavitev
Odprite `Extensions` (tako Manager na zaslonu imenuje razširitve) v zgornji vrstici. Za številne države obstaja paket, ki namesto vas ustvari prave davčne kode in včasih tudi poročila za davčni obračun. Glejte [Razširitve](/customize/extensions/).
:::

## Kako davek deluje v vaših poslovnih knjigah

Davek, ki ga zaračunate strankam, ni vaš prihodek. Pobirate ga za državo. Davek, ki ga plačate dobaviteljem, ni vaš strošek, če ga lahko uveljavljate kot odbitek. Oboje gre na en bilančni konto, `Tax payable`:

- Davek od prodaje poveča vaš dolg.
- Davek od nabav ga zmanjša.
- Saldo je znesek, ki ga morate plačati davčnemu organu ali ki vam ga mora ta vrniti.

## Ustvarjanje davčne kode

Odprite `Settings` → `Tax Codes` in kliknite `New Tax Code`.

| Polje | Kaj vnesete |
|---|---|
| `Name` | Kar boste videli pri izbiri kode, na primer »GST 10%« ali »DDV 20% splošna stopnja« |
| `Label` | Neobvezno. Kar se na dokumentih natisne namesto naziva |
| Davčna stopnja | `Zero (0%)`, `Pass-through (100%)` ali `Custom %` |
| `Rate` | Pri možnosti `Custom %`: odstotek |
| `Account` | Kam gre davek. Pustite `Tax payable`, razen če potrebujete ločene konte |
| `Reverse charged` | Glejte spodaj |
| `Custom sales invoice title`, `Custom credit note title` | Če morajo imeti računi s to kodo na primer naslov »Davčni račun« |
| `Inactive` | Skrije kodo, ki je ne uporabljate več |

### Katere kode potrebujem?

Ustvarite po eno za vsako obravnavo, ki jo morate v davčnem obračunu poročati ločeno. Značilen nabor:

| Koda | Stopnja | Za kaj |
|---|---|---|
| Splošna stopnja | Stopnja vaše države | Večina prodaje in nabav |
| Znižana stopnja | Nižja stopnja | Blago in storitve, obdavčeni po znižani stopnji |
| Ničelna stopnja | `Zero (0%)` | Obdavčljivo po stopnji 0 %, na primer izvoz. Še vedno se poroča |
| Oproščeno | `Zero (0%)` | Oproščene dobave, če obračun zahteva njihov skupni znesek |

Koda z ničelno stopnjo ne izračuna nobenega davka, vendar je transakcija prikazana v davčnih poročilih. Vrstica brez davčne kode je iz davčnih poročil izpuščena. To je razlika med »obdavčljivo po stopnji 0 %« in »nima nobene zveze z davkom«.

## Več stopenj v eni kodi

Ponekod se na isto prodajo zaračunata dva davka, na primer zvezni davek in davek zvezne države. Izberite `Custom %`, nato `Multiple rates`, in za vsako sestavino dodajte vrstico s polji `Name`, `Rate` in `Account`. Stopnje se seštejejo, poročila pa prikažejo vsako sestavino posebej.

Vsaka sestavina se izračuna samostojno od zneska vrstice. Če se en davek obračuna od zneska, ki že vključuje drugega, za to sestavino vnesite efektivno stopnjo.

Če se sestavine plačujejo različnim organom ali na različne datume, dajte vsaki sestavini svoj konto obveznosti. Zavihek `Summary` potem pokaže, koliko dolgujete vsakemu organu, vsakemu pa plačate s plačilom na njegov konto.

::: example Davek zvezne države, okrožja in prometnega okoliša
Prodajo zvezna država obdavči s 4 %, okrožje z 1.5 % in prometni okoliš z 0.75 %. Ena koda, »Prometni davek 6.25%«, ima tri sestavine, ki se knjižijo na konte »Obveznosti za prometni davek zvezne države«, »Obveznosti za prometni davek okrožja« in »Obveznosti za davek prometnega okoliša«.

Prodaja, dobavljena zunaj okrožja, ni obremenjena z davkom okrožja. Zanjo ustvarite drugo kodo, »Prometni davek 4.75%«, samo s sestavinama zvezne države in prometnega okoliša, ki se knjižita na ista dva konta.
:::

Ustvarite po eno kodo za vsako kombinacijo sestavin, ki lahko pride v poštev. Ko se stopnja ene sestavine spremeni, ustvarite nove kode z novo stopnjo in ohranite iste konte.

## 100-odstotni davek

Pri možnosti `Pass-through (100%)` je celoten znesek vrstice davek. Uporabite jo, kadar plačate samo davek brez neto zneska, na primer uvozni DDV, plačan carini ali špediterju.

## Obrnjena davčna obveznost

Pri obrnjeni davčni obveznosti nekaj kupite, ne da bi vam bil zaračunan davek, in morate davek obračunati sami, kot da bi bili hkrati prodajalec in kupec. To je običajno pri storitvah, kupljenih v tujini.

Na kodi vrste `Custom %` označite `Reverse charged`. Manager nato izračuna davek in ga knjiži dvakrat, enkrat kot dolgovani davek in enkrat kot davek, ki ga lahko uveljavljate. Znotraj konta `Tax payable` se zneska izničita, znesek, ki ga plačate dobavitelju, ostane nespremenjen, obe številki pa sta prikazani v vaših davčnih poročilih.

::: example Programska oprema, kupljena v tujini za 1,000, s 5-odstotno obrnjeno davčno obveznostjo
| Konto | V breme | V dobro |
|---|--:|--:|
| Stroški računalniške opreme | 1,000.00 | |
| Obveznosti za plačilo davka | 50.00 | |
| Obveznosti za plačilo davka | | 50.00 |
| Konti plačil | | 1,000.00 |

Dobavitelju plačate 1,000. Znesek 50 se za to kodo poroča kot davek od prodaje in kot davek od nabav.
:::

Koda z ničelno stopnjo bi pustila enak saldo, vendar davčni obračuni običajno zahtevajo obe številki. Temu je namenjena koda za obrnjeno davčno obveznost.

## Pavšalne ureditve

Pri pavšalni ureditvi strankam zaračunate splošno stopnjo, davčnemu organu pa plačate nižji odstotek in davka od nabav ne uveljavljate. Razliko obdržite kot prihodek.

To nastavite kot kodo vrste `Multiple rates` z dvema sestavinama:

| Sestavina | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Davek, ki ga vidi stranka | Na primer »GST« | 10 | Vaš konto za davek |
| Del, ki ga obdržite | Pustite prazno | -3 | Isti konto za davek |

Stranki se zaračuna 10 %. Na kontu za davek ostane samo 7 %. Preostali 3 % se prištejejo kontu prihodkov v vrstici.

::: example Prodaja za 100 s to kodo
| Konto | V breme | V dobro |
|---|--:|--:|
| Konti prejemov | 110.00 | |
| Prodaja | | 103.00 |
| Obveznosti za plačilo davka | | 7.00 |
:::

Obe sestavini se izračunata od zneska pred davkom. Če vaša ureditev svoj odstotek določa kot delež skupnega zneska z vključenim davkom, ga najprej preračunajte. Pri takšni ureditvi na nabavah ne uporabljajte davčne kode: vnesite jih z davkom, vključenim v strošek.

## Ločeni konti za davek

Privzeto vsaka koda knjiži na konto `Tax payable`. Če potrebujete ločene salde, na primer za dva različna davka, ki ju plačujete dvema organoma, v svojem [kontnem načrtu](/accountants/chart-of-accounts/) ustvarite konte obveznosti in jih izberite v polju `Account` na davčni kodi.

## Davčne kode naj se izpolnijo same

Davčne kode le redko želite v vsaki vrstici izbirati ročno.

| Privzeto vrednost nastavite na | Kje | Učinek |
|---|---|---|
| Kontu | `Settings` → `Chart of Accounts` → konto → `Autofill` → `Tax Code` | Ko v vrstici izberete konto, se koda izpolni |
| Artiklu na zalogi ali artiklu izven zalog | Artikel → `Autofill` → `Tax Code` | Ko izberete artikel, se koda izpolni |

## Sprememba stopnje

Ko država spremeni stopnjo, za novo stopnjo **ustvarite novo davčno kodo**, staro pa označite kot `Inactive`. Stopnje na obstoječi kodi ne spreminjajte: s tem bi se davek znova izračunal na vseh preteklih transakcijah, ki so jo uporabile.

Neaktivna koda se pri izbiri davčne kode v vrstici ne ponuja več. Pretekle transakcije jo obdržijo, polje `Inactive` pa lahko odznačite, če se koda spet začne uporabljati. Kode, ki je bila že uporabljena, ni mogoče izbrisati. Če staro kodo preimenujete, na primer v »GST 10% (do 2025)«, so stara poročila laže berljiva.

## Naprej

- [Davek na transakcijah](/tax/tax-on-transactions/): zneski z vključenim davkom in brez njega.
- [Davčna poročila](/tax/tax-reports/): številke za vaš obračun in plačilo davka.
