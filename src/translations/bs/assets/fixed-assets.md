---
title: "Stalna sredstva i amortizacija"
description: "Evidentirajte opremu, vozila i zgrade, rasporedite njihov trošak na godine u kojima ih koristite i knjižite njihovu prodaju ili rashodovanje."
sourceHash: "60f9b8881bfa"
---
Stalno sredstvo je nešto što firma kupuje da bi ga koristila više godina: vozilo, mašina, računar, namještaj, zgrada. Njegov trošak nije rashod godine u kojoj ste ga kupili. Raspoređuje se na vijek upotrebe sredstva. Dio koji se obračunava svake godine zove se **amortizacija**.

::: owner
Kupite kombi za 20,000 i očekujete da ćete ga koristiti pet godina. Kada bi svih 20,000 teretilo dobit ove godine, ova godina bi izgledala užasno, a sljedeće četiri predobro, iako je kombi u svakoj radio jednako. Amortizacija svakoj godini pripisuje njen dio.
:::

## Tri konta

| Konto | Vrsta | Šta sadrži |
|---|---|---|
| `Fixed assets, at cost` | Imovina | Ono što ste platili za sredstva |
| `Fixed assets, accumulated depreciation` | Imovina (negativna) | Svu do sada obračunatu amortizaciju |
| `Fixed assets - depreciation` | Rashod | Amortizaciju obračunatu u periodu |

**Knjigovodstvena vrijednost** = nabavna vrijednost − akumulirana amortizacija. To je iznos po kojem se sredstvo vodi u bilansu stanja.

## 1. Izradite sredstvo

Uključite `Fixed Assets` preko opcije `Customize`. Kliknite `New Fixed Asset`.

| Polje | Šta unijeti |
|---|---|
| `Item code` | Nije obavezno: inventarni broj sredstva |
| `Item name` | Na primjer „Dostavni kombi, ABC-123“ |
| `Description` | Nije obavezno: serijski broj, lokacija |
| `Depreciation rate` | Procenat godišnje. Koristi ga radni list za obračun amortizacije |
| `Division` | Ako koristite divizije |
| Kontrolni računi | Ako ste izradili vlastite, za nabavnu vrijednost i za akumuliranu amortizaciju |
| `Custom depreciation expense account` | Da amortizaciju ovog sredstva knjižite na drugi konto rashoda |

Polje za nabavnu vrijednost ne postoji. Nabavna vrijednost dolazi iz transakcije kojom ste sredstvo kupili.

## 2. Evidentirajte kupovinu

Na isplati ili računu nabavke za to sredstvo:

1. U redu izaberite konto `Fixed assets, at cost`.
2. Izaberite sredstvo u polju `Fixed asset` koje se pojavi.
3. Unesite iznos.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Fiksna imovina, po cijeni (Dostavni kombi) | 20,000.00 | |
| Novac i novčani ekvivalenti | | 20,000.00 |

Na kartici `Fixed Assets` sada se za to sredstvo vidi `Acquisition cost`.

Izradom sredstva ništa se ne knjiži na vašim kontima. Dok ne unesete kupovinu, ono stoji na kartici `Fixed Assets` bez nabavne vrijednosti. Koji ćete dokument koristiti zavisi od toga kako ste platili:

| Kako ste ga kupili | Šta evidentirati |
|---|---|
| Plaćeno odmah s bankovnog ili gotovinskog računa | Isplata |
| Na odgodu plaćanja od dobavljača | [Račun nabavke](/purchases/purchase-invoices/) |
| Neko je platio iz vlastitog džepa | [Zahtjev za nadoknadu troškova](/purchases/expense-claims/) |
| Kreditom koji je isplaćen direktno prodavcu | [Unos u dnevnik](/accountants/journal-entries/): duguje `Fixed assets, at cost` → sredstvo, potražuje konto kredita |

::: note Otplate kredita nisu dio sredstva
Kada se sredstvo plaća kreditom, prvo izradite konto obaveza za taj kredit. Otplate idu na taj konto kredita, a kamata na konto rashoda. One ne mijenjaju nabavnu vrijednost sredstva, njegovu amortizaciju ni knjigovodstvenu vrijednost.
:::

Kasniji izdaci koji poboljšavaju sredstvo, na primjer novi motor, dodaju se na isti način. Popravke i servisiranje su obični troškovi.

