---
title: "Računovodstvo u deset minuta"
navTitle: "Računovodstvo u deset minuta"
description: "Cijela ideja knjigovodstva na jednoj stranici, za one koji ga nikad nisu učili. Uz malu pekarnicu koju možete voditi sami."
sourceHash: "d15c51860822"
---
Ne morate biti računovođa da biste koristili Manager. Ali trebate okvirnu sliku o tome što znače brojevi na zaslonu, jer vam ih Manager prikazuje od prvog dana. Ova stranica daje vam tu sliku.

## Na što knjigovodstvo odgovara

Vođenje knjiga odgovara na dva pitanja:

1. **Gdje je tvrtka u ovom trenutku?** Što ima i tko na to polaže pravo?
2. **Kako je poslovala u nekom razdoblju?** Je li zaradila više nego što je potrošila?

Svako pitanje ima svoj izvještaj. Prvi je **bilanca**. Drugi je **račun dobiti i gubitka**. U Manageru su oba na prvom zaslonu koji vidite, na kartici `Summary`, jedan uz drugi.

## Pet vrsta konta

Sve što bilježite razvrstava se na **konta**. Konto je samo hrpa s imenom, poput „novac u banci” ili „najam”. Svaki konto pripada jednoj od pet vrsta:

| Vrsta | Što sadržava | Primjeri | Izvještaj |
|---|---|---|---|
| **Imovina** | Ono što tvrtka ima | Novac u banci, novac koji vam duguju kupci, zalihe, oprema | Bilanca |
| **Obveze** | Ono što tvrtka duguje drugima | Neplaćeni računi dobavljača, zajmovi, porez naplaćen za državu | Bilanca |
| **Kapital** | Ono što ostaje vlasnicima | Novac koji su vlasnici uložili i dobit zadržana u tvrtki | Bilanca |
| **Prihodi** | Ono što je tvrtka zaradila | Prodaja, primljene kamate | Račun dobiti i gubitka |
| **Rashodi** | Ono što je tvrtka potrošila da bi to zaradila | Najam, plaće, trošak prodane robe | Račun dobiti i gubitka |

## Jedno jedino pravilo

Sve što tvrtka ima došlo je odnekud. Ili joj je to netko posudio, ili su to osigurali vlasnici, ili je to tvrtka zaradila. Zato uvijek vrijedi:

**Imovina = Obveze + Kapital**

Ta se rečenica zove računovodstvena jednadžba. Zbog nje je bilanca „u ravnoteži”. To nije nešto što vi morate učiniti istinitim: ako je svaki događaj ispravno zabilježen, ne može biti netočna.

Dobit pripada vlasnicima, pa je **dobit dio kapitala**. Kad tvrtka zaradi 100, njezina imovina poraste za 100, a isto toliko i kapital. To je veza između dvaju izvještaja.

## Svaki događaj dotiče dva konta

Budući da jednadžba mora ostati istinita, ništa se ne može promijeniti samo na jednom mjestu. Ako novac stigne u banku, uvijek postoji razlog: kupac je platio, stigao je zajam, vlasnik je dodao sredstva. Bilježenje obiju strana svakog događaja zove se **dvojno knjigovodstvo**.

Te dvije strane imaju neobična imena, **duguje** i **potražuje**. Zasad ih shvatite kao „lijevu stranu” i „desnu stranu”. Sljedeći vodič, [Duguje i potražuje](/concepts/debits-and-credits/), objašnjava ih kako treba.

## Isprobajte: vodite pekarnicu

Klikajte događaje u nastavku bilo kojim redom. Pratite dvije stvari: knjiženje koje se bilježi i dvije trake koje uvijek ostaju jednake duljine.

Primjer počinje skromno, s pet događaja. Kad vam to postane jasno, gumbom „+ Dodaj” na vrhu primjera uključite dva izvještaja, zatim prodaju uz odgodu plaćanja i zaduživanje, a zatim zalihe.

<div data-widget="ledger"></div>

Što vrijedi isprobati:

U jednostavnoj verziji:

- Kliknite `Owner puts in 10,000`. Novca je 10,000, a ništa nije zarađeno. **Novac koji pristiže nije isto što i prihod.**
- Kliknite `Buy an oven for 3,000`. Trake ne mijenjaju duljinu. **Kupnja nečega što traje nije rashod.** Jedna se imovina zamjenjuje drugom.
- Kliknite `Sell 400 of bread for cash`, zatim `Pay 600 rent`. Prihod povećava stranu vlasnika, rashod je smanjuje.

Nakon što dodate dva izvještaja, ponovite te klikove i pratite u kojem izvještaju završava koji događaj.

Nakon što dodate prodaju uz odgodu plaćanja i zajmove:

- Kliknite `Borrow 5,000 from the bank`. Novac raste, a dobit ne. Ni zaduživanje nije prihod.
- Kliknite `Invoice a café 1,200 for cakes`. Dobit raste iako novac još nije stigao. **Prihod ostvarujete kad prodate, a ne kad vam se plati.**
- Kliknite `The café pays 1,200`. Novac raste. Dobit se ne mijenja.
- Kliknite `Owner takes out 500`. Novac pada. Dobit se ne mijenja. **Novac koji vlasnik podigne nije rashod.**

Nakon što dodate zalihe:

- Kliknite `Buy 800 of flour on credit`. Rashoda još nema: brašno je imovina na vašoj polici.
- Kliknite `Invoice a café 1,200 for cakes`. Ovaj put prodaja ujedno prenosi 500 sastojaka s police u rashod, pa dobit raste za 700, a ne za 1,200.

::: manager Kako to izgleda u Manageru
Knjiženja poput ovih gore nikad ne upisujete sami. Ispunite uplatnicu, isplatnicu, izlazni račun ili ulazni račun, a Manager izradi knjiženje. Pekarničina konta `Cash & cash equivalents`, `Accounts receivable` i `Accounts payable` Manager otvara umjesto vas. Pogledajte [Kako Manager vodi knjige umjesto vas](/concepts/documents-not-journals/).
:::

## Isti primjer u tablici

Ako radije čitate nego klikate, evo jednog puta kroz pekarničin mjesec.

| Događaj | Imovina | Obveze | Kapital | Dosadašnja dobit |
|---|--:|--:|--:|--:|
| Vlasnik ulaže 10,000 | 10,000 | 0 | 10,000 | 0 |
| Zajam od banke 5,000 | 15,000 | 5,000 | 10,000 | 0 |
| Kupnja peći za 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Kupnja brašna za 800 uz odgodu plaćanja | 15,800 | 5,800 | 10,000 | 0 |
| Račun kafiću na 1,200 (trošak kolača 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kafić plaća 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Plaćanje najma 600 | 15,900 | 5,800 | 10,100 | 100 |

U svakom je retku imovina jednaka zbroju obveza i kapitala.

## Što zapamtiti

- **Bilanca** je fotografija na određeni datum. **Račun dobiti i gubitka** je film o jednom razdoblju.
- Imovina = Obveze + Kapital, uvijek.
- Dobit je rast kapitala koji je tvrtka sama zaradila.
- Novac i dobit različite su stvari. Zašto, objašnjava vodič [Dobit nije novac](/concepts/profit-vs-cash/).
