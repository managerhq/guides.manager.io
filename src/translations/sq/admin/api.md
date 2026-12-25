---
title: "API dhe tokenët e qasjes"
navTitle: "API"
description: "Lejoni programe të tjera të lexojnë dhe të shkruajnë të dhënat tuaja në Manager. Çfarë mund të bëjë API-ja, si merret një token i qasjes dhe ku gjendet dokumentacioni referues."
sourceHash: "c3dd9efe36f1"
---
Manager ka një ndërfaqe programimi, një API, që u lejon programeve të tjera të punojnë me të dhënat tuaja: një dyqan online që krijon fatura, një skript që importon transaksione, një mjet raportimi që lexon gjendjet.

API-ja ju duhet vetëm nëse ju, ose një programues që punon për ju, po e lidhni Manager me diçka tjetër. Ajo është më e dobishme në edicionin server dhe në edicionin cloud, te të cilët programet e tjera mund të arrijnë përmes rrjetit.

## Çfarë mund të bëjë

Pothuajse gjithçka që bëjnë formularët:

- **Lexon** lista dhe regjistrime të veçanta: klientë, fatura, arkëtime, artikuj të stokut, konfigurime.
- **I krijon, i përditëson dhe i fshin** ato.
- **Lexon raporte** dhe pamje.
- **Ngarkon bashkëngjitje.**

Ajo ndjek të njëjtat rregulla si ekranet. Respekton datën e mbylljes dhe qasjet e përdoruesve, dhe një regjistrim që do të refuzohej në ekran refuzohet edhe përmes API-së.

## Tokenët e qasjes

Një program e identifikon veten me një token të qasjes: një sekret që zë vendin e emrit të përdoruesit dhe të fjalëkalimit.

1. Hapni biznesin dhe shkoni te `Settings` → `Access Tokens`.
2. Klikoni `New Access Token` dhe jepini një emër që tregon se për çfarë shërben, për shembull „Dyqani online“.
3. Hapni tokenin. Ekrani tregon adresën ku dërgohen kërkesat dhe sekretin. Sekreti shfaqet vetëm një herë: kopjojeni tani dhe ruajeni në një vend të sigurt.

Jepini secilit program tokenin e vet, që të mund të tërhiqni njërin pa prekur të tjerët. Për ta hequr qasjen, fshini tokenin.

::: warning Trajtojeni tokenin si fjalëkalim
Kushdo që ka sekretin mund t'i lexojë dhe t'i ndryshojë librat tuaj kontabël. Mos e dërgoni me email, mos e vendosni në një faqe interneti dhe mos e regjistroni në një depo kodi.
:::

## Dokumentacioni referues

Në ekranin `Access Tokens`, butoni `API` hap dokumentacionin referues të instalimit tuaj. Ai rendit çdo veprim, bashkë me fushat që ka secili regjistrim, në formatin OpenAPI, të cilin e lexojnë shumica e mjeteve të programuesve.

Specifikimet publikohen edhe në [www.manager.io](https://www.manager.io/extend/).

## Si duken kërkesat

Kërkesat janë kërkesa të zakonshme HTTPS që dërgojnë dhe marrin JSON. Sekreti i tokenit të qasjes dërgohet me çdo kërkesë në kokën `X-API-KEY`. Regjistrimet identifikohen me një çelës, dhe fushat që u referohen regjistrimeve të tjera, si klienti në një faturë, mbajnë çelësin e atij regjistrimi.

Në vija të përgjithshme:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Për shtigjet dhe emrat e saktë të fushave të versionit tuaj përdorni dokumentacionin referues: ai krijohet nga vetë programi dhe është gjithmonë i përditësuar.

Nëse dërgoni kërkesa më shpejt sesa i pranon serveri, ai përgjigjet me statusin 429 dhe ju kërkon të provoni përsëri pas një sekonde.

## Këshilla për programuesit

- **Punoni mbi një kopje.** Importoni një kopje rezervë si biznes të dytë dhe drejtojeni programin tuaj tek ai gjatë zhvillimit.
- **Shikoni më parë një regjistrim të vërtetë.** Krijoni një në ekran, lexojeni përmes API-së dhe përdoreni rezultatin si model për atë që dërgoni.
- **Emrat dhe kodet.** Jepuni klientëve, artikujve dhe llogarive një `Code`, nëse ju duhet një identifikues i qëndrueshëm i juaji për t'i gjetur.
- **Mos kontabilizoni regjistrime në librin e madh.** Krijoni dokumente: një faturë shitjeje, një arkëtim. Manager e nxjerr kontabilizimin prej tyre, pikërisht si për dokumentet e futura me dorë. Shihni [Çfarë regjistron çdo transaksion](/reference/postings/).
- **Importime në grup pa kod.** Nëse puna është një importim që bëhet vetëm një herë, mund t'ju mjaftojë `Batch Create` nga një tabelë llogaritëse: shihni [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/).

## Shtesat përdorin të njëjtën API

Një [shtesë](/customize/extensions/) është një faqe interneti e shfaqur brenda Manager, e cila e thërret këtë API në emër të përdoruesit të kyçur. Nëse ajo që doni është një mjet për njerëzit që përdorin Manager, dhe jo një lidhje me një sistem tjetër, shkruani një shtesë.

## Këta udhëzues janë të disponueshëm për agjentët e IA-së

Çdo udhëzues i kësaj faqeje publikohet edhe si Markdown i thjeshtë, me një tregues te [/llms.txt](/llms.txt) dhe me gjithçka në një skedar të vetëm te [/llms-full.txt](/llms-full.txt). Një asistent i IA-së që ju ndihmon me Manager, ose që shkruan një integrim, mund t'i lexojë ato.
