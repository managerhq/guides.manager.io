---
title: "Osnovna sredstva i amortizacija"
description: "Evidentirajte opremu, vozila i zgrade, rasporedite njihov trošak na godine u kojima ih koristite i riješite njihovu prodaju ili rashodovanje."
sourceHash: "60f9b8881bfa"
---
Osnovno sredstvo je nešto što tvrtka kupuje da bi to koristila više godina: vozilo, stroj, računalo, namještaj, zgrada. Njegov trošak nabave nije trošak godine u kojoj ga kupite. Raspoređuje se na njegov vijek uporabe. Dio koji se obračunava svake godine zove se **amortizacija**.

::: owner
Kupite kombi za 20,000 i očekujete da ćete ga koristiti pet godina. Kad bi svih 20,000 teretilo ovogodišnju dobit, ova bi godina izgledala užasno, a sljedeće četiri predobro, iako je kombi u svakoj radio jednako. Amortizacija svakoj godini pripisuje njezin dio.
:::

## Tri konta

| Konto | Vrsta | Sadrži |
|---|---|---|
| `Fixed assets, at cost` | Imovina | Ono što ste platili za sredstva |
| `Fixed assets, accumulated depreciation` | Imovina (negativna) | Svu dosad obračunatu amortizaciju |
| `Fixed assets - depreciation` | Trošak | Amortizaciju obračunatu u razdoblju |

**Knjigovodstvena vrijednost** = trošak nabave − akumulirana amortizacija. Po toj se vrijednosti sredstvo iskazuje u bilanci.

## 1. Izradite sredstvo

Karticu `Fixed Assets` uključite pomoću opcije `Customize`. Kliknite `New Fixed Asset`.

| Polje | Što unijeti |
|---|---|
| `Item code` | Nije obavezno: inventarni broj sredstva |
| `Item name` | Na primjer „Dostavni kombi, ABC-123” |
| `Description` | Nije obavezno: serijski broj, lokacija |
| `Depreciation rate` | Postotak godišnje. Koristi ga radni list za izračun amortizacije |
| `Division` | Ako koristite odjele |
| Sintetička konta | Ako ste izradili vlastita, za trošak nabave i za akumuliranu amortizaciju |
| `Custom depreciation expense account` | Da bi se amortizacija ovog sredstva knjižila na drugi konto troškova |

Polja za trošak nabave nema. Trošak nabave dolazi iz transakcije kojom ste sredstvo kupili.

## 2. Evidentirajte kupnju

Na isplatnici ili ulaznom računu za sredstvo:

1. Na retku odaberite konto `Fixed assets, at cost`.
2. U polju `Fixed asset` koje se pojavi odaberite sredstvo.
3. Unesite iznos.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Nepokretna imovina, po cijeni (Dostavni kombi) | 20,000.00 | |
| Novac i novčani ekvivalenti | | 20,000.00 |

Na kartici `Fixed Assets` sada se u stupcu `Acquisition cost` vidi trošak nabave sredstva.

Samom izradom sredstva ništa se ne knjiži na vaša konta. Dok ne unesete kupnju, ono stoji na kartici `Fixed Assets` bez troška nabave. Koji ćete dokument upotrijebiti, ovisi o tome kako ste platili:

| Kako ste ga kupili | Evidentirajte |
|---|---|
| Platili ste odmah s bankovnog ili gotovinskog računa | Isplatnica |
| Na odgodu od dobavljača | [Ulazni račun](/purchases/purchase-invoices/) |
| Netko je platio iz vlastitog džepa | [Potraživanje za troškove](/purchases/expense-claims/) |
| Kreditom koji je isplaćen izravno prodavatelju | [Temeljnica](/accountants/journal-entries/): duguje `Fixed assets, at cost` → sredstvo, potražuje konto kredita |

::: note Otplate kredita nisu dio sredstva
Kad se sredstvo plaća kreditom, prvo otvorite konto obveza za taj kredit. Otplate idu na taj konto kredita, a kamate na konto troškova. One ne mijenjaju trošak nabave sredstva, njegovu amortizaciju ni knjigovodstvenu vrijednost.
:::

Kasniji izdaci koji poboljšavaju sredstvo, na primjer novi motor, dodaju se na isti način. Popravci i servisiranje obični su troškovi.

