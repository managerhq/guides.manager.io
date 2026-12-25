---
title: "Používatelia a povolenia"
description: "V serverovej a cloudovej verzii dajte každému vlastné prihlásenie a rozhodnite, čo môže vidieť a robiť."
sourceHash: "51271923cc98"
---
Desktopová verzia má jedného používateľa, ktorý môže robiť všetko, a nemá prihlasovanie. Karta `Users` v nej iba oznamuje, že na prístup viacerých používateľov je potrebná serverová alebo cloudová verzia.

V **serverovej a cloudovej verzii** má každý vlastné používateľské meno a heslo a vy rozhodujete, čo kto smie vidieť.

## Dve roly

| Rola | Môže |
|---|---|
| `Administrator` | Vidieť každú firmu. Pridávať a odstraňovať firmy. Pridávať, meniť a odstraňovať používateľov |
| `Restricted user` | Vidieť iba firmy, ktoré mu priradíte, a v každej iba to, čo povolíte |

Počet administrátorov udržiavajte nízky.

Používateľ s používateľským menom „administrator“ je vstavaný. Existuje vždy a vždy je administrátorom. Ďalší administrátori, ktorých pridáte sami, majú rovnaké právomoci.

::: warning Administrátori vidia každú firmu
Ak na jednom serveri alebo cloudovom účte vediete účtovníctvo viacerých klientov, ktorí spolu nesúvisia, nerobte zo zamestnancov klienta administrátorov: videli by vašich ostatných klientov. Osobe zodpovednej za firmu dajte rolu `Restricted user`, priraďte jej iba túto firmu a udeľte jej k nej `Full access`.
:::

## Pridanie používateľa

1. Na hornej lište kliknite na `Users`.
2. Kliknite na tlačidlo `New User`.

| Pole | Čo zadať |
|---|---|
| `Name` | Meno osoby |
| `Email address` | Potrebná na obnovenie hesla e-mailom |
| `Username` | Čo používateľ zadáva pri prihlásení. Ukladá sa malými písmenami |
| `Password` | Jeho prvé heslo. Môže si ho zmeniť |
| `Role` | `Administrator` alebo `Restricted user` |
| `Businesses` | Pre obmedzeného používateľa: ktoré firmy môže otvoriť |
| `Enforce multi-factor authentication` | Pri prihlásení vyžaduje kód z autentifikačnej aplikácie |

3. Kliknite na tlačidlo `Create`.

Obmedzený používateľ, ktorému bola priradená firma, ju môže otvoriť, ale nevidí v nej nič, kým mu nenastavíte povolenia.

Používateľ nemusí byť jedna osoba. Tím, ktorý si delí povinnosti, môže zdieľať jedno prihlásenie, ale `History` vám potom nepovie, kto z nich zmenu urobil.

## Nastavenie povolení

Na obrazovke `Users` kliknite na firmu pod menom používateľa. Alebo vo firme prejdite na `Settings` → `User Permissions`.

Zvoľte `Access type`:

| Typ prístupu | Čo dáva |
|---|---|
| `Full access` | Všetko v danej firme vrátane funkcií `Backup`, `History`, `Rename` a `Customize` |
| `Custom access` | Iba to, čo zaškrtnete |

Pri voľbe `Custom access` zaškrtávate jednotlivé **karty**, jednotlivé **výkazy** a jednotlivé **nastavenia**. Pre každú kartu zvolíte úroveň:

| Úroveň | Používateľ môže |
|---|---|
| `View` | Prezerať |
| `View, Create` | Prezerať a pridávať |
| `View, Create, Update` | Prezerať, pridávať a meniť |
| `View, Create, Update, Delete` | Všetko na danej karte |

Ak udelíte prístup ku karte `Bank and Cash Accounts`, môžete používateľa obmedziť aj na konkrétne účty.

### Kto môže nastavovať povolenia

Administrátori a každý obmedzený používateľ, ktorý má k firme `Full access`. Taký používateľ spravuje firmu úplne, vrátane povolení jej ostatných používateľov, v časti `Settings` → `User Permissions`: kliknite na tlačidlo `New User Permissions` a do poľa `Username` zadajte presne používateľské meno danej osoby. Nemôže však vytvárať používateľov ani im priraďovať firmy. To môže iba administrátor.

Povolenia sú uložené vo firme pri používateľskom mene. Môžete ich pripraviť skôr, než používateľ firmu dostane. Začnú platiť, keď mu ju administrátor priradí.

