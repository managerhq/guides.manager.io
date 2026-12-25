---
title: "Transakce v cizí měně"
description: "Faktury, příjmy, platby a převody, ve kterých vystupuje cizí měna, včetně úhrady faktury v cizí měně z bankovního účtu v základní měně."
sourceHash: "0b6732fe6993"
---
Transakce v cizí měně se zadává stejně jako každá jiná, jen s jedním nebo dvěma poli navíc. Která pole se objeví, závisí na měnách toho, čeho se transakce týká.

## Stejná měna na obou stranách

Eurový zákazník platí na váš eurový bankovní účet. Eurovému dodavateli se z něj platí.

Doklad je v eurech. Nahoře se objeví pole `Exchange rate`.

- Nechte ho prázdné a Manager doplní poslední kurz z vaší tabulky `Exchange Rates` s datem shodným s datem dokladu nebo dřívějším.
- Nebo zadejte skutečný kurz.

Kurz se uloží na dokladu a zůstane u něj. Pozdější změna tabulky uložené doklady nezmění.

Totéž platí pro faktury: prodejní faktura eurovému zákazníkovi je v eurech a má pole `Exchange rate`.

## Různé měny: pole pro částku v měně

Často jsou obě strany v různých měnách. Eurový zákazník zaplatí a peníze přistanou na vašem dolarovém bankovním účtu jako dolary.

Když účet na řádku patří někomu, jehož měna se liší od měny dokladu, objeví se na tomto řádku další pole, označené kódem té druhé měny. Říkejme mu **částka v měně**.

Zadáte pak obě částky, což je přesně ta informace, kterou máte na bankovním výpisu a na faktuře:

| Pole | Co zadat |
|---|---|
| Částka řádku | Co se pohnulo na bankovním účtu, v měně bankovního účtu |
| Částka v měně | Co se tím uhrazuje, v měně zákazníka nebo dodavatele |

Kurz vyplývá z těchto dvou částek. Nikdy ho nemusíte počítat.

Pole se objevuje na řádcích s účty `Accounts receivable`, `Accounts payable`, `Employee clearing account`, se speciálními účty a s bankovními účty.

### Příklad: eurová faktura zaplacená na dolarový účet

Eurovému zákazníkovi jste fakturovali 1,000 EUR. Banka vám připíše 1,150 USD.

Na příjmu:

- `Received in`: bankovní účet v USD.
- Řádek: `Accounts receivable` → zákazník → faktura.
- Částka: 1,150.00.
- Částka v měně (EUR): 1,000.00.

Faktura je uhrazena celá, v eurech. Na vašem bankovním účtu přibylo 1,150 dolarů.

### Příklad: platba eurovému dodavateli z dolarového účtu

Faktura dodavatele zní na 2,000 EUR. Banka vám odepíše 2,240 USD.

Na platbě:

- `Paid from`: bankovní účet v USD.
- Řádek: `Accounts payable` → dodavatel → faktura.
- Částka: 2,240.00.
- Částka v měně (EUR): 2,000.00.

### Příklad: zákazník v základní měně platí na účet v cizí měně

Dolarový zákazník zaplatí 500 USD ze své faktury na váš eurový účet, na který je připsáno 455 EUR.

- `Received in`: bankovní účet v EUR. Částka: 455.00.
- Částka v měně (USD): 500.00.

### Když částku v měně necháte prázdnou

Manager přepočítá částku podle tabulky `Exchange Rates` k datu dokladu. Výsledek bude málokdy přesně odpovídat faktuře, takže na ní zůstane malý zůstatek. Částku v měně zadávejte vždy, když ji znáte.

## Převody mezi vlastními účty

Na [převodu mezi účty](/banking/transfers/), které jsou v různých měnách, se vedle pole `Received in` objeví druhé pole `Amount`. Zadejte, co z jednoho účtu odešlo a co na druhý přišlo.

| Účty | Co zadáváte |
|---|---|
| Základní měna ↔ cizí měna | Obě částky. Kurz z nich vyplývá |
| Cizí měna ↔ jiná cizí měna | Obě částky a k tomu `Exchange rate` pro měnu účtu, ze kterého se platí, aby bylo možné převod ocenit v základní měně |

## Bankovní poplatky a marže banky

Kurz vaší banky je obvykle horší než tržní kurz a banka si může účtovat poplatek. Zaznamenejte, co se skutečně stalo: částku, která na váš účet opravdu přišla nebo z něj odešla. Marže banky skončí na účtu `Foreign exchange gains (losses)` bez jakékoli práce navíc. Samostatný poplatek uvedený na výpisu je samostatná platba, nebo druhý řádek na téže platbě, na účet bankovních poplatků.

## Účetní zápisy a nároky na výdaje

Tyto dva doklady mají vlastní pole `Currency`. Vyberte cizí měnu a všechny částky na dokladu budou v ní, přepočítané kurzem v poli `Exchange rate` daného dokladu.

## Zásoby a dlouhodobý majetek koupené v cizí měně

Zásoby a dlouhodobý majetek se vždy vedou v základní měně. Nákupní faktura v cizí měně se přepočítá svým vlastním kurzem a tato hodnota v základní měně se stane pořizovací cenou položky. Později se nepřeceňuje. Dbejte na to, aby kurz na takové faktuře byl správný, protože určuje vaši pořizovací cenu.

## Tisk faktury v cizí měně s celkovou částkou v základní měně

Na prodejní faktuře zahraničnímu zákazníkovi zaškrtněte `Total amount in base currency`, aby se celková částka vytiskla i ve vaší vlastní měně. Některé daňové úřady to vyžadují.
