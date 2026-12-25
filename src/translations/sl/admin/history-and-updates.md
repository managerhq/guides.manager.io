---
title: "Zgodovina, posodobitve in vzdrževanje"
navTitle: "Zgodovina in posodobitve"
description: "Oglejte si, kdo je kaj spremenil in kdaj, skrbite za posodobljen Manager in spoznajte številke različic."
sourceHash: "0a3f02673854"
---
## Zgodovina

Manager zabeleži vsako spremembo v podjetju: vsak ustvarjen, spremenjen ali izbrisan zapis.

Odprite podjetje in zgoraj desno kliknite `History`. Za to potrebujete neomejen dostop do podjetja.

| Stolpec | Prikazuje |
|---|---|
| `Timestamp` | Kdaj |
| `User` | Kdo. V namizni izdaji je en sam uporabnik |
| `Description` | Kateri zapis |
| `Action` | Ustvarjen, posodobljen ali izbrisan |

Filtrirajte po uporabniku, po vrsti zapisa ali po aktivnosti. V vrstici kliknite `View`, da vidite vrednosti zapisa prej in potem, pri čemer so stare vrednosti prečrtane.

Če želite videti zgodovino samo enega zapisa, ga odprite z gumbom `View` in na dnu zaslona kliknite mali gumb `History`. Tako brez iskanja dobite odgovor na vprašanje »kdaj je bil ta račun ustvarjen in kdo ga je od takrat spreminjal?«.

Pošiljanje elektronskega sporočila ni sprememba vaših poslovnih knjig, zato ga v seznamu `History` ni. Poslana elektronska pošta ima svoj seznam: glejte spodaj.

Uporaba:

- **Nekaj se je spremenilo in ne veste, zakaj.** Poiščite zapis v seznamu `History` in poglejte, kdo ga je spremenil in kakšen je bil prej.
- **Nekaj je bilo izbrisano.** `History` pokaže, kaj je zapis vseboval, da ga lahko vnesete znova.
- **Spremembo je treba razveljaviti.** Gumb `Undo` na dnu strani zgodovine povrne tam prikazane spremembe na prejšnje vrednosti. Če je eno dejanje spremenilo več zapisov, se povrnejo skupaj. Razveljavitve same ni mogoče razveljaviti, zato najprej preberite, kaj stran našteva.
- **Pregled.** Lastnik ali računovodja lahko preleti, kaj je bilo vneseno, odkar je nazadnje pogledal.

::: warning Preden razveljavite
- `Undo` ni omejen na zadnjo spremembo. Razveljavite lahko kateri koli vnos na seznamu, v poljubnem vrstnem redu.
- Deluje samo, če je zapis še vedno tak, kakršnega je pustila ta sprememba. Če je bil zapis medtem znova spremenjen, se ne zgodi nič: najprej razveljavite poznejšo spremembo ali pa zapis uredite ročno.
- Vnos, ki ga razveljavite, izgine iz seznama `History`.
- Zapisi se sklicujejo drug na drugega. Razveljavitev ustvarjanja opredmetenega sredstva na primer vpliva na prejeti račun, s katerim je bilo kupljeno. Kadar so od zapisa, ki ga povračate, odvisni drugi zapisi, najprej naredite [varnostno kopijo](/admin/backup/).
:::

Zgodovina je del datoteke podjetja, zato potuje z varnostnimi kopijami.

## Elektronska pošta in priloge

Poleg gumba `History`:

- `Emails` našteje vsa elektronska sporočila, poslana iz podjetja, z njihovim stanjem.
- `Attachments` našteje vse datoteke, priložene kateremu koli zapisu, ko obstaja vsaj ena.

## Posodabljanje Managerja

Manager se nenehno izboljšuje in nove različice izhajajo pogosto. Ne potrebujete vsake. Posodobite, ko izdaja vsebuje nekaj, kar želite, ali vsak mesec ali dva, da ostanete na tekočem.