Ako ste sredstvo posjedovali i prije nego što ste počeli koristiti Manager, unesite njegovu nabavnu vrijednost i dotadašnju amortizaciju pod `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Evidentirajte amortizaciju

Manager ne obračunava amortizaciju automatski. Amortizaciju unosite vi, obično jednom godišnje ili jednom mjesečno.

Uključite `Depreciation Entries`. Kliknite `New Depreciation Entry`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Posljednji dan perioda |
| `Reference`, `Description` | Nije obavezno |
| Redovi | `Fixed asset` i `Amount` za svako sredstvo |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Stalna sredstva - amortizacija | 4,000.00 | |
| Stalna sredstva, akumulirana amortizacija (Dostavni kombi) | | 4,000.00 |

Manager sabira ono što unesete. Na kartici `Fixed Assets` kliknite na iznos u koloni `Depreciation` nekog sredstva da vidite sve unose koji su za njega napravljeni.

::: example Linearna metoda, mjesečno
Mašina za pakovanje košta 10,500 i trebala bi trajati 10 godina, što je 120 mjeseci. Svakog mjeseca unosite 10,500 ÷ 120 = 87.50.
:::

### Neka je Manager izračuna

`Reports` → `Depreciation Calculation Worksheet` izračunava iznose umjesto vas.

1. Kliknite `New Report` i unesite period.
2. Za svako sredstvo prikazuje amortizaciju koju je izračunao, amortizaciju koju ste za taj period već unijeli i razliku.
3. Kliknite `New Depreciation Entry` na izvještaju. Manager popunjava unos amortizacije razlikama, s datumom posljednjeg dana perioda. Provjerite iznose, promijenite one koje trebate i kliknite `Create`.

Radni list koristi **degresivnu** metodu: u svakom periodu primjenjuje `Depreciation rate` sredstva na knjigovodstvenu vrijednost s početka perioda, srazmjerno broju dana. Sredstva kupljena tokom perioda amortizuju se od dana kupovine.

Dvije stvari treba znati:

- **Radite hronološkim redom.** Radni list polazi od knjigovodstvene vrijednosti svakog sredstva na prvi dan perioda. Ako amortizacija za neki raniji period još nije unesena, ta knjigovodstvena vrijednost je previsoka, pa je previsok i rezultat. Prvo unesite ranije periode.
- **Stopa se odnosi na 365 dana.** Amortizacija za jedan dan je godišnja stopa ÷ 365, pa je iznos u prijestupnoj godini neznatno veći nego u običnoj.

### Poređenje dviju metoda

| Metoda | Iznos za svaku godinu | Kretanje |
|---|---|---|
| Linearna | Nabavna vrijednost × stopa | Isti svake godine, sve do nule |
| Degresivna | Knjigovodstvena vrijednost × stopa | Veći na početku, manji kasnije, nikada sasvim nula |

<div data-widget="depreciation"></div>

Ako koristite linearnu metodu ili bilo koju metodu koju propisuju vaši porezni propisi, sami izračunajte iznose i upišite ih u unos amortizacije. Radni list je pomoć, a ne obaveza.

## Čitanje kartice Stalna sredstva

| Kolona | Značenje |
|---|---|
| `Acquisition cost` | Zbir onoga što ste platili |
| `Depreciation` | Akumulirana amortizacija |
| `Book value` | Nabavna vrijednost umanjena za amortizaciju |
| `Status` | `Active` ili `Disposed` |

`Reports` → `Fixed Asset Summary` prikazuje nabavnu vrijednost, amortizaciju i knjigovodstvenu vrijednost za period: to je registar stalnih sredstava.

## 4. Prodajte ili rashodujte sredstvo

Kada se sredstvo proda, rashoduje, izgubi ili pokloni, uklonite ga iz bilansa stanja. U suprotnom nabavna vrijednost i akumulirana amortizacija nastavljaju rasti sa sredstvima koja više nemate.

Uradite to ovim redom:

1. **Obračunajte amortizaciju** do datuma rashoda, ako je to vaša politika.
2. **Ako ste ga prodali, prvo evidentirajte prodaju.** Unesite priznanicu (ili prodajnu fakturu, ako kupac plaća kasnije) s datumom rashoda ili ranijim. U redu izaberite konto `Fixed assets, at cost`, a zatim sredstvo, i unesite prodajnu cijenu. Time se smanjuje iznos po kojem se sredstvo vodi u vašim knjigama.
3. **Označite ga kao rashodovano.** Uredite sredstvo, označite `Disposed fixed asset`, unesite `Date of disposal` i kliknite `Update`.

Na datum rashoda Manager uklanja sve što je za to sredstvo preostalo na kontima `Fixed assets, at cost` i `Fixed assets, accumulated depreciation`, a razliku knjiži na konto rashoda `Fixed assets - loss on disposal`. Da koristite drugi konto, izaberite ga u polju `Account` koje se pojavi pored datuma.

Pošto je prodajna cijena već skinuta sa sredstva, iznos koji dođe na `Fixed assets - loss on disposal` jednak je knjigovodstvenoj vrijednosti umanjenoj za prodajnu cijenu: to je vaš gubitak od prodaje. Ako ste prodali za više od knjigovodstvene vrijednosti, to je negativan rashod, dakle dobitak. Ako ste sredstvo rashodovali i niste ništa dobili, to je cijela knjigovodstvena vrijednost.

::: example
Kombi je koštao 20,000 i ima 12,000 akumulirane amortizacije, pa mu je knjigovodstvena vrijednost 8,000. Prodate ga za 9,500.

Priznanica:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Novac i novčani ekvivalenti | 9,500.00 | |
| Fiksna imovina, po cijeni (Dostavni kombi) | | 9,500.00 |

Rashod, koji knjiži Manager:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Stalna sredstva, akumulirana amortizacija (Dostavni kombi) | 12,000.00 | |
| Fiksna imovina, po cijeni (Dostavni kombi) | | 10,500.00 |
| Stalna sredstva - gubitak pri rashodu | | 1,500.00 |

Potražni iznos od 1,500 na kontu rashoda: dobitak od prodaje od 1,500.
:::

::: warning Evidentirajte prodaju prije nego što označite polje
Rashodovano sredstvo više se ne može izabrati na novim transakcijama, a u rashod ulaze samo iznosi s datumom rashoda ili ranijim. Ako ste sredstvo već rashodovali, ili skinite oznaku, unesite prodaju i ponovo označite polje, ili priznanicu evidentirajte direktno na `Fixed assets - loss on disposal`. Iznos dobiti isti je u oba slučaja.
:::

`Reports` → `Fixed Asset Summary` prikazuje cijelu priču za period. Za svako sredstvo kupovine se pojavljuju u koloni `Acquisition cost`, prodaja evidentirana na gore opisani način u koloni `Consideration received`, a iznosi uklonjeni pri rashodu u koloni `Profit (loss)`. Prodaja evidentirana direktno na `Fixed assets - loss on disposal` ne pojavljuje se u ovom izvještaju, jer nije knjižena na sredstvo.

Rashodovano sredstvo ostaje na kartici `Fixed Assets` sa stanjem `Disposed`, a njegova historija se čuva.

## Otpis cijele nabavne vrijednosti u prvoj godini

Neki porezni propisi dopuštaju da cijelu nabavnu vrijednost sredstva odbijete u godini kupovine. Ipak izradite sredstvo i evidentirajte kupovinu kao što je gore opisano. Zatim unesite unos amortizacije na cijelu nabavnu vrijednost. Sredstvo ostaje u vašem registru s knjigovodstvenom vrijednošću nula, a to i želite: i dalje ga posjedujete, a ako ga kasnije prodate, prodajna cijena je dobitak.

Ako takvi propisi zahtijevaju da sredstvo ostane u upotrebi određeni broj godina, pratite to [dodatnim poljima](/customize/custom-fields/) na stalnim sredstvima, na primjer datum stavljanja u upotrebu, korištena metoda i datum isteka tog perioda. Prikazana kao kolone, ona karticu `Fixed Assets` pretvaraju u registar koji možete provjeriti prije nego što bilo šta rashodujete.

## Predmeti male vrijednosti

Većina firmi odredi prag ispod kojeg je kupovina jednostavno trošak, čak i ako predmet traje godinama: heftalica, stolica. Vaši porezni propisi možda vam već određuju taj prag.
