---
title: "Poreski izveštaji i plaćanje poreza"
description: "Dođite do cifara za poresku prijavu, proverite ih i evidentirajte plaćanje poreskom organu."
navTitle: "Poreski izveštaji"
sourceHash: "b35b156167b0"
---
Na kraju svakog poreskog perioda potrebne su vam dve stvari: cifre koje unosite u prijavu i evidencija o plaćanju ili povraćaju.

## Izveštaji

Nalaze se na tabu `Reports` pod naslovom `Tax Codes`, čim imate bar jednu poresku šifru.

| Izveštaj | Prikazuje | Koristite ga za |
|---|---|---|
| `Tax Summary` | Za svaku poresku šifru: porez prikupljen na prodaju, porez plaćen na kupovinu i neto iznos | Glavne cifre za prijavu |
| `Tax Audit` | Za svaku poresku šifru: neto prodaju i kupovinu i porez, sa mogućnošću uvida u svaku transakciju | Proveru cifara i odgovaranje na pitanja o njima |
| `Tax Totals` | Za svaku poresku šifru i komponentu: ukupan iznos pre poreza, porez, ukupan iznos sa porezom | Prijave koje traže oporezivi promet |
| `Tax Transactions` | Svaki oporezovani red u periodu | Potpun spisak, za pregled ili izvoz |
| `Tax Reconciliation` | Poreska konta: početno stanje, porez nastao iz poreskih šifara, plaćanja i povraćaje, završni saldo | Dokazivanje da se bilans stanja slaže sa vašim prijavama |
| `Taxable Sales per Customer` | Oporezivu prodaju grupisanu po kupcima | Prijave u kojima se navode kupci |
| `Taxable Purchases per Supplier` | Oporezive kupovine grupisane po dobavljačima | Prijave u kojima se navode dobavljači |

## Kreiranje izveštaja

1. Kliknite na naziv izveštaja, a zatim na `New Report`.
2. Unesite period u polja `From` i `To` (početni i krajnji datum; krajnji je na ekranu označen sa „Za“).
3. Izaberite `Accounting method`:
   - `Accrual basis` (obračunska osnova): porez se računa na datum fakture.
   - `Cash basis` (gotovinska osnova): porez se računa kada je faktura plaćena, srazmerno plaćenom iznosu.
4. Kliknite na `Create`.

Izveštaji se čuvaju. Sledećeg perioda otvorite izveštaj za prethodni period, kliknite na `Clone` i promenite datume.

## Provera pre podnošenja prijave

1. **Ispraznite konto `Suspense`** i razvrstajte sve uvezene bankarske transakcije. Ono što nije razvrstano nema poresku šifru.
2. **Otvorite `Tax Audit`** i pregledajte transakcije svake šifre. Tražite kupovine sa šifrom namenjenom prodaji i velike ili neobične iznose.
3. **Potražite šifre koje nedostaju.** Kliknite na saldo nekog konta prihoda na ekranu `Summary` i proverite da li svaki red koji treba da nosi porez zaista ima šifru.
4. **Usaglasite.** U izveštaju `Tax Reconciliation` završni saldo konta `Tax payable` treba da bude iznos koji se spremate da platite, uvećan za sve što je ostalo neplaćeno iz ranijih perioda.

## Evidentiranje plaćanja

Kada platite poreskom organu:

1. `Payments` → `New Payment`.
2. `Paid from`: vaš bankarski račun. `Payee`: `Other`, poreski organ.
3. Red: `Account` `Tax payable`. Iznos: koliko ste platili. **Bez poreske šifre.**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Porez za plaćanje | 1,850.00 | |
| Gotovina i Gotovinski Ekvivalenti | | 1,850.00 |

Povraćaj od poreskog organa evidentira se na isti način, kao uplata na konto `Tax payable`.

Posle plaćanja `Tax payable` treba da prikazuje samo porez nastao od kraja perioda za koji ste platili.

## Zaokruživanje i korekcije

Prijave se često zaokružuju na cele jedinice. Ako platite 1,850, a u knjigama stoji 1,850.37, tih 0.37 ostaje na kontu `Tax payable`. Uklonite ih malim nalogom za knjiženje na konto troškova ili prihoda.

Kazne i kamate koje obračunava poreski organ nisu porez: evidentirajte ih na kontu troškova, a ne na kontu `Tax payable`.

## Zaključavanje perioda

Posle podnošenja prijave postavite [datum zatvaranja](/accountants/lock-date/) na poslednji dan perioda, tako da cifre koje ste prijavili više ne mogu da se promene.

## Prijave za pojedine zemlje

Prijave nekih zemalja imaju polja koja se ne poklapaju jedan prema jedan sa poreskim šiframa. Proverite `Extensions` na gornjoj traci za svoju zemlju: nekoliko dodataka nudi radni list ili prijavu u zvaničnom obliku. Pogledajte [Dodaci](/customize/extensions/).
