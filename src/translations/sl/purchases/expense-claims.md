---
title: "Zahtevki za povračilo stroškov"
description: "Zabeležite poslovne stroške, ki jih je nekdo plačal s svojim denarjem, in mu jih povrnite."
sourceHash: "c3de8b983313"
---
Zaposleni kupi papir za tiskalnik s svojo kartico. Lastnik plača poslovno kosilo z gotovino iz svoje denarnice. Podjetje ni plačalo, zato ni plačila, ki bi ga zabeležili, strošek pa je nastal in podjetje tej osebi zdaj dolguje.

Zahtevek za povračilo stroškov zabeleži oboje. Manager ga na zaslonu imenuje »plačani izdatek«.

Uporabite ga tudi za poslovni strošek, plačan z osebno kreditno kartico. Osebne kartice ne vnašajte kot bančni račun.

Zahtevki za povračilo stroškov so primerni tudi za nadomestila: znesek na kilometer za uporabo zasebnega avtomobila ali dnevno nadomestilo za prehrano. Nobeni trgovini ni bilo nič plačano, vendar ima podjetje strošek in osebi dolguje. Nadomestilo opišite v polju `Payee` ali `Description`, na primer »Kilometrina«, v vrstico pa vnesite količino in znesek na enoto.

Zavihek `Expense Claims` vključite z gumbom `Customize`.

## Kdo je lahko plačnik

| Plačnik | Kje ga vnesete | Prek česa mu podjetje nato dolguje |
|---|---|---|
| Zaposleni | Zavihek `Employees` | `Employee clearing account` |
| Lastnik | Zavihek `Capital Accounts` | Njegov kapitalski račun |
| Kdorkoli drug | `Settings` → `Expense Claim Payers` | `Expense claims` |

Ista oseba je lahko vnesena na več teh mestih. Družbenika lahko dodate tudi kot plačnika izdatkov, da vsakdanji zahtevki ne gredo na njegov kapitalski račun. Na seznamu `Paid by` se potem pojavi dvakrat, zato oba zapisa poimenujte tako, da ju boste ločili.

## Vnos zahtevka

Odprite zavihek `Expense Claims` in kliknite `New Expense Claim`.

| Polje | Kaj vnesete |
|---|---|
| `Date` | Datum na računu |
| `Reference` | Neobvezno |
| `Paid by` | Oseba, ki je plačala |
| `Payee` | Trgovina ali dobavitelj, ki je prejel denar |
| `Description` | Neobvezno |
| Vrstice | `Account` (strošek), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Označite, če zneski na računu vključujejo davek, kar je običajno |

Po shranjevanju priložite fotografijo računa.

Če boste strošek zaračunali naprej stranki, kot konto izberite `Billable expenses` in nato stranko. Glejte [Zaračunljiv čas in stroški](/sales/billable-time/).

## Kaj naredi

Zahtevek zaposlenega za 66.00 pisarniškega materiala z vključenim 10-odstotnim davkom:

| Konto | V breme | V dobro |
|---|--:|--:|
| Pisarniški material | 60.00 | |
| Obveznosti za plačilo davka | 6.00 | |
| Zaposleni (zaposleni) | | 66.00 |

## Povračilo osebi

Zabeležite plačilo na isti konto, na katerega je bil zahtevek knjižen v dobro:

| Plačnik je bil | Vrstica plačila |
|---|---|
| Zaposleni | `Employee clearing account` → zaposleni. Ali pa znesek prištejte njegovemu naslednjemu izplačilu plače: zahtevek je že v njegovem saldu |
| Lastnik | Pogosto nič. Zahtevek je povečal dolg podjetja do lastnika, enako kot vložek. Če ga vendarle izplačate: `Capital Accounts` → lastnik |
| Plačnik izdatkov | `Expense claims` → plačnik |

Direktor ali samostojni podjetnik, ki je vnesen kot plačnik izdatkov, morda denarja ne želi nazaj. Takrat zahtevek zaprite s [temeljnico](/accountants/journal-entries/): v breme `Expense claims` → plačnik, v dobro konta posojila direktorja ali lastnikovega konta kapitala.

## Zahtevek za povračilo stroškov ali plačilo?

| Kdo je plačal | Uporabite |
|---|---|
| Podjetje, s svojega bančnega računa, kartice ali iz blagajne | Plačilo |
| Oseba, s svojim denarjem | Zahtevek za povračilo stroškov |
| Dobavitelj na odlog plačila | Prejeti račun |

`Reports` → `Expense Claims Summary` za vsakega plačnika izdatkov prikaže zahtevke, povračila in saldo, ki mu ga še dolgujete. Ne vključuje zahtevkov zaposlenih, ki so v saldu posameznega zaposlenega na zavihku `Employees`, in zahtevkov lastnikov, ki so na njihovih kapitalskih računih. Če želite zahtevke vseh v enem poročilu, vse vnesite kot plačnike izdatkov.
