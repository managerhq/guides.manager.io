---
title: "Kontni načrt"
description: "Kako sestavite svoj seznam kontov. Skupine, vmesni seštevki, konti, ki jih Manager doda sam, in kako razporeditev določa vaša poročila."
sourceHash: "ec0c81c82ef0"
---
Kontni načrt je seznam kontov, na katere se razvrščajo vaše transakcije. V Managerju je hkrati tudi razporeditev vašega zavihka `Summary`, bilance stanja in izkaza poslovnega izida: vrstni red, ki ga določite tukaj, je vrstni red, v katerem so prikazani.

Odprete ga pod `Settings` → `Chart of Accounts`.

## Dve strani

Zaslon ima dve polji.

| Polje | Vsebuje | Gumbi |
|---|---|---|
| `Balance Sheet` | Tri stalne naslove: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Vaše skupine in konte prihodkov in stroškov | `New Group`, `New Account`, `New Total` |

Vsaka vrstica ima gumb `Edit` in puščici za premik navzgor ali navzdol.

»Vrste konta« ni treba izbirati. Konto je sredstvo zato, ker ste ga postavili pod `Assets`. Strošek je zato, ker ste ga uvrstili v skupino stroškovnih kontov.

Naslovov `Assets` in `Liabilities` ni mogoče preimenovati. Naslov `Equity` je mogoče: kliknite `Edit` ob njem in ga poimenujte na primer »Sredstva članov« za društvo ali »Zbrana sredstva« za dobrodelno organizacijo.

## Načrtujte, preden gradite

Kontni načrt določa, kaj vam poročila lahko povedo, zato mu namenite nekaj minut, preden začnete vnašati transakcije.

- **Izhajajte iz obrazcev, ki jih morate oddati.** Če davčni obračun zahteva ločen prikaz stroškov motornih vozil in potnih stroškov, naj bosta to ločena konta. Veliko lažje je knjižiti na konte, ki se ujemajo z obrazcem, kot tik pred rokom deliti en konto.
- **Premislite, kaj boste želeli primerjati.** Za vsak podatek, ki ga želite spremljati iz meseca v mesec ali iz leta v leto, naredite en konto. Ne zbirajte podrobnosti, ki jih ne boste nikoli uporabili.
- **Delajte konte, ki trajajo.** Konta, ki ima transakcije, ni mogoče izbrisati. »Dogodki« je dober konto. »Dobrodelna večerja 2026« ni: v vaših izkazih bo še čez leta. Za enkratne posle uporabite [projekt](/accountants/divisions-and-projects/) in nikoli ne odpirajte konta za vsako stranko posebej.
- **Zapišite, kaj sodi kam.** Ena vrstica na konto, ki pove, katere transakcije sodijo nanj, pomaga tistemu, ki bo knjige vodil za vami.

::: tip Preizkusite v testnem podjetju
Ustvarite drugo podjetje (Manager mu pravi »podjem«), v njem sestavite kontni načrt in vnesite peščico značilnih transakcij. Oglejte si zavihek `Summary` in poročila. Testno podjetje je lažje zavreči kot preurejati prave knjige.
:::

## Dodajanje prihodkovnega ali stroškovnega konta

1. Na strani `Profit and Loss Statement` kliknite `New Account`.
2. Izpolnite obrazec in kliknite `Create`.

| Polje | Kaj naredi |
|---|---|
| `Name` | Kako se konto imenuje na zaslonu in v poročilih |
| `Code` | Neobvezno. Če uporabljate kode, je konto na seznamih prikazan kot »Koda - Naziv« |
| `Group` | V kateri skupini je. Konto brez skupine je prikazan pod naslovom `Uncategorized` |
| `Cash Flow Statement` | Ali se gibanja štejejo med poslovanje, naložbe ali financiranje |
| `Autofill` → `Line description` | Besedilo, ki se vpiše v vrstico, ko izberete ta konto |
| `Autofill` → `Tax Code` | Davčna koda (na zaslonu »Davek«), ki se vpiše v vrstico, ko izberete ta konto. Prikazano, ko imate vsaj eno davčno kodo |
| `Inactive` | Skrije konto s seznamov, ne da bi posegal v njegovo zgodovino |

::: tip Začnite z malo konti
Konto ustvarite takrat, ko bi želeli njegov seštevek videti v poročilu. »Stroški motornih vozil« je uporaben konto. Ločen konto za vsako vozilo je le redko: za to uporabite [projekte ali oddelke](/accountants/divisions-and-projects/) ali nastavljivo polje.
:::

## Skupine in seštevki na strani poslovnega izida

Skupine zbirajo konte pod naslovom z vmesnim seštevkom. Ko ustvarite skupino, določite, ali je to `Income group`, `Expense group` ali `Subgroup of` druge skupine.

Gumb `New Total` doda vrstico s tekočim seštevkom med skupinami. Tako dobite večstopenjski izkaz:

