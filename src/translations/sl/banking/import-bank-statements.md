---
title: "Uvoz bančnih izpiskov"
description: "Iz banke prenesite datoteko z izpiskom, jo uvozite in vrstice spremenite v razvrščene prejeme in plačila."
sourceHash: "620e975c6a2b"
---
Namesto da vsak prejem in plačilo vtipkate, lahko iz banke prenesete datoteko in pustite, da jih ustvari Manager. Nato Managerju poveste, za kaj je bila vsaka transakcija.

## 1. Prenesite datoteko iz banke

V spletni banki poiščite »izvoz« ali »prenos transakcij«. Če je na voljo, izberite eno od teh oblik:

| Oblika | Končnica datoteke | Opombe |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Zanesljivo |
| QIF | `.qif` | Zanesljivo |
| MT940 | `.sta`, `.swi`, `.940` | Zanesljivo |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Zanesljivo |
| IIF | `.iif` | Zanesljivo |
| CSV | `.csv` | Deluje, če ima datoteka vrstico z naslovi. Glejte spodaj |

Izpiskov v obliki PDF ni mogoče uvoziti.

### Če uporabljate CSV

Datoteka CSV je preprosta tabela, banke pa jo oblikujejo vsaka po svoje. Manager potrebuje:

- Prvo vrstico z naslovi stolpcev.
- Stolpec z datumom, naslovljen na primer ``Date`` ali ``Transaction Date``.
- Stolpec z zneskom, naslovljen na primer ``Amount``. Ali dva stolpca, ``Debit`` in ``Credit``.
- Po želji še ``Description``, ``Payee`` in ``Reference``.

Če ima datoteka vaše banke drugačne naslove, jo odprite v preglednici, naslove preimenujte in jo znova shranite kot CSV.

Datoteka CSV ne pove, ali 03/04 pomeni 3. april ali 4. marec. Manager to ugotovi iz vseh datumov v datoteki. Datoteka, ki zajema samo prvih dvanajst dni v mesecu, mu ne da nobene opore, zato po takem uvozu preverite datume. CSV uporabite samo, če vaša banka ne ponuja nobene druge oblike.

## 2. Uvozite

1. Odprite `Bank and Cash Accounts`.
2. Kliknite `Import bank statement`.
3. Izberite bančni račun in datoteko. Kliknite `Next`.
4. Manager prikaže povzetek: saldo pred uvozom in po njem, koliko transakcij bo uvoženih in koliko jih je prepoznal kot že uvožene.
5. Kliknite `Import`.

Začnete lahko tudi znotraj računa: kliknite njegov `Cleared balance`, nato `Import bank statement`. Račun je takrat že izbran.

Priliv postane prejem. Odliv postane plačilo. Vsak nastane brez konta, zato je **nerazvrščen**.

Vsak nosi datum, opis in sklic z izpiska ter je obdelan na svoj datum. Kdo je plačal oziroma komu je bilo plačano, ostane prazno, saj izpisek ne pove, ali je ime stranka, dobavitelj ali nič od tega. Polje `Paid by` ali `Payee` izpolnite z bančnim pravilom ali tako, da uredite transakcijo.

### Prekrivajoči se izpiski niso težava

Če ima vrstica v datoteki enak datum in znesek kot obdelana transakcija, ki je že na tem bančnem računu, jo Manager šteje za že uvoženo in jo preskoči. Tako lahko vsak teden prenesete »zadnjih 30 dni«, ne da bi nastali dvojniki.

Isti preizkus lahko, čeprav redko, preskoči vrstico, ki ni dvojnik. Če sta bili na isti dan obdelani dve različni transakciji z enakim zneskom in ste eno od njiju že vnesli ročno, Manager ne more vedeti, kateri od obeh pripadajo vrstice v datoteki. Preden kliknete `Import`, preverite število transakcij, prepoznanih kot že uvoženih, po uvozu pa primerjajte `Cleared balance` z izpiskom.

### Datum zaklepanja

Vrstice z datumom na [datum zaklepanja](/accountants/lock-date/) ali pred njim se preskočijo.

## 3. Razvrstite

Po uvozu so v zavihku `Bank and Cash Accounts` pod `Uncategorized Receipts` in `Uncategorized Payments` prikazana števila transakcij. Dokler jih ne uredite, so njihovi zneski na kontu `Suspense`.

Kliknite število. Manager izpiše nerazvrščene transakcije tega računa.

Za vsako vrstico so tri možnosti:

| Položaj | Kaj storite |
|---|---|
| Ustreza ji bančno pravilo | Manager prikaže konto, ki ga predlaga pravilo. Označite vrstico |
| Ne ustreza ji nobeno pravilo, takšna transakcija pa se bo še ponovila | Iz vrstice ustvarite pravilo. Opis vrstice je vanj že vpisan. Glejte [Bančna pravila](/banking/bank-rules/) |
| Enkratna transakcija | Odprite transakcijo z gumbom `Edit` in izberite konto |

Ko označite vrstice s pravilnimi predlogi, kliknite `Batch Update`. Manager predlagane konte uporabi pri vseh hkrati.

Ponovite za plačila.

## 4. Uredite posebne vrstice

Nekatere vrstice niso preprosti prihodki ali stroški.

| Vrstica na izpisku | Kako jo razvrstite |
|---|---|
| Stranka plača račun | `Accounts receivable` → stranka. Izbiro računa pustite samodejno ali ga izberite sami |
| Vi plačate dobaviteljev račun | `Accounts payable` → dobavitelj |
| Prenos na drug vaš račun ali z njega | `Inter Account Transfers`. Glejte [Prenosi med računi](/banking/transfers/) |
| Izplačane plače | `Employee clearing account` → zaposleni |
| Dvigi ali vplačila lastnika | `Capital Accounts` → lastnik |
| En polog, ki pokriva več računov | Uredite prejem in za vsak račun dodajte vrstico |

::: warning Ne evidentirajte dvakrat
Če ste prejem za plačilo stranke že vnesli ročno in isto plačilo nato prispe z uvozom z drugačnim datumom, ga boste imeli dvakrat. Pri posameznem računu plačila bodisi vnašajte ročno bodisi se zanašajte na uvoz. Če počnete oboje, poskrbite, da se datum bančne obdelave in znesek ročno vnesene transakcije ujemata z izpiskom, da Manager vrstico prepozna kot že uvoženo.
:::

::: tip Uvoz prihrani tipkanje, ne preverjanja
Preberite, kaj je bilo uvoženo in kako je bilo razvrščeno. Pravilo lahko ustreza transakciji, na katero niste pomislili, ko ste ga pisali.
:::

## 5. Preverite saldo

Po razvrščanju primerjajte `Cleared balance` računa s končnim saldom na bančnem izpisku. Biti morata enaka. Nato to uradno zabeležite z [uskladitvijo bančnega računa](/banking/reconciliation/).

## Razveljavite uvoz

Če ste uvozili napačno datoteko ali na napačen račun, odprite `History` zgoraj desno v podjetju in uvoz razveljavite tam. Lahko pa v zavihkih `Receipts` in `Payments` uporabite `Batch Delete` in odstranite transakcije, ki jih je uvoz ustvaril.
