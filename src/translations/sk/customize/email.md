---
title: "E-mail"
description: "Posielajte faktúry, výpisy a výplatné pásky priamo z Managera. Nastavenie poštového servera a písanie šablón."
sourceHash: "ade6c2793dca"
---
Po nastavení e-mailu sa na dokladoch a výkazoch objaví tlačidlo `Email`. Kliknutím naň sa otvorí správa s dokladom priloženým vo formáte PDF, pripravená na odoslanie.

## Nastavenie

Prejdite na `Settings` → `Email Settings` → `SMTP server`.

Vyberte `Protocol`:

### SMTP

Použite server odchádzajúcej pošty svojho poskytovateľa e-mailu. Správy odchádzajú z vašej vlastnej adresy.

| Pole | Čo zadať |
|---|---|
| Server | Server odchádzajúcej pošty vášho poskytovateľa, napríklad `smtp.gmail.com` |
| `Port` | 465, 587 alebo 25, podľa údajov vášho poskytovateľa |
| `Username` | Zvyčajne vaša celá e-mailová adresa |
| `Password` | Heslo k vášmu e-mailu alebo heslo aplikácie |
| `Email address` | Len ak vaše používateľské meno nie je e-mailová adresa |

Na stránkach pomocníka vášho poskytovateľa e-mailu nájdete tieto údaje pod názvom „nastavenia SMTP“.

Možnosti:

- `Send a copy of every email to this address`: získate tak záznam vo vlastnej schránke.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: len pre váš vlastný poštový server s certifikátom podpísaným sebou samým. Pri službách Gmail, Outlook a iných poskytovateľoch nechajte políčko nezaškrtnuté.

Váš poskytovateľ môže obmedzovať počet správ, ktoré môžete za deň odoslať. Ak posielate veľa správ alebo chcete mať faktúry oddelené od osobnej pošty, použite pre Manager samostatnú schránku alebo službu na sprostredkované odosielanie pošty.

::: warning Gmail, Yahoo, Outlook a dvojstupňové prihlásenie
Poskytovatelia, ktorí používajú dvojstupňové overenie, tu vaše bežné heslo neprijmú. V nastaveniach zabezpečenia svojho e-mailového účtu vytvorte **heslo aplikácie** a použite ho.
:::

### HTTP

Správy sa posielajú cez sprostredkovateľskú službu na webe namiesto vášho vlastného poštového servera. Zadajte adresu služby a adresu `Reply-to`, aby sa odpovede dostali k vám. Manager prevádzkuje bezplatnú verejnú službu na adrese `email.manager.io`. Hodí sa to, keď vaša sieť blokuje SMTP alebo keď nechcete nastavovať schránku.

### Otestujte to

Skôr než kliknete na `Update`, použite `Test email settings`. Ak test zlyhá, hlásenie zvyčajne uvedie dôvod: nesprávne heslo, nesprávny port alebo poskytovateľ odmietol prihlásenie.

## Odoslanie dokladu

1. Otvorte doklad alebo výkaz tlačidlom `View`.
2. Kliknite na `Email`.
3. Pole `To` sa vyplní z poľa `Email` zákazníka, dodávateľa alebo zamestnanca. Ak chcete správu poslať viacerým ľuďom, oddeľte adresy čiarkami alebo bodkočiarkami.
4. Skontrolujte `Subject` a text správy. Oboje môžete pre tento jeden e-mail zmeniť.
5. Kliknite na `Send`.

Doklad sa priloží vo formáte PDF. Vedľa správy sa zobrazuje náhľad PDF, takže presne vidíte, čo príjemca dostane.

Správa sa odošle ako formátovaný text. Zalomenia riadkov sa zachovajú a funguje jednoduchý Markdown: `**bold**` sa odošle ako tučné písmo.

### Odoslanie podkladov spolu s dokladom

Súbory priložené k záznamu možno poslať v tom istom e-maile. Najprv ich priložte na obrazovke zobrazenia dokladu: pozrite [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/). Obrazovka e-mailu potom pri PDF vypíše každý súbor so zaškrtávacím políčkom. Zaškrtnite tie, ktoré chcete pripojiť.

::: example
Posielate e-mailom predajnú ponuku na inštaláciu osvetlenia. K ponuke je priložený výkres a zmluvné podmienky, takže zaškrtnete oboje a zákazník dostane tri súbory: ponuku, výkres a podmienky.
:::

## Šablóny

Aby ste nemuseli zakaždým písať tú istú správu, nastavte pre každý druh dokladu predvolený predmet a text správy.

Prejdite na `Settings` → `Email Settings` → `Email Templates`. Šablóna existuje pre predajné ponuky, objednávky a faktúry, dobropisy, dodacie listy, výpisy pre zákazníkov, nákupné ponuky, objednávky a faktúry, ťarchopisy, príjmy, platby a výplatné pásky. Každá sa v zozname objaví, keď je zapnutá príslušná karta.

Každá šablóna má `Subject` a `Message body`. Oboje môžete aj tak zmeniť pri každom e-maile pred odoslaním.

Pri vytvorení e-mailu sa nahrádza jeden zástupný znak: `{{reference}}`, referenčné číslo dokladu. Napíšte ho presne takto, bez medzier vnútri zložených zátvoriek. Funguje v predmete aj v texte správy.

::: example Šablóna pre predajnú faktúru
**Predmet:** Faktúra {{reference}} od Northwind Traders

**Správa:**
Vážený zákazník,

v prílohe Vám posielame faktúru. Platobné údaje nájdete v dolnej časti faktúry.

Ďakujeme, že ste si vybrali naše služby.
:::

Pre meno zákazníka ani pre sumu zástupné znaky neexistujú. Zvoľte všeobecnú formuláciu alebo meno pred odoslaním doplňte ručne.

Všetko, čo nemá šablónu, napríklad finančný výkaz, má ako predmet svoj názov a správa je prázdna.

## Záznam odoslaných e-mailov

Každá odoslaná správa sa zaznamená. Otvorte `Emails` vpravo hore vo firme a uvidíte, čo bolo odoslané, komu a kedy. Ak e-maily posielajú viacerí používatelia, zoznam možno filtrovať podľa používateľa pomocou rozbaľovacieho zoznamu. `View` zobrazí správu tak, ako bola odoslaná. Odoslané e-maily sa nedajú upravovať.

Záznam ukazuje, že Manager odovzdal správu poštovému serveru. Nepovie vám, či ju príjemca otvoril.

## Odoslanie viacerých naraz

Pre faktúry neexistuje hromadné tlačidlo „poslať e-mailom všetko“. Ak chcete poslať výpisy všetkým zákazníkom, otvorte každý výpis a odošlite ho. Na hromadnú tlač slúži `Batch View`, ktoré zobrazí mnoho dokladov na jednej stránke: pozrite [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

## Ak e-maily neprichádzajú

| Príznak | Čo skontrolovať |
|---|---|
| Test zlyhá s chybou prihlásenia | Používateľské meno, heslo, heslo aplikácie |
| Test zlyhá s chybou pripojenia | Názov servera a port. Vaša sieť alebo poskytovateľ internetu môže port blokovať: skúste 587 |
| Odoslané, ale zákazníci správu nedostanú | Ich priečinok s nevyžiadanou poštou. Najlepšiu doručiteľnosť dosiahnete, keď posielate z adresy na vlastnej doméne cez svojho poskytovateľa |
| Chýba tlačidlo `Email` | E-mailové nastavenia ešte neboli uložené |
