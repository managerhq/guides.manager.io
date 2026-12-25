---
title: "E-mail"
description: "Trimiteți facturi, extrase și fluturași de salariu direct din Manager. Configurarea serverului de e-mail și scrierea modelelor."
sourceHash: "ade6c2793dca"
---
După ce e-mailul este configurat, pe documente și rapoarte apare un buton `Email`. Un clic pe el deschide un mesaj cu documentul atașat ca PDF, gata de trimis.

## Configurare

Mergeți la `Settings` → `Email Settings` → `SMTP server`.

Alegeți un `Protocol`:

### SMTP

Folosiți serverul de e-mail pentru trimitere al propriului furnizor de e-mail. Mesajele pleacă de la adresa dumneavoastră.

| Câmp | Ce introduceți |
|---|---|
| Server | Serverul de e-mail pentru trimitere al furnizorului dumneavoastră, de exemplu `smtp.gmail.com` |
| `Port` | 465, 587 sau 25, după cum indică furnizorul |
| `Username` | De obicei, adresa dumneavoastră de e-mail completă |
| `Password` | Parola de e-mail sau o parolă de aplicație |
| `Email address` | Numai dacă numele de utilizator nu este o adresă de e-mail |

Paginile de ajutor ale furnizorului de e-mail le prezintă la „Setări SMTP”.

Opțiuni:

- `Send a copy of every email to this address`: vă rămâne o evidență în propria căsuță poștală.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: numai pentru propriul server de e-mail, cu un certificat autosemnat. Lăsați opțiunea nebifată pentru Gmail, Outlook și alți furnizori.

Furnizorul dumneavoastră poate limita numărul de mesaje pe care le puteți trimite într-o zi. Dacă trimiteți multe mesaje sau doriți să țineți facturile separat de corespondența personală, folosiți pentru Manager o căsuță poștală separată sau un serviciu de retransmitere a e-mailurilor.

::: warning Gmail, Yahoo, Outlook și autentificarea în doi pași
Furnizorii care folosesc verificarea în doi pași nu vor accepta aici parola dumneavoastră obișnuită. Creați o **parolă de aplicație** în setările de securitate ale contului de e-mail și folosiți-o pe aceea.
:::

### HTTP

Trimite mesajele printr-un serviciu de retransmitere pe web, nu prin propriul server de e-mail. Introduceți adresa serviciului și o adresă `Reply-to`, pentru ca răspunsurile să ajungă la dumneavoastră. Manager pune la dispoziție un serviciu public gratuit la `email.manager.io`. Este util atunci când rețeaua dumneavoastră blochează SMTP sau când nu doriți să configurați o căsuță poștală.

### Testare

Folosiți `Test email settings` înainte de a face clic pe `Update`. Dacă testul eșuează, mesajul spune de obicei de ce: parolă greșită, port greșit sau furnizorul a refuzat autentificarea.

## Trimiterea unui document

1. Deschideți documentul sau raportul cu `View`.
2. Faceți clic pe `Email`.
3. Câmpul `To` este completat din câmpul `Email` al clientului, al furnizorului sau al angajatului. Pentru a trimite mai multor persoane, separați adresele prin virgule sau prin punct și virgulă.
4. Verificați câmpul `Subject` și mesajul. Le puteți modifica pe amândouă pentru acest e-mail.
5. Faceți clic pe `Send`.

Documentul este atașat ca PDF. Lângă mesaj este afișată o previzualizare a PDF-ului, astfel încât vedeți exact ce primește destinatarul.

Mesajul este trimis ca text formatat. Sfârșiturile de rând se păstrează, iar formatarea Markdown simplă funcționează: `**bold**` este trimis ca text aldin.

### Trimiterea fișierelor justificative împreună cu documentul

Fișierele atașate înregistrării pot pleca în același e-mail. Atașați-le mai întâi, în ecranul de vizualizare a documentului: vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/). Ecranul de e-mail afișează apoi fiecare fișier, cu o casetă de bifat, lângă PDF. Bifați-le pe cele pe care doriți să le includeți.

::: example
Trimiteți prin e-mail o ofertă de preț pentru o instalație de iluminat. Desenul și condițiile contractuale sunt atașate ofertei, așa că le bifați pe amândouă, iar clientul primește trei fișiere: oferta, desenul și condițiile.
:::

## Modele

Ca să nu scrieți de fiecare dată același mesaj, stabiliți un subiect și un mesaj implicite pentru fiecare tip de document.

Mergeți la `Settings` → `Email Settings` → `Email Templates`. Există câte un model pentru oferte de preț, comenzi și facturi de vânzare, note de credit, note de livrare, extrase de client, oferte, comenzi și facturi de achiziții, note de debit, chitanțe, plăți și fluturași de salariu. Fiecare apare în listă după ce tabul său este activat.

Fiecare model are câmpurile `Subject` și `Message body`. Le puteți modifica în continuare pe amândouă la fiecare e-mail, înainte de a-l trimite.

Un singur substituent este înlocuit la crearea e-mailului: `{{reference}}`, numărul de referință al documentului. Scrieți-l exact așa, fără spații în interiorul acoladelor. Funcționează atât în subiect, cât și în mesaj.

::: example Un model pentru facturi de vânzare
**Subiect:** Factura {{reference}} de la Northwind Traders

**Mesaj:**
Stimate client,

Vă transmitem atașat factura dumneavoastră. Detaliile de plată se află în partea de jos a facturii.

Vă mulțumim pentru colaborare.
:::

Nu există substituenți pentru numele clientului sau pentru sumă. Păstrați o formulare generală sau adăugați numele manual înainte de trimitere.

Tot ce nu are un model, cum ar fi un raport financiar, pornește cu titlul său ca subiect și cu un mesaj gol.

## Jurnalul e-mailurilor trimise

Fiecare mesaj trimis este înregistrat. Deschideți `Emails`, în dreapta sus în cadrul companiei, pentru a vedea ce s-a trimis, cui și când. Dacă mai mulți utilizatori trimit e-mailuri, o listă derulantă filtrează lista după utilizator. `View` afișează mesajul așa cum a fost trimis. E-mailurile trimise nu pot fi editate.

Jurnalul arată că Manager a predat mesajul serverului de e-mail. Nu vă spune dacă destinatarul l-a deschis.

## Trimiterea mai multor e-mailuri deodată

Nu există un buton de tip „trimite tuturor prin e-mail” pentru facturi. Pentru a trimite extrase tuturor clienților, deschideți fiecare extras și trimiteți-l. Pentru tipărirea în lot, `Batch View` afișează mai multe documente pe o singură pagină: vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).

## Dacă e-mailurile nu ajung

| Simptom | Ce verificați |
|---|---|
| Testul eșuează cu o eroare de autentificare | Numele de utilizator, parola, parola de aplicație |
| Testul eșuează cu o eroare de conexiune | Numele serverului și portul. Rețeaua sau furnizorul dumneavoastră de internet poate bloca portul: încercați 587 |
| E-mailul a fost trimis, dar clienții nu îl primesc | Dosarul lor de spam. Cea mai bună livrare o obțineți trimițând de la o adresă de pe propriul domeniu, prin propriul furnizor |
| Lipsește butonul `Email` | Setările de e-mail nu au fost încă salvate |
