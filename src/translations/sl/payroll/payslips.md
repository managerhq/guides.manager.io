---
title: "Plačilne liste"
description: "Nastavite postavke plačilne liste, ustvarite plačilno listo, izplačajte zaposlenega in odvedite, kar ste odtegnili. S praktičnim primerom."
sourceHash: "594e5123bd7a"
---
Plačilna lista navaja, koliko je zaposleni zaslužil v plačilnem obdobju, koliko mu je bilo odtegnjeno in koliko prejme. V vaših poslovnih knjigah zabeleži strošek plače in to, kar dolgujete zaposlenemu, davčnemu organu in drugim.

Plačilna lista ne premakne denarja. Izplačilo zaposlenemu je ločen korak.

::: note Manager ne izračuna davka
Manager ne pozna dohodninskih lestvic ali stopenj prispevkov za socialno varnost v vaši državi. Odtegljaje izračunate sami ali uporabite kalkulator svojega davčnega organa in vnesete zneske. Preverite `Extensions` (tako Manager na zaslonu imenuje razširitve) v zgornji vrstici: za nekatere države obstaja dodatek za obračun plač.
:::

## 1. Nastavite postavke plačilne liste

Postavke plačilne liste so gradniki: vrste prejemkov, odtegljajev in prispevkov, ki se pojavljajo na vaših plačilnih listah. Nastavite jih enkrat pod `Settings` → `Payslip Items`.

| Vrsta | Kaj je | Primeri | Izberete |
|---|---|---|---|
| Prejemki (na zaslonu »Plača in nadomestila plače«) | Kar zaposleni zasluži | Mesečna plača, urna postavka, nadure, nagrada, provizija | Stroškovni konto, na primer »Plače« |
| Odtegljaji (na zaslonu »Prispevki delavca«) | Odtegnjeno od plače zaposlenega | Odtegnjena dohodnina, pokojninski prispevek zaposlenega, odplačilo posojila | Običajno konto obveznosti, na primer »Obveznosti za davek od plač« |
| Prispevki delodajalca | Plačate jih vi poleg plače zaposlenega | Pokojninski prispevek delodajalca, prispevki delodajalca za socialno varnost | Stroškovni konto in konto obveznosti |

Konte najprej ustvarite v svojem [kontnem načrtu](/accountants/chart-of-accounts/). Običajni so:

- Stroški: »Stroški plač«, »Pokojninski prispevki delodajalca«
- Obveznosti: »Obveznosti za davek od plač«, »Obveznosti za pokojninske prispevke«

Postavka brez konta svoje zneske pošlje na konto `Suspense`.

Nekaj napotkov, ki pomagajo pri odločanju o postavkah in kontih:

