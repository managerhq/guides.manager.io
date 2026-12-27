---
title: "Manager pro účetní"
description: "Čím se Manager liší, pokud už podvojné účetnictví znáte, a proč je tak navržen. Hlavní kniha, kontrolní účty, konec roku a další."
sourceHash: "aa8c8382c328"
---
Pokud jste už pracovali s jinými účetními programy, bude vám většina Manageru povědomá. Několik věcí funguje jinak a každá má svůj důvod. Tato stránka vysvětluje, které to jsou a co vám přinášejí, otevřeně říká, kde tento návrh nechává práci na vás, a odkazuje na podrobnosti.

## Hlavní kniha se odvozuje, neukládá se

Manager ukládá doklady: příjmy, platby, faktury, výplatní pásky, účetní zápisy. Zápisy v hlavní knize neukládá. Hlavní kniha se z dokladů sestaví pokaždé, když je potřeba nějaký údaj, takže se hlavní kniha a doklady nemohou nikdy rozcházet.

Co vám to přináší:

- **Uložený doklad je v hlavní knize.** Neexistuje žádný krok zaúčtování, žádné dávky ani nezaúčtovaný stav, který byste museli hlídat.
- **Chybu opravíte tam, kde vznikla.** Opravte starou fakturu, účet přiřazený skladové položce, kontrolní účet zákazníka nebo sazbu daňového kódu a každá dotčená transakce je správně k původnímu datu. Nevznikají žádná storna a opakované zápisy, které byste později museli vysvětlovat.
- **Auditní stopa je úplná i bez stornovacích zápisů.** Obrazovka `History` zaznamenává každé vytvoření, úpravu a smazání včetně hodnot před změnou a po ní.
- **O tom, kdy je období konečné, rozhodujete vy.** Jakmile za období odevzdáte výkazy, nastavte [datum uzamčení](/accountants/lock-date/) a nic k tomuto datu ani před ním se už nemůže změnit.

## Konec roku nevyžaduje uzávěrkový zápis

Výsledkové účty se nikdy nepřevádějí do vlastního kapitálu, protože to není potřeba. Každá částka zaúčtovaná na výsledkový účet se v tomtéž okamžiku započítá do řádku `Retained earnings` v rozvaze. Rozvaha k libovolnému datu proto ukazuje nerozdělený zisk včetně výsledku hospodaření do tohoto data a je vždy vyrovnaná.

Výkaz zisku a ztráty sečte výnosové a nákladové účty mezi libovolnými dvěma daty, takže nový rok začíná od nuly, protože zvolíte nová data. Nespouští se žádná uzávěrka a není co znovu otevírat, když je potřeba opravit údaj z minulého roku. Stejně lze vykázat jakékoli období: účetní rok, kalendářní rok nebo posledních dvanáct měsíců. Viz [Konec roku](/accountants/year-end/).

## Analytická evidence má kontrolní účty automaticky

