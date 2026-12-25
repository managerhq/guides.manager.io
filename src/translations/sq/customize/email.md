---
title: "Email"
description: "Dërgoni fatura, kartela klientësh dhe listëpagesa drejtpërdrejt nga Manager. Konfigurimi i serverit të postës dhe shkrimi i shablloneve."
sourceHash: "ade6c2793dca"
---
Pasi të jetë konfiguruar emaili, në dokumente dhe raporte shfaqet butoni `Email`. Kur e klikoni, hapet një mesazh me dokumentin të bashkëngjitur si PDF, gati për t'u dërguar.

## Konfigurimi

Shkoni te `Settings` → `Email Settings` → `SMTP server`.

Zgjidhni një `Protocol`:

### SMTP

Përdorni serverin e postës dalëse të ofruesit tuaj të emailit. Mesazhet dërgohen nga adresa juaj.

| Fusha | Çfarë të shkruani |
|---|---|
| Serveri | Serveri i postës dalëse i ofruesit tuaj, për shembull `smtp.gmail.com` |
| `Port` | 465, 587 ose 25, sipas udhëzimeve të ofruesit tuaj |
| `Username` | Zakonisht adresa juaj e plotë e emailit |
| `Password` | Fjalëkalimi i emailit tuaj, ose një fjalëkalim aplikacioni |
| `Email address` | Vetëm nëse emri juaj i përdoruesit nuk është adresë emaili |

Faqet e ndihmës së ofruesit tuaj të emailit i japin këto të dhëna nën „Cilësimet SMTP“.

Opsionet:

- `Send a copy of every email to this address`: ju mbetet një kopje e çdo mesazhi në kutinë tuaj postare.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: vetëm për serverin tuaj të postës me certifikatë të vetënënshkruar. Lëreni të pashënuar për Gmail, Outlook dhe ofruesit e tjerë.

Ofruesi juaj mund të kufizojë numrin e mesazheve që mund të dërgoni në ditë. Nëse dërgoni shumë, ose dëshironi t'i mbani faturat të ndara nga posta juaj personale, përdorni për Manager një kuti postare të veçantë ose një shërbim ndërmjetës për dërgimin e emaileve.

::: warning Gmail, Yahoo, Outlook dhe hyrja me dy hapa
Ofruesit që përdorin verifikimin me dy hapa nuk e pranojnë këtu fjalëkalimin tuaj të zakonshëm. Krijoni një **fjalëkalim aplikacioni** te cilësimet e sigurisë së llogarisë suaj të emailit dhe përdorni atë.
:::

### HTTP

Dërgon përmes një shërbimi ndërmjetës në internet, në vend të serverit tuaj të postës. Shkruani adresën e shërbimit dhe një adresë `Reply-to`, që përgjigjet të vijnë te ju. Manager ofron një shërbim publik falas në `email.manager.io`. Është i dobishëm kur rrjeti juaj e bllokon SMTP-në, ose kur nuk dëshironi të konfiguroni një kuti postare.

### Testimi

Përdorni `Test email settings` para se të klikoni `Update`. Nëse testi dështon, mesazhi zakonisht e tregon arsyen: fjalëkalim i gabuar, port i gabuar ose ofruesi që e refuzon hyrjen.

## Dërgimi i një dokumenti

1. Hapni dokumentin ose raportin me `View`.
2. Klikoni `Email`.
3. Fusha `To` plotësohet nga fusha `Email` e klientit, furnitorit ose punonjësit. Për t'ua dërguar disa personave, ndajini adresat me presje ose pikëpresje.
4. Kontrolloni fushën `Subject` dhe mesazhin. Të dyja mund t'i ndryshoni vetëm për këtë email.
5. Klikoni `Send`.

Dokumenti bashkëngjitet si PDF. Pranë mesazhit shfaqet një pamje paraprake e PDF-së, kështu që e shihni saktësisht atë që merr marrësi.

Mesazhi dërgohet si tekst i formatuar. Ndërprerjet e rreshtave ruhen dhe funksionon Markdown-i i thjeshtë: `**bold**` dërgohet me shkronja të trasha.

