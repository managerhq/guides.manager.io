---
title: "Uživatelé a oprávnění"
description: "V serverové a cloudové edici dejte každému člověku vlastní přihlášení a rozhodněte, co smí vidět a dělat."
sourceHash: "51271923cc98"
---
Desktopová edice má jednoho uživatele, který může všechno, a žádné přihlašování. Karta `Users` vám tam jen sdělí, že přístup pro více uživatelů vyžaduje serverovou nebo cloudovou edici.

V **serverové a cloudové edici** má každý člověk vlastní uživatelské jméno a heslo a vy rozhodujete, co kdo smí vidět.

## Dvě role

| Role | Může |
|---|---|
| `Administrator` | Vidět každou firmu. Přidávat a odstraňovat firmy. Přidávat, měnit a odstraňovat uživatele |
| `Restricted user` | Vidět jen firmy, které mu přidělíte, a v každé z nich jen to, co mu povolíte |

Administrátorů mějte co nejméně.

Uživatel s uživatelským jménem „administrator“ je vestavěný. Existuje vždy a vždy je administrátorem. Ostatní administrátoři, které přidáte sami, mají stejné pravomoci.

::: warning Administrátoři vidí každou firmu
Vedete-li na jednom serveru nebo cloudovém účtu účetnictví několika klientů, kteří spolu nesouvisejí, nedělejte ze zaměstnanců klienta administrátory: viděli by vaše ostatní klienty. Člověku, který má firmu na starosti, dejte roli `Restricted user`, přidělte mu jen tuto firmu a nastavte mu k ní `Full access`.
:::

## Přidání uživatele

1. Klikněte na horní liště na `Users`.
2. Klikněte na `New User`.

| Pole | Co zadat |
|---|---|
| `Name` | Jméno člověka |
| `Email address` | Je potřeba pro obnovení hesla e-mailem |
| `Username` | Co uživatel píše při přihlášení. Ukládá se malými písmeny |
| `Password` | Jeho první heslo. Může si ho změnit |
| `Role` | `Administrator` nebo `Restricted user` |
| `Businesses` | U omezeného uživatele: které firmy smí otevřít |
| `Enforce multi-factor authentication` | Při přihlášení vyžaduje kód z ověřovací aplikace |

3. Klikněte na `Create`.

Omezený uživatel, kterému jste přidělili firmu, ji může otevřít, ale neuvidí v ní nic, dokud mu nenastavíte oprávnění.

Uživatel nemusí být jeden člověk. Tým, který si dělí povinnosti, může sdílet jedno přihlášení, ale `History` vám pak neřekne, kdo z nich změnu provedl.

## Nastavení oprávnění

Na obrazovce `Users` klikněte na firmu pod jménem uživatele. Nebo ve firmě přejděte na `Settings` → `User Permissions`.

Zvolte `Access type`:

| Typ přístupu | Dává |
|---|---|
| `Full access` | Všechno v dané firmě, včetně funkcí `Backup`, `History`, `Rename` a `Customize` |
| `Custom access` | Jen to, co zaškrtnete |

S volbou `Custom access` zaškrtáváte jednotlivé **karty**, jednotlivé **sestavy** a jednotlivá **nastavení**. U každé karty zvolíte úroveň:

| Úroveň | Uživatel může |
|---|---|
| `View` | Dívat se |
| `View, Create` | Dívat se a přidávat |
| `View, Create, Update` | Dívat se, přidávat a měnit |
| `View, Create, Update, Delete` | Všechno na dané kartě |

Pokud dáte přístup ke kartě `Bank and Cash Accounts`, můžete uživatele také omezit na určité účty.

### Kdo může nastavovat oprávnění

Administrátoři a každý omezený uživatel, který má k firmě `Full access`. Takový uživatel spravuje firmu úplně, včetně oprávnění jejích ostatních uživatelů, v části `Settings` → `User Permissions`: klikne na `New User Permissions` a do pole `Username` napíše uživatelské jméno daného člověka přesně. Nemůže ale vytvářet uživatele ani jim přidělovat firmy. To může jen administrátor.

Oprávnění jsou uložena ve firmě, u uživatelského jména. Můžete je připravit dřív, než uživatel firmu dostane. Začnou platit, jakmile mu ji administrátor přidělí.

