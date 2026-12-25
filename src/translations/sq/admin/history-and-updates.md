---
title: "Historiku, përditësimet dhe mirëmbajtja"
navTitle: "Historiku dhe përditësimet"
description: "Shihni kush ka ndryshuar çfarë dhe kur, mbajeni Manager të përditësuar dhe kuptoni numrat e versioneve."
sourceHash: "0a3f02673854"
---
## Historiku

Manager regjistron çdo ndryshim të bërë në një biznes: çdo regjistrim të krijuar, të ndryshuar ose të fshirë.

Hapni biznesin dhe klikoni `History` lart djathtas. Ju duhet qasje e pakufizuar në biznes.

| Kolona | Tregon |
|---|---|
| `Timestamp` | Kur |
| `User` | Kush. Në edicionin desktop ka një përdorues të vetëm |
| `Description` | Cilin regjistrim |
| `Action` | I krijuar, i përditësuar ose i fshirë |

Filtroni sipas përdoruesit, sipas llojit të regjistrimit ose sipas veprimit. Klikoni `View` në një rresht për të parë vlerat e regjistrimit para dhe pas, me vlerat e vjetra të hequra me vizë.

Për të parë historikun e një regjistrimi të vetëm, hapeni regjistrimin me `View` dhe klikoni butonin e vogël `History` në fund të ekranit. Ai i përgjigjet pyetjes „kur është krijuar kjo faturë dhe kush e ka ndryshuar që atëherë?“ pa pasur nevojë të kërkoni.

Dërgimi i një emaili nuk është ndryshim në librat tuaj kontabël, prandaj nuk gjendet te `History`. Emailet e dërguara kanë listën e vet: shihni më poshtë.

Përdorime:

- **Diçka ka ndryshuar dhe nuk e dini pse.** Gjeni regjistrimin te `History` dhe shihni kush e ka ndryshuar dhe si ishte më parë.
- **Diçka është fshirë.** `History` tregon çfarë përmbante, që të mund ta fusni sërish.
- **Një ndryshim duhet kthyer mbrapsht.** Butoni `Undo` në fund të një faqeje të historikut i kthen ndryshimet e treguara aty në vlerat e mëparshme. Nëse një veprim ka ndryshuar disa regjistrime, ato kthehen së bashku. Një zhbërje nuk mund të zhbëhet vetë, prandaj lexoni më parë çfarë rendit faqja.
- **Rishikim.** Një pronar ose kontabilist mund t'i hedhë një sy asaj që është futur që nga hera e fundit që ka parë.

::: warning Para se të zhbëni
- `Undo` nuk kufizohet te ndryshimi i fundit. Mund të zhbëni çdo zë të listës, në çfarëdo radhe.
- Ai funksionon vetëm nëse regjistrimi është ende ashtu siç e la ai ndryshim. Nëse regjistrimi është ndryshuar sërish ndërkohë, nuk ndodh asgjë: zhbëni më parë ndryshimin e mëvonshëm, ose ndryshojeni regjistrimin me dorë.
- Një zë që e zhbëni zhduket nga `History`.
- Regjistrimet i referohen njëri-tjetrit. Zhbërja e krijimit të një aseti fiks, për shembull, prek faturën e blerjes me të cilën është blerë. Kur regjistrime të tjera varen nga ai që po ktheni mbrapsht, bëni më parë një [kopje rezervë](/admin/backup/).
:::

Historiku është pjesë e skedarit të biznesit, prandaj udhëton bashkë me kopjet rezervë.

## Emailet dhe bashkëngjitjet

Pranë `History`:

- `Emails` rendit çdo email të dërguar nga biznesi, bashkë me statusin e tij.
- `Attachments` rendit çdo skedar të bashkëngjitur në cilindo regjistrim, sapo të ketë të paktën një.

## Përditësimi i Manager

Manager përmirësohet vazhdimisht dhe versionet e reja dalin shpesh. Nuk ju duhet secili prej tyre. Përditësojeni kur një version përmban diçka që e doni, ose çdo një a dy muaj për të mos mbetur prapa.

### Numrat e versioneve

