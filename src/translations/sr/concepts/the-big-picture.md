---
title: "Računovodstvo za deset minuta"
navTitle: "Računovodstvo za deset minuta"
description: "Cela ideja knjigovodstva na jednoj stranici, za one koji ga nikada nisu učili. Uz malu pekaru koju možete sami da vodite."
sourceHash: "d15c51860822"
---
Ne morate biti računovođa da biste koristili Manager. Ali vam treba gruba slika o tome šta znače brojevi na ekranu, jer vam ih Manager prikazuje od prvog dana. Ova stranica vam daje tu sliku.

## Na šta knjigovodstvo odgovara

Vođenje knjiga odgovara na dva pitanja:

1. **Gde se preduzeće nalazi u ovom trenutku?** Šta ima i ko na to polaže pravo?
2. **Kako je poslovalo tokom nekog perioda?** Da li je zaradilo više nego što je potrošilo?

Svako pitanje ima svoj izveštaj. Prvi je **bilans stanja**. Drugi je **bilans uspeha**. U Manageru su oba na prvom ekranu koji vidite, na tabu `Summary`, jedan pored drugog.

## Pet vrsta konta

Sve što evidentirate razvrstava se na **konta**. Konto je samo gomila s imenom, na primer „novac u banci“ ili „zakup“. Svaki konto pripada jednoj od pet vrsta:

| Vrsta | Šta sadrži | Primeri | Izveštaj |
|---|---|---|---|
| **Imovina** | Ono što preduzeće ima | Novac u banci, novac koji vam duguju kupci, zalihe, oprema | Bilans stanja |
| **Obaveze** | Ono što preduzeće duguje drugima | Neplaćene fakture dobavljača, zajmovi, porez naplaćen za državu | Bilans stanja |
| **Kapital** | Ono što ostaje vlasnicima | Novac koji su vlasnici uložili i dobit zadržana u preduzeću | Bilans stanja |
| **Prihodi** | Ono što je preduzeće zaradilo | Prodaja, primljene kamate | Bilans uspeha |
| **Troškovi** | Ono što je preduzeće potrošilo da bi to zaradilo | Zakup, zarade, nabavna vrednost prodate robe | Bilans uspeha |

## Jedno jedino pravilo

Sve što preduzeće ima odnekud je došlo. Ili je to neko pozajmio, ili su to obezbedili vlasnici, ili je preduzeće to zaradilo. Zato uvek važi:

**Imovina = Obaveze + Kapital**

Ta rečenica se zove računovodstvena jednačina. Zbog nje je bilans stanja „u ravnoteži“. Nju ne morate vi da učinite tačnom: ako je svaki događaj pravilno evidentiran, ona ne može biti netačna.

Dobit pripada vlasnicima, pa je **dobit deo kapitala**. Kada preduzeće zaradi 100, njegova imovina poraste za 100, a isto toliko i kapital. To je veza između dva izveštaja.

## Svaki događaj dotiče dva konta

Pošto jednačina mora da ostane tačna, ništa ne može da se promeni samo na jednom mestu. Ako novac stigne u banku, za to uvek postoji razlog: kupac je platio, stigao je zajam, vlasnik je uložio sredstva. Evidentiranje obe strane svakog događaja zove se **dvojno knjigovodstvo**.

Te dve strane imaju neobična imena, **duguje** i **potražuje**. Za sada ih posmatrajte kao „levu stranu“ i „desnu stranu“. Sledeći vodič, [Duguje i potražuje](/concepts/debits-and-credits/), objašnjava ih kako treba.

## Probajte: vodite pekaru

Klikćite na događaje ispod bilo kojim redom. Pratite dve stvari: knjiženje koje se evidentira i dve trake koje uvek ostaju iste dužine.

Primer počinje s malo, s pet događaja. Kada vam to bude jasno, pomoću dugmeta „+ Dodaj“ na njegovom vrhu uvedite dva izveštaja, zatim prodaju na odloženo plaćanje i zaduživanje, a onda i zalihe.

<div data-widget="ledger"></div>

Šta vredi isprobati:

U jednostavnoj verziji:

- Kliknite na `Owner puts in 10,000`. Novca ima 10,000, a ništa nije zarađeno. **Novac koji stiže nije isto što i prihod.**
- Kliknite na `Buy an oven for 3,000`. Trake ne menjaju dužinu. **Kupovina nečega što traje nije trošak.** Ona jednu imovinu zamenjuje drugom.
- Kliknite na `Sell 400 of bread for cash`, a zatim na `Pay 600 rent`. Prihod povećava stranu vlasnika, trošak je smanjuje.

Kada dodate dva izveštaja, ponovite te klikove i pratite u koji izveštaj dospeva svaki događaj.

Kada dodate prodaju na odloženo plaćanje i zajmove:

- Kliknite na `Borrow 5,000 from the bank`. Novac raste, a dobit ne. Ni zaduživanje nije prihod.
- Kliknite na `Invoice a café 1,200 for cakes`. Dobit raste iako novac nije stigao. **Prihod zarađujete kada obavite prodaju, a ne kada vam plate.**
- Kliknite na `The café pays 1,200`. Novac raste. Dobit se ne menja.
- Kliknite na `Owner takes out 500`. Novac opada. Dobit se ne menja. **Novac koji vlasnik uzme nije trošak.**

Kada dodate zalihe:

- Kliknite na `Buy 800 of flour on credit`. Troška još nema: brašno je imovina na vašoj polici.
- Kliknite na `Invoice a café 1,200 for cakes`. Ovog puta prodaja ujedno prebacuje 500 sastojaka s police u trošak, pa dobit raste za 700, a ne za 1,200.

::: manager Kako to izgleda u Manageru
Knjiženja kao što su ona iznad nikada ne upisujete sami. Popunite uplatu, isplatu, izlaznu fakturu ili ulaznu fakturu, a Manager napravi knjiženje. Pekarina konta `Cash & cash equivalents`, `Accounts receivable` i `Accounts payable` jesu konta koja Manager pravi umesto vas. Pogledajte [Kako Manager vodi knjige umesto vas](/concepts/documents-not-journals/).
:::

## Isti primer u tabeli

Ako više volite da čitate nego da klikćete, evo jednog puta kroz pekarin mesec.

| Događaj | Imovina | Obaveze | Kapital | Dosadašnja dobit |
|---|--:|--:|--:|--:|
| Vlasnik ulaže 10,000 | 10,000 | 0 | 10,000 | 0 |
| Zajam od banke 5,000 | 15,000 | 5,000 | 10,000 | 0 |
| Kupovina peći za 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Kupovina brašna za 800 na odloženo plaćanje | 15,800 | 5,800 | 10,000 | 0 |
| Faktura kafeu na 1,200 (kolači su koštali 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kafe plaća 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Plaćanje zakupa 600 | 15,900 | 5,800 | 10,100 | 100 |

U svakom redu imovina je jednaka zbiru obaveza i kapitala.

## Šta treba zapamtiti

- **Bilans stanja** je fotografija na jedan datum. **Bilans uspeha** je film o jednom periodu.
- Imovina = Obaveze + Kapital, uvek.
- Dobit je rast kapitala koji je preduzeće samo zaradilo.
- Novac i dobit su različite stvari. [Dobit nije novac](/concepts/profit-vs-cash/) objašnjava zašto.
