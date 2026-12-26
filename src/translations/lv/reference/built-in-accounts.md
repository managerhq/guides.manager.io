---
title: "Iebūvētie konti"
description: "Uzziņa: visi konti, ko Manager izveido pats, kur tie atrodas, kāpēc tie parādās un kam tie paredzēti."
sourceHash: "1efad2ad0ded"
---
Manager pievieno kontus jūsu [kontu plānam](/accountants/chart-of-accounts/), kad sākat izmantot attiecīgās funkcijas. Šos kontus varat pārdēvēt, piešķirt tiem kodu un pārvietot uz citu grupu. Tos nevar izdzēst, kamēr tiek izmantota funkcija, kurai tie vajadzīgi. Kad funkcija vairs netiek izmantota, konti pazūd.

## Bilance: aktīvi

| Konts | Parādās, kad | Kas tajā ir |
|---|---|---|
| `Cash & cash equivalents` | Pievienojat bankas vai skaidras naudas kontu | Visu bankas un skaidras naudas kontu kopsumma |
| `Accounts receivable` | Pievienojat klientu | Tas, ko klienti ir parādā jums |
| `Inventory on hand` | Pievienojat inventāra vienību | Jums piederošo krājumu izmaksas |
| `Negative inventory clearing` | Pievienojat inventāra vienību | Izmaksas, kas attiecas uz vienībām, kuru piederošais daudzums ir nulle vai negatīvs. Parasti tukšs |
| `Fixed assets, at cost` | Pievienojat pamatlīdzekli (ekrānā „Ilgtermiņa aktīvi”) | Tas, ko samaksājāt par pamatlīdzekļiem |
| `Fixed assets, accumulated depreciation` | Pievienojat pamatlīdzekli | Līdz šim aprēķinātais nolietojums (negatīva summa) |
| `Intangible assets, at cost` | Pievienojat nemateriālo aktīvu | Tas, ko samaksājāt par nemateriālajiem aktīviem |
| `Intangible assets, accumulated amortization` | Pievienojat nemateriālo aktīvu | Līdz šim aprēķinātā amortizācija |
| `Investments` | Pievienojat ieguldījumu | Ieguldījumi tirgus vērtībā |
| `Special Accounts` | Pievienojat īpašo kontu | To īpašo kontu kopsumma, kuri piesaistīti noklusējuma kontroles kontam |
| `Billable time` | Reģistrējat klientam apmaksājamo laiku | Paveiktais darbs, par kuru vēl nav izrakstīts rēķins |
| `Billable expenses` | Ieslēdzat klientiem pārrēķināmos izdevumus | Izmaksas, kas vēl jāpārrēķina klientiem |
| `Withholding tax receivable` | Ieslēdzat to sadaļā `Settings` → `Withholding tax` | Klientu ieturētais nodoklis, par kuru vēl gaidāt apliecinājumus |
| `Withholding tax` | Reģistrējat ieturētā nodokļa apliecinājumu | Apliecinātais ieturētais nodoklis, ko varat atskaitīt |

## Bilance: saistības

| Konts | Parādās, kad | Kas tajā ir |
|---|---|---|
| `Accounts payable` | Pievienojat piegādātāju | Tas, ko esat parādā piegādātājiem |
| `Tax payable` | Pievienojat nodokļu kodu ar likmi, kas piesaistīts noklusējuma kontam | Iekasētais nodoklis mīnus samaksātais nodoklis: tas, ko esat parādā nodokļu administrācijai |
| `Employee clearing account` | Pievienojat darbinieku | Tas, ko esat parādā darbiniekiem vai viņi ir parādā jums |
| `Expense claims` | Pievienojat izdevumu prasību maksātāju | Tas, ko esat parādā cilvēkiem, kuri samaksājuši uzņēmuma izmaksas |
| `Withholding tax payable` | Ieslēdzat to sadaļā `Settings` → `Withholding tax` | Nodoklis, ko esat ieturējis no piegādātājiem un esat parādā nodokļu administrācijai |
| `Interdivisional loan` | Pievienojat nodaļu | Tas, ko nodaļas ir parādā cita citai. Uzņēmumam kopumā atlikums ir nulle |