Numri i versionit është një datë dhe një numër ndërtimi: `26.5.15.3605` është versioni i publikuar më 15 maj 2026. Lista e versioneve, me çfarë ka ndryshuar në secilin, gjendet në [www.manager.io/releases](https://www.manager.io/releases/).

Versioni që po përdorni tregohet me gri në fund të çdo ekrani. Në edicionin desktop gjendet edhe te `Help` → `About`. Përmendeni kur kërkoni ndihmë.

### Edicioni desktop

1. Bëni një [kopje rezervë](/admin/backup/) të secilit biznes.
2. Shkarkoni versionin aktual nga [www.manager.io/download](https://www.manager.io/download/).
3. Instalojeni mbi të vjetrin. Mos çinstaloni asgjë më parë. Në macOS, tërhiqeni Manager-in e ri te Applications dhe lëreni të zëvendësojë kopjen e vjetër.

Instalimi nuk i prek të dhënat tuaja. Çdo biznes përditësohet automatikisht herën e parë që e hapni.

### Edicioni server

Shihni [Edicioni server](/admin/server-edition/).

### Edicioni cloud

Përdor gjithmonë versionin më të ri. Nuk keni asgjë për të bërë.

::: warning Nuk mund të ktheheni mbrapa
Pasi një version më i ri ta ketë hapur një biznes, një version më i vjetër nuk e hap më. Kjo ka rëndësi kur janë në lojë dy kompjuterë: nëse kontabilisti juaj e përditëson programin dhe jua kthen biznesin, duhet ta përditësoni edhe ju para se ta importoni. Edicioni cloud është gjithmonë në versionin më të ri, prandaj përditësojeni edicionin tuaj desktop para se të importoni një kopje rezervë të marrë nga cloud.

Nëse ndonjëherë ju duhet të ktheheni në një version më të vjetër, e vetmja rrugë është të riktheni një kopje rezervë të bërë para përditësimit.
:::

## Gjuha dhe pamja

- Ndërruesi i gjuhës në shiritin e sipërm ndryshon gjuhën e ekraneve të Manager për ju. Ai nuk i ndryshon të dhënat tuaja dhe as atë që shtypet me fjalët tuaja. Manager ofrohet në rreth shtatëdhjetë gjuhë.
- Ndërruesi i modalitetit të errët është pranë tij.

### Çfarë përkthen dhe çfarë nuk përkthen ndryshimi i gjuhës

Manager përkthen fjalët e veta: emrat e skedave, etiketat e fushave, butonat, titujt e raporteve dhe emrat e llogarive të integruara. Ai nuk përkthen asgjë që keni shkruar ju: llogaritë dhe grupet që keni krijuar, emrat e artikujve, përshkrimet, emrat e fushave të përshtatura, fundet e faqes.

Etiketat e integruara në dokumentet e shtypura ndjekin gjuhën në të cilën po punoni në atë çast. Për të nxjerrë një faturë në frëngjisht për një klient, kaloni në frëngjisht, hapni faturën dhe shtypeni ose dërgojeni me email, pastaj kthehuni në gjuhën tuaj.

Nëse punoni në dy gjuhë:

- Emërtojini llogaritë tuaja në të dyja, për shembull „Donaciones | Donations“. Llogaritë e integruara përkthehen për ju.
- Shkruajini përshkrimet, kushtet e pagesës dhe fundet e faqes në gjuhën e personit që do ta lexojë dokumentin.
- Kaloni nga njëra gjuhë në tjetrën dhe shikojini dokumentet tuaja në secilën gjuhë para se të dërgoni ndonjë.

Me arabishten, divehishten, hebraishten, kurdishten, pashtun, persishten ose urdun, i gjithë ekrani, dhe dokumentet tuaja, shkojnë nga e djathta në të majtë.

## Lirimi i hapësirës në disk

Në ekranin `Businesses`, çdo biznes tregon madhësinë e skedarit të vet. Klikoni madhësinë për të arritur te `Vacuum`, i cili e rindërton skedarin dhe liron hapësirën e lënë nga regjistrimet e fshira. Nevojitet rrallë.

## Data e mbylljes

Për të penguar ndryshimin e periudhave të mbyllura, shihni [Data e mbylljes](/accountants/lock-date/).
