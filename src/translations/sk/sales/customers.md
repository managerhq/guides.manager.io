---
title: "Zákazníci"
description: "Pridajte ľudí a firmy, ktorým predávate na faktúru, zistite, koľko vám kto dlhuje, a posielajte výpisy."
sourceHash: "810b109ce1fd"
---
Zákazník je v Manageri niekto, komu posielate faktúry a kto platí neskôr. Pre niekoho, kto platí hneď na mieste, záznam zákazníka nepotrebujete: zaznamenajte [príjem](/banking/receipts-and-payments/) a napíšte jeho meno.

Kartu `Customers` zapnite cez `Customize`.

## Pridanie zákazníka

Otvorte kartu `Customers`, kliknite na `New Customer`, vyplňte formulár a kliknite na `Create`.

| Pole | Na čo slúži |
|---|---|
| `Name` | Meno alebo názov zákazníka, tlačí sa na dokladoch |
| `Code` | Nepovinné. Pri výbere zákazníka môžete namiesto mena napísať kód |
| `Credit limit` | Najvyššia suma, ktorú ste ochotní nechať si dlhovať. Manager ukazuje, koľko z limitu ešte zostáva. Nezabráni vám fakturovať nad limit |
| `Currency` | Zobrazuje sa, ak používate cudzie meny. Každá ponuka, objednávka, faktúra a dobropis pre tohto zákazníka sú potom v tejto mene |
| `Billing address` | Vypĺňa sa automaticky na ponukách, objednávkach, faktúrach a dobropisoch |
| `Delivery address` | Vypĺňa sa na dodacích listoch. Zobrazuje sa, ak používate kartu `Delivery Notes` |
| `Email` | Používa sa, keď zákazníkovi posielate doklad e-mailom |
| `Division` | Zobrazuje sa, ak používate divízie |
| `Control account` | Zobrazuje sa, ak ste pre zákazníkov vytvorili vlastné kontrolné účty |
| `Autofill` → `Sales Invoice` → `Due date` | Vaše platobné podmienky pre tohto zákazníka, napríklad `Net` 30 `Days`. Nové faktúry pre zákazníka sa začínajú s týmito podmienkami |
| `Autofill` → `Billable Time` → `Hourly rate` | Zobrazuje sa, ak používate fakturovateľný čas |
| `Inactive` | Skryje zákazníka zo zoznamov. História zostáva zachovaná |

::: tip Na čo sú dobré kódy
Pole `Code` odlíši dvoch zákazníkov s rovnakým menom. Umožňuje tiež založiť každé oddelenie alebo pobočku jedného veľkého zákazníka ako samostatného zákazníka s vlastnými faktúrami a vlastným zostatkom.
:::

Na čokoľvek ďalšie, čo si chcete o zákazníkovi evidovať, napríklad rozvozovú trasu alebo obchodný región, pridajte [vlastné pole](/customize/custom-fields/).

Nový zákazník nedlhuje nič. Ak vám zákazník dlhoval peniaze už vtedy, keď ste začali používať Manager, zadajte jeho nezaplatené faktúry: pozrite [Počiatočné zostatky](/accountants/starting-balances/).

## Odstránenie zákazníka

Zákazníka môžete vymazať, len kým sa naňho nič neodkazuje: `Edit`, potom `Delete`. Keď už má zákazník faktúry alebo iné transakcie, Manager to odmietne a vypíše, čo sa naňho odkazuje. Namiesto toho zaškrtnite `Inactive`. Ak sa zákazník vráti, zaškrtnutie zrušte.

## Čítanie zoznamu

Stĺpce si vyberte cez `Edit columns`. Najužitočnejšie sú:

| Stĺpec | Význam |
|---|---|
| `Accounts receivable` | Koľko vám zákazník práve dlhuje, v jeho mene. Kliknutím zobrazíte transakcie, z ktorých suma vznikla |
| `Status` | `Paid`, keď je zostatok nulový, `Unpaid`, keď vám dlhuje, `Overpaid`, keď dlhujete vy jemu |
| `Available credit` | `Credit limit` mínus `Accounts receivable`. Prázdne, ak nie je nastavený žiadny limit |
| `Uninvoiced` | Fakturovateľný čas a fakturovateľné výdavky zákazníka, ktoré ste ešte nevyfakturovali. Kliknutím ich vyfakturujete |
| `Qty to deliver` | Tovar, ktorý ste zákazníkovi vyfakturovali, ale ešte nedodali |
| `Qty to invoice` | Tovar, ktorý ste zákazníkovi dodali, ale ešte nevyfakturovali |
| `Withholding tax receivable` | Daň, ktorú zákazník zrazil z platieb a ku ktorej čakáte na potvrdenie |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Koľko dokladov každého druhu zákazník má. Kliknutím na číslo ich zobrazíte |

Súčet stĺpca `Accounts receivable` je riadok `Accounts receivable` vo vašej súvahe.

## Zákazník s preplatkom

Stav `Overpaid` a záporná suma v stĺpci `Accounts receivable` znamenajú, že zákazníkovi dlhujete vy. Stáva sa to, keď:

