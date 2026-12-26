---
title: "Kā darbojas vairākas valūtas"
description: "Ārvalstu valūtu pamatprincipi programmā Manager un rēķins eiro, ar kuru varat eksperimentēt."
sourceHash: "e65e509fb28f"
---
Ja strādājat tikai ar vienu valūtu, izlaidiet šo sadaļu. Ja jums ir bankas konts citā valūtā vai klienti vai piegādātāji, kuri izraksta rēķinus un maksā citā valūtā, lasiet tālāk.

## Trīs pamatdomas

### 1. Viena pamatvalūta

Jūsu grāmatvedība tiek kārtota vienā valūtā, jūsu **pamatvalūtā**. Visi pārskati ir tajā. Jebkura summa citā valūtā grāmatvedības vajadzībām tiek pārrēķināta pamatvalūtā.

### 2. Atlikumi, kas pastāv ārvalstu valūtā

Dažām lietām atlikums patiesībā ir citā valūtā: eiro bankas kontā ir eiro, un klients, kuram izrakstāt rēķinus eiro, ir jums parādā eiro. Manager glabā **summu ārvalstu valūtā** un tās **vērtību pamatvalūtā** līdzās.

Ārvalstu valūtā var būt:

- bankas un skaidras naudas konti
- klienti
- piegādātāji
- darbinieki
- īpašie konti

Viss pārējais vienmēr ir pamatvalūtā: jūsu ieņēmumu un izdevumu konti, krājumi, pamatlīdzekļi (ekrānā „Ilgtermiņa aktīvi”), kapitāla konti un citi bilances konti.

### 3. Valūtas kursi mainās, tāpēc mainās vērtības

Eiro, ko jums ir parādā, katru dienu ir vērts citu dolāru skaitu. Tāpēc:

- Kad notiek darījums, tas tiek pārrēķināts pēc **tās dienas kursa**, un tā vērtība pamatvalūtā ir nofiksēta.
- Kad skatāt pārskatu, katrs vēl atvērtais ārvalstu valūtas atlikums tiek rādīts pēc **pēdējā kursa pārskata datumā vai pirms tā**.
- Starpība ir **peļņa vai zaudējumi no valūtas kursa svārstībām**.

Manager šo pārvērtēšanu veic pats katru reizi, kad tiek atvērts pārskats. Jūs to nekad negrāmatojat.

## Izmēģiniet

Jūsu grāmatvedība ir ASV dolāros. Jūs izrakstāt klientam rēķinu par 1,000 eiro. Piemērs sākas ar diviem valūtas kursiem: dienā, kad izrakstāt rēķinu, un dienā, kad saņemat samaksu. Pamainiet tos.

Pēc tam ar pogu „+ Pievienot” piemēra augšā pievienojiet starp tiem mēneša beigu pārskatu un pēc tam rēķinu, kas paliek neapmaksāts.

<div data-widget="currency"></div>

Ko izmēģināt:

- Iestatiet vienādus kursus. Nav ne peļņas, ne zaudējumu.
- Paaugstiniet maksājuma kursu. Eiro pārvēršas par vairāk dolāriem, nekā reģistrējāt kā pārdošanas ieņēmumus: peļņa.
- Kad pievienots mēneša beigu pārskats, paaugstiniet janvāra beigu kursu. Parāds ir vērts vairāk dolāru: janvārī parādās peļņa, lai gan nekas nav samaksāts. Tā ir **nerealizēta** peļņa.
- Vēlreiz mainiet maksājuma kursu. Kad klients samaksā, peļņu nosaka tas, cik patiešām ienāca. Tā ir **realizēta** peļņa.
- Kad pievienots neapmaksātais rēķins, noņemiet atzīmi no `The customer pays in February`. Parāds paliek atvērts un turpina tikt pārvērtēts.

## Tas pats piemērs skaitļos

| Datums | Notikums | Kurss (1 EUR =) | Grāmatvedībā |
|---|---|--:|---|
| 10. janv. | Rēķins 1,000 EUR | 1.10 USD | Debitora parāds un pārdošanas ieņēmumi 1,100 USD |
| 31. janv. | Mēneša beigas | 1.12 USD | Debitora parāds rādīts 1,120 USD vērtībā. Janvāra peļņa: 20 |
| 15. febr. | Klients samaksā; jūsu banka konvertē uz 1,150 USD | 1.15 USD | Bankas konts pieaug par 1,150 USD. Debitora parāds dzēsts. Februāra peļņa: 30 |

Kopējā peļņa: 50, tas ir, saņemtie 1,150 mīnus 1,100, kas reģistrēti kā pārdošanas ieņēmumi.

## Kas nosaka dokumenta valūtu

Lielākajā daļā dokumentu valūtu neizvēlaties. To nosaka tas, kam vai par ko dokuments ir.

| Dokuments | Tā valūta ir valūta, kas norādīta |
|---|---|
| Pārdošanas piedāvājums, pasūtījums, rēķins; kredītrēķins (ekrānā „Kredīta piezīme”) | Klientam |
| Pirkuma piedāvājums, pasūtījums, rēķins; debeta piezīme | Piegādātājam |
| Kvīts (cilne „Ieņēmumi”), maksājums | Bankas vai skaidras naudas kontam |
| Algas lapa | Darbiniekam |
| Žurnāla ieraksts, izdevumu prasība | Jūs to izvēlaties veidlapā |

Tātad, lai kādam izrakstītu rēķinu eiro, izveidojiet viņu kā klientu ar valūtu eiro.

## Kur nonāk peļņa un zaudējumi

Vienā peļņas vai zaudējumu aprēķina kontā: `Foreign exchange gains (losses)`. Manager to pievieno, kad izveidojat savu pirmo ārvalstu valūtu.

## Kas jums jādara

1. Iestatiet pamatvalūtu un pievienojiet ārvalstu valūtas. Skatiet [Valūtu iestatīšana](/currencies/setup/).
2. Regulāri ievadiet valūtas kursus: vismaz katra mēneša un gada beigās.
3. Norādiet bankas kontiem, klientiem un piegādātājiem to valūtu.
4. Ievadiet darījumus kā parasti. Skatiet [Darījumi ārvalstu valūtā](/currencies/transactions/).

Kā saprast peļņas un zaudējumu skaitļus, izskaidrots sadaļā [Valūtas kursa peļņa un zaudējumi](/currencies/gains-and-losses/).
