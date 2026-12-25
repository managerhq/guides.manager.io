---
title: "Daňové kódy"
description: "Nastavte daň z obratu, DPH alebo GST. Sadzby, zložené dane, prenesenie daňovej povinnosti a účet, na ktorom sa daň zhromažďuje."
sourceHash: "c373a0837853"
---
Ak účtujete daň z obratu, DPH alebo GST, alebo si môžete nárokovať vrátenie dane z toho, čo nakupujete, oznámite to Manageru pomocou daňových kódov. Daňový kód je pomenovaná sadzba, ktorú priradíte riadku transakcie. Manager potom daň vypočíta a priebežne sleduje, koľko dlhujete daňovému úradu.

Ak nie ste registrovaní pre žiadnu takúto daň, túto časť preskočte. Bez daňových kódov sa polia pre daň nezobrazujú.

::: tip Najprv sa pozrite, či neexistuje hotové nastavenie
Otvorte `Extensions` na hornej lište. Mnohé krajiny majú balík, ktorý za vás vytvorí správne daňové kódy a niekedy aj výkazy pre daňové priznanie. Pozrite [Rozšírenia](/customize/extensions/).
:::

## Ako daň funguje vo vašom účtovníctve

Daň, ktorú účtujete zákazníkom, nie je váš výnos. Vyberáte ju pre štát. Daň, ktorú platíte dodávateľom, nie je váš náklad, ak si ju môžete nárokovať. Oboje ide na jeden súvahový účet, `Tax payable`:

- Daň z predaja zvyšuje to, čo dlhujete.
- Daň z nákupov to znižuje.
- Zostatok je suma, ktorú musíte zaplatiť daňovému úradu, alebo ktorú vám musí vrátiť on.

## Vytvorenie daňového kódu

Prejdite na `Settings` → `Tax Codes` a kliknite na `New Tax Code`.

| Pole | Čo zadať |
|---|---|
| `Name` | Čo uvidíte pri výbere kódu, napríklad „GST 10%“ alebo „DPH 20% základná“ |
| `Label` | Nepovinné. Čo sa vytlačí na dokladoch namiesto názvu |
| Daňová sadzba | `Zero (0%)`, `Pass-through (100%)` alebo `Custom %` |
| `Rate` | Pri voľbe `Custom %`: percento |
| `Account` | Kam daň ide. Ponechajte `Tax payable`, pokiaľ nepotrebujete samostatné účty |
| `Reverse charged` | Pozrite nižšie |
| `Custom sales invoice title`, `Custom credit note title` | Ak musia mať faktúry s týmto kódom napríklad nadpis „Daňový doklad“ |
| `Inactive` | Skryje kód, ktorý už nepoužívate |

### Ktoré kódy potrebujem?

Vytvorte jeden pre každý daňový režim, ktorý máte v daňovom priznaní vykázať samostatne. Typická sada:

| Kód | Sadzba | Na čo |
|---|---|---|
| Základná sadzba | Sadzba vašej krajiny | Väčšina predajov a nákupov |
| Znížená sadzba | Nižšia sadzba | Tovary a služby zdaňované zníženou sadzbou |
| Nulová sadzba | `Zero (0%)` | Zdaniteľné sadzbou 0 %, napríklad vývoz. Aj tak sa vykazuje |
| Oslobodené | `Zero (0%)` | Oslobodené plnenia, ak priznanie žiada ich súčet |

Kód s nulovou sadzbou nevypočíta žiadnu daň, ale transakcia sa objaví v daňových výkazoch. Riadok bez akéhokoľvek daňového kódu sa do daňových výkazov nedostane. V tom je rozdiel medzi „zdaniteľné sadzbou 0 %“ a „s daňou nemá nič spoločné“.

## Viaceré sadzby v jednom kóde

Niekde sa na ten istý predaj uplatňujú dve dane, napríklad federálna a štátna. Vyberte `Custom %`, potom `Multiple rates` a pre každú zložku pridajte riadok s jej poľami `Name`, `Rate` a `Account`. Sadzby sa sčítajú a výkazy ukazujú každú zložku.

Každá zložka sa počíta zo sumy riadka samostatne. Ak sa jedna daň počíta aj z druhej dane, zadajte pre túto zložku efektívnu sadzbu.

Ak sa zložky platia rôznym úradom alebo v rôznych termínoch, dajte každej zložke vlastný účet záväzkov. `Summary` potom ukáže, koľko dlhujete každému úradu, a každému zaplatíte platbou na jeho vlastný účet.

::: example Štátna, okresná a dopravná daň
Predaj zdaňuje štát sadzbou 4 %, okres sadzbou 1.5 % a dopravný obvod sadzbou 0.75 %. Jeden kód, „Daň z obratu 6.25%“, má tri zložky, ktoré sa účtujú na účty „Splatná štátna daň z obratu“, „Splatná okresná daň z obratu“ a „Splatná dopravná daň“.

Predaje dodané mimo okresu okresnej dani nepodliehajú. Pre ne vytvorte druhý kód, „Daň z obratu 4.75%“, len so štátnou a dopravnou zložkou, ktoré sa účtujú na tie isté dva účty.
:::

