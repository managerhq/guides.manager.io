---
title: "Porezni izvještaji i plaćanje poreza"
description: "Dođite do brojki za poreznu prijavu, provjerite ih i evidentirajte plaćanje poreznoj upravi."
navTitle: "Porezni izvještaji"
sourceHash: "b35b156167b0"
---
Na kraju svakog obračunskog razdoblja trebate dvije stvari: brojke koje upisujete u prijavu i evidenciju plaćanja ili povrata.

## Izvještaji

Nalaze se na kartici `Reports` pod naslovom `Tax Codes`, čim imate barem jednu poreznu stopu.

| Izvještaj | Prikazuje | Koristite ga za |
|---|---|---|
| `Tax Summary` | Za svaku poreznu stopu: porez prikupljen na prodaji, porez plaćen na nabavi i neto iznos | Glavne brojke za prijavu |
| `Tax Audit` | Za svaku poreznu stopu: neto prodaju i nabavu te porez, s mogućnošću otvaranja svake transakcije | Provjeru brojki i odgovaranje na pitanja o njima |
| `Tax Totals` | Za svaku poreznu stopu i komponentu: ukupno prije poreza, porez, ukupno s porezom | Prijave koje traže oporezivi promet |
| `Tax Transactions` | Svaki oporezovani redak u razdoblju | Potpun popis, za pregled ili izvoz |
| `Tax Reconciliation` | Konta poreza: početno stanje, porez nastao iz poreznih stopa, plaćanja i povrate, završno stanje | Dokazivanje da se bilanca slaže s vašim prijavama |
| `Taxable Sales per Customer` | Oporezivu prodaju grupiranu po kupcu | Prijave u kojima se navode kupci |
| `Taxable Purchases per Supplier` | Oporezivu nabavu grupiranu po dobavljaču | Prijave u kojima se navode dobavljači |

## Kreiranje izvještaja

1. Kliknite naziv izvještaja, a zatim `New Report`.
2. Početni i završni datum razdoblja unesite u polja `From` i `To`.
3. Odaberite `Accounting method`:
   - `Accrual basis`: porez se računa na datum računa.
   - `Cash basis`: porez se računa kad je račun plaćen, razmjerno plaćenom iznosu.
4. Kliknite `Create`.

Izvještaji se spremaju. U sljedećem razdoblju otvorite izvještaj za prošlo razdoblje, kliknite `Clone` i promijenite datume.

## Provjerite prije podnošenja

1. **Ispraznite konto `Suspense`** i razvrstajte sve uvezene bankovne transakcije. Ono što nije razvrstano nema poreznu stopu.
2. **Otvorite `Tax Audit`** i pregledajte transakcije svake porezne stope. Tražite nabavu s poreznom stopom namijenjenom prodaji te velike ili neobične iznose.
3. **Potražite porezne stope koje nedostaju.** Na kartici `Summary` kliknite saldo konta prihoda i provjerite ima li poreznu stopu svaki redak koji je treba imati.
4. **Uskladite.** U izvještaju `Tax Reconciliation` završno stanje konta `Tax payable` treba biti iznos koji upravo namjeravate platiti, uvećan za sve što je ostalo neplaćeno iz ranijih razdoblja.

## Evidentiranje plaćanja

Kad plaćate poreznoj upravi:

1. `Payments` → `New Payment`.
2. `Paid from`: vaš bankovni račun. `Payee`: `Other`, porezna uprava.
3. Redak: `Account` `Tax payable`. Iznos: ono što ste platili. **Bez porezne stope.**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obveze za porez na dodanu vrijednost | 1,850.00 | |
| Novac i novčani ekvivalenti | | 1,850.00 |

Povrat od porezne uprave na isti je način uplatnica na `Tax payable`.

Nakon plaćanja `Tax payable` treba pokazivati samo porez nastao nakon kraja razdoblja za koje ste platili.

## Zaokruživanje i ispravci

Prijave se često zaokružuju na cijele jedinice. Ako platite 1,850, a u knjigama stoji 1,850.37, iznos od 0.37 ostaje na kontu `Tax payable`. Zatvorite ga malom temeljnicom na konto troškova ili prihoda.

Kazne i kamate koje zaračuna porezna uprava nisu porez: knjižite ih na konto troškova, a ne na `Tax payable`.

## Zaključajte razdoblje

Nakon podnošenja prijave postavite [datum zaključavanja](/accountants/lock-date/) na zadnji dan razdoblja, tako da se brojke koje ste prijavili ne mogu promijeniti.

## Prijave za pojedine države

Prijave nekih država imaju polja koja se ne podudaraju jedan na jedan s poreznim stopama. Na gornjoj traci pod `Extensions` provjerite što postoji za vašu državu: nekoliko ekstenzija nudi radni list ili prijavu u službenom obliku. Pogledajte [Ekstenzije](/customize/extensions/).
