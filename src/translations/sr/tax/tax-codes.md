---
title: "Poreske šifre"
description: "Podesite porez na promet, PDV ili GST. Stope, složeni porezi, prenos poreske obaveze i konto na kome se porez prikuplja."
sourceHash: "c373a0837853"
---
Ako obračunavate porez na promet, PDV ili GST, ili možete da povratite porez na ono što kupujete, to Manageru saopštavate poreskim šiframa. Poreska šifra je stopa sa nazivom koju stavljate na red transakcije. Manager zatim obračunava porez i vodi tekući zbir onoga što dugujete poreskom organu. Spisak poreskih šifara Manager na ekranu naziva „Poreske stope“.

Ako niste obveznik nijednog takvog poreza, preskočite ovaj odeljak. Kada nema poreskih šifara, polja za porez se ne pojavljuju.

::: tip Najpre proverite da li postoji gotovo podešavanje
Otvorite `Extensions` na gornjoj traci. Za mnoge zemlje postoji paket koji umesto vas kreira odgovarajuće poreske šifre, a ponekad i izveštaje za poresku prijavu. Pogledajte [Dodaci](/customize/extensions/).
:::

## Kako porez funkcioniše u vašim knjigama

Porez koji obračunavate kupcima nije vaš prihod. Prikupljate ga za državu. Porez koji plaćate dobavljačima, ako možete da ga odbijete, nije vaš trošak. Oba idu na jedan konto bilansa stanja, `Tax payable`:

- Porez na prodaju povećava ono što dugujete.
- Porez na kupovinu to smanjuje.
- Saldo je ono što morate da platite poreskom organu ili što on mora da vam vrati.

## Kreiranje poreske šifre

Idite na `Settings` → `Tax Codes` i kliknite na `New Tax Code`.

| Polje | Šta se unosi |
|---|---|
| `Name` | Ono što ćete videti pri izboru šifre, na primer „GST 10%“ ili „PDV 20% opšta stopa“ |
| `Label` | Nije obavezno. Ono što se štampa na dokumentima umesto naziva |
| Poreska stopa | `Zero (0%)`, `Pass-through (100%)` ili `Custom %` |
| `Rate` | Za `Custom %`: procenat, to jest stopa. Manager ovo polje na ekranu naziva istom rečju kao i polje za iznos |
| `Account` | Kuda porez ide. Ostavite `Tax payable`, osim ako su vam potrebna odvojena konta |
| `Reverse charged` | Pogledajte u nastavku |
| `Custom sales invoice title`, `Custom credit note title` | Ako, na primer, fakture sa ovom šifrom moraju da nose naslov „Poreska faktura“ |
| `Inactive` | Sakriva šifru koju više ne koristite |

### Koje šifre su mi potrebne?

Kreirajte po jednu za svaki poreski tretman koji poreska prijava traži da iskažete odvojeno. Tipičan skup:

| Šifra | Stopa | Za šta |
|---|---|---|
| Opšta stopa | Stopa vaše zemlje | Većina prodaja i kupovina |
| Snižena stopa | Niža stopa | Dobra i usluge oporezovani po sniženoj stopi |
| Nulta stopa | `Zero (0%)` | Oporezivo po stopi od 0%, na primer izvoz. I dalje se iskazuje u prijavi |
| Oslobođeno | `Zero (0%)` | Promet oslobođen poreza, ako prijava traži njegov zbir |

Šifra sa nultom stopom ne obračunava porez, ali se transakcija pojavljuje u poreskim izveštajima. Red bez ikakve poreske šifre izostavlja se iz poreskih izveštaja. To je razlika između „oporezivo po stopi od 0%“ i „nema nikakve veze sa porezom“.

## Više stopa u jednoj šifri

Ponegde se na istu prodaju obračunavaju dva poreza, na primer savezni i državni. Izaberite `Custom %`, zatim `Multiple rates`, i dodajte po jedan red za svaku komponentu sa poljima `Name`, `Rate` i `Account`. Stope se sabiraju, a izveštaji prikazuju svaku komponentu.

Svaka komponenta se obračunava zasebno na iznos reda. Ako se jedan porez obračunava na drugi, unesite efektivnu stopu za tu komponentu.

Ako se komponente plaćaju različitim organima ili u različitim rokovima, dajte svakoj komponenti sopstveni konto obaveza. `Summary` tada pokazuje koliko dugujete svakom organu, a svakom plaćate isplatom na njegov konto.

::: example Državni, okružni i saobraćajni porez
Prodaju oporezuje država sa 4%, okrug sa 1.5%, a saobraćajni distrikt sa 0.75%. Jedna šifra, „Porez na promet 6.25%“, ima tri komponente, koje se knjiže na „Obaveze za državni porez na promet“, „Obaveze za okružni porez na promet“ i „Obaveze za saobraćajni porez“.

