---
title: "Vrednotenje zalog"
description: "Kako Manager ugotovi, koliko vas je stalo blago, ki ste ga prodali. Povprečni strošek, stroški na enoto in poprava stroškov zalog, ki jo morate zagnati."
sourceHash: "88594c6d35e8"
---
Ko prodate artikel, mora Manager vedeti, koliko vas je ta artikel stal, da lahko prikaže dobiček. Če ste isti artikel sčasoma kupovali po različnih cenah, katera cena velja?

## Povprečni strošek

Manager uporablja **drseče tehtano povprečje**. Vse enote artikla se obravnavajo kot ena skupna zaloga. Vsak nakup tej zalogi doda svojo količino in svoj strošek. Strošek ene enote je skupni strošek zaloge, deljen z njeno količino. Vsaka prodaja odvzame enote po tem povprečju.

::: example
Kupite 10 enot po 5.00 in nato 10 enot po 7.00. Imate 20 enot, ki so stale 120.00, torej je povprečje 6.00. Prodate jih 8: njihov strošek je 48.00. Še vedno imate 12 enot po 6.00, vrednih 72.00.
:::

Preizkusite. Kupujte po različnih cenah in prodajajte ter opazujte povprečje.

<div data-widget="average-cost"></div>

Na kaj bodite pozorni:

- Nakup po novi ceni premakne povprečje za vse, kar je na zalogi.
- Prodaja povprečja ne premakne.
- Prodajna cena nima nič opraviti s stroškom.

## Kje Manager hrani strošek: stroški na enoto

Manager strošek na enoto vsakega artikla hrani kot seznam z datumi, pod `Settings` → `Inventory Unit Costs`. Vsak vnos ima polja `Date`, `Inventory Item` in `Unit cost` v vaši valuti poslovanja.

Ko artikel prodate, odpišete ali porabite v proizvodnji, Manager poišče strošek na enoto artikla **na dan transakcije ali pred njim** in uporabi najnovejšega. Vnos velja, dokler ga ne nadomesti vnos s poznejšim datumom.

| Če | Potem |
|---|---|
| Artikel ima strošek na enoto na dan prodaje ali pred njim | Strošek prodaje = količina × ta strošek na enoto |
| Artikel sploh nima stroška na enoto | Strošek prodaje = nič. Količine se še vedno spreminjajo. Vaš dobiček je previsok, dokler tega ne popravite |

## Poprava stroškov zalog

Stroški na enoto se **ne** posodobijo samodejno ob vsakem nakupu. Posodobite jih tako, da zaženete postopek `Inventory Cost Correction`.

Postopek za vsak artikel po datumih pregleda vse nakupe, prodaje, odpise in proizvodnice, na vsaki točki izračuna drseče povprečje in rezultat primerja s stroški na enoto, ki jih imate. Nato vam pokaže, kaj predlaga spremeniti.

### Zaženite jo

1. Pojdite na `Settings` → `Inventory Unit Costs` in kliknite `Inventory Cost Correction`. Lahko pa na zavihku `Inventory Items` kliknete `Recalculate` nad stolpcem `Total cost`.
2. Manager po artiklih navede stroške na enoto, ki bi jih ustvaril, posodobil ali izbrisal.
3. Tiste, ki jih sprejmete, pustite označene in kliknite `Apply Changes`.

Vaša poročila se spremenijo takoj: nabavna vrednost prodanega blaga, dobiček in vrednost zaloge uporabljajo nove stroške na enoto.

### Kdaj jo zagnati

- Preden pogledate dobiček za obdobje: vsaj enkrat na mesec.
- Po vnosu ali popravku nakupov z datumom v preteklosti.
- Po vnosu proizvodnic.
- Ob koncu leta, preden zaklenete obdobje.

### Zakaj ni samodejna

Sprememba enega nakupa lahko spremeni strošek vsake poznejše prodaje tega artikla in vsega, kar je bilo iz njega izdelano. Če bi se to dogajalo tiho, ob vsakem shranjevanju dokumenta, bi se pretekli zneski spreminjali brez opozorila. Ker postopek zaženete sami, imate nadzor nad tem, kdaj se številke spremenijo.

Postopek upošteva [datum zaklepanja](/accountants/lock-date/): stroški na enoto v zaklenjenem obdobju ostanejo nespremenjeni.

### Stroške na enoto lahko nastavite tudi ročno

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. To je uporabno pri vrednotenju po standardnih stroških ali kadar želite artiklu določiti prvi strošek na dan, ko začnete.

## Isti primer z datumi

| Datum | Dokument | Kol. | Vrednost | Količina v lasti | Skupni strošek | Povprečje |
|---|---|--:|--:|--:|--:|--:|
| 1. mar. | Prejeti račun, 10 po 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. mar. | Prejeti račun, 10 po 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. mar. | Izdani račun, 8 po 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

Postopek `Inventory Cost Correction` za artikel ustvari en strošek na enoto: 15. marec, 6.00. Prodaja z dne 15. marca se nato knjiži tako:

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti prejemov | 96.00 | |
| Prodajna vrednost blaga | | 96.00 |
| Nabavna vrednost blaga | 48.00 | |
| Blago na zalogi | | 48.00 |

Dokler postopka ne zaženete, artikel nima stroška na enoto in zadnji dve vrstici sta nič.

## Kaj se všteva v strošek