Vytvorte jeden kód pre každú kombináciu zložiek, ktorá môže nastať. Keď sa sadzba niektorej zložky zmení, vytvorte nové kódy s novou sadzbou a ponechajte rovnaké účty.

## Priechod (100%)

Pri voľbe `Pass-through (100%)` je celá suma riadka daňou. Použite ju, keď platíte samotnú daň bez sumy bez dane, napríklad DPH pri dovoze platenú colnému úradu alebo prepravcovi.

## Prenesenie daňovej povinnosti

Pri prenesení daňovej povinnosti niečo kúpite bez toho, aby vám bola účtovaná daň, a daň musíte odviesť sami, akoby ste boli predávajúcim aj kupujúcim zároveň. Bežné je to pri službách nakúpených zo zahraničia.

Na kóde s voľbou `Custom %` zaškrtnite `Reverse charged`. Manager potom daň vypočíta a zaúčtuje ju dvakrát, raz ako daň, ktorú dlhujete, a raz ako daň, ktorú si môžete nárokovať. Na účte `Tax payable` sa obe sumy navzájom vyrušia, suma, ktorú platíte dodávateľovi, sa nemení a oba údaje sa objavia vo vašich daňových výkazoch.

::: example Softvér kúpený zo zahraničia za 1,000, s prenesením daňovej povinnosti 5 %
| Účet | Debet | Kredit |
|---|--:|--:|
| Náklady na počítače | 1,000.00 | |
| Splatná daň | 50.00 | |
| Splatná daň | | 50.00 |
| Záväzky | | 1,000.00 |

Dodávateľovi zaplatíte 1,000. Suma 50 sa pri tomto kóde vykáže ako daň z predaja aj ako daň z nákupov.
:::

Kód s nulovou sadzbou by zanechal rovnaký zostatok, ale daňové priznania zvyčajne žiadajú oba údaje. Práve na to slúži kód s prenesením daňovej povinnosti.

## Paušálne režimy

V paušálnom režime účtujete zákazníkom základnú sadzbu, ale daňovému úradu odvádzate nižšie percento a daň z nákupov si nenárokujete. Rozdiel vám zostáva ako výnos.

Nastavte to ako kód s voľbou `Multiple rates` s dvoma zložkami:

| Zložka | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Daň, ktorú vidí zákazník | Napríklad „GST“ | 10 | Váš daňový účet |
| Časť, ktorú si ponecháte | Nechajte prázdne | -3 | Ten istý daňový účet |

Zákazníkovi sa účtuje 10 %. Na daňovom účte zostane len 7 %. Zvyšné 3 % sa pripočítajú k výnosovému účtu na riadku.

::: example Predaj za 100 s týmto kódom
| Účet | Debet | Kredit |
|---|--:|--:|
| Pohľadávky | 110.00 | |
| Predaj | | 103.00 |
| Splatná daň | | 7.00 |
:::

Obe zložky sa počítajú zo sumy bez dane. Ak váš režim uvádza percento ako podiel z celkovej sumy vrátane dane, najprv ho prepočítajte. V takomto režime nepoužívajte daňový kód pri nákupoch: zadávajte ich s daňou zahrnutou v nákladoch.

## Samostatné daňové účty

Štandardne sa každý kód účtuje na účet `Tax payable`. Ak potrebujete samostatné zostatky, napríklad pre dve rôzne dane platené dvom úradom, vytvorte účty záväzkov vo svojom [rozvrhu účtov](/accountants/chart-of-accounts/) a vyberte ich v poli `Account` na daňovom kóde.

## Aby sa daňové kódy vypĺňali samy

Málokedy chcete vyberať daňový kód ručne na každom riadku.

| Predvolenú hodnotu nastavte pri | Kde | Účinok |
|---|---|---|
| Účte | `Settings` → `Chart of Accounts` → účet → `Autofill` → `Tax Code` | Výberom účtu na riadku sa kód doplní |
| Skladovej alebo mimoskladovej položke | Položka → `Autofill` → `Tax Code` | Výberom položky sa kód doplní |

## Zmena sadzby

Keď štát zmení sadzbu, **vytvorte nový daňový kód** pre novú sadzbu a starý označte ako `Inactive`. Sadzbu na existujúcom kóde neupravujte: prepočítala by sa tým daň na každej minulej transakcii, ktorá ho použila.

Neaktívny kód sa už pri výbere daňového kódu na riadku neponúka. Minulé transakcie si ho ponechajú a ak sa kód začne znova používať, môžete zaškrtnutie `Inactive` zrušiť. Kód, ktorý bol použitý, sa nedá vymazať. Premenovanie starého kódu, napríklad na „GST 10% (do 2025)“, uľahčí čítanie starých výkazov.

## Ďalej

- [Daň na transakciách](/tax/tax-on-transactions/): sumy vrátane dane a bez dane.
- [Daňové výkazy](/tax/tax-reports/): údaje do vášho priznania a zaplatenie dane.