- zaplatil zálohu skôr, než ste fakturovali,
- zaplatil dvakrát alebo zaplatil príliš veľa, alebo
- ste vystavili dobropis až po tom, čo zaplatil.

Preplatok sa automaticky spotrebuje jeho ďalšou faktúrou. Ak mu chcete peniaze radšej vrátiť, pozrite [Dobropisy a vrátenie peňazí](/sales/credit-notes/).

## Výpisy

Výpis je prehľad, ktorý posielate zákazníkovi, aby ste mu pripomenuli, koľko dlhuje. Existujú dva druhy, oba nájdete na karte `Reports`:

| Výkaz | Zobrazuje | Použite ho |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Každú nezaplatenú faktúru s dátumom splatnosti a zostatkom | Na vymáhanie platby |
| `Customer Statements (Transactions)` | Každú faktúru, dobropis a platbu za obdobie, s priebežným zostatkom | Keď si zákazník chce porovnať svoje záznamy s vašimi |

Kliknite na výkaz, potom na `New Report`, vyberte zákazníka a dátumy a kliknite na `Create`. Výpis môžete vytlačiť cez `Print`, uložiť cez `PDF` alebo odoslať cez `Email`.

Výpis nemá žiadny vplyv na vaše účty. Na výpise transakcií sú faktúry na strane Debet (zákazník dlhuje viac) a platby na strane Kredit (zákazník dlhuje menej).

::: note Predaj za hotové na výpisoch nie je
Výpis ukazuje to, čo prešlo cez zostatok zákazníka na účte `Accounts receivable`. Predaj zaznamenaný len ako príjem na výnosový účet sa tohto zostatku nikdy nedotkol, takže sa na výpise neobjaví, ani keď ste zákazníka vybrali v poli `Paid by`.
:::

## Kto vám dlhuje a ako dlho

`Reports` → `Aged Receivables` zobrazí nezaplatené faktúry podľa toho, ako dlho sú po splatnosti. Pozrite si ho každý týždeň. Pozrite [Všetky výkazy](/reports/all-reports/).

## Portál pre zákazníkov

V serverovej a cloudovej verzii môžete zákazníkovi umožniť, aby si svoje doklady prezeral online.

### Vytvorenie portálu

Prejdite na `Settings` → `Customer Portals`, kliknite na `New Customer Portal`, vyberte zákazníka a zaškrtnite, čo smie vidieť: predajné ponuky, predajné objednávky, predajné faktúry, dobropisy, dodacie listy.

### Sprístupnenie zákazníkovi

Nie je tu žiadne používateľské meno ani heslo. Portál je webová adresa, ktorá obsahuje dlhý náhodný identifikátor, a otvorí ho každý, kto túto adresu má.

1. V časti `Settings` → `Customer Portals` kliknite pri portáli na `View`.
2. V poli `Customer Portal` je odkaz `Go to Customer Portal`. Skopírujte adresu tohto odkazu.
3. Pošlite adresu zákazníkovi.

### Čo zákazník vidí

- Stránku `Summary` so svojím menom, fakturačnou adresou, doručovacou adresou a e-mailom tak, ako ich máte v evidencii.
- Zoznam pre každý druh dokladu, ktorý ste zaškrtli. Zoznam faktúr ukazuje pri každej faktúre celkovú sumu, splatný zostatok a to, či je zaplatená.
- Každý doklad sa dá otvoriť a vytlačiť.

Portál je len na čítanie. Zákazník nemôže nič meniť a nevidí príjmy, výpisy ani výkazy. Portál číta vaše aktuálne údaje, takže nová alebo upravená faktúra sa zobrazí, keď sa zákazník pozrie nabudúce.

### Čo je dobré vedieť

- Prehliadač zákazníka sa musí vedieť spojiť s vaším Managerom. V cloudovej verzii je to tak vždy. V serverovej verzii musí byť váš server dostupný z internetu. V desktopovej verzii sa odkaz otvorí len na vašom vlastnom počítači.
- Ak chcete zmeniť, čo zákazník vidí, upravte portál a zaškrtnite druhy dokladov alebo ich zaškrtnutie zrušte.
- Ak chcete portál zrušiť, upravte ho a kliknite na `Delete`. Adresa okamžite prestane fungovať.

::: warning S odkazom zaobchádzajte ako s kľúčom
Každý, kto sa k adrese dostane, vidí tie isté doklady aj s vašimi cenami. Uhádnuť sa nedá, ale dá sa preposlať. Zaškrtnite len tie druhy dokladov, ktoré zákazník potrebuje, a ak sa adresa dostane do nesprávnych rúk, portál vymažte.
:::

## Dodávateľ, ktorý je zároveň zákazníkom

Vytvorte ho raz na každej karte. Na obrazovke zákazníka otvorenej cez `View` zvoľte `Copy to` → `New Supplier` a údaje sa skopírujú. Jeho dva zostatky sa vedú oddelene. Ako započítať jeden proti druhému, nájdete v časti [Platby dodávateľom](/purchases/paying-suppliers/).