### Dërgimi i skedarëve shoqërues

Skedarët e bashkëngjitur në regjistrim mund të dërgohen me të njëjtin email. Bashkëngjitini më parë, në ekranin e shikimit të dokumentit: shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/). Ekrani i emailit pastaj e liston secilin skedar me një kuti zgjedhjeje, pranë PDF-së. Shënoni ata që doni të përfshihen.

::: example
Dërgoni me email një ofertë shitjeje për një instalim ndriçimi. Vizatimi dhe kushtet e kontratës janë bashkëngjitur në ofertë, prandaj i shënoni të dyja dhe klienti merr tre skedarë: ofertën, vizatimin dhe kushtet.
:::

## Shabllonet

Që të mos shkruani çdo herë të njëjtin mesazh, caktoni një titull dhe një mesazh të parazgjedhur për çdo lloj dokumenti.

Shkoni te `Settings` → `Email Settings` → `Email Templates`. Ka nga një shabllon për ofertat e shitjes, porositë dhe faturat e shitjeve, notat e kreditimit, fletëdërgesat, kartelat e klientëve, ofertat e blerjes, porositë dhe faturat e blerjeve, notat e debitimit, arkëtimet, pagesat dhe listëpagesat. Secili shfaqet në listë pasi të jetë aktivizuar skeda e tij.

Çdo shabllon ka një `Subject` dhe një `Message body`. Të dyja mund t'i ndryshoni përsëri në çdo email para se ta dërgoni.

Kur krijohet emaili, zëvendësohet një vendmbajtës: `{{reference}}`, numri i referencës së dokumentit. Shkruajeni pikërisht kështu, pa hapësira brenda kllapave gjarpërore. Funksionon si në titull, ashtu edhe në mesazh.

::: example Një shabllon për faturat e shitjeve
**Titulli:** Fatura {{reference}} nga Northwind Traders

**Mesazhi:**
I nderuar klient,

Bashkëngjitur gjeni faturën tuaj. Të dhënat për pagesën janë në fund të faturës.

Ju falënderojmë për bashkëpunimin.
:::

Nuk ka vendmbajtës për emrin e klientit ose për shumën. Mbajeni tekstin të përgjithshëm, ose shtojeni emrin me dorë para se ta dërgoni.

Çdo gjë që nuk ka shabllon, si për shembull një raport financiar, fillon me titullin e vet si titull të emailit dhe me mesazh bosh.

## Regjistri i emaileve të dërguara

Çdo mesazh i dërguar regjistrohet. Hapni `Emails` lart djathtas në biznes për të parë çfarë është dërguar, kujt dhe kur. Nëse emaile dërgojnë disa përdorues, një listë rënëse e filtron listën sipas përdoruesit. `View` e shfaq mesazhin ashtu siç është dërguar. Emailet e dërguara nuk mund të ndryshohen.

Regjistri tregon se Manager ia ka dorëzuar mesazhin serverit të postës. Nuk ju tregon nëse marrësi e ka hapur.

## Dërgimi i shumë emaileve njëherësh

Nuk ka një buton për t'i dërguar të gjitha faturat me email njëherësh. Për t'u dërguar kartela të gjithë klientëve, hapni secilën kartelë dhe dërgojeni. Për printim në grup, `Batch View` shfaq shumë dokumente në një faqe: shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/).

## Nëse emailet nuk mbërrijnë

| Simptoma | Kontrolloni |
|---|---|
| Testi dështon me gabim hyrjeje | Emrin e përdoruesit, fjalëkalimin, fjalëkalimin e aplikacionit |
| Testi dështon me gabim lidhjeje | Emrin e serverit dhe portin. Rrjeti juaj ose ofruesi i internetit mund ta bllokojë portin: provoni 587 |
| U dërgua, por klientët nuk e marrin | Dosjen e tyre të mesazheve të padëshiruara (spam). Dërgimi nga një adresë e domenit tuaj përmes ofruesit tuaj siguron dorëzimin më të mirë |
| Nuk ka buton `Email` | Konfigurimet e emailit nuk janë ruajtur ende |
