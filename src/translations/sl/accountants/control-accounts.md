---
title: "Nadzorni konti"
description: "Vrstice bilance stanja, ki seštevajo vaše stranke, dobavitelje, bančne račune in druge analitične evidence, ter kako jih razdelite."
sourceHash: "9ddcd3f29660"
---
Nadzorni konto je ena vrstica v bilanci stanja, ki predstavlja veliko posameznih saldov.

::: owner
Konto `Accounts receivable` v vaši bilanci stanja pove, da vam stranke skupaj dolgujejo 12,400. Ne pove pa, katera. To pove zavihek `Customers`: vsaka stranka ima svoj saldo in ti saldi skupaj znašajo 12,400. Vrstica v bilanci stanja je nadzorni konto. Seznam strank za njo se imenuje analitična evidenca.
:::

## Nadzorni konti, ki jih ustvari Manager

| Analitična evidenca (zavihek) | Privzeti nadzorni konto | Kje je |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Sredstva |
| `Customers` | `Accounts receivable` | Sredstva |
| `Suppliers` | `Accounts payable` | Obveznosti |
| `Inventory Items` | `Inventory on hand` | Sredstva |
| `Fixed Assets` | `Fixed assets, at cost` in `Fixed assets, accumulated depreciation` | Sredstva |
| `Intangible Assets` | `Intangible assets, at cost` in `Intangible assets, accumulated amortization` | Sredstva |
| `Investments` | `Investments` | Sredstva |
| `Employees` | `Employee clearing account` | Obveznosti |
| `Capital Accounts` | `Capital Accounts` | Kapital |
| `Special Accounts` | `Special Accounts` | Sredstva |

Kjer je v obeh stolpcih isto ime, Manager z njim poimenuje tako zavihek kot konto.

Vsak se pojavi, ko na njegovem zavihku dodate prvi zapis.

## Uporaba nadzornega konta v transakciji

Ko v vrstici izberete nadzorni konto, Manager vpraša, kateri analitični konto imate v mislih:

- Konto `Accounts receivable` zahteva podatek `Customer` in neobvezno še `Invoice`.
- Konto `Accounts payable` zahteva podatek `Supplier` in neobvezno še `Invoice`.
- Konto `Fixed assets, at cost` zahteva podatek `Fixed asset`.
- Konto `Capital Accounts` zahteva kapitalski račun.
- Konto `Employee clearing account` zahteva podatek `Employee`.

Če analitični konto pustite prazen, Manager ne ve, čigav saldo naj spremeni, in znesek knjiži na konto `Suspense`.

## Zakaj bi jih želeli več

Privzeto dobite eno vrstico za vsako analitično evidenco. Včasih to ni dovolj:

| Položaj | Nadzorni konti po meri, ki jih ustvarite |
|---|---|
| Kreditna kartica je dolg, ne sredstvo | Nadzorni konto »Kreditne kartice« med obveznostmi za bančne račune |
| Vsako banko želite prikazati v svoji vrstici | En nadzorni konto za vsako banko |
| Posojila povezanim osebam in od njih, ki jih vodite kot razčlenitvene konte | »Dana posojila« med sredstvi in »Prejeta posojila« med obveznostmi |
| Vozila in stroji prikazani ločeno | »Vozila, nabavna vrednost«, »Stroji, nabavna vrednost« in ustrezna konta nabrane amortizacije |
| Surovine in končni izdelki prikazani ločeno | Dva nadzorna konta za zaloge |
| Poslovne in neposlovne terjatve | Dva nadzorna konta za stranke |
| Obveznosti za plače in posojila zaposlenim | Dva nadzorna konta za zaposlene |

## Ustvarjanje nadzornega konta po meri

1. Pojdite na `Settings` → `Control Accounts`.
2. Izberite vrsto analitične evidence, ki ji je namenjen.
3. Kliknite `New Control Account`.
4. V polje `Name` vnesite naziv, po želji izpolnite polje `Code` in v polju `Group` izberite skupino bilance stanja, kamor konto sodi. Kliknite `Create`.

## Dodeljevanje zapisov

Ko za analitično evidenco obstaja vsaj en nadzorni konto po meri, ima vsak zapis v tej evidenci na obrazcu polje `Control account`.

1. Odprite zapis z gumbom `Edit`: bančni račun, stranko, opredmeteno sredstvo in tako naprej.
2. V polju `Control account` izberite nadzorni konto.
3. Kliknite `Update`.

Če polje pustite prazno, zapis ostane na privzetem nadzornem kontu. Opredmetena sredstva imajo dve polji, eno za nabavno vrednost in eno za nabrano amortizacijo.

Vse transakcije zapisa, pretekle in prihodnje, se takoj prestavijo na novi nadzorni konto. Če privzetega nadzornega konta ne uporablja noben zapis več, ta izgine iz kontnega načrta. Še vedno pa ostane privzeti: nov zapis s praznim poljem `Control account` ga prikliče nazaj.

::: example Opredmetena sredstva po kategorijah
Podjetje želi zemljišča in zgradbe, motorna vozila in pohištvo prikazati v ločenih vrsticah, vsako s svojo nabrano amortizacijo.

1. Pod `Settings` → `Control Accounts` ustvarite tri nadzorne konte za nabavno vrednost opredmetenih sredstev: »Zemljišča in zgradbe«, »Motorna vozila« in »Pohištvo«.
2. Ustvarite še tri za nabrano amortizacijo: »Zemljišča in zgradbe, nabrana amortizacija« in enako za druga dva.
3. Vseh šest postavite v isto skupino bilance stanja, tako da je vsaka vrstica nabavne vrednosti ob svoji vrstici amortizacije.
4. Na zavihku `Fixed Assets` uredite vsako sredstvo in izberite njegova dva nadzorna konta.
:::

::: example Kreditna kartica
1. `Settings` → `Control Accounts`, vrsta bančni računi, `New Control Account`, naziv »Kreditne kartice«, skupina `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, naziv »Službena Visa«, `Control account` »Kreditne kartice«.
3. Nakupe s kartico evidentirajte kot plačila z računa »Službena Visa«. Poplačilo kartice evidentirajte kot prenos sredstev med računi z vašega bančnega računa na račun »Službena Visa«.

Saldo kartice je zdaj prikazan med obveznostmi.
:::

## Ko ga ne potrebujete več

Odprite nadzorni konto z gumbom `Edit` in označite možnost `Inactive`. Skrit je z izbirnih seznamov, zgodovino pa ohrani. Neaktivni so lahko samo nadzorni konti, ki ste jih ustvarili sami, vgrajeni pa ne.