Uživatel s přístupem `Custom access` nemůže otevřít `User Permissions`. Pokud si uživatel s plným přístupem změní vlastní přístup na `Custom access`, nemůže ho změnit zpět. Musí to udělat administrátor.

### Příklady

| Osoba | Oprávnění |
|---|---|
| Prodejní asistent, který vystavuje faktury | `Customers`: Zobrazit, Vytvořit, Aktualizovat. `Sales Invoices` a `Sales Quotes`: Zobrazit, Vytvořit, Aktualizovat. Nic dalšího |
| Skladník | `Inventory Items`: Zobrazit. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Zobrazit, Vytvořit |
| Vedoucí výroby | `Inventory Items`: Zobrazit. `Production Orders`: Zobrazit, Vytvořit |
| Pracovník správy pohledávek, který urguje platby | `Customers` a `Sales Invoices`: Zobrazit. `Receipts`: Zobrazit, Vytvořit. `Credit Notes` a `Late Payment Fees`: Zobrazit, Vytvořit, Aktualizovat. Sestava „Stárnoucí pohledávky“. Bez přístupu k `Summary` |
| Někdo, kdo se stará o personální záznamy | Jen `Employees` |
| Účetní, který vede běžné účetnictví | Většina karet s úrovní Zobrazit, Vytvořit, Aktualizovat, Smazat. Sestavy. Bez přístupu k `Settings` → `Lock Date` |
| Váš externí účetní | `Full access` |
| Majitel, který se chce jen dívat | `Summary` a sestavy: Zobrazit |

Úroveň `View, Create` bez `Update` se hodí pro záznamy, které se po zadání nemají měnit, například příjmy: člověk může záznam přidat, ale o opravu musí požádat někoho jiného. Citlivé karty, například `Capital Accounts` a `Payslips`, lze ponechat majitelům.

Člověk, který ke kartě nemá přístup, tuto kartu nevidí. Člověk bez přístupu k `Summary` a k sestavám nevidí váš zisk.

## Kontrola toho, co uživatel vidí

Na obrazovce `Users` vás tlačítko `Impersonate` přihlásí jako daného uživatele, takže vidíte přesně to, co on. Ke svému účtu se vrátíte odhlášením.

## Přihlašování

Uživatelé přejdou na adresu vašeho serveru nebo cloudového účtu, zadají uživatelské jméno, kliknou na `Next`, potom zadají heslo a kliknou na `Login`.

### Vícefaktorové ověřování

Je-li zaškrtnuto `Enforce multi-factor authentication`, zobrazí se uživateli při příštím přihlášení QR kód. Naskenuje ho ověřovací aplikací v telefonu. Od té chvíle je k přihlášení potřeba také šestimístný kód z aplikace.

Zapněte ho aspoň administrátorům.

### Hesla

- Uživatelé si mění vlastní heslo kliknutím na své jméno na horní liště.
- Administrátor může na obrazovce `Users` nastavit nové heslo komukoli.
- V serverové edici se na přihlašovací obrazovce objeví odkaz `Forgot password?`, pokud je server nastaven tak, aby odesílal e-maily. Viz [Serverová edice](/admin/server-edition/).

## Když někdo odejde

Smažte jeho uživatele na obrazovce `Users`, nebo mu změňte heslo. Co zadal, zůstane a `History` u toho dál ukazuje jeho jméno.

## Kdo co udělal

`History`, vpravo nahoře v každé firmě, zaznamenává každé vytvoření, změnu a smazání se jménem uživatele a časem. Viz [Historie, aktualizace a údržba](/admin/history-and-updates/).

## Vaše logo na přihlašovací obrazovce

Na obrazovce `Users` můžete tlačítkem s obrázkem vedle `New User` nahrát logo, které se zobrazí na přihlašovací stránce. Soubor musí být ve formátu PNG a menší než 1 MB.

Pro celou instalaci je jedno přihlašovací logo. Vidí ho každý uživatel každé firmy, takže účetní kancelář, která hostuje své klienty, tam může ukázat vlastní logo. Nemá nic společného s logem tištěným na dokladech firmy, které se nastavuje v části `Settings` → `Business Details`.

## Zákazníci, kteří si prohlížejí své faktury

To je jiná funkce: portál pro zákazníky. Viz [Zákazníci](/sales/customers/).
