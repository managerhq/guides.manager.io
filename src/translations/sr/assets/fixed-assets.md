---
title: "Stalna imovina i amortizacija"
description: "Evidentirajte opremu, vozila i zgrade, rasporedite njihovu nabavnu vrednost na godine u kojima ih koristite i knjižite njihovu prodaju ili rashodovanje."
sourceHash: "60f9b8881bfa"
---
Stalna imovina je ono što preduzeće kupuje da bi koristila više godina: vozilo, mašina, računar, nameštaj, zgrada. Njena nabavna vrednost nije trošak godine u kojoj je kupljena. Raspoređuje se na ceo korisni vek. Deo koji se svake godine prenosi na trošak zove se **amortizacija**.

::: owner
Kupite kombi za 20,000 i očekujete da ćete ga koristiti pet godina. Kada bi svih 20,000 teretilo dobit ove godine, ova godina bi izgledala užasno, a naredne četiri predobro, iako je kombi u svakoj radio podjednako. Amortizacija svakoj godini pripisuje njen deo.
:::

## Tri konta

| Konto | Vrsta | Šta sadrži |
|---|---|---|
| `Fixed assets, at cost` | Imovina | Koliko ste platili sredstva |
| `Fixed assets, accumulated depreciation` | Imovina (negativna) | Svu do sada obračunatu amortizaciju |
| `Fixed assets - depreciation` | Trošak | Amortizaciju obračunatu u periodu |

**Knjigovodstvena vrednost** = nabavna vrednost − akumulirana amortizacija. To je vrednost po kojoj se sredstvo vodi u bilansu stanja.

## 1. Kreirajte sredstvo

Uključite `Fixed Assets` pomoću opcije `Customize`. Kliknite na `New Fixed Asset`.

| Polje | Šta se unosi |
|---|---|
| `Item code` | Nije obavezno: inventarski broj sredstva |
| `Item name` | Na primer „Dostavni kombi, ABC-123“ |
| `Description` | Nije obavezno: serijski broj, lokacija |
| `Depreciation rate` | Procenat godišnje. Koristi ga obračun amortizacije |
| `Division` | Ako koristite ogranke |
| Kontrolni računi | Ako ste kreirali prilagođene, za nabavnu vrednost i za akumuliranu amortizaciju |
| `Custom depreciation expense account` | Da amortizacija ovog sredstva ide na drugi konto troškova |

Polje za nabavnu vrednost ne postoji. Nabavna vrednost dolazi iz transakcije kojom ste sredstvo kupili.

## 2. Evidentirajte nabavku

Na isplati ili ulaznoj fakturi za sredstvo:

1. U stavci izaberite konto `Fixed assets, at cost`.
2. Izaberite sredstvo u polju `Fixed asset` koje se pojavi.
3. Unesite iznos.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Stalna imovina, po trošku (Dostavni kombi) | 20,000.00 | |
| Gotovina i Gotovinski Ekvivalenti | | 20,000.00 |

Na tabu `Fixed Assets` sada se za to sredstvo prikazuje `Acquisition cost`.

Samo kreiranje sredstva ne knjiži ništa na vaša konta. Dok ne unesete nabavku, sredstvo stoji na tabu `Fixed Assets` bez nabavne vrednosti. Koji ćete dokument koristiti zavisi od toga kako ste platili:

| Kako ste ga kupili | Šta evidentirate |
|---|---|
| Plaćeno odmah sa računa u banci ili iz gotovine | Isplatu |
| Na odloženo plaćanje od dobavljača | [Ulaznu fakturu](/purchases/purchase-invoices/) |
| Neko je platio iz svog džepa | [Potraživanje troškova](/purchases/expense-claims/) |
| Kreditom kojim je prodavac direktno isplaćen | [Nalog za knjiženje](/accountants/journal-entries/): duguje `Fixed assets, at cost` → sredstvo, potražuje konto kredita |

::: note Otplate kredita nisu deo sredstva
Kada se sredstvo plaća kreditom, prvo kreirajte konto obaveza za taj kredit. Otplate idu na taj konto kredita, a kamata na konto troškova. One ne menjaju nabavnu vrednost sredstva, amortizaciju ni knjigovodstvenu vrednost.
:::

Kasniji izdaci koji poboljšavaju sredstvo, kao što je novi motor, dodaju se na isti način. Popravke i servisiranje su obični troškovi.

