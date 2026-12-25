---
title: "Mutarea unei companii și locul în care se află datele"
navTitle: "Mutarea unei companii"
description: "Unde își păstrează Manager datele, cum mutați o companie pe alt calculator sau în altă ediție și cum o partajați cu contabilul dumneavoastră."
sourceHash: "5a6219c20207"
---
## Unde se află datele

Fiecare companie este un singur fișier cu extensia `.manager`, care poartă numele companiei. Toate edițiile folosesc același format.

În edițiile desktop și server, fișierele se află într-un **dosar de date**. În mod implicit, acesta este un dosar numit `Manager.io` din dosarul dumneavoastră Documente.

| În dosarul de date | Conține |
|---|---|
| ``Businesses`` | Câte un fișier `.manager` pentru fiecare companie |
| ``Blobs``, ``Packs`` | Conținutul atașamentelor |
| ``Trash`` | Companiile pe care le-ați eliminat |
| ``Users`` | Conturile de utilizator (ediția server) |

Ecranul `Businesses` enumeră fișierele `.manager` pe care le găsește în dosarul ``Businesses`` de fiecare dată când se deschide. Nimic din evidențele dumneavoastră contabile nu este păstrat în programul propriu-zis.

Instalările făcute cu versiuni mai vechi își pot ține datele în dosarul cu datele aplicațiilor al sistemului dumneavoastră. Manager folosește în continuare acel dosar dacă vă găsește companiile acolo.

### Schimbarea dosarului de date (desktop)

Folosiți meniul: `File` → `Change Data Folder...`. Alegeți dosarul și reporniți Manager. `File` → `Reset Data Folder` revine la dosarul implicit.

Schimbarea dosarului nu vă mută fișierele. Copiați dumneavoastră conținutul dosarului vechi în cel nou, cu Manager închis.

Motive pentru a-l schimba: ca să vă puneți datele pe un alt disc sau într-un dosar sincronizat de un serviciu de stocare în cloud.

::: warning Un singur calculator o dată
Sincronizarea dosarului de date vă oferă o copie în altă parte. Nu face din Manager un program pentru mai mulți utilizatori. Nu deschideți niciodată aceeași companie pe două calculatoare în același timp: veți obține copii aflate în conflict. Pentru mai multe persoane care lucrează simultan, folosiți ediția server sau cloud.
:::

## Mutarea unei companii pe alt calculator

1. Pe calculatorul vechi: deschideți compania, faceți clic pe `Backup`, bifați `Attachments` dacă le folosiți și salvați fișierul.
2. Duceți fișierul pe calculatorul nou.
3. Pe calculatorul nou: instalați Manager, apoi `Add Business` → `Import Business` și alegeți fișierul.

Funcționează între Windows, macOS și Linux.

Manager de pe calculatorul nou trebuie să aibă aceeași versiune sau una mai nouă. Dacă nu sunteți sigur, instalați mai întâi acolo cea mai recentă versiune.

## Mutarea între ediții

Aceiași doi pași mută o companie între edițiile desktop, server și cloud, în orice direcție:

1. `Backup` acolo unde se află compania acum.
2. `Add Business` → `Import Business` acolo unde trebuie să ajungă.

| Din → în | Observații |
|---|---|
| Desktop → Cloud sau Server | După aceea adăugați utilizatori pentru echipa dumneavoastră. Nu mai folosiți copia de pe desktop sau eliminați-o, ca nimeni să nu introducă date în locul greșit |
| Cloud sau Server → Desktop | Conturile de utilizator nu fac parte din fișierul unei companii, iar ediția desktop nu are autentificare |
| Server → Cloud sau de pe un server → pe altul | Conturile de utilizator nu se mută: creați-le din nou. Permisiunile stabilite pentru fiecare nume de utilizator sunt păstrate în companie, așa că se aplică din nou de îndată ce un utilizator cu același nume de utilizator primește compania |

## Lucrul cu contabilul dumneavoastră

| Situație | Cum |
|---|---|
| Amândoi folosiți ediția desktop | Trimiteți o copie de siguranță. Contabilul o importă, lucrează și vă trimite înapoi o copie de siguranță, pe care o importați. **Numai unul dintre dumneavoastră poate introduce date în acest timp**, pentru că cele două copii nu pot fi combinate |
| Folosiți cloud sau server | Adăugați-l pe contabil ca utilizator. Lucrați amândoi în aceeași companie, chiar și în același timp, dacă doriți |
| Contabilul trebuie doar să se uite | Trimiteți o copie de siguranță. Contabilul o importă ca să o verifice și vă trimite o listă cu modificările de făcut |

Ca să găsiți un contabil care cunoaște Manager, consultați lista de pe [www.manager.io](https://www.manager.io/accountants/).

## Copierea unei companii

Ca să încercați ceva riscant sau ca să începeți o companie nouă cu aceeași configurare ca una existentă:

1. Faceți o copie de siguranță.
2. Importați-o. Sosește ca o a doua companie, cu un număr după nume.
3. Redenumiți-o: deschideți-o și faceți clic pe `Rename`, lângă numele din partea de sus.

În `Extensions` există și un instrument care copiază configurarea, fără tranzacții, dintr-o companie în alta.

## Redenumirea unei companii

Deschideți-o și faceți clic pe `Rename`, lângă numele ei. Este redenumit și fișierul de pe disc.

Aceasta schimbă numele numai în lista `Businesses`. Numele tipărit pe facturi și rapoarte este `Business Name`, din `Settings` → `Business Details`, și acolo îl schimbați. Niciuna dintre aceste modificări nu se atinge de datele contabile sau de copiile de siguranță făcute mai devreme.

## Un fișier care nu se deschide

| Mesaj | Semnificație | Ce faceți |
|---|---|---|
| Este necesară o versiune mai nouă | Fișierul a fost salvat ultima dată cu un Manager mai nou decât cel pe care îl folosiți | Actualizați Manager |
| Baza de date este coruptă | Fișierul este deteriorat, de obicei din cauza unei probleme de disc sau a unei sincronizări întrerupte | Restaurați cea mai recentă copie de siguranță. Mesajul explică și o procedură de recuperare pentru utilizatorii tehnici |
