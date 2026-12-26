---
title: "Premještanje poslovanja i gdje se nalaze vaši podaci"
navTitle: "Premještanje poslovanja"
description: "Gdje Manager čuva vaše podatke, kako premjestiti poslovanje na drugi računar ili u drugo izdanje i kako ga podijeliti sa svojim računovođom."
sourceHash: "5a6219c20207"
---
## Gdje su vaši podaci

Svako poslovanje je jedna datoteka s ekstenzijom `.manager`, nazvana po poslovanju. Sva izdanja koriste isti format.

U desktop i serverskom izdanju datoteke se nalaze u **mapi s podacima**. Prema zadanim postavkama to je mapa pod nazivom `Manager.io` unutar vaše mape Documents.

| Unutar mape s podacima | Sadrži |
|---|---|
| ``Businesses`` | Po jednu datoteku `.manager` za svako poslovanje |
| ``Blobs``, ``Packs`` | Sadržaj priloga |
| ``Trash`` | Poslovanja koja ste uklonili |
| ``Users`` | Korisničke račune (serversko izdanje) |

Ekran `Businesses` pri svakom otvaranju navodi datoteke `.manager` koje pronađe u mapi ``Businesses``. U samom programu ne čuva se ništa o vašim poslovnim knjigama.

Instalacije iz ranijih verzija možda umjesto toga drže podatke u mapi s podacima aplikacija vašeg sistema. Manager nastavlja koristiti tu mapu ako u njoj pronađe vaša poslovanja.

### Promjena mape s podacima (desktop)

Upotrijebite meni: `File` → `Change Data Folder...`. Odaberite mapu i ponovo pokrenite Manager. `File` → `Reset Data Folder` vraća zadanu mapu.

Promjena mape ne premješta vaše datoteke. Sadržaj stare mape sami kopirajte u novu, dok je Manager zatvoren.

Razlozi za promjenu: da podatke stavite na drugi disk ili u mapu koju sinhronizuje servis za pohranu u oblaku.

::: warning Samo jedan računar istovremeno
Sinhronizacijom mape s podacima dobijate kopiju na drugom mjestu. Manager time ne postaje višekorisnički. Nikada ne otvarajte isto poslovanje na dva računara u isto vrijeme: dobit ćete sukobljene kopije. Kada više ljudi treba raditi istovremeno, koristite serversko ili cloud izdanje.
:::

## Premjestite poslovanje na drugi računar

1. Na starom računaru: otvorite poslovanje, kliknite na `Backup`, označite `Attachments` ako ih koristite i sačuvajte datoteku.
2. Prenesite datoteku na novi računar.
3. Na novom računaru: instalirajte Manager, zatim kliknite na `Add Business` → `Import Business` i odaberite datoteku.

To radi između Windowsa, macOS-a i Linuxa.

Manager na novom računaru mora biti iste ili novije verzije. Ako niste sigurni, tamo prvo instalirajte najnoviju verziju.

## Premještanje između izdanja

Ista dva koraka premještaju poslovanje između desktop, serverskog i cloud izdanja u bilo kojem smjeru:

1. `Backup` tamo gdje je poslovanje sada.
2. `Add Business` → `Import Business` tamo gdje treba biti.

| Odakle → kamo | Napomene |
|---|---|
| Desktop → cloud ili server | Nakon toga dodajte korisnike za svoj tim. Prestanite koristiti desktop kopiju ili je uklonite, da niko ne bi unosio podatke na pogrešnom mjestu |
| Cloud ili server → desktop | Korisnički računi nisu dio datoteke poslovanja, a desktop izdanje nema prijave |
| Server → cloud, ili s jednog servera na drugi | Korisnički računi se ne prenose: izradite ih ponovo. Dozvole postavljene za svako korisničko ime čuvaju se u poslovanju, pa ponovo važe čim se poslovanje dodijeli korisniku s istim korisničkim imenom |

## Rad s vašim računovođom

| Dogovor | Kako |
|---|---|
| Oboje koristite desktop izdanje | Pošaljite sigurnosnu kopiju. Vaš računovođa je uveze, radi i pošalje vam sigurnosnu kopiju nazad, a vi je uvezete. **Za to vrijeme podatke smije unositi samo jedno od vas**, jer se dvije kopije ne mogu spojiti |
| Koristite cloud ili server | Dodajte svog računovođu kao korisnika. Oboje radite u istom poslovanju, i u isto vrijeme ako želite |
| Vaš računovođa treba samo pogledati | Pošaljite sigurnosnu kopiju. On je uveze radi pregleda i pošalje vam listu izmjena koje treba napraviti |

Da biste pronašli računovođu koji poznaje Manager, pogledajte imenik na [www.manager.io](https://www.manager.io/accountants/).

## Kopiranje poslovanja

Da biste isprobali nešto rizično ili započeli novo poslovanje s istim postavkama kao postojeće:

1. Napravite sigurnosnu kopiju.
2. Uvezite je. Stiže kao drugo poslovanje s brojem iza naziva.
3. Preimenujte ga: otvorite ga i kliknite na `Rename` pored naziva na vrhu.

Pod `Extensions` postoji i alat za kopiranje postavki, bez transakcija, iz jednog poslovanja u drugo.

## Preimenovanje poslovanja

Otvorite ga i kliknite na `Rename` pored njegovog naziva. Preimenuje se i datoteka na disku.

Time se mijenja samo naziv na listi `Businesses`. Naziv koji se ispisuje na fakturama i izvještajima je `Business Name` pod `Settings` → `Business Details`, i tamo ga mijenjate. Nijedna od tih promjena ne dira vaše računovodstvene podatke niti sigurnosne kopije koje ste ranije napravili.

## Datoteka koja se ne otvara

| Poruka | Značenje | Šta uraditi |
|---|---|---|
| Potrebna je novija verzija | Datoteku je posljednji put sačuvao noviji Manager od onog koji koristite | Ažurirajte Manager |
| Baza podataka je oštećena | Datoteka je oštećena, obično zbog problema s diskom ili prekinute sinhronizacije | Vratite svoju posljednju sigurnosnu kopiju. Poruka objašnjava i postupak oporavka za tehnički potkovane korisnike |
