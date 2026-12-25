---
title: "Prenosi između računa"
description: "Prenesite novac između sopstvenih bankarskih i gotovinskih računa, a da to ne izgleda kao prihod ili trošak."
sourceHash: "5e8de1d3eefe"
---
Prenošenje novca sa jednog vašeg računa na drugi ne čini preduzeće ni bogatijim ni siromašnijim. Ono ne sme da se pojavi kao prihod na jednom računu i trošak na drugom. Manager za to ima poseban dokument: interni transfer gotovine.

Tipični prenosi:

- Polaganje gotovine iz kase u banku
- Dopuna blagajne za sitne izdatke
- Prebacivanje novca na štedni račun
- Otplata kreditne kartice
- Prebacivanje sredstava između deviznog računa i vašeg glavnog računa

## Evidentiranje prenosa

Uključite tab `Inter Account Transfers` pomoću opcije `Customize`. Otvorite ga i kliknite na dugme `New Inter Account Transfer`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Dan kada je novac prenet |
| `Reference` | Po želji |
| `Description` | Po želji |
| `Paid from` | Račun sa kog je novac otišao |
| `Amount` | Koliko |
| `Received in` | Račun na koji je novac legao |

Ako bilo koji od dva računa može imati transakcije na čekanju, svaka strana ima svoje polje `Cleared`, jer novac može da napusti jednu banku u ponedeljak, a u drugu stigne u sredu.

Kliknite na `Create`. Jedan račun se smanjuje, a drugi povećava za isti iznos.

Prenos se ne pojavljuje na tabovima `Receipts` i `Payments`. Vidite ga na tabu `Inter Account Transfers` i među transakcijama svakog od ta dva računa.

Evidentiranjem prenosa novac se ne pomera. I dalje morate da izvršite prenos u banci ili da odnesete gotovinu.

## Prenosi između valuta

Ako su dva računa u različitim valutama, pored polja `Received in` pojavljuje se drugo polje `Amount`. Unesite koliko je otišlo sa prvog računa i koliko je stiglo na drugi. Devizni kurs koji vam je banka obračunala proizlazi iz ta dva iznosa.

Ako su oba računa u stranim valutama, i to različitim, pojavljuje se i polje `Exchange rate`, kako bi Manager mogao da vrednuje prenos u vašoj osnovnoj valuti. Pogledajte [Transakcije u stranoj valuti](/currencies/transactions/).

## Prenosi i uvezeni bankarski izvodi

Kada uvozite izvode za oba računa, prenos se pojavljuje dvaput: kao isplata na izvodu jednog računa i kao uplata na izvodu drugog. Ako biste jednu kategorisali kao trošak, a drugu kao prihod, obe bi bile pogrešne.

Obe kategorišite na konto `Inter Account Transfers` i na svakoj izaberite onaj drugi bankarski račun:

| Uvezena stavka | Konto | Zatim izaberite |
|---|---|---|
| Isplata od 2,000 sa glavnog računa | `Inter Account Transfers` | Štedni račun |
| Uplata od 2,000 na štedni račun | `Inter Account Transfers` | Glavni račun |

Te dve stavke se međusobno potiru. `Inter Account Transfers` je prelazni račun: novac kroz njega prolazi i na kraju bi trebalo da bude na nuli.

Ako izvode uvozite samo za jedan od ta dva računa, prenos evidentirajte ručno kao interni transfer gotovine, a uvezenu stavku preskočite, inače drugi račun nikada neće dobiti svoju stranu.

::: warning Saldo na kontu Interni Transferi Gotovine
Ako konto `Inter Account Transfers` na tabu `Summary` pokazuje saldo, jedna strana nekog prenosa nedostaje: isplata je kategorisana na taj konto, a odgovarajuća uplata nije, ili se iznosi razlikuju. Kliknite na saldo da biste videli transakcije i pronašli onu koja nema svoj par.
:::

Ovo umesto vas može da uradi [bankarsko pravilo](/banking/bank-rules/). Na primer: opis sadrži `TRANSFER TO SAVINGS`, konto `Inter Account Transfers`.
