---
title: "Zorientujte se v programu"
description: "Části obrazovky a tlačítka, která fungují na každé kartě stejně."
sourceHash: "026399421cb0"
---
Manager vypadá na každé obrazovce stejně. Jakmile víte, jak funguje jedna karta, znáte je všechny.

## Obrazovka Podniky

Toto je první obrazovka. Je na ní seznam vašich firem. Kliknutím na název firmu otevřete.

Nahoře jsou:

| Položka | K čemu slouží |
|---|---|
| `Businesses` | Zpět na seznam firem |
| `Users` | Lidé, kteří se mohou přihlásit (serverová a cloudová edice) |
| `Extensions` | Doplňky včetně daňových nastavení pro jednotlivé země |
| `Support` | Kde získat pomoc |

V horní liště je také přepínač jazyka a přepínač tmavého režimu. V serverové a cloudové edici zobrazuje vaše jméno a tlačítko `Logout`.

## Uvnitř firmy

| Část obrazovky | Co obsahuje |
|---|---|
| Vlevo nahoře | Název firmy s tlačítkem `Rename` |
| Vpravo nahoře | `Backup`, `History`, `Emails` a také `Attachments`, jakmile nějaké máte |
| Levá strana | Karty. Číslo vedle karty říká, kolik záznamů obsahuje |
| Pod kartami | `Customize`, kterým se karty zapínají a vypínají |
| Pravá strana | Karta, ve které právě pracujete |
| Dolní okraj každé obrazovky | Verze Manageru, kterou používáte, šedým písmem |

Na řádku nad kartou, ve které pracujete, jsou dvě malé ikony:

| Ikona | Co dělá |
|---|---|
| Tři čárky | Zmenší karty vlevo na ikony, aby na malé obrazovce zbylo více místa. Když na ikonu najedete myší, uvidíte název karty. Dalším kliknutím na čárky názvy vrátíte |
| Maska | Rozmaže částky na kartě `Summary` a v seznamech pro případ, že vám někdo vidí na obrazovku: zákazník u pultu, návštěva u vašeho stolu. Pruh s upozorněním hlásí `Obscure mode is on. Financial figures are concealed.` Když na částku najedete myší, přečtete si jen ji. Formuláře, náhledy a sestavy se nerozmazávají |

Obě volby si pamatuje váš prohlížeč, neukládají se do firmy.

## Karta je seznam

Klikněte na některou kartu, například `Customers`, a zobrazí se seznam. Každý seznam funguje stejně.

| Ovládací prvek | Kde | Co dělá |
|---|---|---|
| `New Customer`, `New Receipt`, … | Vpravo nahoře, modře | Otevře prázdný formulář pro přidání záznamu |
| `Search` | Vpravo nahoře | Skryje řádky, které neobsahují to, co napíšete |
| `Edit` | Na začátku každého řádku | Otevře formulář pro změnu záznamu |
| `View` | Na začátku každého řádku | Zobrazí hotový doklad připravený k tisku nebo odeslání e-mailem |
| Záhlaví sloupců | Nahoře v seznamu | Kliknutím seznam seřadíte |
| Modré částky | Uvnitř seznamu | Kliknutím zjistíte, z čeho se skládají |
| `Edit columns` | Vpravo dole | Zvolíte, které sloupce seznam zobrazuje a v jakém pořadí |
| `Form Defaults` | Vpravo dole | Nastavíte hodnoty, se kterými mají nové záznamy začínat |
| `Batch Operations` | Vpravo dole | Vytvoříte, změníte nebo smažete mnoho záznamů najednou |
| `Copy to clipboard` | Vpravo dole | Zkopírujete seznam, abyste ho mohli vložit do tabulkového procesoru |

Poslední čtyři popisuje návod [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

## Formulář vytváří nebo mění záznam

Formuláře mají pole odshora dolů a tlačítka dole.

| Tlačítko | Co dělá |
|---|---|
| `Create` | Uloží nový záznam |
| `Create & add another` | Uloží ho a otevře prázdný formulář pro další |
| `Update` | Uloží změny existujícího záznamu |
| `Delete` | Odstraní záznam. Manager se nejprve zeptá `Are you sure?` |

Co je dobré vědět o formulářích:

- **Zaškrtávací políčka odkrývají další pole.** Mnoho volitelných funkcí má podobu zaškrtávacího políčka. Zaškrtněte ho a objeví se pole pro danou funkci. Pokud nemůžete najít pole popsané v návodu, hledejte zaškrtávací políčko s tímto názvem.
- **Pole se objevují, jen když je lze použít.** Pole `Tax Code` se zobrazí až poté, co vytvoříte daňový kód. Pole `Currency` se zobrazí až poté, co přidáte cizí měnu. Pole `Division` se zobrazí až poté, co vytvoříte divizi.
- **Řádky.** Doklady, jako jsou faktury, mají řádky. Další přidáte kliknutím na `Add line`.
- **Nelze smazat něco, co se používá.** Pokud se pokusíte smazat zákazníka, který má faktury, Manager to odmítne a faktury vypíše.

## Náhled ukazuje hotový doklad

Kliknutím na `View` na řádku uvidíte doklad tak, jak ho uvidí váš zákazník. Tlačítka nahoře:

| Tlačítko | Co dělá |
|---|---|
| `Edit` | Zpět do formuláře |
| `Clone` | Založí nový doklad stejného druhu se stejným obsahem |
| `Copy to` | Založí z tohoto dokladu doklad jiného druhu. Například z prodejní nabídky se stane prodejní objednávka a potom prodejní faktura |
| `Print` | Vytiskne ho |
| `PDF` | Stáhne ho jako soubor PDF |
| `Email` | Odešle ho e-mailem jako PDF. Zobrazuje se po nastavení [e-mailu](/customize/email/) |

Manager udržuje doklad tak jednoduchý, jako je to, co jste zadali. Sloupec, který žádný řádek nepoužívá, se vynechá: faktura, jejíž řádky nemají vyplněné pole `Qty`, se vytiskne bez sloupců s množstvím a jednotkovou cenou.

Ke každému záznamu můžete na obrazovce jeho náhledu přiložit soubory, například sken faktury od dodavatele. Malé tlačítko `History` dole v náhledu vypíše všechny změny, které byly v záznamu provedeny. Viz [Historie](/admin/history-and-updates/).

## Modrá čísla jsou odkazy

Téměř na každý součet v Manageru lze kliknout. Na kartě `Summary` klikněte na zůstatek a uvidíte transakce, které ho tvoří. Na kartě `Customers` klikněte u zákazníka na částku ve sloupci `Accounts receivable` a uvidíte jeho faktury a úhrady. Tomu se říká rozkliknutí do detailu a je to nejrychlejší způsob, jak odpovědět na otázku „odkud se toto číslo vzalo?“.

## Nastavení

Karta `Settings` je sada dlaždic v abecedním pořadí. Ty, které už používáte, jsou nahoře. Ty, které jste ještě nepoužili, jsou ztlumené a leží pod čarou. Některé dlaždice se objeví až poté, co zapnete kartu, ke které patří: například `Inventory Kits` vyžaduje kartu `Inventory Items`. Celý seznam je na stránce [Všechna nastavení](/reference/settings/).

## Kde získat pomoc

- Prohledejte tyto návody pomocí pole v horní části této stránky.
- Zeptejte se na [fóru](https://forum.manager.io).