### Številke različic

Številka različice je sestavljena iz datuma in številke gradnje: `26.5.15.3605` je različica, izdana 15. maja 2026. Seznam izdaj s spremembami v vsaki je na [www.manager.io/releases](https://www.manager.io/releases/).

Različica, ki jo uporabljate, je izpisana s sivo na dnu vsakega zaslona. V namizni izdaji je tudi pod `Help` → `About`. Navedite jo, ko prosite za pomoč.

### Namizna izdaja

1. Naredite [varnostno kopijo](/admin/backup/) vsakega podjetja.
2. Prenesite trenutno različico z [www.manager.io/download](https://www.manager.io/download/).
3. Namestite jo čez staro. Pred tem ničesar ne odstranjujte. V sistemu macOS povlecite novi Manager v mapo Applications in pustite, da nadomesti staro kopijo.

Namestitev se vaših podatkov ne dotakne. Vsako podjetje se samodejno posodobi, ko ga prvič odprete.

### Strežniška izdaja

Glejte [Strežniška izdaja](/admin/server-edition/).

### Oblačna izdaja

Vedno deluje z najnovejšo različico. Ni vam treba storiti ničesar.

::: warning Vrnitev ni mogoča
Ko podjetje enkrat odpre novejša različica, ga starejša ne bo več odprla. To je pomembno, kadar sta vpletena dva računalnika: če vaš računovodja posodobi Manager in vam podjetje pošlje nazaj, morate posodobiti tudi vi, preden ga lahko uvozite. Oblačna izdaja ima vedno najnovejšo različico, zato posodobite svojo namizno izdajo, preden uvozite varnostno kopijo iz oblaka.

Če se boste kdaj morali vrniti na starejšo različico, je edina pot obnovitev varnostne kopije, narejene pred posodobitvijo.
:::

## Jezik in videz

- Stikalo za jezik v zgornji vrstici za vas spremeni jezik Managerjevih zaslonov. Ne spremeni vaših podatkov ali tistega, kar je natisnjeno z vašimi besedami. Manager je na voljo v približno sedemdesetih jezikih.
- Stikalo za temni način je poleg njega.

### Kaj sprememba jezika prevede in česa ne

Manager prevede svoje besede: imena zavihkov, oznake polj, gumbe, naslove poročil in imena vgrajenih kontov. Ne prevede pa ničesar, kar ste vpisali vi: kontov in skupin, ki ste jih ustvarili, imen artiklov, opisov, imen nastavljivih polj, nog.

Vgrajene oznake na natisnjenih dokumentih so v jeziku, v katerem delate v tistem trenutku. Če želite za eno stranko pripraviti račun v francoščini, preklopite na francoščino, odprite račun in ga natisnite ali pošljite po elektronski pošti, nato preklopite nazaj.

Če delate v dveh jezikih:

- Svoje konte poimenujte v obeh, na primer »Donaciones | Donations«. Vgrajeni konti se prevedejo sami.
- Opise, plačilne pogoje in noge pišite v jeziku osebe, ki bo dokument brala.
- Preklapljajte med jezikoma in si oglejte dokumente v vsakem od njiju, preden katerega pošljete.

Pri arabščini, divehijščini, hebrejščini, kurdščini, paštunščini, perzijščini ali urdujščini celoten zaslon in vaši dokumenti tečejo od desne proti levi.

## Sproščanje prostora na disku

Na zaslonu `Businesses` je pri vsakem podjetju prikazana velikost njegove datoteke. Kliknite velikost, da pridete do ukaza `Vacuum`, ki datoteko zgradi na novo in sprosti prostor, ki je ostal za izbrisanimi zapisi. Potreben je redko.

## Datum zaklepanja

Kako preprečite spreminjanje zaključenih obdobij, preberite v vodniku [Datum zaklepanja](/accountants/lock-date/).