Používateľ s nastavením `Custom access` nemôže otvoriť `User Permissions`. Ak si používateľ s plným prístupom zmení vlastný prístup na `Custom access`, nemôže si ho zmeniť späť. Musí to urobiť administrátor.

### Príklady

| Osoba | Povolenia |
|---|---|
| Asistent predaja, ktorý vystavuje faktúry | `Customers`: Zobraziť, Vytvoriť, Aktualizovať. `Sales Invoices` a `Sales Quotes`: Zobraziť, Vytvoriť, Aktualizovať. Nič iné |
| Skladník | `Inventory Items`: Zobraziť. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Zobraziť, Vytvoriť |
| Vedúci výroby | `Inventory Items`: Zobraziť. `Production Orders`: Zobraziť, Vytvoriť |
| Správca pohľadávok, ktorý urguje platby | `Customers` a `Sales Invoices`: Zobraziť. `Receipts`: Zobraziť, Vytvoriť. `Credit Notes` a `Late Payment Fees`: Zobraziť, Vytvoriť, Aktualizovať. Výkaz o starnutí pohľadávok. Bez karty `Summary` |
| Niekto, kto sa stará o personálnu evidenciu | Iba `Employees` |
| Účtovník, ktorý vedie bežnú evidenciu | Väčšina kariet s úrovňou Zobraziť, Vytvoriť, Aktualizovať, Vymazať. Výkazy. Bez `Settings` → `Lock Date` |
| Váš účtovník | `Full access` |
| Majiteľ, ktorý sa chce iba pozerať | `Summary` a výkazy: Zobraziť |

Úroveň `View, Create` bez `Update` sa hodí pre záznamy, ktoré sa po zadaní nemajú meniť, napríklad príjmy: osoba môže záznam pridať, ale o opravu musí požiadať niekoho iného. Citlivé karty, ako `Capital Accounts` a `Payslips`, možno ponechať majiteľom.

Kto nemá ku karte prístup, kartu nevidí. Kto nemá prístup ku karte `Summary` a k výkazom, nevidí váš zisk.

## Kontrola toho, čo používateľ vidí

Na obrazovke `Users` vás tlačidlo `Impersonate` prihlási ako daného používateľa, takže vidíte presne to, čo vidí on. Odhlásením sa vrátite do svojho účtu.

## Prihlasovanie

Používatelia prejdú na adresu vášho servera alebo cloudového účtu, zadajú používateľské meno, kliknú na tlačidlo `Next`, potom zadajú heslo a kliknú na tlačidlo `Login`.

### Viacfaktorová autentifikácia

Ak je zaškrtnutá možnosť `Enforce multi-factor authentication`, používateľovi sa pri najbližšom prihlásení zobrazí QR kód. Naskenuje ho autentifikačnou aplikáciou v telefóne. Odvtedy je na prihlásenie potrebný aj šesťmiestny kód z aplikácie.

Zapnite ju aspoň pre administrátorov.

### Heslá

- Používatelia si menia vlastné heslo kliknutím na svoje meno na hornej lište.
- Administrátor môže na obrazovke `Users` nastaviť nové heslo komukoľvek.
- V serverovej verzii sa na prihlasovacej obrazovke zobrazí odkaz `Forgot password?`, ak bol server nastavený na odosielanie e-mailov. Pozrite si [Serverová verzia](/admin/server-edition/).

## Keď niekto odíde

Vymažte jeho používateľa na obrazovke `Users` alebo mu zmeňte heslo. To, čo zadal, zostáva a `History` pri tom naďalej ukazuje jeho meno.

## Kto čo urobil

`History`, vpravo hore v každej firme, zaznamenáva každé vytvorenie, zmenu a vymazanie spolu s menom používateľa a časom. Pozrite si [História, aktualizácie a údržba](/admin/history-and-updates/).

## Vaše logo na prihlasovacej obrazovke

Na obrazovke `Users` môžete tlačidlom s obrázkom vedľa tlačidla `New User` nahrať logo, ktoré sa zobrazí na prihlasovacej stránke. Súbor musí byť vo formáte PNG a menší než 1 MB.

Pre celú inštaláciu je jedno prihlasovacie logo. Vidí ho každý používateľ každej firmy, takže účtovnícka kancelária, ktorá hostuje svojich klientov, tam môže zobraziť vlastné logo. Nijako nesúvisí s logom tlačeným na dokladoch firmy, ktoré sa nastavuje v časti `Settings` → `Business Details`.

## Zákazníci, ktorí si prezerajú vlastné faktúry

To je iná funkcia: portál pre zákazníkov. Pozrite si [Zákazníci](/sales/customers/).
