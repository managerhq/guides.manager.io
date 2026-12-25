---
title: "Konto nerazvrščenih knjižb"
description: "Kaj je konto nerazvrščenih knjižb, kaj nanj prinese zneske in kako ga izpraznite."
sourceHash: "a7119c5a9774"
---
Konto `Suspense` je mesto, kamor Manager postavi znesek, kadar ne ve, kam ta sodi. Omogoča vam, da nedokončano delo shranite, ne da bi se knjige porušile.

Na zavihku `Summary` se pokaže pod naslovom `Equity`, in to samo takrat, ko ima saldo. **Urejene knjige nimajo vrstice Nerazvrščene knjižbe.**

Konta `Suspense` ne morete ustvariti, preimenovati, premakniti ali izbrisati in ni naveden v kontnem načrtu. Kjer koli obrazec v praznem polju za konto s sivo barvo kaže `Suspense`, bo znesek šel tja, dokler ne izberete česa drugega.

## Kaj prinese zneske na konto nerazvrščenih knjižb

| Vzrok | Kako ga odpravite |
|---|---|
| Vrstica na prejemu, plačilu ali računu nima izbranega ne polja `Account` ne polja `Item` | Odprite dokument in izberite konto |
| Uvožene bančne transakcije, ki še niso razvrščene | Razvrstite jih: glejte [Uvoz bančnih izpiskov](/banking/import-bank-statements/) |
| Vrstica uporablja nadzorni konto, analitični konto pa manjka, na primer `Accounts receivable` brez stranke ali `Fixed assets, at cost` brez sredstva | Izberite stranko, dobavitelja, sredstvo, zaposlenega ali drug analitični konto |
| Temeljnica, pri kateri se zneski v breme in v dobro razlikujejo | Popravite temeljnico |
| Prejem ali plačilo z označeno možnostjo `Fixed total`, pri katerem se vrstice ne seštejejo v skupni znesek | Popravite vrstice ali skupni znesek |
| Prejem ali plačilo brez izbranega bančnega računa | Izberite račun |
| Artikel, ki se ne vodi v zalogah, brez nastavljenega konta | Nastavite konto na artiklu pod `Settings` → `Non-inventory Items` |
| Postavka plačilne liste brez nastavljenega konta | Nastavite konto pod `Settings` → `Payslip Items` |
| Zahtevek za povračilo stroškov (v Managerju »plačani izdatek«), pri katerem v polju `Paid by` ni izbrano nič | Odprite zahtevek in izberite, kdo je plačal |

## Praznjenje

1. Na zavihku `Summary` kliknite saldo konta `Suspense`.
2. Manager našteje vse transakcije, ki prispevajo k njemu.
3. Vsako odprite z gumbom `Edit` in jo dopolnite.

Ko je popravljena zadnja, vrstica izgine.

::: warning Konta nerazvrščenih knjižb ne praznite s temeljnico
Temeljnica, ki saldo prestavi drugam, vrstico odstrani, vse pomanjkljive transakcije pa pusti take, kot so bile. Bilanca stanja in izkaz poslovnega izida sta potem oba napačna, težave pa je veliko težje najti. Popravite same transakcije.
:::

::: tip Veliko naenkrat
Če je na kontu nerazvrščenih knjižb iz istega razloga več deset transakcij, na primer na stotine uvoženih bančnih vrstic, jih ne popravljajte ene za drugo. Za uvožene vrstice uporabite [bančna pravila](/banking/bank-rules/), za vse drugo pa ukaz `Batch Update`. Glejte [Seznami in orodja za množično obdelavo](/customize/lists-and-bulk-tools/).
:::

## Ali naj kdaj namenoma knjižim na konto nerazvrščenih knjižb?

Včasih, za kratek čas. Če prispe denar in še ne veste, čemu je namenjen, je vnos brez konta boljši od ugibanja: znesek bo ostal na kontu `Suspense`, kjer ga ne morete pozabiti. Ko izveste, se vrnite in ga popravite.

Ne uporabljajte ga kot stalno mesto za kar koli in izpraznite ga, preden pripravite poročila za davčni obračun ali za svojega računovodjo.
