---
title: "Import bankovních výpisů"
description: "Stáhněte si z banky soubor s výpisem, importujte ho a udělejte z jeho řádků příjmy a platby zařazené na účty."
sourceHash: "620e975c6a2b"
---
Místo ručního zadávání každého příjmu a platby si můžete z banky stáhnout soubor a nechat Manager, aby je vytvořil. Vy pak Manageru řeknete, za co která transakce byla.

## 1. Stažení souboru z banky

V internetovém bankovnictví hledejte „export“ nebo „stáhnout transakce“. Pokud je v nabídce, zvolte některý z těchto formátů:

| Formát | Přípona souboru | Poznámky |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Spolehlivý |
| QIF | `.qif` | Spolehlivý |
| MT940 | `.sta`, `.swi`, `.940` | Spolehlivý |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Spolehlivý |
| IIF | `.iif` | Spolehlivý |
| CSV | `.csv` | Funguje, pokud má soubor řádek se záhlavím. Viz níže |

Výpisy ve formátu PDF importovat nelze.

### Pokud používáte CSV

Soubor CSV je obyčejná tabulka a každá banka ji uspořádává jinak. Manager potřebuje:

- První řádek se záhlavími sloupců.
- Sloupec s datem, nadepsaný například ``Date`` nebo ``Transaction Date``.
- Sloupec s částkou, nadepsaný například ``Amount``. Nebo dva sloupce, ``Debit`` a ``Credit``.
- Volitelně ``Description``, ``Payee`` a ``Reference``.

Má-li soubor vaší banky jiná záhlaví, otevřete ho v tabulkovém procesoru, záhlaví přejmenujte a soubor znovu uložte jako CSV.

Soubor CSV neříká, zda 03/04 znamená 3. dubna nebo 4. března. Manager to odvodí ze všech dat v souboru. Soubor, který pokrývá jen prvních dvanáct dní měsíce, mu k tomu nedává žádné vodítko, proto po jeho importu data zkontrolujte. CSV používejte jen tehdy, když vaše banka nenabízí žádný z ostatních formátů.

## 2. Import

1. Otevřete kartu `Bank and Cash Accounts`.
2. Klikněte na `Import bank statement`.
3. Vyberte bankovní účet a soubor. Klikněte na `Next`.
4. Manager zobrazí shrnutí: zůstatek před importem a po něm, kolik transakcí bude importováno a kolik jich rozpoznal jako již importované.
5. Klikněte na `Import`.

Začít můžete také přímo z účtu: klikněte na jeho `Cleared balance` a pak na `Import bank statement`. Účet je pak už vybraný.

Z peněz, které přišly, se stane příjem. Z peněz, které odešly, se stane platba. Obojí vzniká bez účtu, je tedy **nezařazené**.

Každá transakce nese datum, popis a referenci z výpisu a je vyřízená ke svému vlastnímu datu. Kdo platil nebo komu se platilo, zůstává prázdné, protože výpis neříká, zda je určité jméno zákazník, dodavatel, nebo ani jedno. Pole `Paid by` nebo `Payee` vyplňte bankovním pravidlem nebo úpravou transakce.

### Překrývající se výpisy nevadí

Má-li řádek v souboru stejné datum a částku jako vyřízená transakce, která už na daném bankovním účtu je, Manager ho považuje za již importovaný a přeskočí ho. Můžete si tedy každý týden stahovat „posledních 30 dní“, aniž by vznikaly duplicity.

Stejný test může ve vzácných případech přeskočit řádek, který duplicitou není. Pokud byly ve stejný den vyřízeny dvě různé transakce ve stejné částce a jednu z nich jste už zadali ručně, Manager nepozná, které z těch dvou řádky v souboru odpovídají. Než kliknete na `Import`, zkontrolujte počet transakcí rozpoznaných jako již importované a potom porovnejte `Cleared balance` s výpisem.

### Datum uzamčení

Řádky s datem shodným s [datem uzamčení](/accountants/lock-date/) nebo dřívějším se přeskočí.

## 3. Zařazení

Po importu ukazuje karta `Bank and Cash Accounts` počty ve sloupcích `Uncategorized Receipts` a `Uncategorized Payments`. Dokud je nevyřídíte, zůstávají jejich částky na účtu `Suspense`.

Klikněte na počet. Manager vypíše nezařazené transakce daného účtu.

U každého řádku jsou tři možnosti:

| Situace | Co udělat |
|---|---|
| Odpovídá mu bankovní pravidlo | Manager ukáže účet, který pravidlo navrhuje. Zaškrtněte řádek |
| Neodpovídá mu žádné pravidlo a tento druh transakce se bude opakovat | Vytvořte z řádku pravidlo. Popis z řádku se do něj vyplní za vás. Viz [Bankovní pravidla](/banking/bank-rules/) |
| Jednorázová transakce | Otevřete transakci tlačítkem `Edit` a vyberte účet |

Až zaškrtnete řádky, jejichž návrhy jsou správné, klikněte na `Batch Update`. Manager navržené účty použije u všech najednou.

Totéž zopakujte u plateb.

## 4. Zvláštní řádky

Některé řádky nejsou prostým výnosem nebo nákladem.

| Řádek na výpisu | Jak ho zařadit |
|---|---|
| Zákazník platí fakturu | `Accounts receivable` → zákazník. Výběr faktury nechte na automatice, nebo ji vyberte sami |
| Platíte fakturu dodavatele | `Accounts payable` → dodavatel |
| Převod na jiný váš účet nebo z něj | `Inter Account Transfers`. Viz [Převody mezi účty](/banking/transfers/) |
| Vyplacené mzdy | `Employee clearing account` → zaměstnanec |
| Výběry nebo vklady vlastníka | `Capital Accounts` → vlastník |
| Jeden vklad pokrývající několik faktur | Upravte příjem a přidejte řádek za každou fakturu |

::: warning Nezaznamenávejte to dvakrát
Pokud jste příjem za platbu od zákazníka už zadali ručně a tatáž platba pak dorazí v importu s jiným datem, budete ji mít dvakrát. U daného účtu buď zadávejte platby ručně, nebo se spoléhejte na importy. Pokud děláte obojí, dbejte na to, aby datum vyřízení a částka ručně zadané transakce odpovídaly výpisu, a Manager tak řádek rozpoznal jako již importovaný.
:::

::: tip Import šetří psaní, ne kontrolu
Projděte si, co bylo importováno a jak to bylo zařazeno. Pravidlo může odpovídat i transakci, na kterou jste při jeho psaní nemysleli.
:::

## 5. Kontrola zůstatku

Po zařazení porovnejte `Cleared balance` účtu s konečným zůstatkem na bankovním výpisu. Měly by se rovnat. Potom to formálně zaznamenejte [odsouhlasením bankovního účtu](/banking/reconciliation/).

## Vrácení importu zpět

Pokud jste importovali špatný soubor nebo na špatný účet, otevřete `History` vpravo nahoře v dané firmě a import odtud vraťte zpět. Nebo použijte `Batch Delete` na kartách `Receipts` a `Payments` a transakce, které import vytvořil, odstraňte.
