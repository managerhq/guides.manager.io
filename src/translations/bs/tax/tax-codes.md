---
title: "Šifre poreza"
description: "Podesite porez na promet, PDV ili GST. Stope, složeni porezi, prijenos porezne obaveze i konto na kojem se porez prikuplja."
sourceHash: "c373a0837853"
---
Ako zaračunavate porez na promet, PDV ili GST, ili možete odbiti porez na ono što kupujete, Manageru to saopštavate pomoću šifara poreza. Šifra poreza je imenovana stopa koju stavljate na red transakcije. Manager tada izračunava porez i stalno vodi ukupan iznos koji dugujete poreznoj upravi.

Ako niste registrovani ni za jedan takav porez, preskočite ovaj odjeljak. Bez šifara poreza polja za porez se ne pojavljuju.

::: tip Prvo provjerite postoji li gotova postavka
Otvorite `Extensions` na gornjoj traci. Za mnoge zemlje postoji paket koji za vas kreira odgovarajuće šifre poreza, a ponekad i izvještaje za poreznu prijavu. Pogledajte [Ekstenzije](/customize/extensions/).
:::

## Kako porez funkcioniše u vašim knjigama

Porez koji zaračunavate kupcima nije vaš prihod. Prikupljate ga za državu. Porez koji plaćate dobavljačima, ako ga možete odbiti, nije vaš rashod. Oboje ide na jedan konto bilansa stanja, `Tax payable`:

- Porez na prodaju povećava ono što dugujete.
- Porez na nabavke to smanjuje.
- Saldo je iznos koji morate platiti poreznoj upravi ili koji ona mora vratiti vama.

## Kreiranje šifre poreza

Idite na `Settings` → `Tax Codes` i kliknite na `New Tax Code`.

| Polje | Šta unijeti |
|---|---|
| `Name` | Ono što ćete vidjeti pri izboru, na primjer „GST 10%“ ili „PDV 20% standardna stopa“ |
| `Label` | Neobavezno. Ono što se štampa na dokumentima umjesto naziva |
| Porezna stopa | `Zero (0%)`, `Pass-through (100%)` ili `Custom %` |
| `Rate` | Za `Custom %`: procenat |
| `Account` | Kamo porez ide. Ostavite `Tax payable`, osim ako vam trebaju odvojena konta |
| `Reverse charged` | Pogledajte u nastavku |
| `Custom sales invoice title`, `Custom credit note title` | Ako fakture s ovom šifrom moraju, na primjer, nositi naslov „Porezna faktura“ |
| `Inactive` | Sakriva šifru koju više ne koristite |

### Koje šifre mi trebaju?

Kreirajte po jednu za svaki porezni tretman koji vaša porezna prijava traži da se iskaže odvojeno. Tipičan skup:

| Šifra | Stopa | Za šta |
|---|---|---|
| Standardna stopa | Stopa vaše zemlje | Većina prodaja i nabavki |
| Snižena stopa | Niža stopa | Dobra i usluge oporezovani po sniženoj stopi |
| Nulta stopa | `Zero (0%)` | Oporezivo po stopi 0%, na primjer izvoz. I dalje se prijavljuje |
| Oslobođeno | `Zero (0%)` | Oslobođene isporuke, ako vaša prijava traži njihov ukupan iznos |

Šifra s nultom stopom ne obračunava porez, ali se transakcija pojavljuje u poreznim izvještajima. Red bez ikakve šifre poreza izostavlja se iz poreznih izvještaja. To je razlika između „oporezivo po stopi 0%“ i „nema nikakve veze s porezom“.

## Više stopa u jednoj šifri

Ponegdje se na istu prodaju zaračunavaju dva poreza, na primjer savezni i državni. Odaberite `Custom %`, zatim `Multiple rates` i dodajte red za svaku komponentu, s poljima `Name`, `Rate` i `Account`. Stope se sabiraju, a izvještaji prikazuju svaku komponentu.

Svaka komponenta se obračunava zasebno na iznos reda. Ako se jedan porez zaračunava povrh drugog, za tu komponentu unesite efektivnu stopu.

Ako se komponente plaćaju različitim organima ili na različite datume, svakoj komponenti dajte vlastiti konto obaveza. `Summary` tada pokazuje koliko dugujete svakom organu, a svakom plaćate isplatom na njegov konto.

::: example Državni, okružni i porez za javni prevoz
Prodaju oporezuje država sa 4%, okrug sa 1.5% i okrug javnog prevoza sa 0.75%. Jedna šifra, „Porez na promet 6.25%“, ima tri komponente koje se knjiže na „Obaveza za državni porez na promet“, „Obaveza za okružni porez na promet“ i „Obaveza za porez za javni prevoz“.

