---
title: "Fakturovatelný čas a fakturovatelné náklady"
navTitle: "Fakturovatelný čas a náklady"
description: "Zaznamenávejte průběžně odpracované hodiny a náklady zaplacené za zákazníka a později je vyfakturujte jedním krokem."
sourceHash: "ae06c467bf8b"
---
Pokud účtujete podle hodin nebo platíte náklady za klienta a přeúčtováváte mu je, potřebujete místo, kde se tyto částky shromažďují, dokud je nevyfakturujete. Manager má takové místo pro obojí.

## Fakturovatelný čas

### Nastavení

Kartu `Billable Time` zapněte pomocí volby `Customize`. Pokud má zákazník obvyklou hodinovou sazbu, zadejte ji u zákazníka v části `Autofill` → `Billable Time` → `Hourly rate`.

### Záznam času

Otevřete kartu `Billable Time` a klikněte na `New Billable Time`.

| Pole | Co zadat |
|---|---|
| `Date` | Den, kdy byla práce provedena |
| `Customer` | Pro koho |
| `Description` | Co bylo uděláno. Z tohoto popisu se stane text na řádku faktury |
| `Hourly rate` | Vyplní se podle zákazníka |
| `Hours`, `Minutes` | Strávený čas |
| `Status` | Na začátku `Uninvoiced`. Neměňte ho: změní se sám při fakturaci |

Fakturovatelný čas je záznam práce, kterou budete účtovat. Není to docházkový systém: nemá časy začátku a konce a nepromítá se do výplatních pásek.

Chcete-li zaznamenat, kdo práci provedl nebo o jaký druh práce šlo, přidejte k fakturovatelnému času [vlastní pole](/customize/custom-fields/), například jméno pracovníka nebo seznam druhů služeb. Mohou se zobrazovat jako sloupce na kartě, kde podle nich lze hledat a řadit.

### Fakturace

1. Otevřete kartu `Customers`. Sloupec `Uninvoiced` ukazuje u každého zákazníka hodnotu dosud nevyfakturovaného času.
2. Klikněte na částku. Manager vypíše záznamy.
3. Zaškrtněte ty, které chcete fakturovat, a klikněte na `New Sales Invoice`.

Manager vytvoří fakturu s jedním řádkem pro každý záznam a změní stav těchto záznamů na `Invoiced`. Každý záznam teď ukazuje fakturu, na kterou se dostal.

Je to běžná faktura. Pomocí `Edit` můžete před odesláním přidat další řádky, změnit cenu nebo dát slevu. Začněte od seznamu `Uninvoiced` a ostatní řádky přidejte až potom: na faktuře není žádné tlačítko, kterým by se do ní čas načetl.

### Když účtujete méně, než jste zaznamenali

| Kdy | Co udělat |
|---|---|
| Před fakturací, čas nikdy nevyfakturujete | Upravte záznam a nastavte `Status` na `Written-off` |
| Před fakturací, vyfakturujete jen část | Upravte záznam a snižte čas nebo sazbu |
| Při fakturaci | Upravte novou fakturu a snižte cenu nebo na řádku zadejte údaj do pole `Discount` |
| Po fakturaci | [Dobropis](/sales/credit-notes/) s řádkem na účet `Billable time - invoiced` a s vybranou fakturou. Pokud zákazník prostě nemůže zaplatit, pohledávku místo toho odepište: viz [Účetní zápisy](/accountants/journal-entries/) |

### Stavy

| Stav | Význam |
|---|---|
| `Uninvoiced` | Zaznamenáno a čeká na fakturaci |
| `Invoiced` | Je na prodejní faktuře |
| `Written-off` | Nebude se fakturovat. Upravte záznam, nastavte stav a datum, kdy jste to vzdali |

### Co to udělá s vašimi účty

::: accountant
Fakturovatelný čas se uznává jako výnos ve chvíli, kdy je práce provedena, ne až při fakturaci.

Když se zaznamená záznam na 300:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Fakturovatelný čas (aktivum) | 300.00 | |
| Fakturovatelný čas - pohyb (výnos) | | 300.00 |

Při fakturaci se tento zápis k datu faktury stornuje a řádek faktury se zaúčtuje na stranu Dal účtu `Billable time - invoiced`:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Pohledávky | 300.00 | |
| Fakturovatelný čas - vyfakturovaný (výnos) | | 300.00 |
| Fakturovatelný čas - pohyb (výnos) | 300.00 | |
| Fakturovatelný čas (aktivum) | | 300.00 |

Čistý výnos za oba kroky je 300 a je uznán ve chvíli, kdy byla práce provedena. Účet `Billable time` v rozvaze představuje vaši dosud nevyfakturovanou rozpracovanou práci. Odpis stornuje první zápis k datu odpisu.

Pokud na faktuře změníte cenu, změní se jen řádek `Billable time - invoiced`. Storno je vždy na zaznamenaných 300. Vyfakturujete-li čas za 250, skončí výnos na 250: dříve uznaných 300, minus stornovaných 300, plus vyfakturovaných 250.
:::