Zákazníci, dodavatelé, bankovní účty, zaměstnanci, skladové položky, dlouhodobý majetek, investice, kapitálové účty a speciální účty tvoří analytickou evidenci. Každá z nich se sčítá do kontrolního účtu, který Manager vytvoří při přidání prvního záznamu: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` a tak dále.

- Na kontrolní účet nelze účtovat bez uvedení analytického účtu. Řádek s účtem `Accounts receivable` se zeptá na zákazníka. Pokud analytický účet chybí, částka se zaúčtuje na účet `Suspense`.
- Analytická evidence vždy souhlasí se svým kontrolním účtem, protože jde o tatáž data.
- Můžete vytvořit další kontrolní účty a přiřadit k nim jednotlivé zákazníky, bankovní účty nebo majetek, například abyste kreditní kartu vykázali jako závazek. Viz [Kontrolní účty](/accountants/control-accounts/).

## Rozvrh účtů si navrhujete sami

Rozvrh účtů nemá téměř žádnou pevnou strukturu. Uspořádání výkazu zisku a ztráty si sestavíte sami pomocí skupin, vnořených skupin a mezisoučtů, takže vícestupňový výkaz s hrubým ziskem, provozním ziskem a jakýmkoli dalším mezisoučtem, který vykazujete, je jen otázkou uspořádání. Neexistuje žádné pole „typ“ účtu: povaha účtu vyplývá z toho, kam ho umístíte, na rozvahové straně pod `Assets`, `Liabilities` nebo `Equity`, nebo na výsledkové straně do výnosové či nákladové skupiny. Typ účtu a jeho místo ve výkazech se proto nemohou rozcházet.

Ze stejného důvodu neexistuje žádný vzorový rozvrh účtů. Nová firma začíná jen s několika účty a kontrolní účty přibývají s tím, jak se používají jednotlivé funkce, takže rozvrh obsahuje to, co firma potřebuje, a ne výchozí seznam, který je třeba proškrtat. Cenou je, že první nastavení je práce, kterou děláte ručně. Viz [Rozvrh účtů](/accountants/chart-of-accounts/).

Čísla účtů jsou nepovinná.

## Neúplné zápisy se uloží a označí, neodmítají se

Manager neúplný doklad uloží a označí, místo aby ho odmítl uložit. Řádek bez účtu, nevyrovnaný účetní zápis nebo nezařazený bankovní import zaúčtuje nevysvětlenou částku na účet `Suspense`. O práci nikdy nepřijdete jen proto, že chybí jeden údaj, účetnictví je stále vyrovnané a vše, co vyžaduje pozornost, je na jednom místě. Účet `Suspense` se na kartě `Summary` objeví jen tehdy, když má zůstatek, takže v účetnictví, které je v pořádku, vidět není. Viz [Dočasný účet](/accountants/suspense/).

## Účetnictví na akruální bázi, hotovostní metoda na vyžádání

Účetnictví se vždy vede na akruální bázi. Hotovostní metoda je volba při sestavování výkazů (`Accounting method`) u finančních výkazů a daňových sestav. Počítá se průběžně tak, že se každá faktura zohlední v poměru k uhrazené částce. Jedno účetnictví tak poskytuje oba pohledy. Viz [Zisk nejsou peníze](/concepts/profit-vs-cash/).

## Úhrady se přiřazují automaticky, pokud neurčíte jinak

Příjem zaúčtovaný na účet `Accounts receivable` u zákazníka bez vybrané faktury se započte na faktury tohoto zákazníka počínaje tou s nejstarším datem splatnosti. Totéž platí pro dodavatele. Chcete-li to změnit, vyberte na řádku fakturu. Viz [Přijímání plateb](/sales/getting-paid/).

## Cizí měna se přeceňuje v sestavách, nikdy zápisem

Zůstatky v cizí měně (bankovní účty, zákazníci, dodavatelé, zaměstnanci, speciální účty) se při každém spuštění sestavy přepočtou posledním měnovým kurzem platným k datu sestavy nebo před ním. Rozdíl jde na účet `Foreign exchange gains (losses)`. Rozvaha k libovolnému datu je proto již přeceněná: na konci měsíce není třeba účtovat žádný přeceňovací zápis a další měsíc žádný stornovat.

Výkaz zisku a ztráty ukazuje kurzové rozdíly jednou částkou, realizované a nerealizované dohromady. Celková částka se spočítá rychle. Rozdělení ne, protože vyžaduje projít každou transakci v cizí měně za dané období, a proto se počítá jen tehdy, když si o ně řeknete, v samostatné sestavě. Finanční výkazy díky tomu zůstávají rychlé a rozdělení zůstává rozborem celkové částky, nikoli zápisem ve vašem účetnictví. Viz [Kurzové zisky a ztráty](/currencies/gains-and-losses/).

## Zásoby: průběžná evidence a náklady se mění, jen když o tom rozhodnete

Zásoby se evidují průběžně. Nákupy se účtují na stranu Má dáti účtu `Inventory on hand`. Prodeje účtují náklady na prodané zboží k datu faktury podle jednotkových nákladů platných k tomuto datu. Jednotkové náklady se aktualizují, když spustíte funkci `Inventory Cost Correction`, která z historie transakcí vypočítá klouzavý vážený průměr a ještě před uložením čehokoli vám ukáže, co navrhuje změnit.

Je to záměrný krok. Kdyby se náklady přepočítávaly automaticky, zpětně datovaný nákup by nenápadně změnil náklady na prodané zboží v pozdějších měsících, možná i v obdobích, za která jste už odevzdali výkazy. Mnoho systémů se tomu vyhýbá tak, že po zpětně datovaném zápisu náklady nikdy nepřepočítá, takže skutečnou chybu nemáte jak napravit. Manager vám dovolí opravovat zpětně, ale jen tehdy, když se pro to rozhodnete, a poté, co jste změny viděli. Protože jednotkové náklady jsou uložené hodnoty, vaše účetnictví se také nezmění jen proto, že nová verze Manageru počítá náklady jinak.

Co se od vás žádá: spouštějte ji pravidelně a před sestavením výkazů. Dokud to neuděláte, prodeje položky bez jednotkových nákladů zaúčtují nulové náklady. Viz [Oceňování zásob](/inventory/costing/).

Množství se sledují ve dvou rozměrech, podle vlastnictví a podle fyzického umístění, takže je vidět zboží, které bylo vyfakturováno, ale ještě nedodáno, i zboží, které bylo dodáno, ale ještě nevyfakturováno.

Vlastnictví se řídí fakturou, ne pohybem zboží. Prodejní faktura zaúčtuje prodej a náklady na prodané zboží. Dodací list nezaúčtuje nic. Zboží, které jste dodali, ale nevyfakturovali, proto zůstává na účtu `Inventory on hand` a žádný výnos se za ně zatím nezaznamená. Na straně nákupů zboží, které jste přijali, ale nedostali jste na ně fakturu, na účtu `Inventory on hand` není a žádný závazek se nezaznamená.

Je to záměrné zjednodušení. O každém zaúčtování rozhoduje jeden doklad, takže dodací list nebo příjemku lze zadat, změnit nebo vynechat, aniž se pohne zůstatek některého účtu, a firma, která je nikdy nepoužívá, má přesto správné účetnictví.

Co to vyžaduje od vás: pokud má být prodej uznán ve chvíli, kdy zboží odchází, dejte faktuře datum tohoto dne. `Qty to invoice` a `Qty awaiting invoice` ukazují, co se pohnulo bez faktury, takže to můžete před sestavením výkazů zkontrolovat. Viz [Množství, která Manager sleduje](/inventory/quantities/).

## Odpisy se zadávají, neplánují se

Manager nevede pro jednotlivý majetek odpisový plán a odpisy sám neúčtuje. Odpisy za každé období zadáváte vy, takže se do účetnictví nedostane nic, co jste neviděli. Pracovní sestava vypočítá částky metodou zmenšujícího se základu a může zápis vytvořit za vás; u jakékoli jiné metody částku spočítáte a zadáte sami. Při velkém počtu majetku je to více práce než plánovaný výpočet odpisů. Viz [Dlouhodobý majetek a odpisy](/assets/fixed-assets/).

## Počáteční zůstatky nemají datum

Počáteční zůstatky se zadávají v nabídce `Settings` → `Starting Balances`. Leží před všemi datovanými transakcemi a každý z nich má protizápis na účtu `Retained earnings`, takže není potřeba žádný otevírací zápis, který by se musel vyrovnávat, a můžete je zadávat po jednotlivých oddílech, v libovolném pořadí. Pohledávky a závazky se zadávají jako jednotlivé neuhrazené faktury. Viz [Počáteční zůstatky](/accountants/starting-balances/).

## Spolupráce s klienty

- Klient s desktopovou edicí vám může poslat soubor se zálohou. Naimportujete ho, pracujete a pošlete zálohu zpět. Data by měl v jednu chvíli zadávat jen jeden z vás.
- V serverové nebo cloudové edici vás klient přidá jako uživatele. Viz [Uživatelé a oprávnění](/admin/users-and-permissions/).
- Hromadné změny se provádějí zkopírováním seznamu do tabulkového procesoru, úpravou a vložením zpět. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

## Rychlý přehled

| Chcete | Přejděte na |
|---|---|
| Zobrazit obratovou předvahu | `Reports` → `Trial Balance` |
| Zobrazit hlavní knihu jednoho účtu | Klikněte na jeho zůstatek na kartě `Summary`, nebo `Reports` → `General Ledger Transactions` |
| Zaúčtovat opravu | `Journal Entries` |
| Zjistit, co který doklad účtuje | [Co která transakce účtuje](/reference/postings/) |
| Uzamknout období | `Settings` → `Lock Date` |
| Zjistit, kdo co změnil | `History`, vpravo nahoře uvnitř firmy |
