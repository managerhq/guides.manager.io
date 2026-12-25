---
title: "Teme i podnožja"
description: "Promijenite izgled računa i drugih dokumenata te na dno dodajte tekst poput bankovnih podataka i uvjeta."
sourceHash: "6bffc3093548"
---
Izgled ispisanog dokumenta određuju tri stvari:

| Što | Što određuje | Trud |
|---|---|---|
| Pojedinosti o tvrtki | Vaš naziv, adresu i logotip na vrhu | Minuta |
| Podnožja | Tekst na dnu: podatke za plaćanje, uvjete, napomene | Nekoliko minuta |
| Teme | Cijeli raspored | Više. Treba znati HTML ili potražiti pomoć |

Većini tvrtki trebaju samo prve dvije.

## Pojedinosti o tvrtki

`Settings` → `Business Details`. Unesite naziv i adresu te dodajte logotip u polje `Image`. Pojavljuju se na svakom dokumentu.

## Podnožja

Podnožje je blok teksta koji se ispisuje na dnu dokumenta. Tipična podnožja:

- Podaci o bankovnom računu za plaćanje
- Uvjeti plaćanja i pravila o zateznim kamatama
- Zahvala
- Pravni tekst koji vaša država propisuje na računima

### Kreiranje podnožja

1. Idite na `Settings` → `Footers`.
2. Odaberite vrstu dokumenta: izlazni računi, ponude, narudžbe dobavljačima, obračunske liste i tako dalje. Svaka vrsta ima svoj popis.
3. Kliknite `New Footer`.
4. Unesite `Name`, koje služi samo vama, i `Content`.

Polje `Content` može sadržavati običan tekst ili HTML. Obrazac navodi oznake za spajanje koje možete umetnuti: to su zamjenske oznake koje se pri ispisu zamjenjuju vrijednostima iz dokumenta.

Običan tekst zadržava prijelome redaka. HTML vam daje nadzor nad izgledom:

| Želite | Sadržaj |
|---|---|
| Uvjete sitnim sivim slovima | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Prazan okvir za potpis | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Podnožje koristite za tekst koji je isti na svakom dokumentu, poput bankovnih podataka i uvjeta. [Prilagođeno polje](/customize/custom-fields/) koristite za ono što se mijenja od dokumenta do dokumenta. Oblikovani tekst stavite u podnožje, a ne u opis ili tekstualno prilagođeno polje: ona se ispisuju onako kako su upisana, pa se HTML ondje prikazuje kao kôd.

### Korištenje podnožja

Na dokumentu ga odaberite u polju `Footers`. Možete ih odabrati više: ispisuju se jedno za drugim.


Da bi podnožje bilo na svakom novom dokumentu te vrste, zadajte ga u `Form Defaults` na kartici: otvorite `Sales Invoices`, kliknite `Form Defaults`, odaberite podnožje i kliknite `Update`.

### Slike u podnožjima

Da biste uključili sliku, primjerice potpis ili QR kôd za plaćanje, ona mora biti ugrađena u HTML podnožja kao Base64 oznaka `<img>`.

## Naslovi

Svaka vrsta dokumenta ima potvrdni okvir `Custom title`. Označite ga da zamijenite zadani naslov: „Porezni račun” umjesto „Račun”, „Predračun” za ponudu.

## Teme

Tema zamjenjuje standardni raspored dokumenata vašim vlastitim dizajnom.

### Nabavite gotovu temu

Otvorite `Extensions` na gornjoj traci i potražite ekstenziju s temama. Nudi dizajne koje možete instalirati a da ništa ne pišete. Pogledajte [Ekstenzije](/customize/extensions/).

### Izradite vlastitu

1. Idite na `Settings` → `Themes` i kliknite `New Theme`.
2. Upišite `Name`.
3. `Template` sadrži dizajn. Nova tema počinje s kosturom koji radi.

Tema je potpuna HTML stranica s vlastitim stilovima i skriptom. Kad se dokument prikazuje, stranica učitava podatke dokumenta i raspoređuje ih. Komentari u kosturu opisuju podatke i predlažu da kostur zajedno s opisom željenog dizajna predate AI pomoćniku, što je praktičan način da dođete do teme bez učenja HTML-a.

Teme iz starijih verzija, pisane u jeziku predložaka Liquid (prepoznatljive po oznakama poput `{{ business.name }}`), i dalje rade, ali nove teme trebaju koristiti sadašnji format.

### Primjena teme

- Na jednom dokumentu: označite `Custom theme` i odaberite je.
- Na svakom novom dokumentu neke vrste: zadajte je u `Form Defaults` na toj kartici.

Tema nema vlastiti pretpregled. Držite dokument koji koristi temu otvoren u drugoj kartici preglednika i osvježite ga nakon svake promjene.

## Što se pojavljuje na dokumentu

Mnogo toga na ispisanom dokumentu određuju potvrdni okviri na samom dokumentu, a ne tema:

| Potvrdni okvir | Učinak |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Prikazuje te stupce |
| `Show tax amount column` | Prikazuje porez po retku |
| `Show item images` | Prikazuje sliku artikla u svakom retku |
| `Hide` → `Due date`, `Balance due` | Izostavlja te podatke |
| `Total amount in base currency` | Na računima u stranoj valuti dodaje ukupan iznos u vašoj valuti |
| `Hide item name on printed documents` (na artiklu) | Ispisuje samo šifru artikla |

One koje uvijek želite zadajte u `Form Defaults`.

Formati datuma i brojeva dolaze iz `Settings` → `Date & Number Format`.
