---
title: "Import bankových výpisov"
description: "Stiahnite si z banky súbor s výpisom, importujte ho a premeňte jeho riadky na kategorizované príjmy a platby."
sourceHash: "620e975c6a2b"
---
Namiesto ručného zadávania každého príjmu a platby si môžete z banky stiahnuť súbor a nechať Manager, aby ich vytvoril. Vy mu potom poviete, čoho sa každý z nich týkal.

## 1. Stiahnite si súbor z banky

V internetbankingu hľadajte „export“ alebo „stiahnuť transakcie“. Ak ho banka ponúka, zvoľte niektorý z týchto formátov:

| Formát | Prípona súboru | Poznámky |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Spoľahlivý |
| QIF | `.qif` | Spoľahlivý |
| MT940 | `.sta`, `.swi`, `.940` | Spoľahlivý |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Spoľahlivý |
| IIF | `.iif` | Spoľahlivý |
| CSV | `.csv` | Funguje, ak má súbor riadok s hlavičkami. Pozrite nižšie |

Výpisy vo formáte PDF sa importovať nedajú.

### Ak používate CSV

Súbor CSV je obyčajná tabuľka a každá banka ju usporadúva inak. Manager potrebuje:

- Prvý riadok s hlavičkami stĺpcov.
- Stĺpec s dátumom, s hlavičkou napríklad ``Date`` alebo ``Transaction Date``.
- Stĺpec so sumou, s hlavičkou napríklad ``Amount``. Alebo dva stĺpce, ``Debit`` a ``Credit``.
- Voliteľne ``Description``, ``Payee`` a ``Reference``.

Ak má súbor z vašej banky iné hlavičky, otvorte ho v tabuľkovom editore, hlavičky premenujte a súbor znova uložte ako CSV.

Súbor CSV nehovorí, či 03/04 znamená 3. apríl alebo 4. marec. Manager to odvodí zo všetkých dátumov v súbore. Súbor, ktorý pokrýva len prvých dvanásť dní mesiaca, mu nedáva nič, čoho by sa mohol chytiť, preto po importe takéhoto súboru dátumy skontrolujte. CSV použite, len ak vaša banka neponúka žiadny z ostatných formátov.

## 2. Importujte

1. Otvorte kartu `Bank and Cash Accounts`.
2. Kliknite na `Import bank statement`.
3. Vyberte bankový účet a súbor. Kliknite na `Next`.
4. Manager zobrazí súhrn: zostatok pred importom a po ňom, koľko transakcií sa importuje a koľko ich rozpoznal ako už importované.
5. Kliknite na `Import`.

Začať môžete aj priamo z účtu: kliknite na jeho `Cleared balance` a potom na `Import bank statement`. Účet je vtedy už vybraný.

Z prijatých peňazí vznikne príjem. Zo zaplatených peňazí vznikne platba. Každá transakcia sa vytvorí bez účtu, je teda **nekategorizovaná**.

Každá nesie dátum, popis a referenciu z výpisu a je zúčtovaná k svojmu vlastnému dátumu. Kto platil alebo komu sa platilo, zostáva prázdne, lebo z výpisu nevyplýva, či ide o meno zákazníka, dodávateľa, alebo ani jedného z nich. Pole `Paid by` alebo `Payee` nastavte bankovým pravidlom alebo úpravou transakcie.

### Prekrývajúce sa výpisy sú bezpečné

Ak má riadok v súbore rovnaký dátum a sumu ako zúčtovaná transakcia, ktorá na danom bankovom účte už je, Manager ho považuje za už importovaný a preskočí ho. Môžete si teda každý týždeň stiahnuť „posledných 30 dní“ bez toho, aby vznikli duplicity.

Ten istý test môže zriedkavo preskočiť aj riadok, ktorý duplicitou nie je. Ak boli v ten istý deň zúčtované dve rôzne transakcie na rovnakú sumu a jednu z nich ste už predtým zadali ručne, Manager nevie rozlíšiť, ktorej z tých dvoch riadky v súbore zodpovedajú. Skôr než kliknete na `Import`, skontrolujte počet transakcií rozpoznaných ako už importované a po importe porovnajte `Cleared balance` s výpisom.

### Dátum uzamknutia

Riadky s dátumom zhodným s [dátumom uzamknutia](/accountants/lock-date/) alebo skorším sa preskočia.

## 3. Kategorizujte

Po importe ukazuje karta `Bank and Cash Accounts` počty v stĺpcoch `Uncategorized Receipts` a `Uncategorized Payments`. Kým ich nevybavíte, ich sumy sú na účte `Suspense`.

Kliknite na počet. Manager vypíše nekategorizované transakcie daného účtu.

Pri každom riadku sú tri možnosti:

| Situácia | Čo urobiť |
|---|---|
| Zodpovedá mu bankové pravidlo | Manager zobrazí účet, ktorý pravidlo navrhuje. Zaškrtnite riadok |
| Nezodpovedá mu žiadne pravidlo a takáto transakcia sa bude opakovať | Vytvorte z riadka pravidlo. Popis riadka sa doň vyplní za vás. Pozrite [Bankové pravidlá](/banking/bank-rules/) |
| Jednorazová transakcia | Otvorte transakciu cez `Edit` a vyberte účet |

Keď ste zaškrtli riadky, ktorých návrhy sú správne, kliknite na `Batch Update`. Manager použije navrhnuté účty na všetky naraz.

To isté zopakujte pri platbách.

## 4. Vybavte osobitné riadky

Niektoré riadky nie sú jednoduchými výnosmi ani nákladmi.

| Riadok na výpise | Ako ho kategorizovať |
|---|---|
| Zákazník uhrádza faktúru | `Accounts receivable` → zákazník. Faktúru nechajte na automatické priradenie alebo ju vyberte |
| Uhrádzate faktúru dodávateľa | `Accounts payable` → dodávateľ |
| Prevod na iný váš účet alebo z neho | `Inter Account Transfers`. Pozrite [Prevody medzi účtami](/banking/transfers/) |
| Vyplatené mzdy | `Employee clearing account` → zamestnanec |
| Osobné výbery alebo vklady vlastníka | `Capital Accounts` → vlastník |
| Jeden vklad pokrývajúci viac faktúr | Upravte príjem a pridajte riadok za každú faktúru |

::: warning Nezaznamenajte to dvakrát
Ak ste príjem za platbu zákazníka už zadali ručne a tá istá platba potom príde v importe s iným dátumom, budete ju mať dvakrát. Pri danom účte platby buď zadávajte ručne, alebo sa spoliehajte na importy. Ak robíte oboje, dbajte na to, aby dátum zúčtovania a suma ručne zadanej platby zodpovedali výpisu, aby Manager rozpoznal riadok ako už importovaný.
:::

::: tip Import šetrí písanie, nie kontrolu
Prejdite si, čo sa importovalo a ako sa to kategorizovalo. Pravidlo môže zachytiť transakciu, na ktorú ste pri jeho písaní nemysleli.
:::

## 5. Skontrolujte zostatok

Po kategorizácii porovnajte `Cleared balance` účtu so záverečným zostatkom na bankovom výpise. Mali by sa rovnať. Potom to formálne zaznamenajte [odsúhlasením bankového účtu](/banking/reconciliation/).

## Vrátenie importu späť

Ak ste importovali nesprávny súbor alebo do nesprávneho účtu, otvorte `History` vpravo hore vo firme a import tam vráťte späť. Alebo transakcie, ktoré import vytvoril, odstráňte funkciou `Batch Delete` na kartách `Receipts` a `Payments`.