## Bilance: pašu kapitāls

| Konts | Parādās, kad | Kas tajā ir |
|---|---|---|
| `Retained earnings` | Vienmēr | Visa līdzšinējā peļņa un zaudējumi, kā arī sākuma atlikumu pretieraksti un tiešie grāmatojumi |
| `Capital Accounts` | Pievienojat kapitāla kontu | Īpašnieku daļas |
| `Inter Account Transfers` | Pievienojat bankas vai skaidras naudas kontu | Starpkonts pārskaitījumiem, kas reģistrēti kā atsevišķs maksājums un atsevišķa kvīts (cilne „Ieņēmumi”). Atlikumam jābūt nullei |
| `Suspense` | Vienmēr, taču redzams tikai tad, ja tajā ir atlikums | Summas, kurām Manager nevarēja atrast vietu. Atlikumam jābūt nullei |

## Peļņa vai zaudējumi: ieņēmumi

| Konts | Parādās, kad | Kas tajā ir |
|---|---|---|
| `Inventory - sales` | Pievienojat inventāra vienību | Inventāra vienību pārdošana |
| `Billable time - invoiced` | Reģistrējat klientam apmaksājamo laiku | Laiks, par kuru izrakstīts rēķins |
| `Billable time - movement` | Reģistrējat klientam apmaksājamo laiku | Reģistrētais laiks mīnus laiks, par kuru izrakstīts rēķins vai kurš norakstīts |
| `Billable expenses - invoiced` | Ieslēdzat klientiem pārrēķināmos izdevumus | Klientiem pārrēķinātie izdevumi |
| `Late payment fees` | Reģistrējat maksu par kavētu maksājumu | Klientiem aprēķinātās kavējuma maksas |
| `Investment gains (losses)` | Pievienojat ieguldījumu | Ieguldījumu tirgus vērtības izmaiņas |

## Peļņa vai zaudējumi: izdevumi

| Konts | Parādās, kad | Kas tajā ir |
|---|---|---|
| `Inventory - cost` | Pievienojat inventāra vienību | Pārdoto inventāra vienību pašizmaksa |
| Krājumu norakstīšana (ekrānā „Krājumu Nodokļi”) | Reģistrējat krājumu norakstīšanu | Norakstīto krājumu izmaksas |
| `Billable expenses - cost` | Ieslēdzat klientiem pārrēķināmos izdevumus | Klientiem pārrēķināto izdevumu izmaksas |
| `Fixed assets - depreciation` | Pievienojat pamatlīdzekli | Perioda nolietojums |
| `Fixed assets - loss on disposal` | Izslēdzat vai norakstāt pamatlīdzekli | Izslēgto pamatlīdzekļu grāmatvedības vērtība mīnus pārdošanas ieņēmumi |
| `Intangible assets - amortization` | Pievienojat nemateriālo aktīvu | Perioda amortizācija |
| `Intangible assets - loss on disposal` | Izslēdzat vai norakstāt nemateriālo aktīvu | Izslēgto nemateriālo aktīvu grāmatvedības vērtība mīnus pārdošanas ieņēmumi |
| `Foreign exchange gains (losses)` | Pievienojat ārvalstu valūtu | Realizētā un nerealizētā peļņa un zaudējumi no valūtas kursa svārstībām |
| `Rounding expense` | Pārdošanas rēķinā izmantojat `Rounding` | Noapaļošanas starpības |

## Kontroles konti un to pielāgotās versijas

Daudzi no iepriekš minētajiem bilances kontiem ir kontroles konti: viena rinda, kurā summēta analītiskā uzskaite. Sadaļā `Settings` → `Control Accounts` varat izveidot vēl citus katra veida kontroles kontus un piesaistīt tiem ierakstus. Tiklīdz noklusējuma kontu vairs nekas neizmanto, tas pazūd. Skatiet [Kontroles konti](/accountants/control-accounts/).

## Konti, ko izveidojat pats

Viss pārējais: jūsu pakalpojumu pārdošanas konti, visi parastie izdevumi, aizdevumi, pamatkapitāls, uzkrājumi un priekšapmaksas. Skatiet [Kontu plāns](/accountants/chart-of-accounts/).