- **Postavke so to, kar vidi zaposleni. Konti so to, kar vidite vi.** Več postavk ima lahko isti konto. »Redna plača«, »Nadomestilo za dopust« in »Nadure« gredo lahko vse na konto »Stroški plač« ali vsaka na svoj konto, če jih želite v izkazu poslovnega izida ločiti. Preverite, ali vaš davčni organ zahteva, da se nekatere vrste plačil poročajo ločeno.
- **Konto odtegljaja izberite tako, da se vprašate, kdo dobi denar.** Davek gre davčnemu organu, sindikalna članarina pa sindikatu, zato sta to konta obveznosti. Odtegljaj, ki ga podjetje obdrži samo, na primer odplačilo posojila zaposlenemu, gre na konto sredstev, na katerem je posojilo. Glejte [Akontacije in posojila zaposlenim](/payroll/employees/#advances-and-loans-to-staff).
- **Prispevek delodajalca je hkrati strošek in dolg.** Plačate ga poleg plače zaposlenega, zato je strošek. Niste ga še odvedli, zato je tudi obveznost. Zato ima postavka prispevka delodajalca dva konta. Pokojninski prispevki delodajalca in zaposlenega imajo lahko isti konto obveznosti, saj gredo oboji v isti sklad.
- **Stare postavke.** Pri postavki, ki je ne uporabljate več, označite `Inactive`. Na preteklih plačilnih listah ostane.

## 2. Ustvarite plačilno listo

Zavihek `Payslips` vklopite z gumbom `Customize`. Kliknite `New Payslip`.

| Polje | Kaj vnesti |
|---|---|
| `Date` | Datum izplačila ali zadnji dan plačilnega obdobja |
| `Reference` | Neobvezno |
| `Employee` | Za koga je |
| `Description` | Na primer »Plača za marec« |
| Vrstice `Earnings` | `Item`, neobvezno `Description`, `Units` in tarifa (na primer ure × urna postavka; pri mesečni plači 1 × znesek) |
| Vrstice `Deductions` | `Item`, `Amount` |
| Vrstice `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Na plačilno listo natisne kumulativne zneske od začetka leta. Vnesite datum, od katerega se zneski seštevajo |

Kliknite `Create`. Plačilna lista prikaže `Gross pay`, `Deduction`, `Net pay` in `Contribution`.

- **Bruto plača** = skupni prejemki
- **Neto plača** = bruto plača − odtegljaji. To je znesek, ki ga zaposleni prejme.
- **Prispevki delodajalca** neto plače ne spremenijo.

## 3. Praktični primer

Maria zasluži 3,000 na mesec. Odtegnete ji 450 dohodnine in 150 za njeno pokojnino. Poleg tega za njeno pokojnino prispevate 240.

| | Znesek |
|---|--:|
| Prejemek: Plača | 3,000.00 |
| Odtegljaj: Dohodnina | 450.00 |
| Odtegljaj: Pokojnina (zaposleni) | 150.00 |
| **Neto plača** | **2,400.00** |
| Prispevek delodajalca: Pokojnina (delodajalec) | 240.00 |

Kaj plačilna lista naredi z vašimi konti:

| Konto | V breme | V dobro |
|---|--:|--:|
| Stroški plač | 3,000.00 | |
| Pokojninski prispevki delodajalca | 240.00 | |
| Obveznosti za davek od plač | | 450.00 |
| Obveznosti za pokojninske prispevke | | 390.00 |
| Zaposleni (Maria) | | 2,400.00 |

Vaš strošek plač za mesec je 3,240. Marii dolgujete 2,400, davčnemu organu 450 in pokojninskemu skladu 390.

## 4. Izplačajte zaposlenega

Plačilo lahko začnete na tri načine. Vsi se končajo z enako knjižbo.

| Primer | Naredite to |
|---|---|
| Ena plačilna lista za enega zaposlenega | Odprite plačilno listo in kliknite `Copy to` → `New Payment`. Vrstica se izpolni s kontom `Employee clearing account`, zaposlenim in neto plačo. Bančni račun izberite v polju `Paid from` |
| Vsi hkrati, na dan izplačila plač | Na zavihku `Employees` odprite `Amount to pay` in kliknite `New Payment`. Plačilo ima po eno vrstico za vsakega zaposlenega, ki mu dolgujete, z dolgovanim zneskom. V polje `Payee` vnesite na primer »Plače« |
| Ročno | `Payments` → `New Payment`. `Paid from`: vaš bančni račun. Vrstica: `Account` `Employee clearing account`, nato zaposleni. Znesek: kolikor izplačujete |

Če zaposlenemu dolgujete za več kot eno plačilno listo ali tudi za zahtevke za povračilo stroškov (v Managerju »plačani izdatki«), mu celoten saldo plačajte v eni vrstici. Na zavihku `Employees` kliknite saldo, da vidite, iz česa je sestavljen.

Z beleženjem plačila se denar ne pošlje. Opraviti morate tudi bančna nakazila, izpisati čeke ali napolniti plačilne kuverte.

| Konto | V breme | V dobro |
|---|--:|--:|
| Zaposleni (Maria) | 2,400.00 | |
| Denarna sredstva | | 2,400.00 |

Mariin saldo je spet nič.

::: warning Izplačanih plač ne beležite kot strošek
Strošek je zabeležila že plačilna lista. Če gre tudi plačilo na konto »Plače«, se vaš strošek plač podvoji, konto `Employee clearing account` pa kar naprej raste. Plačila zaposlenim gredo na konto `Employee clearing account`.
:::

## 5. Odvedite odtegljaje

Ko plačate davčnemu organu, zabeležite plačilo na konto »Obveznosti za davek od plač«. Ko plačate pokojninskemu skladu, zabeležite plačilo na konto »Obveznosti za pokojninske prispevke«. Ta konta se morata po vsakem plačilu vrniti na nič.

## Plačilne liste, ki se ponavljajo

Za zaposlene s stalno mesečno plačo, katerih plačilna lista je vsak mesec enaka, nastavite ponavljajočo se plačilno listo pod `Settings` → `Recurring Transactions`. Glejte [Ponavljajoče se transakcije](/customize/recurring-transactions/).

## Pošiljanje plačilnih list

Na zaslonu za ogled plačilne liste uporabite `Print`, `PDF` ali `Email`. Če želite natisniti vse plačilne liste enega obračuna hkrati, uporabite `Batch View` na zavihku `Payslips`.

## Projekti in oddelki

Vrstice prejemkov imajo lahko polji `Project` in `Division`, tako da lahko strošek plač pripišete poslu ali oddelku.

## Pogosta vprašanja

**Zaposleni je prejel napačen znesek.** Uredite plačilno listo. Njegov saldo pokaže razliko, ki jo poravnate z naslednjim plačilom.

**Nadomestilo za dopust, nadomestilo za bolniško odsotnost, dodatki.** Za vsako vrsto, ki jo želite na plačilnih listah in v poročilu `Payslip Summary` videti ločeno, ustvarite postavko prejemka.

**Ugodnosti, ki so obdavčene, a niso izplačane v denarju.** Dodajte jih kot postavko prejemka in isti znesek odštejte s postavko odtegljaja, tako da neto plača ostane nespremenjena, zneski za davek pa so pravilni.

**Zunanji izvajalci.** Zunanji izvajalec, ki vam izstavi račun, je dobavitelj, ne zaposleni.
