---
title: "Daňové kódy"
description: "Nastavte daň z prodeje, DPH nebo GST. Sazby, složené daně, přenesená daňová povinnost a účet, na kterém se daň shromažďuje."
sourceHash: "c373a0837853"
---
Pokud účtujete daň z prodeje, DPH nebo GST nebo můžete uplatnit nárok na odpočet daně z toho, co nakupujete, sdělíte to Manageru pomocí daňových kódů. Daňový kód je pojmenovaná sazba, kterou přiřadíte řádku transakce. Manager pak daň vypočítá a průběžně sleduje, kolik dlužíte správci daně.

Pokud k žádné takové dani nejste registrováni, tuto část přeskočte. Bez daňových kódů se pole pro daň nezobrazují.

::: tip Nejprve se podívejte, zda neexistuje hotové nastavení
Otevřete `Extensions` v horní liště. Pro mnoho zemí existuje balíček, který za vás vytvoří správné daňové kódy a někdy i sestavy pro daňové přiznání. Viz [Rozšíření](/customize/extensions/).
:::

## Jak daň funguje ve vašem účetnictví

Daň, kterou účtujete zákazníkům, není váš výnos. Vybíráte ji pro stát. Daň, kterou platíte dodavatelům, není váš náklad, pokud ji můžete uplatnit. Obojí jde na jeden rozvahový účet, `Tax payable`:

- Daň z prodejů zvyšuje to, co dlužíte.
- Daň z nákupů to snižuje.
- Zůstatek je částka, kterou musíte zaplatit správci daně, nebo kterou vám musí vrátit on.

## Vytvoření daňového kódu

Přejděte do `Settings` → `Tax Codes` a klikněte na `New Tax Code`.

| Pole | Co zadat |
|---|---|
| `Name` | Co uvidíte při výběru, například „GST 10%“ nebo „DPH 20% základní“ |
| `Label` | Nepovinné. Co se tiskne na dokladech místo názvu |
| Sazba daně | `Zero (0%)`, `Pass-through (100%)` nebo `Custom %` |
| `Rate` | Pro `Custom %`: procento |
| `Account` | Kam se daň účtuje. Ponechte `Tax payable`, pokud nepotřebujete samostatné účty |
| `Reverse charged` | Viz níže |
| `Custom sales invoice title`, `Custom credit note title` | Pokud například faktury s tímto kódem musí mít nadpis „Daňový doklad“ |
| `Inactive` | Skryje kód, který už nepoužíváte |

### Které kódy potřebuji?

Vytvořte jeden pro každý režim, který máte v daňovém přiznání vykazovat samostatně. Typická sada:

| Kód | Sazba | K čemu |
|---|---|---|
| Základní sazba | Sazba vaší země | Většina prodejů a nákupů |
| Snížená sazba | Nižší sazba | Zboží a služby zdaňované sníženou sazbou |
| Nulová sazba | `Zero (0%)` | Zdanitelné sazbou 0 %, například vývoz. Přesto se vykazuje |
| Osvobozeno | `Zero (0%)` | Osvobozená plnění, pokud přiznání požaduje jejich součet |

Kód s nulovou sazbou žádnou daň nevypočítá, ale transakce se objeví v daňových sestavách. Řádek bez jakéhokoli daňového kódu se v daňových sestavách neobjeví. V tom je rozdíl mezi „zdanitelné sazbou 0 %“ a „s daní to nemá nic společného“.

## Více sazeb v jednom kódu

Někde se z téhož prodeje účtují dvě daně, například federální a státní. Zvolte `Custom %`, potom `Multiple rates` a pro každou složku přidejte řádek, kde vyplníte `Name`, `Rate` a `Account`. Sazby se sčítají a sestavy ukazují každou složku zvlášť.

Každá složka se počítá samostatně z částky řádku. Pokud se jedna daň účtuje z částky navýšené o jinou daň, zadejte u této složky efektivní sazbu.

Pokud se složky odvádějí různým úřadům nebo v různých termínech, dejte každé složce vlastní závazkový účet. `Summary` pak ukáže, kolik kterému úřadu dlužíte, a každému zaplatíte platbou na jeho vlastní účet.

::: example Státní, okresní a dopravní daň
Prodej je zdaněn 4 % státem, 1.5 % okresem a 0.75 % dopravním obvodem. Jeden kód, „Daň z prodeje 6.25 %“, má tři složky, které se účtují na účty „Splatná státní daň z prodeje“, „Splatná okresní daň z prodeje“ a „Splatná dopravní daň“.

Na prodeje dodané mimo okres se okresní daň nevztahuje. Pro ně vytvořte druhý kód, „Daň z prodeje 4.75 %“, jen se státní a dopravní složkou, které se účtují na tytéž dva účty.
:::

