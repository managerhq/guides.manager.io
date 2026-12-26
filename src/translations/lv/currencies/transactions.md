---
title: "Darījumi ārvalstu valūtā"
description: "Rēķini, kvītis, maksājumi un pārskaitījumi ārvalstu valūtā, tostarp ārvalstu valūtas rēķina apmaksa no pamatvalūtas bankas konta."
sourceHash: "0b6732fe6993"
---
Darījumu ārvalstu valūtā ievada tāpat kā jebkuru citu, tikai ar vienu vai diviem papildu laukiem. Kuri lauki parādās, ir atkarīgs no iesaistīto pušu valūtām.

## Viena valūta abās pusēs

Eiro klients iemaksā jūsu eiro bankas kontā. Eiro piegādātājam tiek samaksāts no tā.

Dokuments ir eiro. Augšā parādās lauks `Exchange rate`.

- Atstājiet to tukšu, un Manager ieraksta jaunāko kursu no jūsu tabulas `Exchange Rates` dokumenta datumā vai pirms tā.
- Vai ierakstiet faktisko kursu.

Kurss tiek saglabāts dokumentā un paliek pie tā. Ja tabulu maināt vēlāk, saglabātie dokumenti nemainās.

Tas pats attiecas uz rēķiniem: pārdošanas rēķins eiro klientam ir eiro, un tam ir lauks `Exchange rate`.

## Dažādas valūtas: valūtas summas lauks

Bieži abas puses ir dažādās valūtās. Eiro klients samaksā, un nauda jūsu dolāru bankas kontā ienāk kā dolāri.

Ja rindas konts pieder kādam, kura valūta atšķiras no dokumenta valūtas, šajā rindā parādās papildu lauks, kura nosaukums ir otras valūtas kods. Sauksim to par **valūtas summu**.

Tad jūs ievadāt abas summas, un tieši šī informācija ir jūsu bankas izrakstā un rēķinā:

| Lauks | Kas jāievada |
|---|---|
| Rindas summa | Cik bankas kontā ienāca vai izgāja, bankas konta valūtā |
| Valūtas summa | Cik ar to tiek nokārtots, klienta vai piegādātāja valūtā |

Valūtas kurss izriet no abām summām. Jums tas nekad nav jāaprēķina.

Šis lauks parādās rindās uz `Accounts receivable`, `Accounts payable`, `Employee clearing account`, īpašajiem kontiem un bankas kontiem.

### Piemērs: eiro rēķins, kas apmaksāts dolāru kontā

Jūs izrakstījāt eiro klientam rēķinu par 1,000 EUR. Jūsu banka ieskaita 1,150 USD.

Kvītī (cilne „Ieņēmumi”):

- `Received in`: USD bankas konts.
- Rinda: `Accounts receivable` → klients → rēķins.
- Summa: 1,150.00.
- Valūtas summa (EUR): 1,000.00.

Rēķins ir pilnībā apmaksāts, eiro. Jūsu bankas kontā ir par 1,150 dolāriem vairāk.

### Piemērs: samaksa eiro piegādātājam no dolāru konta

Piegādātāja rēķins ir par 2,000 EUR. Jūsu banka noraksta 2,240 USD.

Maksājumā:

- `Paid from`: USD bankas konts.
- Rinda: `Accounts payable` → piegādātājs → rēķins.
- Summa: 2,240.00.
- Valūtas summa (EUR): 2,000.00.

### Piemērs: pamatvalūtas klients iemaksā ārvalstu valūtas kontā

Dolāru klients samaksā 500 USD no sava rēķina jūsu eiro kontā, kurā tiek ieskaitīti 455 EUR.

- `Received in`: EUR bankas konts. Summa: 455.00.
- Valūtas summa (USD): 500.00.

### Ja valūtas summu atstājat tukšu

Manager pārrēķina, izmantojot tabulu `Exchange Rates` dokumenta datumā. Rezultāts reti precīzi sakritīs ar rēķinu, tāpēc tam paliks neliels atlikums. Ievadiet valūtas summu vienmēr, kad to zināt.

## Pārskaitījumi starp jūsu pašu kontiem

[Pārskaitījumā starp kontiem](/banking/transfers/), ja konti ir dažādās valūtās, blakus laukam `Received in` parādās otrs lauks `Amount`. Ievadiet, cik aizgāja no viena konta un cik ienāca otrā.

| Konti | Ko ievadāt |
|---|---|
| Pamatvalūta ↔ ārvalstu valūta | Abas summas. Kurss izriet no tām |
| Ārvalstu valūta ↔ cita ārvalstu valūta | Abas summas un `Exchange rate` tā konta valūtai, no kura maksāts, lai pārskaitījumu varētu novērtēt pamatvalūtā |

## Bankas komisijas un bankas uzcenojums

Jūsu bankas kurss parasti ir sliktāks par tirgus kursu, un banka var ieturēt komisiju. Reģistrējiet to, kas patiešām notika: summu, kas jūsu kontā faktiski ienāca vai no tā aizgāja. Bankas uzcenojums bez papildu darba nonāk kontā `Foreign exchange gains (losses)`. Atsevišķa komisija, kas redzama izrakstā, ir atsevišķs maksājums vai otra rinda tajā pašā maksājumā uz bankas izdevumu kontu.

## Žurnāla ieraksti un izdevumu prasības

Šiem diviem ir savs lauks `Currency`. Izvēlieties ārvalstu valūtu, un visas dokumenta summas ir tajā, pārrēķinātas pēc dokumenta lauka `Exchange rate`.

## Krājumi un pamatlīdzekļi, kas pirkti ārvalstu valūtā

Krājumi un pamatlīdzekļi (ekrānā „Ilgtermiņa aktīvi”) vienmēr tiek uzskaitīti pamatvalūtā. Pirkuma rēķins ārvalstu valūtā tiek pārrēķināts pēc tā paša valūtas kursa, un šī vērtība pamatvalūtā kļūst par vienības pašizmaksu. Vēlāk tā netiek pārvērtēta. Pārliecinieties, ka valūtas kurss šādā rēķinā ir pareizs, jo tas nosaka jūsu pašizmaksu.

## Ārvalstu valūtas rēķina drukāšana ar kopsummu pamatvalūtā

Pārdošanas rēķinā ārvalstu klientam atzīmējiet `Total amount in base currency`, lai kopsummu izdrukātu arī savā valūtā. Dažas nodokļu administrācijas to pieprasa.
