---
title: "E-mail"
description: "Posílejte faktury, výpisy a výplatní pásky přímo z Manageru. Nastavení poštovního serveru a psaní šablon."
sourceHash: "ade6c2793dca"
---
Jakmile e-mail nastavíte, objeví se na dokladech a sestavách tlačítko `Email`. Kliknutím na ně otevřete zprávu, ke které je doklad přiložen jako PDF a kterou stačí odeslat.

## Nastavení

Přejděte do `Settings` → `Email Settings` → `SMTP server`.

Zvolte `Protocol`:

### SMTP

Použijte server odchozí pošty svého poskytovatele e-mailu. Zprávy odcházejí z vaší vlastní adresy.

| Pole | Co zadat |
|---|---|
| Server | Server odchozí pošty vašeho poskytovatele, například `smtp.gmail.com` |
| `Port` | 465, 587 nebo 25, podle údajů vašeho poskytovatele |
| `Username` | Obvykle vaše celá e-mailová adresa |
| `Password` | Vaše heslo k e-mailu, nebo heslo aplikace |
| `Email address` | Jen pokud vaše uživatelské jméno není e-mailová adresa |

V nápovědě svého poskytovatele e-mailu najdete tyto údaje pod názvem „Nastavení SMTP“.

Volby:

- `Send a copy of every email to this address`: díky tomu máte záznam ve vlastní schránce.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: jen pro vlastní poštovní server s certifikátem podepsaným sebou samým. U Gmailu, Outlooku a dalších poskytovatelů nechte volbu nezaškrtnutou.

Váš poskytovatel může omezovat počet zpráv, které smíte za den odeslat. Pokud posíláte hodně zpráv nebo chcete faktury oddělit od osobní pošty, použijte pro Manager samostatnou schránku nebo službu pro přeposílání pošty.

::: warning Gmail, Yahoo, Outlook a dvoufázové přihlášení
Poskytovatelé, kteří používají dvoufázové ověření, zde vaše běžné heslo nepřijmou. V nastavení zabezpečení svého e-mailového účtu si vytvořte **heslo aplikace** a použijte je.
:::

### HTTP

Odesílá přes zprostředkující službu na webu, nikoli přes váš vlastní poštovní server. Zadejte adresu služby a adresu `Reply-to`, aby se odpovědi dostaly k vám. Manager provozuje bezplatnou veřejnou službu na adrese `email.manager.io`. Hodí se, když vaše síť blokuje SMTP nebo když nechcete nastavovat schránku.

### Vyzkoušejte to

Než kliknete na `Update`, použijte `Test email settings`. Pokud test selže, hlášení obvykle uvádí důvod: chybné heslo, chybný port nebo to, že poskytovatel přihlášení odmítl.

## Odeslání dokladu

1. Otevřete doklad nebo sestavu tlačítkem `View`.
2. Klikněte na `Email`.
3. Pole `To` se vyplní z pole `Email` zákazníka, dodavatele nebo zaměstnance. Chcete-li zprávu poslat několika lidem, oddělte adresy čárkami nebo středníky.
4. Zkontrolujte `Subject` a text zprávy. Obojí můžete pro tento jeden e-mail změnit.
5. Klikněte na `Send`.

Doklad je přiložen jako PDF. Vedle zprávy se zobrazuje náhled PDF, takže vidíte přesně to, co dostane příjemce.

Zpráva se odesílá jako formátovaný text. Zalomení řádků zůstávají zachována a funguje jednoduchý Markdown: `**bold**` se odešle tučně.

### Odeslání podpůrných souborů spolu s dokladem

Soubory přiložené k záznamu lze poslat ve stejném e-mailu. Nejprve je přiložte na obrazovce zobrazení dokladu: viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/). Na obrazovce e-mailu je pak vedle PDF uveden každý soubor se zaškrtávacím políčkem. Zaškrtněte ty, které chcete přiložit.

::: example
Posíláte e-mailem prodejní nabídku na instalaci osvětlení. K nabídce je přiložen výkres a smluvní podmínky, takže zaškrtnete obojí a zákazník dostane tři soubory: nabídku, výkres a podmínky.
:::

## Šablony

Abyste nemuseli pokaždé psát stejnou zprávu, nastavte pro každý druh dokladu výchozí předmět a text zprávy.

Přejděte do `Settings` → `Email Settings` → `Email Templates`. Šablona existuje pro prodejní nabídky, objednávky a faktury, dobropisy, dodací listy, výpisy pro zákazníky, nákupní nabídky, objednávky a faktury, vrubopisy (Manager je na obrazovce nazývá „Dluhopisy“), příjmy, platby a výplatní pásky. Každá se v seznamu objeví, jakmile je zapnuta příslušná karta.

Každá šablona má `Subject` a `Message body`. Obojí můžete i tak změnit u každého e-mailu před odesláním.

Při vytvoření e-mailu se nahrazuje jeden zástupný symbol: `{{reference}}`, tedy referenční číslo dokladu. Napište jej přesně takto, bez mezer uvnitř složených závorek. Funguje v předmětu i v textu zprávy.

::: example Šablona pro prodejní fakturu
**Předmět:** Faktura {{reference}} od Northwind Traders

**Zpráva:**
Vážený zákazníku,

v příloze vám posíláme fakturu. Platební údaje najdete v dolní části faktury.

Děkujeme, že využíváte našich služeb.
:::

Pro jméno zákazníka ani pro částku žádné zástupné symboly nejsou. Formulujte text obecně, nebo jméno před odesláním doplňte ručně.

Vše, co šablonu nemá, například finanční výkaz, začíná svým názvem jako předmětem a prázdnou zprávou.

## Protokol odeslaných e-mailů

Každá odeslaná zpráva se zaznamená. Otevřete `Emails` vpravo nahoře ve firmě a uvidíte, co bylo odesláno, komu a kdy. Pokud e-maily posílá více uživatelů, lze seznam filtrovat podle uživatele pomocí rozbalovacího seznamu. `View` zobrazí zprávu tak, jak byla odeslána. Odeslané e-maily nelze upravovat.

Protokol ukazuje, že Manager zprávu předal poštovnímu serveru. Neřekne vám, zda ji příjemce otevřel.

## Odeslání mnoha zpráv najednou

Pro faktury neexistuje žádné hromadné tlačítko „odeslat vše e-mailem“. Chcete-li poslat výpisy všem zákazníkům, otevřete každý výpis a odešlete jej. Pro hromadný tisk slouží `Batch View`, které zobrazí mnoho dokladů na jedné stránce: viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

## Když e-maily nedorazí

| Příznak | Zkontrolujte |
|---|---|
| Test selže s chybou přihlášení | Uživatelské jméno, heslo, heslo aplikace |
| Test selže s chybou připojení | Název serveru a port. Port může blokovat vaše síť nebo poskytovatel internetu: zkuste 587 |
| Odesláno, ale zákazníci zprávu nedostanou | Jejich složku s nevyžádanou poštou. Nejlepší doručitelnost zajistí odesílání z adresy na vaší vlastní doméně přes vašeho vlastního poskytovatele |
| Chybí tlačítko `Email` | Nastavení e-mailu ještě nebylo uloženo |
