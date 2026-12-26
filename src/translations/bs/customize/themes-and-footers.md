---
title: "Teme i podnožja"
description: "Promijenite izgled faktura i drugih dokumenata i dodajte na dno tekst kao što su bankovni podaci i uslovi."
sourceHash: "6bffc3093548"
---
Tri stvari određuju kako izgleda odštampani dokument:

| Šta | Određuje | Trud |
|---|---|---|
| Podaci o firmi | Vaš naziv, adresu i logo na vrhu | Minuta |
| Podnožja | Tekst na dnu: podaci za plaćanje, uslovi, napomene | Nekoliko minuta |
| Teme | Cijeli raspored | Više. Potreban je HTML ili nečija pomoć |

Većini firmi dovoljne su prve dvije.

## Podaci o firmi

`Settings` → `Business Details`. Unesite naziv i adresu, a logo dodajte u polje `Image`. Pojavljuju se na svakom dokumentu.

## Podnožja

Podnožje je blok teksta koji se štampa na dnu dokumenta. Tipična podnožja:

- Podaci o bankovnom računu za plaćanje
- Uslovi plaćanja i pravila o naknadi za kašnjenje
- Poruka zahvale
- Pravni tekst koji vaša zemlja propisuje na fakturama

### Kreiranje podnožja

1. Idite na `Settings` → `Footers`.
2. Odaberite vrstu dokumenta: prodajne fakture, prodajne ponude, narudžbenice, platne liste i tako dalje. Svaka vrsta ima vlastitu listu.
3. Kliknite na `New Footer`.
4. U polje `Name` unesite naziv za vlastitu evidenciju, a u polje `Content` sadržaj.

`Content` može biti običan tekst ili HTML. Obrazac navodi oznake za spajanje koje možete umetnuti: zamjenske oznake koje se pri štampanju dokumenta zamjenjuju vrijednostima iz njega.

Običan tekst zadržava prijelome redova. HTML vam daje kontrolu nad izgledom:

| Želite | Sadržaj |
|---|---|
| Uslove sitnim sivim slovima | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Prazan okvir za potpis | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Podnožje koristite za tekst koji je isti na svakom dokumentu, kao što su bankovni podaci i uslovi. Za ono što se mijenja od dokumenta do dokumenta koristite [dodatno polje](/customize/custom-fields/). Formatirani tekst stavite u podnožje, a ne u opis ili u tekstualno dodatno polje: oni se štampaju onako kako su ukucani, pa se HTML u njima prikazuje kao kôd.

### Korištenje podnožja

Na dokumentu ga odaberite u polju `Footers`. Možete odabrati više njih: štampaju se jedno za drugim.


Da bi podnožje bilo na svakom novom dokumentu te vrste, postavite ga u `Form Defaults` na kartici: otvorite `Sales Invoices`, kliknite na `Form Defaults`, odaberite podnožje i kliknite na `Update`.

### Slike u podnožjima

Da biste uključili sliku, na primjer potpis ili QR kod za plaćanje, ona mora biti ugrađena u HTML podnožja kao Base64 oznaka `<img>`.

## Naslovi

Svaka vrsta dokumenta ima polje za potvrdu `Custom title`. Označite ga da zamijenite podrazumijevani naslov: „Porezna faktura“ umjesto „Račun“, „Predračun“ za ponudu.

## Teme

Tema zamjenjuje standardni raspored dokumenata vašim vlastitim dizajnom.

### Preuzimanje gotove teme

Otvorite `Extensions` na gornjoj traci i potražite ekstenziju s temama. Ona nudi dizajne koje možete instalirati a da ništa ne pišete. Pogledajte [Ekstenzije](/customize/extensions/).

### Kreiranje vlastite teme

1. Idite na `Settings` → `Themes` i kliknite na `New Theme`.
2. Dajte joj naziv u polju `Name`.
3. Polje `Template` sadrži dizajn. Nova tema počinje s funkcionalnim kosturom.

Tema je potpuna HTML stranica s vlastitim stilovima i skriptom. Kada se dokument prikazuje, stranica učitava podatke dokumenta i raspoređuje ih. Komentari u kosturu opisuju podatke i predlažu da kostur, zajedno s opisom dizajna koji želite, predate AI asistentu, što je praktičan način da dobijete temu bez učenja HTML-a.

Teme iz starijih verzija, pisane u jeziku predložaka Liquid (prepoznatljive po oznakama kao što je `{{ business.name }}`), i dalje rade, ali nove teme trebaju koristiti trenutni format.

### Primjena teme

- Na jednom dokumentu: označite `Custom theme` i odaberite je.
- Na svakom novom dokumentu neke vrste: postavite je u `Form Defaults` na toj kartici.

Tema nema vlastiti pregled. Držite dokument koji koristi temu otvoren u drugoj kartici preglednika i osvježite ga nakon svake izmjene.

## Šta se pojavljuje na dokumentu

Mnogo toga na odštampanom dokumentu određuju polja za potvrdu na samom dokumentu, a ne tema:

| Polje za potvrdu | Učinak |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Prikazuje te kolone |
| `Show tax amount column` | Prikazuje porez po redu |
| `Show item images` | Prikazuje sliku artikla na svakom redu |
| `Hide` → `Due date`, `Balance due` | Izostavlja te podatke |
| `Total amount in base currency` | Dodaje ukupan iznos u vašoj valuti na fakturama u stranoj valuti |
| `Hide item name on printed documents` (na artiklu) | Štampa samo šifru artikla |

Ona koja uvijek želite postavite u `Form Defaults`.

Formati datuma i brojeva dolaze iz `Settings` → `Date & Number Format`.
