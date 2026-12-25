---
title: "Poplatky z prodlení a slevy za včasnou platbu"
description: "Účtujte poplatky zákazníkům, kteří platí pozdě, a odměňujte ty, kteří platí brzy."
sourceHash: "6f0ed76f5a3a"
---
## Poplatky z prodlení

Poplatek z prodlení je částka účtovaná navíc k faktuře po splatnosti. V Manageru je to malý samostatný doklad, který zvyšuje částku, kterou zákazník na dané faktuře dluží.

### Nastavení

1. Kartu `Late Payment Fees` zapněte pomocí volby `Customize`.
2. Na každé faktuře, ke které se mají poplatky účtovat, zaškrtněte `Late payment fees` a zadejte měsíční procento. Chcete-li mít volbu na každé nové faktuře, nastavte ji ve `Form Defaults` pro prodejní faktury.

### Účtování poplatků

Manager poplatky nepřidává potichu. Spočítá, které jsou splatné, a zeptá se vás.

1. Otevřete kartu `Late Payment Fees`. Pokud jsou nějaké poplatky splatné, Manager zobrazí upozornění s počtem čekajících.
2. Otevřete seznam čekajících poplatků. Každý řádek je faktura po splatnosti s poplatkem, který Manager vypočítal.
3. Zaškrtněte ty, které chcete účtovat, a klikněte na `New Late Payment Fee`.

Jak se poplatek počítá:

- První poplatek je splatný den po datu splatnosti faktury.
- Každý další poplatek je splatný měsíc po předchozím.
- Výše poplatku je zůstatek faktury k úhradě v daném okamžiku vynásobený měsíčním procentem.

::: example Poplatky se počítají i z poplatků
Faktura na 100.00 má poplatek 1.5 % měsíčně. Den po splatnosti navrhne Manager poplatek 1.50 a zůstatek k úhradě vzroste na 101.50. O měsíc později je faktura stále neuhrazená, takže další poplatek je 1.5 % ze 101.50, tedy 1.52. Každý poplatek se počítá z dlužné částky včetně dřívějších poplatků.
:::

Podrobnosti, které se vyplatí znát:

- **Na jednu fakturu vždy jen jeden poplatek.** Pokud je faktura několik měsíců po splatnosti, ukazuje seznam čekajících jen její nejbližší poplatek. Vytvořte ho a seznam ukáže další. Opakujte, dokud nic nečeká. Je to nutné, protože každý poplatek závisí na tom předchozím.
- **Krátké měsíce.** „O měsíc později“ se řídí kalendářem. Po poplatku s datem 31. října následuje 30. listopad a potom 30. prosinec.
- **Lhůta běží od posledního poplatku na faktuře**, a to i od poplatku, který jste zadali ručně. Ruční poplatek s dnešním datem posune další automatický poplatek na dobu za měsíc ode dneška.
- **K uhrazené faktuře už nic nepřibývá.** Poplatky skončí, jakmile zůstatek k úhradě klesne na nulu.
- Faktura označená jako `Closed invoice` už poplatky nevytváří.

::: tip Dohoda na nižší částce
Pokud se dohodnete na nižším poplatku, abyste dostali zaplacenou starou fakturu, smažte na kartě `Late Payment Fees` už naúčtované poplatky, dohodnutou částku zadejte ručně jako jeden poplatek a na faktuře zrušte zaškrtnutí `Late payment fees`, aby se další poplatky nenavrhovaly.
:::

Poplatek můžete zadat také ručně: `New Late Payment Fee` a potom `Date`, `Customer`, `Sales Invoice` a `Amount`.

### Co poplatek udělá

| Účet | Má dáti | Dal |
|---|--:|--:|
| Pohledávky (zákazník, na dané faktuře) | 15.00 | |
| Poplatky za pozdní platbu (výnos) | | 15.00 |

Zůstatek faktury k úhradě se zvýší o poplatek. Výnosový účet `Late payment fees` přidá do vašeho rozvrhu účtů Manager. Můžete ho přejmenovat nebo přesunout do jiné skupiny v `Settings` → `Chart of Accounts`.

## Slevy za včasnou platbu

Sleva za včasnou platbu je nabídka: zaplaťte do určitého počtu dní a zaplatíte méně.

### Nabídnutí slevy

Na faktuře zaškrtněte `Early payment discount`. Slevu zadejte jako procento nebo jako částku a počet dní zadejte do pole `If paid within`.

Nabídka se vytiskne na faktuře. Ve vašich účtech se zatím nic nemění, protože nevíte, zda ji zákazník využije.

Dny se počítají od data vydání faktury. Procento se počítá z celkové částky faktury včetně daně.

Není to totéž co sloupec `Discount` na řádcích. Řádková sleva snižuje cenu pro každého a hned. Sleva za včasnou platbu je podmíněná a týká se celé faktury.

### Když zákazník slevu využije

Zákazník zaplatí sníženou částku včas. Zaznamenejte příjem na částku, kterou jste skutečně dostali.

Na faktuře teď zbývá malý zůstatek: sleva. Manager si všimne, že faktura byla uhrazena ve lhůtě pro slevu, a uvede ji jako čekající slevu na kartě `Credit Notes`. Otevřete seznam čekajících, zaškrtněte fakturu a klikněte na `New Credit Note`. Dobropis vyrovná zbývající zůstatek a sníží vaše výnosy o slevu.

Aby zákazník na slevu získal nárok, musí do termínu zaplatit všechno kromě slevy. Menší částečná platba nárok nezakládá.

::: example
Faktura na 300.00 plus 10% daň činí celkem 330.00 a nabízí 5 % při platbě do 10 dní. Sleva je 16.50.

Zákazník zaplatí 313.50 osmý den. Zaznamenáte k faktuře příjem 313.50, takže zbývá uhradit 16.50. Manager uvede fakturu jako čekající slevu. Volba `New Credit Note` vytvoří toto:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Prodej | 15.00 | |
| Splatná daň | 1.50 | |
| Pohledávky (zákazník, na dané faktuře) | | 16.50 |

Faktura má teď stav `Paid in full`.
:::

Dobropis má datum dne, kdy ho vytvoříte. Používá stejné účty a daňové kódy jako řádky faktury a slevu mezi ně rozdělí poměrně, takže se sníží výnosy i daň.

::: warning Daň ze slevy
Ve většině zemí sleva za včasnou platbu snižuje základ daně, a právě to dobropis dělá. V některých zemích zůstává daň splatná z plné ceny. Pokud se to týká i vás, upravte dobropis a odstraňte z jeho řádků daňový kód, aby se celá sleva odečetla z výnosů. Zeptejte se svého účetního, které pravidlo pro vás platí.
:::

### Když zákazník zaplatí pozdě

Dluží plnou částku. Pokud přesto zaplatil sníženou částku, zůstává faktura částečně neuhrazená. Rozdíl vymáhejte, nebo na něj ručně vystavte dobropis.
