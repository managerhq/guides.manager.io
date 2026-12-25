---
title: "Přesun firmy a místo, kde jsou vaše data"
navTitle: "Přesun firmy"
description: "Kam Manager ukládá vaše data, jak přesunout firmu na jiný počítač nebo do jiné edice a jak ji sdílet s účetním."
sourceHash: "5a6219c20207"
---
## Kde jsou vaše data

Každá firma je jeden soubor s příponou `.manager`, pojmenovaný podle firmy. Všechny edice používají stejný formát.

V desktopové a serverové edici jsou soubory v **datové složce**. Ve výchozím nastavení je to složka `Manager.io` ve vaší složce Dokumenty.

| V datové složce | Obsahuje |
|---|---|
| ``Businesses`` | Jeden soubor `.manager` pro každou firmu |
| ``Blobs``, ``Packs`` | Obsah příloh |
| ``Trash`` | Firmy, které jste odstranili |
| ``Users`` | Uživatelské účty (serverová edice) |

Obrazovka `Businesses` při každém otevření vypíše soubory `.manager`, které najde ve složce ``Businesses``. V samotném programu není z vašeho účetnictví uloženo nic.

Instalace ze starších verzí mohou mít data uložena ve složce aplikačních dat vašeho systému. Pokud tam Manager vaše firmy najde, používá tuto složku dál.

### Změna datové složky (desktop)

Použijte nabídku: `File` → `Change Data Folder...`. Vyberte složku a Manager restartujte. `File` → `Reset Data Folder` vrátí výchozí složku.

Změna složky vaše soubory nepřesune. Obsah staré složky zkopírujte do nové sami, při zavřeném Manageru.

Důvody ke změně: chcete mít data na jiném disku nebo ve složce, kterou synchronizuje cloudové úložiště.

::: warning Vždy jen na jednom počítači
Synchronizací datové složky získáte kopii na jiném místě. Manager se tím nestane víceuživatelským. Nikdy neotvírejte stejnou firmu na dvou počítačích současně: vzniknou kopie, které si odporují. Má-li pracovat několik lidí najednou, použijte serverovou nebo cloudovou edici.
:::

## Přesun firmy na jiný počítač

1. Na starém počítači: otevřete firmu, klikněte na `Backup`, zaškrtněte `Attachments`, pokud přílohy používáte, a soubor uložte.
2. Přeneste soubor na nový počítač.
3. Na novém počítači: nainstalujte Manager, potom zvolte `Add Business` → `Import Business` a vyberte soubor.

Funguje to mezi systémy Windows, macOS a Linux.

Manager na novém počítači musí být ve stejné nebo novější verzi. Pokud si nejste jisti, nainstalujte tam nejdřív nejnovější verzi.

## Přesun mezi edicemi

Stejnými dvěma kroky přesunete firmu mezi desktopovou, serverovou a cloudovou edicí kterýmkoli směrem:

1. `Backup` tam, kde firma je teď.
2. `Add Business` → `Import Business` tam, kde má být.

| Odkud → kam | Poznámky |
|---|---|
| Desktop → cloud nebo server | Potom přidejte uživatele pro svůj tým. Desktopovou kopii přestaňte používat nebo ji odstraňte, aby nikdo nezadával data na nesprávné místo |
| Cloud nebo server → desktop | Uživatelské účty nejsou součástí souboru firmy a desktopová edice přihlašování nemá |
| Server → cloud nebo jeden server → jiný | Uživatelské účty se nepřenášejí: vytvořte je znovu. Oprávnění nastavená pro jednotlivá uživatelská jména jsou uložena ve firmě, takže začnou znovu platit, jakmile firmu dostane přidělenou uživatel se stejným uživatelským jménem |

## Spolupráce s účetním

| Uspořádání | Jak |
|---|---|
| Oba používáte desktopovou edici | Pošlete zálohu. Účetní ji importuje, pracuje a pošle vám zálohu zpět a tu importujete vy. **Během té doby smí zadávat data jen jeden z vás**, protože obě kopie nelze sloučit |
| Používáte cloud nebo server | Přidejte účetního jako uživatele. Oba pracujete ve stejné firmě, chcete-li, i současně |
| Účetní se potřebuje jen podívat | Pošlete zálohu. Účetní ji importuje, zkontroluje a pošle vám seznam změn, které máte provést |

Účetního, který Manager zná, najdete v adresáři na [www.manager.io](https://www.manager.io/accountants/).

## Kopie firmy

Chcete-li vyzkoušet něco riskantního nebo založit novou firmu se stejným nastavením, jaké má některá stávající:

1. Vytvořte zálohu.
2. Importujte ji. Přidá se jako druhá firma s číslem za názvem.
3. Přejmenujte ji: otevřete ji a klikněte na `Rename` vedle názvu nahoře.

V části `Extensions` je také nástroj, který zkopíruje nastavení, bez transakcí, z jedné firmy do druhé.

## Přejmenování firmy

Otevřete ji a klikněte na `Rename` vedle jejího názvu. Přejmenuje se i soubor na disku.

Změní se tím jen název v seznamu `Businesses`. Název tištěný na fakturách a sestavách je `Business Name` v části `Settings` → `Business Details` a měníte ho tam. Ani jedna z těchto změn se nedotkne vašich účetních dat ani záloh, které jste vytvořili dříve.

## Soubor, který nejde otevřít

| Hlášení | Význam | Co dělat |
|---|---|---|
| Je vyžadována novější verze | Soubor naposledy uložil novější Manager, než je ten, který používáte | Aktualizujte Manager |
| Databáze je poškozená | Soubor je poškozený, obvykle kvůli problému s diskem nebo přerušené synchronizaci | Obnovte svou poslední zálohu. Hlášení také popisuje postup obnovy pro technicky zdatné uživatele |
