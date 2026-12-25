---
title: "Zaključek leta in zadržani dobiček"
description: "Manager nima zaključne knjižbe. Kako deluje zadržani dobiček, kaj storiti ob koncu poslovnega leta in kontrolni seznam."
navTitle: "Zaključek leta"
sourceHash: "44fa56712d7b"
---
V mnogih računovodskih sistemih »zaključite leto«: postopek prenese dobiček leta v zadržani dobiček in prihodkovne ter stroškovne konte postavi na nič. Manager takega postopka nima, ker ga ne potrebuje.

## Kako deluje

Vsak znesek, knjižen na prihodkovni ali stroškovni konto, se v istem trenutku upošteva tudi v zadržanem dobičku v bilanci stanja. Manager ga prikazuje kot konto `Retained earnings`.

Torej:

- **Bilanca stanja vedno vključuje dobiček do tega dne.** Na kateri koli datum je `Retained earnings` ves dobiček in vsa izguba, kdaj koli evidentirana do tega datuma, in vse, kar je bilo knjiženo neposredno na konto `Retained earnings`.
- **Izkaz poslovnega izida samo sešteje obdobje med dvema datumoma.** Za obdobje od 1. januarja do 31. decembra prikaže to leto. Novo leto se začne z ničlo zato, ker zahtevate druge datume.

::: owner
Pomislite na avto. Števec kilometrov kaže vse kilometre, kdaj koli prevožene: to je zadržani dobiček. Dnevni števec kaže kilometre od trenutka, ko ste se nazadnje odločili začeti šteti: to je izkaz poslovnega izida. Začetek novega leta je pritisk na gumb dnevnega števca. S števcem kilometrov se ne zgodi nič.
:::

Na zavihku `Summary` je `Net profit (loss)` na desni že vključen v `Retained earnings` na levi.

## Kaj v Managerju pomeni »prehod v novo leto«

Eno stvar: spremenite datume, ki jih gledate.

1. Na zavihku `Summary` kliknite `Edit`.
2. Označite `Show balances for specified period`.
3. V polje `From` vnesite prvi dan novega poslovnega leta.
4. Kliknite `Update`.

Za poročila ustvarite novo poročilo ali podvojite lansko in mu spremenite datume.

## Dobiček leta ločeno od prejšnjih let

Bilanca stanja kaže en sam znesek na kontu `Retained earnings`. Če želite videti, kako je sestavljen, uporabite `Reports` → `Statement of Changes in Equity`. Za zadržani dobiček prikaže saldo na začetku obdobja, dobiček ali izgubo obdobja, druga gibanja in saldo na koncu.

## Prenos dobička lastnikom

Kaj se zgodi z dobičkom, je odvisno od vrste podjetja. Nič od tega ni samodejno.

| Podjetje | Kaj se običajno zgodi | Kako |
|---|---|---|
| Samostojni podjetnik | Dobiček pripada lastniku. Mnogi ga pustijo na kontu `Retained earnings`; nekateri ga prenesejo na lastnikov kapitalski račun | Temeljnica: v breme konta `Retained earnings`, v dobro konta `Capital Accounts` → lastnik |
| Osebna družba | Dobiček se razdeli med družbenike v skladu s pogodbo | Temeljnica: v breme konta `Retained earnings`, v dobro kapitalskega računa vsakega družbenika |
| Kapitalska družba | Dobiček ostane na kontu `Retained earnings`, dokler ni razglašena dividenda | Temeljnica: v breme konta `Retained earnings`, v dobro konta »Obveznosti za dividende« |

Primeri z zneski so v vodniku [Temeljnice](/accountants/journal-entries/).

## Preprostejša ureditev za samostojne podjetnike

Če ste edini lastnik, je ves dobiček vaš in prav tako vse, kar je na kontu `Retained earnings`. Tedaj lahko povsem shajate brez kapitalskih računov in prenosov ob koncu leta.

1. Pojdite na `Settings` → `Chart of Accounts`, kliknite `Edit` ob kontu `Retained earnings` in ga preimenujte, na primer v »Lastnikov kapital«.
2. Ko v podjetje vložite denar, prejem evidentirajte na tem kontu. Ko denar dvignete, na njem evidentirajte plačilo.
3. Tem vrsticam dajte dosleden opis, na primer »Dvigi« in »Vložena sredstva«.

Bilanca stanja ima potem eno samo vrstico kapitala. Če želite videti, koliko ste letos dvignili, ustvarite poročilo `Statement of Changes in Equity` za to leto: gibanja na kontu so sešteta po opisu, zato so vse vrstice z opisom »Dvigi« prikazane kot en znesek ob dobičku leta.

To ustreza samo podjetju z enim lastnikom. Pri družbenikih ali delničarjih morate poznati delež vsake osebe in temu so namenjeni [kapitalski računi](/assets/capital-accounts/).

## Kontrolni seznam ob koncu leta

| Korak | Vodnik |
|---|---|
| Uskladite vsak bančni račun z njegovim izpiskom na datum konca leta | [Uskladitev bančnega računa](/banking/reconciliation/) |
| Izpraznite konto `Suspense` in razvrstite nerazvrščene bančne transakcije | [Konto nerazvrščenih knjižb](/accountants/suspense/) |
| Preglejte poročilo `Aged Receivables`. Odpišite terjatve, ki ne bodo plačane | [Stranke](/sales/customers/) |
| Preglejte poročilo `Aged Payables`. Preverite, ali so vneseni vsi računi dobaviteljev | [Dobavitelji](/purchases/suppliers/) |
| Preštejte zalogo. Odpišite primanjkljaje. Zaženite postopek `Inventory Cost Correction` | [Vrednotenje zalog](/inventory/costing/) |
| Vnesite amortizacijo za leto | [Opredmetena sredstva in amortizacija](/assets/fixed-assets/) |
| Vnesite vnaprej vračunane stroške in predplačila | [Temeljnice](/accountants/journal-entries/) |
| Vnesite menjalne tečaje na datum konca leta, če imate tuje valute | [Nastavitev valut](/currencies/setup/) |
| Konto `Tax payable` preverite s svojimi davčnimi obračuni | [Davčna poročila](/tax/tax-reports/) |
| Pripravite izkaz poslovnega izida, bilanco stanja in bruto bilanco | [Računovodski izkazi](/reports/financial-statements/) |
| Naredite varnostno kopijo in jo shranite | [Varnostno kopiranje in obnovitev](/admin/backup/) |
| Datum zaklepanja nastavite na datum konca leta | [Datum zaklepanja](/accountants/lock-date/) |
| Obdobje zavihka `Summary` premaknite v novo leto | Zgoraj |