| Dokument | Učinek na strošek |
|---|---|
| Prejeti račun, plačilo ali zahtevek za povračilo stroškov (v Managerju »plačani izdatek«) z artiklom | Znesek vrstice, preračunan v valuto poslovanja po tečaju dokumenta, se doda na konto `Inventory on hand` |
| `Freight-in` na prejetem računu | Stroške prevoza, carine in podobne stroške doda artiklom na zalogi na tem računu, razdeljene sorazmerno z vrednostjo posamezne vrstice |
| Nabavna vrstica z artiklom in praznim poljem `Qty` | Znesek se doda vrednosti artikla, ne da bi se spremenila količina. Glejte [Prevoz, ki ga zaračuna nekdo drug](#freight-billed-by-someone-else) |
| Bremepis | Odšteje vrnjeni znesek |
| Proizvodnica | Strošek končnega proizvoda je porabljeni material in morebitni drugi stroški, ki jih dodate. Glejte [Kompleti in proizvodnice](/inventory/kits-and-production/) |
| Otvoritveni saldo | Količina v lasti × povprečni strošek, ki ga vnesete |

Davek, ki ga lahko uveljavljate kot odbitek, ni del stroška.

### Primer porazdelitve prevoznih stroškov

Prejeti račun ima dve vrstici: artikel A za 600 in artikel B za 400. Prevoz stane 100. Označite `Freight-in` in dodajte vrstico z zneskom 100.

- Strošek artikla A postane 600 + 60 = 660.
- Strošek artikla B postane 400 + 40 = 440.

### Prevoz, ki ga zaračuna nekdo drug

Možnost `Freight-in` deluje samo, kadar je prevoz na istem prejetem računu kot blago. Pogosto ni tako: prevozno podjetje, carinski posrednik ali carinski urad vam račun izstavi ločeno ali pa jim plačate takoj.

Te stroške artiklom dodajte sami. Na prejetem računu ali plačilu za prevoz:

1. Dodajte vrstico in izberite artikel na zalogi, ki mu strošek pripada.
2. Izpraznite polje `Qty`, da ostane prazno.
3. Strošek vnesite kot znesek, v opisu pa navedite, za kaj gre.

Znesek se doda vrednosti artikla na kontu `Inventory on hand`. Količina se ne spremeni, zato se povprečni strošek artikla poveča. Za vsak artikel, ki nosi del stroška, dodajte eno vrstico.

::: example
Od dobavitelja kupite 100 enot po 4.00. Kurirska služba vam za dostavo zaračuna 20.00. Na računu kurirske službe dodajte vrstico z artiklom, brez količine in z zneskom 20.00. Artikel ima zdaj 100 enot, ki so stale 420.00: povprečje je 4.20.
:::

Enaka vrstica deluje tudi na dobaviteljevem računu, namesto možnosti `Freight-in`, kadar se strošek ne sme razdeliti sorazmerno z vrednostjo. Težkemu in poceni artiklu morda pripada večji del prevoza kot lahkemu in dragemu. O razdelitvi odločate vi.

Dokumenta imata lahko različna datuma. Dodatni strošek šteje od datuma dokumenta za prevoz. Nato zaženite `Inventory Cost Correction`.

## Kdaj se strošek pripozna

Nabavna vrednost prodanega blaga se zabeleži na **datum računa** (ali na datum prejema pri gotovinski prodaji), ne na datum dostave. Prihodek in njegov strošek sta v istem obdobju.

## Tudi otvoritveni saldo potrebuje strošek na enoto

Otvoritveni saldo določi količino in vrednost, s katerima začnete. Stroška na enoto ne ustvari. Po vnosu otvoritvenih saldov bodisi zaženite `Inventory Cost Correction`, ko imate nekaj transakcij, bodisi za vsak artikel dodajte strošek na enoto z datumom vašega začetka, ki je enak njegovemu začetnemu povprečnemu strošku.

## Polje Metoda vrednotenja

Vsak artikel ima polje `Valuation method` z izbirami `First in, first out`, `Weighted average cost` in `Manual`. Polje zabeleži, katero metodo uporabljate za artikel, in ga lahko prikažete kot stolpec. Postopek `Inventory Cost Correction` izračuna drseče tehtano povprečje.

Poročilo `Inventory Costing Calculation Worksheet` lahko ovrednoti vašo končno zalogo na določen dan po metodi zaporednih cen (FIFO) ali po metodi tehtanega povprečja. Je pripomoček za izračun in vaših kontov ne spreminja.

## Za računovodje

::: accountant
- Zaloge se vodijo sproti. Nakupi se usredstvijo na nadzornem kontu zalog; nabavna vrednost prodanega blaga se prenese med stroške na dan prodaje po strošku na enoto, ki velja na ta dan.
- Strošek na enoto je časovna vrsta v matičnih podatkih, ne plast na ravni transakcije. Sprememba ali izbris zapisa stroška na enoto na novo ovrednoti vsak odliv v njegovem obdobju veljavnosti.
- Poprava gre skozi vsak artikel kronološko, vodi tekočo količino in vrednost, na vsak dan z odlivi nastavi strošek na enoto na vrednost ÷ količina in združi zaporedne enake stroške. Postopek se ponavlja, tako da se verige proizvodnic ustalijo.
- Odlivi, zaradi katerih bi količina padla pod nič, se ovrednotijo, ko poznejši prilivi znova vzpostavijo nenegativno količino.
- Ob pripravi poročila se pri vsakem artiklu, ki ima količino v lasti nič ali negativno in preostalo vrednost, ta vrednost prenese na konto `Negative inventory clearing`. Glejte [Težave z zalogami](/inventory/troubleshooting/).
- Poročilo `Inventory Value Summary` se mora ujemati z nadzornimi konti zalog v bilanci stanja.
:::
