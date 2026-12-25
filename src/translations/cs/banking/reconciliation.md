---
title: "Odsouhlasení bankovního účtu"
description: "Prokažte, že vaše záznamy souhlasí s bankovním výpisem, a najděte rozdíl, když nesouhlasí."
sourceHash: "27eb22e19144"
---
Odsouhlasení znamená kontrolu, zda zůstatek v Manageru souhlasí se zůstatkem na vašem bankovním výpisu ke stejnému datu. Odhalí chybějící transakce, duplicity, chybné částky a transakce na nesprávném účtu. Provádějte ho u každého účtu pokaždé, když přijde výpis.

## Princip

Vaše účetnictví a záznamy banky popisují tentýž účet s jediným rozdílem: **načasováním**. Vy platbu zaznamenáte v den, kdy ji zadáte. Banka ji zaznamená v den, kdy ji zpracuje.

Manager to řeší datem vyřízení u každé transakce (viz [Bankovní a hotovostní účty](/banking/bank-accounts/)):

- **Vyřízený zůstatek k určitému datu** = všechno, co banka do toho data zpracovala. Toto číslo se musí rovnat výpisu.
- **Čekající** transakce jsou ve vašem účetnictví, ale na výpisu ještě ne.

Procvičte si to na příkladu níže. Na začátku je v účetnictví jedna chyba. Až ji opravíte, vyzkoušejte tlačítkem „+ Přidat“ nahoře chybně zadanou částku a potom šek, který banka ještě nezpracovala.

<div data-widget="reconciliation"></div>

## Odsouhlasení účtu

Zapněte kartu `Bank Reconciliations` pomocí tlačítka `Customize`. Tak Manager na obrazovce odsouhlasení bankovního účtu nazývá.

1. Otevřete kartu `Bank Reconciliations` a klikněte na `New Bank Reconciliation`.
2. Zadejte:
   - `Date`: konečné datum bankovního výpisu.
   - `Bank account`: účet.
   - `Statement balance`: konečný zůstatek vytištěný na výpisu.
3. Klikněte na `Create`.

Manager porovná zůstatek na výpisu se součtem všech transakcí na účtu, které byly vyřízeny k tomuto datu nebo dříve.

| `Status` | Význam |
|---|---|
| `Reconciled` | Obě čísla souhlasí. Máte hotovo |
| `Not reconciled` | Liší se. Sloupec `Discrepancy` ukazuje o kolik |

Jednotlivé řádky se neodškrtávají. Pokud součty k datu výpisu souhlasí, je účet odsouhlasen.

Kliknutím na `View` u odsouhlasení zobrazíte výpočet, který si můžete vytisknout a založit:

| Řádek | Význam |
|---|---|
| `Closing balance as per bank statement` | Částka, kterou jste zadali |
| `Pending deposit`, `Pending withdrawal` | Jeden řádek za každou transakci, která k tomuto datu byla ve vašem účetnictví, ale banka ji ještě nezpracovala |
| `Adjusted closing balance as per bank statement` | Zůstatek na výpisu po zohlednění těchto čekajících položek |
| `Closing balance as per balance sheet` | Zůstatek účtu ve vašem účetnictví k tomuto datu |
| `Discrepancy` | Rozdíl mezi posledními dvěma. Po odsouhlasení nula |

## Hledání rozdílu

Klikněte na částku ve sloupci `Discrepancy`. Manager vás kontrolou provede:

1. Ukáže konečný zůstatek, který jste zadali, a také zůstatek z předchozího odsouhlasení, pokud nějaké existuje. Ověřte, že jste je zadali správně.
2. Vypíše transakce, které stále čekají. Zkontrolujte, zda některá z nich ve skutečnosti nedorazila do banky už do data výpisu. Pokud ano, klikněte na `Edit` a zadejte datum vyřízení.
3. Vypíše transakce vyřízené od předchozího odsouhlasení, s tlačítky `New Receipt` a `New Payment` pro řádky, které chybějí. Čistý pohyb těchto transakcí se musí rovnat rozdílu mezi oběma konečnými zůstatky.

Porovnejte seznam s výpisem.

| Co zjistíte | Náprava |
|---|---|
| Řádek na výpisu, který není v Manageru | Zadejte chybějící příjem nebo platbu. Obvykle jde o bankovní poplatky a úroky |
| Transakce v Manageru, která není na výpisu | Pokud do banky ještě nedorazila, upravte ji a v poli `Cleared` nastavte `On a later date` bez data, aby byla čekající. Pokud vůbec nemá existovat, smažte ji |
| Tatáž transakce dvakrát | Jednu smažte |
| Jiná částka | Opravte částku v Manageru |
| Správná částka, nesprávný účet | Upravte transakci a vyberte správný bankovní účet |
| Datum vyřízení po datu výpisu nebo před ním, ačkoli výpis říká něco jiného | Opravte datum vyřízení |

Užitečné triky:

- **Rozdíl se rovná částce jedné transakce:** tato transakce chybí nebo je tam dvakrát.
- **Rozdíl je dvojnásobkem částky některé transakce:** příjem byl zadán jako platba nebo naopak.
- **Rozdíl je dělitelný 9:** byly prohozeny dvě číslice, například místo 540 bylo zadáno 450.
- **Seznam je dlouhý:** Manager nabídne, že převezme konečný zůstatek k datu uprostřed období. Vyčtěte zůstatek toho dne z výpisu a zadejte ho. Polovina, která souhlasí, je teď odsouhlasená a vy kontrolujete jen tu druhou. Opakujte to a brzy budete místo měsíce procházet jen několik dní.
- **Rozdíl existuje už od některého dřívějšího výpisu:** odsouhlaste nejprve dřívější datum. Postupujte dopředu od posledního data, ke kterému účet souhlasil.

Jakmile příčinu odstraníte, stav se sám změní na `Reconciled`. Odsouhlasení není třeba upravovat.

## Šeky a vklady na cestě

Šek vystavený 28. června, který banka zpracuje 3. července, je správně na obou místech:

- Ve vašem účetnictví peníze odešly 28. června. Červnový výkaz zisku a ztráty i rozvaha k 30. červnu ho zahrnují.
- Na výpisu k 30. červnu se neobjeví. Jeho datum vyřízení je 3. července, takže odsouhlasení k 30. červnu ho vynechá.

Proto musí mít účet zaškrtnuto `Can have pending transactions`: každá transakce tak dostane datum vyřízení oddělené od svého vlastního data.

## Jak často

Nejméně jednou měsíčně, u každého bankovního účtu a každé kreditní karty. Pokud výpisy importujete každý týden, zabere porovnání hodnoty `Cleared balance` se zůstatkem v bance pokaždé jen pár vteřin.

## Po odsouhlasení

Karta `Bank and Cash Accounts` ukazuje datum ve sloupci `Last Bank Reconciliation`. Když je celé období odsouhlasené a zkontrolované, zvažte nastavení [data uzamčení](/accountants/lock-date/).
