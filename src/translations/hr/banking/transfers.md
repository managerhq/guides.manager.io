---
title: "Prijenosi između računa"
description: "Prebacujte novac između vlastitih bankovnih i gotovinskih računa, a da to ne izgleda kao prihod ili trošak."
sourceHash: "5e8de1d3eefe"
---
Prebacivanjem novca s jednog vašeg računa na drugi tvrtka ne postaje ni bogatija ni siromašnija. To se ne smije pojaviti kao prihod na jednom računu i trošak na drugom. Manager za to ima poseban dokument: prebacivanje novčanih sredstava.

Tipični prijenosi:

- polaganje gotovine iz blagajne u banku
- dopuna male blagajne
- prebacivanje novca na štedni račun
- podmirenje kreditne kartice
- prebacivanje sredstava između računa u stranoj valuti i vašeg glavnog računa

## Evidentiranje prijenosa

Uključite karticu `Inter Account Transfers` pomoću gumba `Customize`. Otvorite je i kliknite `New Inter Account Transfer`.

| Polje | Što unijeti |
|---|---|
| `Date` | Dan kada je novac prebačen |
| `Reference` | Po želji |
| `Description` | Po želji |
| `Paid from` | Račun s kojeg je novac otišao |
| `Amount` | Koliko |
| `Received in` | Račun na koji je novac stigao |

Ako bilo koji od ta dva računa može imati transakcije na čekanju, svaka strana ima vlastito polje `Cleared`, jer novac može napustiti jednu banku u ponedjeljak, a u drugu stići u srijedu.

Kliknite `Create`. Jedan se račun smanjuje, a drugi povećava za isti iznos.

Prijenos se ne pojavljuje na karticama `Receipts` i `Payments`. Vidite ga na kartici `Inter Account Transfers` i među transakcijama svakog od ta dva računa.

Evidentiranjem prijenosa novac se ne prebacuje. Prijenos i dalje morate obaviti u banci ili gotovinu odnijeti sami.

## Prijenosi između valuta

Ako su dva računa u različitim valutama, uz polje `Received in` pojavljuje se drugo polje `Amount`. Unesite koliko je otišlo s prvog računa i koliko je stiglo na drugi. Tečaj koji vam je banka obračunala proizlazi iz ta dva iznosa.

Ako su oba računa u stranim valutama, međusobno različitima, pojavljuje se i polje `Exchange rate` kako bi Manager mogao vrednovati prijenos u vašoj domaćoj valuti. Pogledajte [Transakcije u stranoj valuti](/currencies/transactions/).

## Prijenosi i uvezeni bankovni izvodi

Kada uvozite izvode za oba računa, prijenos se pojavljuje dvaput: kao isplata u izvodu jednog računa i kao uplata u izvodu drugog. Kada biste jednu kategorizirali kao trošak, a drugu kao prihod, obje bi bile pogrešne.

Obje kategorizirajte na konto `Inter Account Transfers` i na svakoj odaberite drugi bankovni račun:

| Uvezena stavka | Konto | Zatim odaberite |
|---|---|---|
| Isplata od 2,000 s glavnog računa | `Inter Account Transfers` | Štedni račun |
| Uplata od 2,000 na štedni račun | `Inter Account Transfers` | Glavni račun |

Te se dvije stavke međusobno poništavaju. `Inter Account Transfers` prolazni je konto: novac kroz njega prolazi i na kraju bi trebao biti na nuli.

Ako izvode uvozite samo za jedan od ta dva računa, prijenos evidentirajte ručno kao prebacivanje novčanih sredstava i preskočite uvezenu stavku, jer inače drugi račun nikada neće dobiti svoju stranu.

::: warning Saldo na kontu za prebacivanje novčanih sredstava
Ako `Inter Account Transfers` na kartici `Summary` prikazuje saldo, nedostaje jedna strana prijenosa: isplata je kategorizirana na taj konto, a pripadajuća uplata nije, ili se iznosi razlikuju. Kliknite saldo da biste vidjeli transakcije i pronašli onu koja nema par.
:::

To za vas može učiniti [pravilo banke](/banking/bank-rules/). Na primjer: opis sadrži `TRANSFER TO SAVINGS`, konto `Inter Account Transfers`.