Ako ste sredstvo imali i pre nego što ste počeli da koristite Manager, unesite njegovu nabavnu vrednost i dotadašnju amortizaciju u `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Evidentirajte amortizaciju

Manager ne obračunava amortizaciju automatski. Amortizaciju unosite vi, obično jednom godišnje ili jednom mesečno.

Uključite `Depreciation Entries`. Kliknite na `New Depreciation Entry`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Poslednji dan perioda |
| `Reference`, `Description` | Nije obavezno |
| Stavke | `Fixed asset` i `Amount` za svako sredstvo |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Stalna imovina - amortizacija | 4,000.00 | |
| Stalna imovina, akumulirana amortizacija (Dostavni kombi) | | 4,000.00 |

Manager sabira ono što unesete. Na tabu `Fixed Assets` kliknite na iznos u koloni `Depreciation` kod nekog sredstva da vidite sve unose napravljene za njega.

::: example Proporcionalna metoda, mesečno
Mašina za pakovanje košta 10,500 i treba da traje 10 godina, što je 120 meseci. Svakog meseca unosite 10,500 ÷ 120 = 87.50.
:::

### Neka je izračuna Manager

`Reports` → `Depreciation Calculation Worksheet` izračunava iznose umesto vas.

1. Kliknite na `New Report` i unesite period.
2. Za svako sredstvo izveštaj prikazuje amortizaciju koju je izračunao, amortizaciju koju ste već uneli za taj period i razliku.
3. Kliknite na `New Depreciation Entry` u izveštaju. Manager popunjava unos amortizacije razlikama, sa datumom poslednjeg dana perioda. Proverite iznose, promenite one koje treba i kliknite na `Create`.

Obračun koristi **degresivnu metodu**: u svakom periodu primenjuje `Depreciation rate` sredstva na knjigovodstvenu vrednost sa početka perioda, srazmerno broju dana. Sredstva kupljena u toku perioda amortizuju se od dana kupovine.

Dve stvari koje treba znati:

- **Radite po redosledu datuma.** Obračun polazi od knjigovodstvene vrednosti svakog sredstva na prvi dan perioda. Ako amortizacija za neki raniji period još nije uneta, ta knjigovodstvena vrednost je previsoka, pa je previsok i rezultat. Prvo unesite ranije periode.
- **Stopa se odnosi na 365 dana.** Amortizacija za jedan dan je godišnja stopa ÷ 365, pa je u prestupnoj godini iznos neznatno veći nego u običnoj.

### Poređenje dve metode

| Metoda | Godišnji iznos | Obrazac |
|---|---|---|
| Proporcionalna | Nabavna vrednost × stopa | Isti svake godine, do nule |
| Degresivna | Knjigovodstvena vrednost × stopa | U početku veći, kasnije manji, nikada sasvim nula |

<div data-widget="depreciation"></div>

Ako koristite proporcionalnu metodu ili bilo koju metodu koju propisuju vaši poreski propisi, iznose izračunajte sami i upišite ih u unos amortizacije. Obračun je pogodnost, a ne obaveza.

## Čitanje taba „Stalna Imovina“

| Kolona | Značenje |
|---|---|
| `Acquisition cost` | Ukupno koliko ste platili |
| `Depreciation` | Akumulirana amortizacija |
| `Book value` | Nabavna vrednost umanjena za amortizaciju |
| `Status` | `Active` ili `Disposed`. Drugi status znači da je sredstvo otpisano ili prodato, iako ga Manager na ovom jeziku prikazuje rečju „Raspoloživ“ |

`Reports` → `Fixed Asset Summary` prikazuje nabavnu vrednost, amortizaciju i knjigovodstvenu vrednost za period: to je registar stalne imovine.

## 4. Prodajte ili rashodujte sredstvo

Kada se sredstvo proda, rashoduje, izgubi ili pokloni, isknjižite ga iz bilansa stanja. U suprotnom nabavna vrednost i akumulirana amortizacija stalno rastu, zajedno sa sredstvima koja više nemate. Manager ovo isknjižavanje na ekranu naziva otpisom.

Uradite to ovim redom:

1. **Obračunajte amortizaciju** do datuma otpisa, ako vam je to politika.
2. **Ako ste ga prodali, prvo evidentirajte prodaju.** Unesite uplatu (ili izlaznu fakturu, ako kupac plaća kasnije) sa datumom otpisa ili ranijim. U stavci izaberite konto `Fixed assets, at cost`, zatim sredstvo, i unesite prodajnu cenu. Time se smanjuje iznos po kome se sredstvo vodi u vašim knjigama.
3. **Označite ga kao otpisano.** Izmenite sredstvo, označite `Disposed fixed asset`, unesite `Date of disposal` i kliknite na `Update`.

Na datum otpisa Manager uklanja sve što je za to sredstvo preostalo na kontu `Fixed assets, at cost` i na kontu `Fixed assets, accumulated depreciation`, a razliku prenosi na konto troškova `Fixed assets - loss on disposal`. Da biste koristili drugi konto, izaberite ga u polju `Account` koje se pojavi pored datuma.

Pošto je prodajna cena već skinuta sa sredstva, iznos koji stigne na `Fixed assets - loss on disposal` jednak je knjigovodstvenoj vrednosti umanjenoj za prodajnu cenu: to je vaš gubitak od prodaje. Ako ste prodali za više od knjigovodstvene vrednosti, to je negativan trošak, odnosno dobitak. Ako ste sredstvo rashodovali i niste dobili ništa, to je cela knjigovodstvena vrednost.

::: example
Kombi je koštao 20,000 i ima 12,000 akumulirane amortizacije, pa mu je knjigovodstvena vrednost 8,000. Prodajete ga za 9,500.

Uplata:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Gotovina i Gotovinski Ekvivalenti | 9,500.00 | |
| Stalna imovina, po trošku (Dostavni kombi) | | 9,500.00 |

Otpis, koji knjiži Manager:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Stalna imovina, akumulirana amortizacija (Dostavni kombi) | 12,000.00 | |
| Stalna imovina, po trošku (Dostavni kombi) | | 10,500.00 |
| Stalna imovina - gubitak na raspolaganju | | 1,500.00 |

Potražni iznos od 1,500 na kontu troškova: dobitak od prodaje od 1,500.
:::

::: warning Evidentirajte prodaju pre nego što označite polje
Otpisano sredstvo više se ne može birati u novim transakcijama, a u otpis ulaze samo iznosi sa datumom otpisa ili ranijim. Ako ste sredstvo već otpisali, ili skinite oznaku, unesite prodaju i ponovo označite polje, ili evidentirajte uplatu direktno na `Fixed assets - loss on disposal`. Iznos dobiti je u oba slučaja isti.
:::

`Reports` → `Fixed Asset Summary` prikazuje celu priču za period. Za svako sredstvo nabavke se prikazuju u koloni `Acquisition cost`, prodaja evidentirana na gore opisani način u koloni `Consideration received`, a iznosi uklonjeni pri otpisu u koloni `Profit (loss)`. Prodaja evidentirana direktno na `Fixed assets - loss on disposal` ne pojavljuje se u ovom izveštaju, jer nije proknjižena na sredstvo.

Otpisano sredstvo ostaje na tabu `Fixed Assets` sa statusom `Disposed`, a njegova istorija se čuva.

## Amortizovanje cele nabavne vrednosti u prvoj godini

Neki poreski propisi dozvoljavaju da celu nabavnu vrednost sredstva odbijete u godini u kojoj ste ga kupili. I tada kreirajte sredstvo i evidentirajte nabavku kao što je gore opisano. Zatim unesite unos amortizacije na celu nabavnu vrednost. Sredstvo ostaje u vašem registru sa knjigovodstvenom vrednošću nula, a upravo to i želite: i dalje ga posedujete, a ako ga kasnije prodate, prodajna cena je dobitak.

Ako takvi propisi zahtevaju da sredstvo ostane u upotrebi određeni broj godina, pratite to pomoću [prilagođenih polja](/customize/custom-fields/) na stalnoj imovini, na primer datum stavljanja u upotrebu, primenjena metoda i datum isteka tog roka. Prikazana kao kolone, ona pretvaraju tab `Fixed Assets` u registar koji možete proveriti pre nego što bilo šta otpišete.

## Sredstva male vrednosti

Većina preduzeća određuje prag ispod kog je kupovina jednostavno trošak, čak i ako traje godinama: heftalica, stolica. Vaši poreski propisi mogu da propisuju taj prag.
