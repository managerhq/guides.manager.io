---
title: "Zálohování a obnova"
description: "Vytvořte si kopii firmy, kterou můžete obnovit po chybě, po poruše počítače nebo po krádeži. Jak často zálohovat, kde zálohy uchovávat a jak z nich data dostat zpět."
sourceHash: "2274e2bbb696"
---
Záloha je kopie jedné firmy v jediném souboru. Díky ní dostanete své účetnictví zpět po selhání disku, po krádeži notebooku nebo po chybě, kterou nejde vrátit. Bez ní můžete přijít o všechno.

V desktopové a serverové edici **odpovídáte za zálohy vy**. Nic je za vás nevytváří.

## Vytvoření zálohy

1. Otevřete firmu.
2. Klikněte vpravo nahoře na `Backup`.
3. Zvolte možnosti:

| Možnost | Co dělá |
|---|---|
| `Timestamp` | Přidá do názvu souboru dnešní datum, například `Northwind (2026-03-31).manager`. Zaškrtněte ji, aby se zálohy navzájem nepřepisovaly |
| `Attachments` | Zahrne soubory, které jste připojili k záznamům. Záloha je pak soubor `.tar`, který obsahuje firmu i její přílohy |

4. Uložte soubor.

Záloha obsahuje jednu firmu. Vedete-li několik firem, zálohujte každou z nich.

::: warning Přílohy se zálohují zvlášť
Soubor `.manager` obsahuje všechna vaše účetní data: transakce, nastavení, historii i protokol odeslaných e-mailů. **Neobsahuje** připojené soubory, například naskenované faktury od dodavatelů. Používáte-li přílohy, zaškrtněte `Attachments`, jinak v záloze nebudou.
:::

## Kde zálohy uchovávat

Záloha na stejném disku jako originál vás ochrání před chybami, ale ne před ztrátou počítače. Kopie mějte i někde jinde:

- na externím disku, který potom odpojíte,
- v cloudovém úložišti,
- na jiném počítači.

Uchovávejte jich víc. Pokud se něco pokazilo před třemi týdny a všimli jste si toho až dnes, má včerejší záloha stejnou vadu.

## Jak často

Měřítko je jednoduché: zálohujte tak často, abyste byli ochotni a schopni zadat znovu všechno, co jste zaznamenali od poslední zálohy.

| Činnost | Zálohujte |
|---|---|
| Každodenní používání | Každý den, kdy zadáváte data, nebo aspoň jednou týdně |
| Před dávkovou operací nebo importem z banky | Pokaždé |
| Před aktualizací Manageru | Pokaždé |
| Po dokončení měsíce nebo roku | Tuto zálohu si ponechte natrvalo |

Jednoduchý postup: zaškrtněte `Timestamp` a na konci každého pracovního dne zálohujte do složky, kterou synchronizuje vaše cloudové úložiště.

## Obnova ze zálohy

Obnovit zálohu znamená importovat ji jako firmu.

1. Přejděte na obrazovku `Businesses`.
2. Klikněte na `Add Business` → `Import Business`.
3. Vyberte soubor se zálohou: soubor `.manager`, nebo soubor `.tar`, pokud obsahuje přílohy.
4. Klikněte na `Import Business`.

Import **nikdy nepřepíše** existující firmu. Pokud už firma se stejným názvem existuje, přidá se importovaná firma s číslem za názvem, například „Northwind(1)“. Zkontrolujte, že je to ta, kterou chcete, potom starou odstraňte a novou přejmenujte.

Importovaná firma dostane název podle souboru. Záloha vytvořená s volbou `Timestamp` proto dorazí s datem v názvu, například „Northwind (2026-03-31)“, takže poznáte, na kterou kopii se díváte. Chcete-li se data v názvu zbavit, přejmenujte soubor před importem, nebo potom použijte `Rename`. Názvu tištěného na vašich dokladech se to netýká: tím je `Business Name` v části `Settings` → `Business Details`.

Než se na importovanou firmu spolehnete, otevřete ji a podívejte se na `Summary`. Potom se ujistěte, že se používá jen jedna kopie. Dvě firmy s téměř stejným názvem svádějí k zápisům do té nesprávné.

Obnovu si jednou vyzkoušejte dřív, než ji budete potřebovat.

Zálohu vytvořenou novější verzí Manageru starší verze neotevře. Nejdřív Manager aktualizujte.

## Vrácení změn bez zálohy

Kvůli jediné chybě zálohu možná vůbec nepotřebujete:

- **Upravte nebo smažte** chybnou transakci. Sestavy se opraví samy.
- **Historie**, vpravo nahoře ve firmě, uvádí každou změnu včetně toho, kdo ji provedl a kdy, a ukazuje, jak záznam vypadal předtím. Viz [Historie, aktualizace a údržba](/admin/history-and-updates/).
- **Odstraněná firma** se nesmaže. Přesune se do koše, odkud ji můžete obnovit.

## Odstranění firmy

Na obrazovce `Businesses` klikněte na `Remove Business`, vyberte firmu a potvrďte. Firma se přesune do koše.

Odstraněné firmy zobrazíte kliknutím na ikonu koše. Odtud je můžete vrátit tlačítkem `Restore Business`. Trvale smazat lze firmu až tehdy, když je v koši déle než 30 dní.

## Cloudová edice

V cloudové edici za vás zálohy uchovává služba. Vlastní zálohu si přesto můžete stáhnout tlačítkem `Backup` a je rozumné to udělat na konci každého roku.

## Desktop: automatická kopie mimo počítač

Desktopová edice uchovává všechny firmy v jedné datové složce. Když tuto složku přesunete do složky, kterou synchronizuje cloudové úložiště, každá změna se automaticky zkopíruje mimo váš počítač: viz [Přesun firmy](/admin/moving-data/). Je to užitečný doplněk, ne náhrada datovaných záloh, protože synchronizuje se i chyba.