Řečeno jednoduše: nevyfakturovaný čas se na kartě `Summary` ukazuje jako aktivum a už se počítá do výnosů.

`Reports` → `Billable Time Summary` ukáže součty podle zákazníků.

## Fakturovatelné náklady

Fakturovatelný náklad je výdaj, který platíte za zákazníka a který mu přeúčtujete: kurýr, správní poplatek, materiál na jeho zakázku.

### Nastavení

Přejděte do `Settings` → `Billable Expenses` a zaškrtněte `Enabled`. Manager přidá účet `Billable expenses`.

### Záznam nákladu

Když zaznamenáváte platbu, nákupní fakturu nebo nárok zaměstnance na výdaje za tento náklad, vyberte na řádku jako účet `Billable expenses` a potom vyberte údaj `Customer`.

V tuto chvíli to není váš náklad. Je veden v rozvaze jako částka, kterou máte dostat zpět.

Totéž můžete udělat na řádku účetního zápisu. [Vrubopis](/purchases/debit-notes/) od dodavatele k nákladu, který jste označili jako fakturovatelný, patří také na účet `Billable expenses` a ke stejnému zákazníkovi. Ukáže se jako záporná částka k přeúčtování.

::: note Daň z nákladu
- **Daň, kterou si můžete nárokovat zpět** (DPH nebo GST z vašich nákupů): použijte na řádku nákupu daňový kód jako obvykle. Daň jde na váš daňový účet a fakturovatelným se stane jen čistý náklad.
- **Daň, kterou si nárokovat zpět nemůžete**: nepoužijte žádný daňový kód a zadejte plnou cenu. Daň je součástí nákladu, který přeúčtováváte.
:::

### Fakturace

Náklad se objeví ve stejném sloupci `Uninvoiced` na kartě `Customers`, vedle fakturovatelného času. Klikněte na částku, zaškrtněte náklady a klikněte na `New Sales Invoice`.

::: accountant
Při fakturaci se řádek faktury zaúčtuje na stranu Dal účtu `Billable expenses - invoiced` (výnos) a původní náklad se převede z aktivního účtu `Billable expenses` na účet `Billable expenses - cost` (náklad). Výkaz zisku a ztráty pak ukazuje přeúčtování a jeho náklad na samostatných řádcích.
:::

Pokud seznam obsahuje zápornou částku z vrubopisu, zaškrtněte ji spolu s nákladem, ke kterému se vztahuje. Jinak zákazníkovi vyfakturujete plný náklad a dobropis od dodavatele si ponecháte.

### Přirážka a sleva

Řádek faktury začíná na výši nákladu. Pokud přidáváte marži nebo se rozhodnete část nákladu nést sami, změňte cenu na faktuře. Změní se jen částka, která jde na účet `Billable expenses - invoiced`. Částka převedená na účet `Billable expenses - cost` je vždy to, co jste zaplatili, takže rozdíl mezi oběma účty je váš zisk nebo ztráta z přeúčtování.

::: example
Zaplatili jste 350 za materiál pro zákazníka a fakturujete mu ho za 400. Účet `Billable expenses - invoiced` ukazuje 400, účet `Billable expenses - cost` ukazuje 350 a zisk je 50.
:::

### Náklad, který nedostanete zpět

| Kdy | Co udělat |
|---|---|
| Před fakturací | Upravte platbu nebo nákupní fakturu a změňte účet na řádku z `Billable expenses` na běžný nákladový účet. Stane se z něj váš vlastní náklad |
| Při fakturaci | Snižte cenu nebo na řádku faktury zadejte údaj do pole `Discount`. Stoprocentní slevou náklad zákazníkovi darujete |
| Po fakturaci | [Dobropis](/sales/credit-notes/) s řádkem na účet `Billable expenses - invoiced`. Tím se sníží částka, kterou zákazník dluží, a náklad zůstane, jak byl. Samotný účet `Billable expenses` na dobropisu vybrat nelze |

### Ruční zadání nákladu na fakturu

Bezpečnou cestou je seznam `Uninvoiced`. Pokud přeúčtování napíšete na fakturu sami, vyberte na řádku jako účet `Billable expenses - invoiced`. Potom Manageru sdělte, ke kterému nákladu patří:

- **Náklad už byl zaznamenán.** Upravte platbu nebo nákupní fakturu. Na řádku s účtem `Billable expenses` změňte pole `Invoice` z hodnoty `Uninvoiced` na danou prodejní fakturu.
- **Náklad přijde později.** Až ho budete zaznamenávat, vyberte `Billable expenses`, zákazníka a v poli `Invoice` danou prodejní fakturu.

::: warning
Pokud tento krok vynecháte, zůstane náklad na účtu `Billable expenses`, jako by ho ještě bylo třeba vyfakturovat. Vaše aktiva i váš zisk budou nadhodnoceny, dokud ho nepropojíte.
:::