Prodaja isporučena izvan okruga ne nosi okružni porez. Za nju kreirajte drugu šifru, „Porez na promet 4.75%“, samo s državnom komponentom i komponentom za javni prevoz, koje se knjiže na ista dva konta.
:::

Kreirajte po jednu šifru za svaku kombinaciju komponenti koja se može primijeniti. Kada se stopa jedne komponente promijeni, kreirajte nove šifre s novom stopom i zadržite ista konta.

## Prođi kroz (100%)

Uz `Pass-through (100%)` cijeli iznos reda je porez. Koristite ga kada plaćate sam porez, bez neto iznosa, na primjer uvozni PDV plaćen carini ili špediteru.

## Prijenos porezne obaveze

Kod prijenosa porezne obaveze kupujete nešto a da vam porez nije zaračunat i porez morate obračunati sami, kao da ste i prodavač i kupac. To je uobičajeno za usluge kupljene iz inostranstva.

Označite `Reverse charged` na šifri tipa `Custom %`. Manager tada izračunava porez i knjiži ga dva puta, jednom kao dugovani porez i jednom kao porez koji se može odbiti. Ta dva iznosa se poništavaju na kontu `Tax payable`, iznos koji plaćate dobavljaču ostaje nepromijenjen, a obje brojke pojavljuju se u vašim poreznim izvještajima.

::: example Softver kupljen iz inostranstva za 1,000, uz prijenos porezne obaveze od 5%
| Konto | Duguje | Potražuje |
|---|--:|--:|
| Troškovi računara | 1,000.00 | |
| Obaveza za porez | 50.00 | |
| Obaveza za porez | | 50.00 |
| Obaveze | | 1,000.00 |

Dobavljaču plaćate 1,000. Iznos od 50 prijavljuje se za ovu šifru i kao porez na prodaju i kao porez na nabavke.
:::

Šifra s nultom stopom ostavila bi isti saldo, ali porezne prijave obično traže obje brojke. Tome služi šifra za prijenos porezne obaveze.

## Paušalni sistemi

U paušalnom sistemu kupcima zaračunavate standardnu stopu, ali poreznoj upravi plaćate niži procenat i ne odbijate porez na nabavke. Razlika ostaje vama kao prihod.

Podesite to kao šifru s opcijom `Multiple rates` i dvije komponente:

| Komponenta | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Porez koji kupac vidi | Na primjer „GST“ | 10 | Vaš konto poreza |
| Dio koji zadržavate | Ostavite prazno | -3 | Isti konto poreza |

Kupcu se zaračunava 10%. Na kontu poreza ostaje samo 7%. Preostalih 3% dodaje se na konto prihoda na tom redu.

::: example Prodaja od 100 s ovom šifrom
| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja | 110.00 | |
| Prodaja | | 103.00 |
| Obaveza za porez | | 7.00 |
:::

Obje komponente računaju se na iznos prije poreza. Ako vaš sistem svoj procenat iskazuje kao udio u ukupnom iznosu s porezom, prvo ga preračunajte. U takvom sistemu ne koristite šifru poreza na nabavkama: unosite ih s porezom uključenim u trošak.

## Odvojena konta poreza

Podrazumijevano se svaka šifra knjiži na `Tax payable`. Ako vam trebaju odvojena salda, na primjer za dva različita poreza koja se plaćaju dvama organima, kreirajte konta obaveza u svom [kontnom planu](/accountants/chart-of-accounts/) i odaberite ih u polju `Account` na šifri poreza.

## Neka se šifre poreza popunjavaju same

Rijetko kada želite ručno birati šifru poreza na svakom redu.

| Zadajte podrazumijevanu šifru na | Gdje | Učinak |
|---|---|---|
| Kontu | `Settings` → `Chart of Accounts` → konto → `Autofill` → `Tax Code` | Izborom konta na redu popunjava se šifra |
| Artiklu na zalihi ili stavci izvan inventara | Artikal → `Autofill` → `Tax Code` | Izborom artikla popunjava se šifra |

## Promjena stope

Kada država promijeni stopu, **kreirajte novu šifru poreza** za novu stopu, a staru označite kao `Inactive`. Ne mijenjajte stopu na postojećoj šifri: time bi se ponovo obračunao porez na svakoj ranijoj transakciji koja ju je koristila.

Neaktivna šifra više se ne nudi kada birate šifru poreza na redu. Ranije transakcije je zadržavaju, a oznaku `Inactive` možete ukloniti ako se šifra ponovo počne koristiti. Šifra koja je korištena ne može se izbrisati. Ako staru šifru preimenujete, na primjer u „GST 10% (do 2025.)“, stari izvještaji postaju čitljiviji.

## Dalje

- [Porez na transakcijama](/tax/tax-on-transactions/): iznosi s porezom i bez poreza.
- [Porezni izvještaji](/tax/tax-reports/): brojke za vašu prijavu i plaćanje poreza.
