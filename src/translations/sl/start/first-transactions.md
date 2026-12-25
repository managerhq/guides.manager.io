---
title: "Vaše prve transakcije"
description: "Polurni sprehod. Dodajte bančni račun, vnesite plačilo in prejem, izdajte račun stranki, prejmite plačilo in preberite rezultat na zavihku Povzetek."
sourceHash: "a1d2e2c4a81c"
---
Ta sprehod novo, prazno podjetje popelje skozi opravila, ki jih večina podjetij opravlja vsak teden. Če želite, uporabite poskusno podjetje: na zaslonu `Businesses` ustvarite podjetje z imenom »Vaja« in ga pozneje odstranite. Glejte [Vadite v poskusnem podjetju](/start/practice-business/).

## 1. Vklopite zavihke

Kliknite `Customize` in označite `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` in `Sales Invoices`. Kliknite `Update`.

## 2. Dodajte bančni račun

1. Odprite `Bank and Cash Accounts` in kliknite `New Bank or Cash Account`.
2. V polje `Name` vpišite, kako računu pravite, na primer »Poslovni račun«.
3. Kliknite `Create`.

Račun se začne z ničlo. Če je na vašem pravem računu že denar, to Managerju sporočite v `Settings` → `Starting Balances`. Glejte [Otvoritveni saldi](/accountants/starting-balances/). Za ta sprehod pustite ničlo.

Zdaj poglejte zavihek `Summary`. Pod naslovom `Assets` se je pojavila nova vrstica: `Cash & cash equivalents`. Ta konto je Manager dodal namesto vas.

## 3. Vnesite denar, ki ga je vložil lastnik

S praznega računa ne morete plačevati, zato najprej vnesite lastnikov denar.

1. Z gumbom `Customize` vklopite zavihek `Capital Accounts`, ga odprite, kliknite `New Capital Account`, vnesite ime lastnika in kliknite `Create`.
2. Odprite `Receipts` in kliknite `New Receipt`.
3. Nastavite polje `Date`. V polju `Received in` izberite svoj bančni račun.
4. V prvi vrstici v polju `Account` izberite `Capital Accounts`, nato izberite lastnika.
5. Kot znesek vnesite 5,000. Kliknite `Create`.

Na zavihku `Summary` znaša `Cash & cash equivalents` 5,000.00 in prav toliko `Capital Accounts` pod naslovom `Equity`. Dobiček je še vedno nič: lastnikov denar ni prihodek.

## 4. Ustvarite konto stroškov in plačajte račun

Manager nima vnaprej pripravljenega seznama kontov prihodkov in stroškov. Ustvarite tiste, ki jih vaše podjetje potrebuje.

1. Pojdite na `Settings` → `Chart of Accounts`.
2. Na strani `Profit and Loss Statement` kliknite `New Account`.
3. Poimenujte ga »Najemnina« in kliknite `Create`. Enako naredite za »Prodaja« in »Pisarniški material«.

Zdaj plačajte najemnino:

1. Odprite `Payments` in kliknite `New Payment`.
2. Nastavite polje `Date` in v polju `Paid from` izberite bančni račun.
3. V polju `Payee` izberite `Other` in vpišite ime najemodajalca.
4. V vrstici v polju `Account` izberite `Rent` in vnesite 800.
5. Kliknite `Create`.

`Summary` zdaj med stroški kaže `Rent` 800.00, čisto izgubo 800.00 in 4,200.00 na banki.

## 5. Izdajte račun stranki

1. Odprite `Customers`, kliknite `New Customer`, vnesite ime in kliknite `Create`.
2. Odprite `Sales Invoices` in kliknite `New Sales Invoice`.
3. Nastavite polje `Issue date` in izberite stranko v polju `Customer`.
4. V vrstici izpolnite polje `Description`, v polju `Account` izberite `Sales`, v polje `Qty` vnesite 1 in v polje `Unit price` 1,500.
5. Kliknite `Create`.

Zdaj gledate račun tako, kot ga bo videla stranka. Pošljete ga z gumbi `Print`, `PDF` ali `Email`.

Preverite `Summary`: `Accounts receivable` znaša 1,500.00 in `Sales` 1,500.00. Imate 700.00 dobička, stanje na banki pa se ni spremenilo. Prodaja šteje od datuma računa, ne glede na to, ali ste plačilo že prejeli.

Na seznamu `Sales Invoices` ima račun v stolpcu `Balance due` znesek 1,500.00.

## 6. Prejmite plačilo

1. Račun odprite z gumbom `View`.
2. Kliknite `Copy to`, nato `New Receipt`.
3. Manager izpolni stranko, konto `Accounts receivable`, račun in znesek, ki je še odprt. V polju `Received in` izberite bančni račun in nastavite polje `Date`.
4. Kliknite `Create`.

Status računa je zdaj `Paid in full`. Na zavihku `Summary` je `Accounts receivable` spet nič, na banki pa je 5,700.00. Dobiček je še vedno 700.00, saj je plačilo samo spremenilo eno sredstvo (terjatev do stranke) v drugo (denar).

## 7. Preberite rezultat

Vaš zavihek `Summary` bi moral kazati:

| Bilanca stanja | | Izkaz poslovnega izida | |
|---|--:|---|--:|
| Denarna sredstva | 5,700.00 | Prodaja | 1,500.00 |
| Kapitalski računi | 5,000.00 | Najemnina | 800.00 |
| Prehodni konto kapitala | 700.00 | Čisti dobiček (izguba) | 700.00 |

`Retained earnings` je Managerjevo ime za dobiček, ki ga je podjetje zadržalo. Vedno je enak vsemu dosedanjemu dobičku, zato je bilanca stanja uravnotežena: 5,700 sredstev, 5,000 od lastnika in 700 zasluženih.

Kliknite katero koli številko. Vsaka odpre transakcije, ki so za njo.

## Kaj ste se naučili

- Denar, ki pride, je **prejem**. Denar, ki gre, je **plačilo**. Vsak potrebuje bančni ali gotovinski račun in konto, ki pove, za kaj je šlo.
- **Izdani račun** zabeleži prihodek na dan, ko zaračunate, in dolg stranke. **Prejem** na konto `Accounts receivable` ta dolg zapre.
- Nekatere konte ustvari Manager. Konte prihodkov in stroškov ustvarite vi.
- `Summary` vedno kaže trenutno stanje. Ničesar ni treba posebej knjižiti ali zaključevati.

## Kam naprej

- [Nastavitev za resno delo](/start/setup-checklist/)
- [Bančni in gotovinski računi](/banking/bank-accounts/)
- [Izdani računi](/sales/sales-invoices/)
- [Računovodstvo v desetih minutah](/concepts/the-big-picture/), če so vam bile zgornje besede nove
