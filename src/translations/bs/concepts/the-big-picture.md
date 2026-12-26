---
title: "Računovodstvo za deset minuta"
navTitle: "Računovodstvo za deset minuta"
description: "Cijela ideja knjigovodstva na jednoj stranici, za ljude koji ga nikad nisu učili. Uz malu pekaru koju možete sami voditi."
sourceHash: "d15c51860822"
---
Ne morate biti računovođa da biste koristili Manager. Ali vam treba gruba slika o tome šta znače brojevi na ekranu, jer vam ih Manager prikazuje od prvog dana. Ova stranica vam daje tu sliku.

## Na šta knjigovodstvo odgovara

Vođenje knjiga odgovara na dva pitanja:

1. **Gdje se firma nalazi upravo sada?** Šta ima i ko na to polaže pravo?
2. **Kako je poslovala u nekom periodu?** Da li je zaradila više nego što je potrošila?

Svako pitanje ima svoj izvještaj. Prvi je **bilans stanja**. Drugi je **bilans uspjeha**. U Manageru su oba na prvom ekranu koji vidite, na kartici `Summary`, jedan pored drugog.

## Pet vrsta konta

Sve što evidentirate razvrstava se na **konta**. Konto je samo hrpa s nazivom, kao „novac u banci“ ili „zakup“. Svaki konto pripada jednoj od pet vrsta:

| Vrsta | Šta sadrži | Primjeri | Izvještaj |
|---|---|---|---|
| **Imovina** | Ono što firma ima | Novac u banci, novac koji vam duguju kupci, zalihe, oprema | Bilans stanja |
| **Obaveze** | Ono što firma duguje drugima | Neplaćeni računi dobavljača, krediti, porez naplaćen za državu | Bilans stanja |
| **Kapital** | Ono što ostaje vlasnicima | Novac koji su vlasnici uložili, plus dobit zadržana u firmi | Bilans stanja |
| **Prihodi** | Ono što je firma zaradila | Prodaja, primljena kamata | Bilans uspjeha |
| **Rashodi** | Ono što je firma potrošila da bi to zaradila | Zakup, plate, nabavna vrijednost prodate robe | Bilans uspjeha |

## Jedno jedino pravilo

Sve što firma ima došlo je odnekud. Ili je to neko pozajmio, ili su to osigurali vlasnici, ili je firma to zaradila. Zato ovo uvijek vrijedi:

**Imovina = Obaveze + Kapital**

Ta rečenica se zove računovodstvena jednačina. Ona je razlog zašto je bilans stanja „u ravnoteži“. Nije to nešto što vi morate učiniti tačnim: ako je svaki događaj pravilno evidentiran, ona ne može biti netačna.

Dobit pripada vlasnicima, pa je **dobit dio kapitala**. Kad firma zaradi 100, njena imovina poraste za 100, a isto toliko i kapital. To je veza između dva izvještaja.

## Svaki događaj dotiče dva konta

Budući da jednačina mora ostati tačna, ništa se ne može promijeniti samo na jednom mjestu. Ako novac stigne u banku, za to uvijek postoji razlog: kupac je platio, stigao je kredit, vlasnik je uložio sredstva. Evidentiranje obje strane svakog događaja zove se **dvojno knjigovodstvo**.

Te dvije strane imaju neobične nazive, **duguje** i **potražuje**. Zasad ih posmatrajte kao „lijevu stranu“ i „desnu stranu“. Sljedeći vodič, [Duguje i potražuje](/concepts/debits-and-credits/), objašnjava ih kako treba.

## Isprobajte: vodite pekaru

Klikajte događaje ispod bilo kojim redoslijedom. Pratite dvije stvari: knjiženje koje se evidentira i dvije trake koje uvijek ostaju iste dužine.

Primjer počinje skromno, s pet događaja. Kad vam to postane jasno, pomoću dugmeta „+ Dodaj“ na njegovom vrhu uvedite dva izvještaja, zatim prodaju na odgodu i zaduživanje, pa zalihe.

<div data-widget="ledger"></div>

Šta vrijedi isprobati:

U jednostavnoj verziji:

- Kliknite `Owner puts in 10,000`. Novca ima 10,000, a ništa nije zarađeno. **Novac koji ulazi nije isto što i prihod.**
- Kliknite `Buy an oven for 3,000`. Trake ne mijenjaju dužinu. **Kupovina nečega što traje nije rashod.** Ona jednu imovinu zamjenjuje drugom.
- Kliknite `Sell 400 of bread for cash`, zatim `Pay 600 rent`. Prihod povećava stranu vlasnika, a rashod je smanjuje.

Nakon što dodate dva izvještaja, ponovite te klikove i pratite u kojem izvještaju završi koji događaj.

Nakon što dodate prodaju na odgodu i kredite:

- Kliknite `Borrow 5,000 from the bank`. Novac raste, a dobit ne. Ni zaduživanje nije prihod.
- Kliknite `Invoice a café 1,200 for cakes`. Dobit raste iako nikakav novac nije stigao. **Prihod zarađujete kad obavite prodaju, a ne kad vam se plati.**
- Kliknite `The café pays 1,200`. Novac raste. Dobit se ne mijenja.
- Kliknite `Owner takes out 500`. Novac pada. Dobit se ne mijenja. **Novac koji vlasnik uzme nije rashod.**

Nakon što dodate zalihe:

- Kliknite `Buy 800 of flour on credit`. Rashoda još nema: brašno je imovina na vašoj polici.
- Kliknite `Invoice a café 1,200 for cakes`. Ovaj put prodaja ujedno prebacuje 500 sastojaka s police u rashod, pa dobit raste za 700, a ne za 1,200.

::: manager Kako to izgleda u Manageru
Knjiženja poput gornjih nikad ne upisujete. Popunite priznanicu, isplatu, prodajnu fakturu ili račun nabavke, a Manager napravi knjiženje. Pekarina konta `Cash & cash equivalents`, `Accounts receivable` i `Accounts payable` su konta koja Manager kreira umjesto vas. Pogledajte [Kako Manager vodi knjige umjesto vas](/concepts/documents-not-journals/).
:::

## Isti primjer u tabeli

Ako više volite čitati nego klikati, evo jednog puta kroz pekarin mjesec.

| Događaj | Imovina | Obaveze | Kapital | Dosadašnja dobit |
|---|--:|--:|--:|--:|
| Vlasnik ulaže 10,000 | 10,000 | 0 | 10,000 | 0 |
| Pozajmica od 5,000 od banke | 15,000 | 5,000 | 10,000 | 0 |
| Kupovina peći za 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Kupovina brašna za 800 na odgodu | 15,800 | 5,800 | 10,000 | 0 |
| Faktura kafiću na 1,200 (kolači koštaju 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kafić plaća 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Plaćanje zakupa od 600 | 15,900 | 5,800 | 10,100 | 100 |

U svakom redu imovina je jednaka zbiru obaveza i kapitala.

## Šta zapamtiti

- **Bilans stanja** je fotografija na jedan datum. **Bilans uspjeha** je film o jednom periodu.
- Imovina = Obaveze + Kapital, uvijek.
- Dobit je rast kapitala koji je firma sama zaradila.
- Novac i dobit su različite stvari. [Dobit nije novac](/concepts/profit-vs-cash/) objašnjava zašto.
