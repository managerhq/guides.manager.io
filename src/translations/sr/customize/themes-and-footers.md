---
title: "Teme i podnožja"
description: "Promenite izgled faktura i drugih dokumenata i dodajte na dno tekst kao što su podaci o banci i uslovi."
sourceHash: "6bffc3093548"
---
Izgled odštampanog dokumenta određuju tri stvari:

| Šta | Određuje | Trud |
|---|---|---|
| Poslovni podaci | Vaš naziv, adresu i logotip na vrhu | Jedan minut |
| Podnožja | Tekst na dnu: podatke za plaćanje, uslove, napomene | Nekoliko minuta |
| Teme | Ceo raspored | Više. Potreban je HTML ili nečija pomoć |

Većini preduzeća dovoljne su prve dve.

## Poslovni podaci

`Settings` → `Business Details`. Unesite naziv i adresu, a logotip dodajte u polje `Image`. Oni se pojavljuju na svakom dokumentu.

## Podnožja

Podnožje je blok teksta koji se štampa na dnu dokumenta. Tipična podnožja:

- podaci o bankarskom računu za plaćanje
- uslovi plaćanja i pravila o naknadi za kašnjenje
- poruka zahvalnosti
- pravni tekst koji vaša zemlja zahteva na fakturama

### Kreiranje podnožja

1. Idite na `Settings` → `Footers`.
2. Izaberite vrstu dokumenta: izlazne fakture, ponude kupcima, narudžbenice, platne liste i tako dalje. Svaka vrsta ima svoju listu.
3. Kliknite na `New Footer`.
4. Unesite `Name`, koji služi samo vama za snalaženje, i `Content`.

`Content` može biti običan tekst ili HTML. Obrazac navodi oznake za spajanje koje možete umetnuti: čuvare mesta koji se pri štampanju dokumenta zamenjuju vrednostima iz njega.

Običan tekst zadržava prelome redova. HTML vam daje kontrolu nad izgledom:

| Želite | Sadržaj |
|---|---|
| Uslove sitnim sivim slovima | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Prazan okvir za potpis | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Podnožje koristite za tekst koji je isti na svakom dokumentu, kao što su podaci o banci i uslovi. Za ono što se menja od dokumenta do dokumenta koristite [prilagođeno polje](/customize/custom-fields/). Formatiran tekst stavite u podnožje, a ne u opis ili tekstualno prilagođeno polje: oni se štampaju onako kako su otkucani, pa se HTML u njima prikazuje kao kôd.

### Korišćenje podnožja

Na dokumentu ga izaberite u polju `Footers`. Možete izabrati i više njih: štampaju se jedno ispod drugog.


Da biste podnožje imali na svakom novom dokumentu te vrste, zadajte ga u `Form Defaults` na tabu: otvorite `Sales Invoices`, kliknite na `Form Defaults`, izaberite podnožje i kliknite na `Update`.

### Slike u podnožjima

Da biste uključili sliku, na primer potpis ili QR kôd za plaćanje, ona mora biti ugrađena u HTML podnožja kao Base64 oznaka `<img>`.

## Naslovi

Svaka vrsta dokumenta ima polje za potvrdu `Custom title`. Označite ga da biste zamenili podrazumevani naslov: „Poreska faktura“ umesto „Faktura“, „Profaktura“ za ponudu.

## Teme

Tema zamenjuje standardni raspored dokumenata vašim dizajnom.

### Preuzimanje gotove teme

Otvorite `Extensions` na gornjoj traci i potražite dodatak sa temama. On nudi dizajne koje možete instalirati a da ništa ne pišete. Pogledajte [Dodaci](/customize/extensions/).

### Kreiranje sopstvene teme

1. Idite na `Settings` → `Themes` i kliknite na `New Theme`.
2. Upišite `Name`.
3. Polje `Template` sadrži dizajn. Nova tema počinje sa kosturom koji radi.

Tema je kompletna HTML stranica sa sopstvenim stilovima i skriptom. Kada se dokument prikazuje, stranica učitava podatke dokumenta i raspoređuje ih. Komentari u kosturu opisuju podatke i predlažu da kostur predate AI asistentu zajedno sa opisom dizajna koji želite, što je praktičan način da dođete do teme bez učenja HTML-a.

Teme iz starijih verzija, napisane u jeziku šablona Liquid (prepoznaju se po oznakama kao što je `{{ business.name }}`), i dalje rade, ali nove teme treba da koriste aktuelni format.

### Primena teme

- Na jednom dokumentu: označite `Custom theme` i izaberite temu.
- Na svakom novom dokumentu jedne vrste: zadajte je u `Form Defaults` na tom tabu.

Tema nema sopstveni pregled. Držite dokument koji koristi temu otvoren u drugom tabu pregledača i osvežite ga posle svake izmene.

## Šta se pojavljuje na dokumentu

Mnogo toga na odštampanom dokumentu ne određuje tema, već polja za potvrdu na samom dokumentu:

| Polje za potvrdu | Dejstvo |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Prikazuje te kolone |
| `Show tax amount column` | Prikazuje porez po redu |
| `Show item images` | Prikazuje sliku artikla u svakom redu |
| `Hide` → `Due date`, `Balance due` | Izostavlja ih |
| `Total amount in base currency` | Dodaje ukupan iznos u vašoj valuti na fakturama u stranoj valuti |
| `Hide item name on printed documents` (na artiklu) | Štampa samo šifru artikla |

Ona koja uvek želite zadajte u `Form Defaults`.

Formati datuma i brojeva preuzimaju se iz `Settings` → `Date & Number Format`.