| Vrstica | Vrsta |
|---|---|
| Prodaja | Skupina prihodkovnih kontov |
| Nabavna vrednost prodanega blaga | Skupina stroškovnih kontov |
| **Kosmati dobiček** | Seštevek |
| Stroški poslovanja | Skupina stroškovnih kontov |
| **Dobiček iz poslovanja** | Seštevek |
| Drugi prihodki | Skupina prihodkovnih kontov |
| Stroški financiranja | Skupina stroškovnih kontov |
| **Čisti dobiček (izguba)** | Končni seštevek, ki je vedno tam. Lahko ga preimenujete |

## Dodajanje konta bilance stanja

Na strani `Balance Sheet` kliknite `New Account`. Polja so enaka. Lastne konte bilance stanja uporabite za stvari, za katere Manager nima namenske funkcije, na primer za posojilo, vnaprej plačane stroške, vnaprej vračunane stroške ali plačano varščino.

Z gumbom `New Group` naredite naslove, kot sta »Kratkoročna sredstva« in »Dolgoročna sredstva«. Skupine so lahko znotraj skupin.

Preden ustvarite konto bilance stanja, preverite, ali Manager zanj že nima funkcije:

| Za | Namesto navadnega konta uporabite |
|---|---|
| Bančne račune, gotovino, kreditne kartice | Zavihek `Bank and Cash Accounts` |
| Denar, ki vam ga dolgujejo stranke | `Customers` in `Sales Invoices` |
| Denar, ki ga dolgujete dobaviteljem | `Suppliers` in `Purchase Invoices` |
| Opremo in vozila | `Fixed Assets` |
| Zaloge | `Inventory Items` |
| Vložke in dvige lastnikov | `Capital Accounts` |
| Več posojil ali varščin iste vrste | `Special Accounts` |
| Plače, ki jih dolgujete zaposlenim | `Employees` in `Payslips` |

Vsaka od teh funkcij vodi saldo za vsak bančni račun, stranko, sredstvo ali osebo posebej, česar navaden konto ne zmore.

::: warning Ne delajte lastnega konta terjatev
Če ustvarite navaden konto z imenom »Konti prejemov«, Manager izdanih računov ne more povezati s strankami, razvrstiti dolgovanih zneskov po starosti ali uporabiti predplačila oziroma preplačila za račun. Enako velja za doma narejen konto »Konti plačil«. Dodajte stranko ali dobavitelja in pojavil se bo pravi konto.
:::

## Konti, ki jih Manager doda namesto vas

Ko začnete uporabljati neko funkcijo, se konti, ki jih ta potrebuje, pojavijo v kontnem načrtu. Lahko jih preimenujete, jim dodelite kodo in jih premaknete v drugo skupino. Dokler je funkcija v uporabi, jih ne morete izbrisati. Preimenovan vgrajeni konto na tem zaslonu ob novem imenu še vedno kaže prvotno ime, prečrtano, tako da vedno veste, za kateri konto gre. Primeri:

| Konto | Pojavi se, ko |
|---|---|
| `Retained earnings` | Vedno |
| `Cash & cash equivalents` | Dodate bančni ali gotovinski račun |
| `Accounts receivable` | Dodate stranko |
| `Accounts payable` | Dodate dobavitelja |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Dodate artikel na zalogi |
| `Tax payable` | Dodate davčno kodo s stopnjo |
| `Employee clearing account` | Dodate zaposlenega |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Dodate opredmeteno sredstvo |
| `Capital Accounts` | Dodate kapitalski račun |
| `Foreign exchange gains (losses)` | Dodate tujo valuto |

Celoten seznam je na strani [Vgrajeni konti](/reference/built-in-accounts/).

::: tip Vgrajene konte razporedite vnaprej
Vgrajeni konto se pojavi šele, ko ima njegova funkcija kakšen zapis. Če ga želite umestiti, preimenovati in mu dodeliti kodo, še preden začnete, dodajte en zapis že zdaj: bančni račun, stranko, opredmeteno sredstvo. Konto se pojavi in lahko ga razporedite.
:::

## Urejanje vrstnega reda

Konte in skupine premikate s puščicama v vsaki vrstici. Vrstni red tukaj je vrstni red na zavihku `Summary` in v računovodskih izkazih. Običajno so sredstva razvrščena od najbolj do najmanj likvidnih (banka, terjatve, zaloge, opredmetena sredstva), obveznosti pa od tistih, ki zapadejo najprej, do tistih, ki zapadejo najpozneje.

## Poznejše spreminjanje kontnega načrta

- **Preimenovanje ali premik** konta je varen kadar koli. Poročila za prejšnja obdobja uporabijo novo ime in mesto, ker se glavna knjiga vsakič izračuna na novo.
- **Združevanje** dveh kontov: gumba za združevanje ni. Z ukazom `Batch Recode` na zavihkih, ki vsebujejo transakcije, ali z iskanjem in prekodiranjem prestavite transakcije z enega konta na drugega in nato izbrišite praznega. Glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).
- **Brisanje** konta deluje samo, če ga nič ne uporablja. Sicer ga označite z možnostjo `Inactive`.

## Pripravljeni kontni načrti

Če ne želite začeti iz nič, poglejte pod `Extensions` (tako Manager na zaslonu imenuje razširitve) v zgornji vrstici. Tam je graditelj kontnega načrta, nekateri paketi za posamezne države pa kontni načrt že vsebujejo. Glejte [Razširitve](/customize/extensions/).
