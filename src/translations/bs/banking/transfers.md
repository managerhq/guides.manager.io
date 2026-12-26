---
title: "Prijenosi između računa"
description: "Prebacujte novac između vlastitih bankovnih i gotovinskih računa, a da to ne izgleda kao prihod ili rashod."
sourceHash: "5e8de1d3eefe"
---
Prebacivanjem novca s jednog vašeg računa na drugi firma ne postaje ni bogatija ni siromašnija. To se ne smije pojaviti kao prihod na jednom računu i rashod na drugom. Manager za to ima poseban dokument: prijenos između računa.

Tipični prijenosi:

- Polaganje gotovine iz kase u banku
- Dopuna priručne blagajne
- Prebacivanje novca na štedni račun
- Otplata kreditne kartice
- Prebacivanje sredstava između deviznog računa i vašeg glavnog računa

## Evidentiranje prijenosa

Uključite `Inter Account Transfers` pomoću opcije `Customize`. Otvorite tu karticu i kliknite na `New Inter Account Transfer`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Dan kada je novac prebačen |
| `Reference` | Po želji |
| `Description` | Po želji |
| `Paid from` | Račun s kojeg je novac otišao |
| `Amount` | Koliko |
| `Received in` | Račun na koji je novac stigao |

Ako bilo koji od ta dva računa može imati transakcije na čekanju, svaka strana ima svoje polje `Cleared`, jer novac može otići iz jedne banke u ponedjeljak, a stići u drugu u srijedu.

Kliknite na `Create`. Jedan račun se smanjuje, a drugi povećava za isti iznos.

Prijenos se ne pojavljuje na karticama `Receipts` (priznanice) ni `Payments` (isplate). Vidite ga na kartici `Inter Account Transfers` i među transakcijama svakog od ta dva računa.

Evidentiranjem prijenosa novac se ne prebacuje. I dalje morate izvršiti prijenos u banci ili odnijeti gotovinu.

## Prijenosi između valuta

Ako su ta dva računa u različitim valutama, pored polja `Received in` pojavljuje se drugo polje `Amount`. Unesite koliko je otišlo s prvog računa i koliko je stiglo na drugi. Kurs koji vam je banka obračunala proizlazi iz ta dva iznosa.

Ako su oba računa u stranim valutama, i to različitim, pojavljuje se i polje `Exchange rate`, kako bi Manager mogao iskazati vrijednost prijenosa u vašoj osnovnoj valuti. Pogledajte [Transakcije u stranoj valuti](/currencies/transactions/).

## Prijenosi i uvezeni bankovni izvodi

Kada uvozite izvode za oba računa, prijenos se pojavljuje dvaput: kao isplata na izvodu jednog računa i kao priznanica na izvodu drugog. Kada biste jednu stavku kategorizirali kao rashod, a drugu kao prihod, obje bi bile pogrešne.

Obje kategorizirajte na konto `Inter Account Transfers` i na svakoj odaberite drugi bankovni račun:

| Uvezena stavka | Konto | Zatim odaberite |
|---|---|---|
| Isplata od 2,000 s glavnog računa | `Inter Account Transfers` | Štedni račun |
| Priznanica od 2,000 na štedni račun | `Inter Account Transfers` | Glavni račun |

Te dvije stavke se međusobno poništavaju. `Inter Account Transfers` je prelazni račun: novac kroz njega prolazi i on na kraju treba biti na nuli.

Ako izvode uvozite samo za jedan od ta dva računa, prijenos umjesto toga ručno evidentirajte kao prijenos između računa i preskočite uvezenu stavku, jer inače drugi račun nikada neće dobiti svoju stranu.

::: warning Saldo na kontu Transferi između računa
Ako `Inter Account Transfers` na kartici `Summary` prikazuje saldo, jedna strana nekog prijenosa nedostaje: isplata je kategorizirana na taj konto, a odgovarajuća priznanica nije, ili se iznosi razlikuju. Kliknite na saldo da vidite transakcije i pronađete onu koja nema svoj par.
:::

[Pravilo banke](/banking/bank-rules/) može to raditi umjesto vas. Na primjer: opis sadrži `TRANSFER TO SAVINGS`, konto `Inter Account Transfers`.
