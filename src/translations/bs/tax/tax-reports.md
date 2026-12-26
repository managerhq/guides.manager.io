---
title: "Porezni izvještaji i plaćanje poreza"
description: "Dobijte brojke za poreznu prijavu, provjerite ih i evidentirajte plaćanje poreznoj upravi."
navTitle: "Porezni izvještaji"
sourceHash: "b35b156167b0"
---
Na kraju svakog poreznog perioda trebaju vam dvije stvari: brojke koje unosite u prijavu i evidencija o plaćanju ili povratu.

## Izvještaji

Nalaze se na kartici `Reports` pod naslovom `Tax Codes`, čim imate šifru poreza.

| Izvještaj | Prikazuje | Koristite ga za |
|---|---|---|
| `Tax Summary` | Za svaku šifru poreza: porez prikupljen na prodaji, porez plaćen na nabavkama i neto iznos | Glavne brojke za prijavu |
| `Tax Audit` | Za svaku šifru poreza: neto prodaju i nabavke te porez, s mogućnošću ulaska u svaku transakciju | Provjeru brojki i odgovaranje na pitanja o njima |
| `Tax Totals` | Za svaku šifru poreza i komponentu: ukupno prije poreza, porez, ukupno s porezom | Prijave koje traže oporezivi promet |
| `Tax Transactions` | Svaki oporezovani red u periodu | Potpun popis, za pregled ili izvoz |
| `Tax Reconciliation` | Konta poreza: početno stanje, porez nastao iz šifara poreza, plaćanja i povrate, završno stanje | Dokazivanje da se bilans stanja slaže s vašim prijavama |
| `Taxable Sales per Customer` | Oporezive prodaje grupisane po kupcu | Prijave u kojima se navode kupci |
| `Taxable Purchases per Supplier` | Oporezive nabavke grupisane po dobavljaču | Prijave u kojima se navode dobavljači |

## Kreiranje izvještaja

1. Kliknite na naziv izvještaja, a zatim na `New Report`.
2. Unesite period u polja `From` i `To` (do).
3. Odaberite `Accounting method`:
   - `Accrual basis`: porez se računa na datum fakture.
   - `Cash basis` (gotovinska osnova): porez se računa kada je faktura plaćena, srazmjerno plaćenom iznosu.
4. Kliknite na `Create`.

Izvještaji se čuvaju. U sljedećem periodu otvorite izvještaj za prošli period, kliknite na `Clone` i promijenite datume.

## Provjera prije podnošenja

1. **Raščistite konto `Suspense`** (prolazni konto) i kategorizirajte sve uvezene bankovne transakcije. Sve što nije kategorizirano nema šifru poreza.
2. **Otvorite `Tax Audit`** i pregledajte transakcije svake šifre. Tražite nabavke sa šifrom namijenjenom prodaji te velike ili nepoznate iznose.
3. **Potražite šifre koje nedostaju.** Kliknite na saldo nekog konta prihoda na ekranu `Summary` i provjerite da li svaki red koji treba nositi porez zaista ima šifru.
4. **Uskladite.** U izvještaju `Tax Reconciliation` završno stanje konta `Tax payable` treba biti iznos koji upravo namjeravate platiti, uvećan za sve što je ostalo neplaćeno iz ranijih perioda.

## Evidentiranje plaćanja

Kada plaćate poreznoj upravi:

1. `Payments` (isplate) → `New Payment`.
2. `Paid from`: vaš bankovni račun. `Payee`: `Other`, porezna uprava.
3. Red: `Account` `Tax payable`. Iznos: koliko ste platili. **Bez šifre poreza.**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obaveza za porez | 1,850.00 | |
| Novac i novčani ekvivalenti | | 1,850.00 |

Povrat od porezne uprave je na isti način priznanica na `Tax payable`.

Nakon plaćanja `Tax payable` treba prikazivati samo porez nastao nakon kraja perioda za koji ste platili.

## Zaokruživanje i korekcije

Prijave se često zaokružuju na cijele jedinice. Ako platite 1,850, a u knjigama stoji 1,850.37, iznos od 0.37 ostaje na kontu `Tax payable`. Zatvorite ga malim unosom u dnevnik na konto rashoda ili prihoda.

Kazne i kamate koje zaračuna porezna uprava nisu porez: knjižite ih na konto rashoda, a ne na `Tax payable`.

## Zaključavanje perioda

Nakon podnošenja prijave postavite [datum zaključavanja](/accountants/lock-date/) na posljednji dan perioda, tako da se brojke koje ste prijavili ne mogu promijeniti.

## Prijave specifične za pojedine zemlje

Prijave nekih zemalja imaju polja koja se ne poklapaju jedan prema jedan sa šiframa poreza. Provjerite `Extensions` na gornjoj traci za svoju zemlju: nekoliko njih nudi radni list ili prijavu u službenom obliku. Pogledajte [Ekstenzije](/customize/extensions/).