Na prodaje isporučene van okruga ne obračunava se okružni porez. Za njih kreirajte drugu šifru, „Porez na promet 4.75%“, samo sa državnom i saobraćajnom komponentom, koje se knjiže na ista dva konta.
:::

Kreirajte po jednu šifru za svaku kombinaciju komponenti koja može da se primeni. Kada se stopa jedne komponente promeni, kreirajte nove šifre sa novom stopom i zadržite ista konta.

## Prolaz (100%)

Kod opcije `Pass-through (100%)` ceo iznos reda je porez. Koristite je kada plaćate sam porez, bez neto iznosa, na primer PDV pri uvozu plaćen carini ili špediteru.

## Prenos poreske obaveze (obrnuti obračun)

Kod prenosa poreske obaveze kupujete nešto a da vam porez nije obračunat i morate sami da ga obračunate, kao da ste istovremeno i prodavac i kupac. To je uobičajeno za usluge kupljene iz inostranstva.

Na šifri tipa `Custom %` označite `Reverse charged`. Manager tada obračunava porez i knjiži ga dvaput, jednom kao porez koji dugujete i jednom kao porez koji možete da odbijete. Ta dva iznosa se na kontu `Tax payable` potiru, iznos koji plaćate dobavljaču ostaje isti, a obe cifre se pojavljuju u vašim poreskim izveštajima.

::: example Softver kupljen iz inostranstva za 1,000, sa prenosom poreske obaveze od 5%
| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računarski troškovi | 1,000.00 | |
| Porez za plaćanje | 50.00 | |
| Porez za plaćanje | | 50.00 |
| Računi Obaveza | | 1,000.00 |

Dobavljaču plaćate 1,000. Iznos od 50 iskazuje se za ovu šifru i kao porez na prodaju i kao porez na kupovinu.
:::

Šifra sa nultom stopom ostavila bi isti saldo, ali poreske prijave obično traže obe cifre. Tome služi šifra za prenos poreske obaveze.

## Paušalne šeme

U paušalnoj šemi kupcima obračunavate opštu stopu, ali poreskom organu plaćate niži procenat i ne odbijate porez na kupovinu. Razlika ostaje vama kao prihod.

Podesite to kao šifru tipa `Multiple rates` sa dve komponente:

| Komponenta | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Porez koji kupac vidi | Na primer „GST“ | 10 | Vaš poreski konto |
| Deo koji zadržavate | Ostavite prazno | -3 | Isti poreski konto |

Kupcu se obračunava 10%. Na poreskom kontu ostaje samo 7%. Preostalih 3% dodaje se kontu prihoda u tom redu.

::: example Prodaja od 100 sa ovom šifrom
| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Potraživanja | 110.00 | |
| Prodaja - učinaka | | 103.00 |
| Porez za plaćanje | | 7.00 |
:::

Obe komponente se obračunavaju na iznos pre poreza. Ako vaša šema procenat izražava kao udeo u ukupnom iznosu sa porezom, najpre ga preračunajte. U takvoj šemi ne koristite poresku šifru na kupovinama: unosite ih sa porezom uključenim u trošak.

## Odvojena poreska konta

Svaka šifra se podrazumevano knjiži na `Tax payable`. Ako su vam potrebna odvojena salda, na primer za dva različita poreza koja se plaćaju dvama organima, kreirajte konta obaveza u svom [kontnom okviru](/accountants/chart-of-accounts/) i izaberite ih u polju `Account` na poreskoj šifri.

## Neka se poreske šifre popunjavaju same

Retko kada želite da poresku šifru birate ručno u svakom redu.

| Podrazumevanu šifru zadajte na | Gde | Dejstvo |
|---|---|---|
| Kontu | `Settings` → `Chart of Accounts` → konto → `Autofill` → `Tax Code` | Izborom konta u redu popunjava se šifra |
| Stavci zaliha ili artiklu van zaliha | Artikal → `Autofill` → `Tax Code` | Izborom artikla popunjava se šifra |

## Promena stope

Kada država promeni stopu, **kreirajte novu poresku šifru** za novu stopu, a staru označite kao `Inactive`. Nemojte menjati stopu na postojećoj šifri: time bi se ponovo obračunao porez na svakoj ranijoj transakciji koja ju je koristila.

Neaktivna šifra se više ne nudi kada birate poresku šifru u redu. Ranije transakcije je zadržavaju, a oznaku `Inactive` možete ukloniti ako šifra ponovo uđe u upotrebu. Šifra koja je korišćena ne može se obrisati. Ako staru šifru preimenujete, na primer u „GST 10% (do 2025)“, stari izveštaji se lakše čitaju.

## Dalje

- [Porez na transakcijama](/tax/tax-on-transactions/): iznosi sa porezom i bez poreza.
- [Poreski izveštaji](/tax/tax-reports/): cifre za vašu prijavu i plaćanje poreza.