Vytvořte jeden kód pro každou kombinaci složek, která může nastat. Když se sazba jedné složky změní, vytvořte nové kódy s novou sazbou a ponechte stejné účty.

## Průchozí daň (100 %)

U volby `Pass-through (100%)` je daní celá částka řádku. Použijte ji, když platíte samotnou daň bez základu, například DPH při dovozu placenou celnímu úřadu nebo speditérovi.

## Přenesená daňová povinnost

V režimu přenesené daňové povinnosti něco koupíte, aniž by vám byla účtována daň, a daň musíte přiznat sami, jako byste byli prodávajícím i kupujícím zároveň. Běžné je to u služeb nakoupených ze zahraničí.

U kódu typu `Custom %` zaškrtněte `Reverse charged`. Manager pak daň vypočítá a zaúčtuje ji dvakrát, jednou jako daň k odvodu a jednou jako daň k odpočtu. Na účtu `Tax payable` se obě částky vyruší, částka, kterou platíte dodavateli, se nemění a oba údaje se objeví ve vašich daňových sestavách.

::: example Software koupený ze zahraničí za 1,000 s 5% přenesenou daňovou povinností
| Účet | Má dáti | Dal |
|---|--:|--:|
| Náklady na výpočetní techniku | 1,000.00 | |
| Splatná daň | 50.00 | |
| Splatná daň | | 50.00 |
| Závazky | | 1,000.00 |

Dodavateli zaplatíte 1,000. Částka 50 se u tohoto kódu vykáže jako daň z prodejů i jako daň z nákupů.
:::

Kód s nulovou sazbou by vedl ke stejnému zůstatku, ale daňová přiznání obvykle požadují oba údaje. K tomu kód s přenesenou daňovou povinností slouží.

## Paušální režimy

V paušálním režimu účtujete zákazníkům základní sazbu, ale správci daně odvádíte nižší procento a daň z nákupů neuplatňujete. Rozdíl vám zůstává jako výnos.

Nastavte to jako kód typu `Multiple rates` se dvěma složkami:

| Složka | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Daň, kterou vidí zákazník | Například „GST“ | 10 | Váš daňový účet |
| Část, která vám zůstává | Nechte prázdné | -3 | Tentýž daňový účet |

Zákazníkovi je účtováno 10 %. Na daňovém účtu zůstane jen 7 %. Zbylá 3 % se přičtou na výnosový účet uvedený na řádku.

::: example Prodej za 100 s tímto kódem
| Účet | Má dáti | Dal |
|---|--:|--:|
| Pohledávky | 110.00 | |
| Prodej | | 103.00 |
| Splatná daň | | 7.00 |
:::

Obě složky se počítají z částky bez daně. Pokud váš režim uvádí procento jako podíl z celkové částky včetně daně, nejprve je přepočítejte. V takovém režimu nepoužívejte daňový kód u nákupů: zadávejte je s daní zahrnutou v nákladech.

## Samostatné daňové účty

Ve výchozím nastavení se každý kód účtuje na účet `Tax payable`. Pokud potřebujete oddělené zůstatky, například pro dvě různé daně odváděné dvěma úřadům, vytvořte závazkové účty ve svém [rozvrhu účtů](/accountants/chart-of-accounts/) a vyberte je u daňového kódu v poli `Account`.

## Ať se daňové kódy vyplňují samy

Málokdy chcete vybírat daňový kód ručně na každém řádku.

| Výchozí kód nastavte u | Kde | Účinek |
|---|---|---|
| Účtu | `Settings` → `Chart of Accounts` → příslušný účet → `Autofill` → `Tax Code` | Výběrem účtu na řádku se kód vyplní |
| Skladové nebo neskladové položky | Příslušná položka → `Autofill` → `Tax Code` | Výběrem položky se kód vyplní |

## Změna sazby

Když stát změní sazbu, **vytvořte pro novou sazbu nový daňový kód** a starý označte jako `Inactive`. Sazbu u stávajícího kódu neupravujte: přepočítala by se tím daň u všech minulých transakcí, které jej použily.

Neaktivní kód se už při výběru daňového kódu na řádku nenabízí. Minulým transakcím zůstává a zaškrtnutí `Inactive` můžete zrušit, pokud se kód začne znovu používat. Kód, který byl použit, nelze smazat. Když starý kód přejmenujete, například na „GST 10% (do roku 2025)“, budou se staré sestavy lépe číst.

## Dále

- [Daň v transakcích](/tax/tax-on-transactions/): částky včetně daně a bez daně.
- [Daňové sestavy](/tax/tax-reports/): údaje pro vaše přiznání a zaplacení daně.
