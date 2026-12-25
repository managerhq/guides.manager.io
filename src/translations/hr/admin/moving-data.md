---
title: "Premještanje poslovanja i gdje se nalaze vaši podaci"
navTitle: "Premještanje poslovanja"
description: "Gdje Manager sprema vaše podatke, kako premjestiti poslovanje na drugo računalo ili u drugo izdanje i kako ga podijeliti s računovođom."
sourceHash: "5a6219c20207"
---
## Gdje su vaši podaci

Svako je poslovanje jedna datoteka s nastavkom `.manager`, nazvana po poslovanju. Sva izdanja upotrebljavaju isti format.

Na izdanju za stolna računala i poslužiteljskom izdanju datoteke se nalaze u **mapi s podacima**. Prema zadanim postavkama to je mapa `Manager.io` unutar vaše mape Dokumenti.

| U mapi s podacima | Sadrži |
|---|---|
| ``Businesses`` | Po jednu datoteku `.manager` za svako poslovanje |
| ``Blobs``, ``Packs`` | Sadržaj priloga |
| ``Trash`` | Poslovanja koja ste uklonili |
| ``Users`` | Korisničke račune (poslužiteljsko izdanje) |

Zaslon `Businesses` pri svakom otvaranju navodi datoteke `.manager` koje pronađe u mapi ``Businesses``. U samom programu ne sprema se ništa od vaših poslovnih knjiga.

Instalacije iz ranijih verzija možda svoje podatke drže u sistemskoj mapi s podacima aplikacija. Manager nastavlja upotrebljavati tu mapu ako u njoj pronađe vaša poslovanja.

### Promjena mape s podacima (stolno računalo)

Upotrijebite izbornik: `File` → `Change Data Folder...`. Odaberite mapu i ponovno pokrenite Manager. `File` → `Reset Data Folder` vraća zadanu mapu.

Promjena mape ne premješta vaše datoteke. Sadržaj stare mape sami kopirajte u novu dok je Manager zatvoren.

Razlozi za promjenu: želite podatke staviti na drugi disk ili u mapu koju sinkronizira usluga za pohranu u oblaku.

::: warning Samo jedno računalo istodobno
Sinkronizacijom mape s podacima dobivate kopiju na drugom mjestu. Manager time ne postaje višekorisnički. Nikada ne otvarajte isto poslovanje na dva računala istodobno: dobit ćete kopije koje su u sukobu. Ako više ljudi treba raditi u isto vrijeme, upotrijebite poslužiteljsko izdanje ili izdanje u oblaku.
:::

## Premještanje poslovanja na drugo računalo

1. Na starom računalu: otvorite poslovanje, kliknite `Backup`, označite `Attachments` ako se njima služite i spremite datoteku.
2. Prenesite datoteku na novo računalo.
3. Na novom računalu: instalirajte Manager, zatim kliknite `Add Business` → `Import Business` i odaberite datoteku.

To radi između sustava Windows, macOS i Linux.

Manager na novom računalu mora biti iste ili novije verzije. Ako niste sigurni, ondje najprije instalirajte najnoviju verziju.

## Premještanje između izdanja

Ista dva koraka premještaju poslovanje između izdanja za stolna računala, poslužiteljskog izdanja i izdanja u oblaku, u bilo kojem smjeru:

1. `Backup` ondje gdje je poslovanje sada.
2. `Add Business` → `Import Business` ondje kamo treba doći.

| Odakle → kamo | Napomene |
|---|---|
| Stolno računalo → oblak ili poslužitelj | Nakon toga dodajte korisnike za svoj tim. Prestanite upotrebljavati kopiju na stolnom računalu ili je uklonite kako nitko ne bi unosio podatke na pogrešno mjesto |
| Oblak ili poslužitelj → stolno računalo | Korisnički računi nisu dio datoteke poslovanja, a izdanje za stolna računala nema prijava |
| Poslužitelj → oblak ili jedan poslužitelj → drugi | Korisnički računi se ne prenose: izradite ih ponovno. Dozvole postavljene za svako korisničko ime spremljene su u poslovanju, pa ponovno vrijede čim se poslovanje dodijeli korisniku s istim korisničkim imenom |

## Rad s računovođom

| Način rada | Kako |
|---|---|
| Oboje upotrebljavate izdanje za stolna računala | Pošaljite sigurnosnu kopiju. Vaš je računovođa uveze, radi i pošalje vam sigurnosnu kopiju natrag, a vi je uvezete. **Za to vrijeme podatke smije unositi samo jedno od vas**, jer se dvije kopije ne mogu spojiti |
| Upotrebljavate oblak ili poslužitelj | Dodajte računovođu kao korisnika. Oboje radite u istom poslovanju, ako želite i u isto vrijeme |
| Vaš računovođa treba samo pogledati | Pošaljite sigurnosnu kopiju. Uveze je radi pregleda i pošalje vam popis promjena koje treba napraviti |

Da biste pronašli računovođu koji poznaje Manager, pogledajte imenik na [www.manager.io](https://www.manager.io/accountants/).

## Kopiranje poslovanja

Da biste isprobali nešto rizično ili započeli novo poslovanje s istim postavkama kao postojeće:

1. Napravite sigurnosnu kopiju.
2. Uvezite je. Stiže kao drugo poslovanje s brojem iza naziva.
3. Preimenujte ga: otvorite ga i kliknite `Rename` pokraj naziva na vrhu.

Pod `Extensions` postoji i alat za kopiranje postavki, bez transakcija, iz jednog poslovanja u drugo.

## Preimenovanje poslovanja

Otvorite ga i kliknite `Rename` pokraj njegova naziva. Preimenuje se i datoteka na disku.

Time se mijenja samo naziv na popisu `Businesses`. Naziv ispisan na računima i izvještajima jest `Business Name` u `Settings` → `Business Details` i mijenjate ga ondje. Nijedna od tih promjena ne dira vaše računovodstvene podatke ni sigurnosne kopije koje ste ranije izradili.

## Datoteka koja se ne da otvoriti

| Poruka | Značenje | Što učiniti |
|---|---|---|
| Potrebna je novija verzija | Datoteku je posljednji put spremio noviji Manager od onoga koji upotrebljavate | Ažurirajte Manager |
| Baza podataka je oštećena | Datoteka je oštećena, obično zbog problema s diskom ili prekinute sinkronizacije | Vratite posljednju sigurnosnu kopiju. Poruka objašnjava i postupak oporavka za tehnički upućene korisnike |