Ako ste sredstvo imali i prije nego što ste počeli raditi s Managerom, njegov trošak nabave i dotadašnju amortizaciju unesite u `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Evidentirajte amortizaciju

Manager ne obračunava amortizaciju automatski. Amortizaciju unosite vi, obično jednom godišnje ili jednom mjesečno.

Uključite karticu `Depreciation Entries`. Kliknite `New Depreciation Entry`.

| Polje | Što unijeti |
|---|---|
| `Date` | Zadnji dan razdoblja |
| `Reference`, `Description` | Nije obavezno |
| Retci | `Fixed asset` i `Amount` za svako sredstvo |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Dugotrajna imovina - amortizacija | 4,000.00 | |
| Akumulirana amortizacija (Dostavni kombi) | | 4,000.00 |

Manager zbraja ono što unesete. Na kartici `Fixed Assets` kliknite iznos u stupcu `Depreciation` nekog sredstva da biste vidjeli sve unose amortizacije za njega.

::: example Linearna metoda, mjesečno
Stroj za pakiranje stoji 10,500 i trebao bi trajati 10 godina, što je 120 mjeseci. Svaki mjesec unosite 10,500 ÷ 120 = 87.50.
:::

### Neka je izračuna Manager

`Reports` → `Depreciation Calculation Worksheet` izračunava iznose umjesto vas.

1. Kliknite `New Report` i unesite razdoblje.
2. Za svako sredstvo prikazuje amortizaciju koju je izračunao, amortizaciju koju ste za to razdoblje već unijeli i razliku.
3. Na izvještaju kliknite `New Depreciation Entry`. Manager ispunjava unos amortizacije razlikama, s datumom zadnjeg dana razdoblja. Provjerite iznose, promijenite one koje treba i kliknite `Create`.

Radni list koristi **degresivnu metodu** (metodu opadajućeg salda): u svakom razdoblju primjenjuje vrijednost iz polja `Depreciation rate` tog sredstva na knjigovodstvenu vrijednost na početku razdoblja, razmjerno broju dana. Sredstva kupljena tijekom razdoblja amortiziraju se od dana kupnje.

Dvije stvari koje treba znati:

- **Radite kronološkim redom.** Radni list polazi od knjigovodstvene vrijednosti svakog sredstva na prvi dan razdoblja. Ako amortizacija za neko ranije razdoblje još nije unesena, ta je knjigovodstvena vrijednost previsoka, a s njom i rezultat. Prvo unesite ranija razdoblja.
- **Stopa se odnosi na 365 dana.** Dnevna amortizacija je godišnja stopa ÷ 365, pa je iznos za prijestupnu godinu neznatno veći nego za običnu.

### Usporedba dviju metoda

| Metoda | Godišnji iznos | Obrazac |
|---|---|---|
| Linearna | Trošak nabave × stopa | Svake godine isti, sve do nule |
| Degresivna | Knjigovodstvena vrijednost × stopa | Isprva veći, poslije manji, nikad sasvim nula |

<div data-widget="depreciation"></div>

Ako koristite linearnu metodu ili bilo koju metodu koju propisuju vaši porezni propisi, iznose izračunajte sami i upišite ih u unos amortizacije. Radni list je pomoć, a ne obveza.

## Čitanje kartice Osnovna sredstva

| Stupac | Značenje |
|---|---|
| `Acquisition cost` | Zbroj onoga što ste platili |
| `Depreciation` | Akumulirana amortizacija |
| `Book value` | Trošak nabave umanjen za amortizaciju |
| `Status` | `Active` ili `Disposed` |

`Reports` → `Fixed Asset Summary` prikazuje trošak nabave, amortizaciju i knjigovodstvenu vrijednost za razdoblje: to je registar osnovnih sredstava.

## 4. Prodajte ili rashodujte sredstvo

Kad se sredstvo proda, rashoduje, izgubi ili pokloni, uklonite ga iz bilance. Inače trošak nabave i akumulirana amortizacija i dalje rastu zbog sredstava koja više nemate. To se uklanjanje zove otuđenje, a Manager ga na zaslonu naziva otpisom.

Učinite to ovim redom:

1. **Obračunajte amortizaciju** do datuma otuđenja, ako je to vaša politika.
2. **Ako ste ga prodali, prvo evidentirajte prodaju.** Unesite uplatnicu (ili izlazni račun, ako kupac plaća kasnije) s datumom otuđenja ili ranijim. Na retku odaberite konto `Fixed assets, at cost`, a zatim sredstvo, i unesite prodajnu cijenu. Time se smanjuje iznos po kojem se sredstvo vodi u vašim knjigama.
3. **Označite ga kao otuđeno.** Uredite sredstvo, označite `Disposed fixed asset`, unesite datum u polje `Date of disposal` i kliknite `Update`.

Na datum otuđenja Manager uklanja sve što je za to sredstvo preostalo na kontu `Fixed assets, at cost` i na kontu `Fixed assets, accumulated depreciation`, a razliku knjiži na konto troškova `Fixed assets - loss on disposal`. Želite li upotrijebiti drugi konto, odaberite ga u polju `Account` koje se pojavi pokraj datuma.

Budući da je prodajna cijena već oduzeta od sredstva, iznos koji dospije na konto `Fixed assets - loss on disposal` jednak je knjigovodstvenoj vrijednosti umanjenoj za prodajnu cijenu: to je vaš gubitak od prodaje. Ako ste prodali za više od knjigovodstvene vrijednosti, to je negativan trošak, dakle dobitak. Ako ste sredstvo rashodovali i niste dobili ništa, to je cijela knjigovodstvena vrijednost.

::: example
Kombi je stajao 20,000 i ima 12,000 akumulirane amortizacije, pa mu je knjigovodstvena vrijednost 8,000. Prodate ga za 9,500.

Uplatnica:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Novac i novčani ekvivalenti | 9,500.00 | |
| Nepokretna imovina, po cijeni (Dostavni kombi) | | 9,500.00 |

Otuđenje, koje knjiži Manager:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Akumulirana amortizacija (Dostavni kombi) | 12,000.00 | |
| Nepokretna imovina, po cijeni (Dostavni kombi) | | 10,500.00 |
| Dugotrajna imovina - gubici kod otpisa | | 1,500.00 |

Potražni iznos od 1,500 na kontu troškova: dobitak od prodaje od 1,500.
:::

::: warning Evidentirajte prodaju prije nego što označite polje
Otuđeno sredstvo više se ne može odabrati na novim transakcijama, a u otuđenje ulaze samo iznosi s datumom otuđenja ili ranijim. Ako ste sredstvo već označili kao otuđeno, uklonite oznaku, unesite prodaju i ponovno ga označite, ili uplatnicu evidentirajte izravno na konto `Fixed assets - loss on disposal`. Iznos dobiti u oba je slučaja isti.
:::

`Reports` → `Fixed Asset Summary` prikazuje cijelu priču za razdoblje. Za svako sredstvo kupnje se pojavljuju u stupcu `Acquisition cost`, prodaja evidentirana na gore opisani način u stupcu `Consideration received`, a iznosi uklonjeni pri otuđenju u stupcu `Profit (loss)`. Prodaja evidentirana izravno na konto `Fixed assets - loss on disposal` ne pojavljuje se u tom izvještaju jer nije knjižena na sredstvo.

Otuđeno sredstvo ostaje na kartici `Fixed Assets` sa statusom `Disposed`, a njegova se povijest čuva.

## Otpis cijelog troška nabave u prvoj godini

Neki porezni propisi dopuštaju da cijeli trošak nabave sredstva odbijete u godini kupnje. I tada izradite sredstvo i evidentirajte kupnju kako je gore opisano. Zatim unesite amortizaciju u visini cijelog troška nabave. Sredstvo ostaje u vašem registru s knjigovodstvenom vrijednošću nula, a upravo to i želite: i dalje ste njegov vlasnik, a ako ga poslije prodate, prodajna cijena je dobitak.

Ako takvi propisi zahtijevaju da sredstvo ostane u uporabi određeni broj godina, pratite to [prilagođenim poljima](/customize/custom-fields/) na osnovnim sredstvima, na primjer datum stavljanja u uporabu, primijenjenu metodu i datum isteka tog razdoblja. Prikazana kao stupci, ona karticu `Fixed Assets` pretvaraju u registar koji možete provjeriti prije nego što išta otuđite.

## Predmeti male vrijednosti

Većina tvrtki određuje prag ispod kojeg je kupnja jednostavno trošak, čak i ako predmet traje godinama: klamerica, stolac. Taj vam prag mogu odrediti i porezni propisi.
