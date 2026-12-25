---
title: "Penalități de întârziere și reduceri pentru plata anticipată"
description: "Taxați clienții care plătesc târziu și răsplătiți-i pe cei care plătesc devreme."
sourceHash: "6f0ed76f5a3a"
---
## Penalități de întârziere la plată

O penalitate de întârziere la plată este o sumă suplimentară percepută pentru o factură cu scadența depășită. În Manager este un mic document de sine stătător, care se adaugă la ceea ce datorează clientul pentru acea factură.

### Configurați penalitățile

1. Activați tabul `Late Payment Fees` din `Customize`.
2. Pe fiecare factură care trebuie să fie purtătoare de penalități, bifați `Late payment fees` și introduceți procentul lunar. Pentru ca opțiunea să fie activă pe fiecare factură nouă, setați-o în `Form Defaults` pentru facturile de vânzare.

### Percepeți penalitățile

Manager nu adaugă penalități pe nesimțite. Calculează care sunt datorate și vă întreabă.

1. Deschideți tabul `Late Payment Fees`. Dacă există penalități datorate, Manager afișează o notificare cu numărul celor în așteptare.
2. Deschideți lista celor în așteptare. Fiecare rând este o factură cu scadența depășită, împreună cu penalitatea calculată de Manager.
3. Bifați-le pe cele pe care vreți să le percepeți și faceți clic pe `New Late Payment Fee`.

Cum se calculează penalitatea:

- Prima penalitate devine datorată în ziua următoare datei scadente a facturii.
- Fiecare penalitate ulterioară devine datorată la o lună după cea precedentă.
- Suma este soldul scadent al facturii din acel moment, înmulțit cu procentul lunar.

::: example Penalitățile se cumulează
O factură de 100.00 prevede 1.5% pe lună. În ziua de după scadență, Manager propune o penalitate de 1.50, iar soldul scadent devine 101.50. După o lună factura este tot neplătită, așa că următoarea penalitate este 1.5% din 101.50, adică 1.52. Fiecare penalitate se calculează la suma datorată, inclusiv penalitățile anterioare.
:::

Detalii care merită știute:

- **O singură penalitate pe factură o dată.** Dacă o factură are mai multe luni de întârziere, lista celor în așteptare arată doar următoarea ei penalitate. Creați-o, iar lista o arată pe cea de după. Repetați până când nu mai este nimic în așteptare. Este necesar pentru că fiecare penalitate depinde de cea dinainte.
- **Lunile scurte.** „O lună mai târziu” respectă calendarul. După o penalitate datată 31 octombrie urmează 30 noiembrie, apoi 30 decembrie.
- **Termenul curge de la ultima penalitate de pe factură**, inclusiv una introdusă manual. O penalitate manuală cu data de azi mută următoarea penalitate automată la o lună de azi.
- **O factură plătită nu mai atrage nimic.** Penalitățile se opresc atunci când soldul scadent ajunge la zero.
- O factură marcată `Closed invoice` nu mai generează penalități.

::: tip Vă înțelegeți la o sumă mai mică
Dacă acceptați o penalitate mai mică pentru a încasa o factură veche, ștergeți penalitățile deja percepute din tabul `Late Payment Fees`, introduceți manual suma convenită ca o singură penalitate și debifați `Late payment fees` pe factură, ca să nu mai fie propuse altele.
:::

Puteți introduce o penalitate și manual: `New Late Payment Fee`, apoi `Date`, `Customer`, `Sales Invoice` și `Amount`.

### Ce efect are

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe (clientul, pe acea factură) | 15.00 | |
| Penalități întârziere la plată (venituri) | | 15.00 |

Soldul scadent al facturii crește cu valoarea penalității. Contul de venituri `Late payment fees` este adăugat de Manager în planul dumneavoastră de conturi. Îl puteți redenumi sau muta în altă grupă din `Settings` → `Chart of Accounts`.

## Reduceri pentru plata anticipată

O reducere pentru plata anticipată este o ofertă: plătiți în atâtea zile și plătiți mai puțin.

### Oferiți reducerea

Pe factură, bifați `Early payment discount`. Introduceți reducerea ca procent sau ca sumă, iar numărul de zile la `If paid within`.

Oferta este tipărită pe factură. Deocamdată nu se schimbă nimic în conturile dumneavoastră, pentru că nu știți dacă clientul o va folosi.

Zilele se numără de la data emiterii facturii. Procentul se aplică la totalul facturii, cu taxa inclusă.

Nu este același lucru cu coloana `Discount` de pe linii. O reducere pe linie scade prețul pentru toată lumea, imediat. O reducere pentru plata anticipată este condiționată și se aplică întregii facturi.

### Când clientul o folosește

Clientul plătește la timp suma redusă. Înregistrați chitanța pentru cât ați încasat efectiv.

Factura are acum un mic sold rămas: reducerea. Manager observă că factura a fost plătită în perioada de reducere și o afișează ca reducere în așteptare în tabul `Credit Notes`. Deschideți lista celor în așteptare, bifați factura și faceți clic pe `New Credit Note`. Nota de credit stinge soldul rămas și vă reduce veniturile cu valoarea reducerii.

Pentru a beneficia de reducere, clientul trebuie să fi plătit până la termen totul în afară de reducere. O plată parțială mai mică nu dă dreptul la ea.

::: example
O factură de 300.00 plus taxă de 10% are un total de 330.00 și oferă 5% dacă este plătită în 10 zile. Reducerea este de 16.50.

Clientul plătește 313.50 în ziua a 8-a. Înregistrați pe factură o chitanță de 313.50, ceea ce lasă 16.50 de plată. Manager afișează factura ca reducere în așteptare. `New Credit Note` creează următoarele:

| Cont | Debit | Credit |
|---|--:|--:|
| Vânzări | 15.00 | |
| TVA de plată | 1.50 | |
| Creanțe (clientul, pe acea factură) | | 16.50 |

Factura are acum starea `Paid in full`.
:::

Nota de credit poartă data zilei în care o creați. Folosește aceleași conturi și coduri de taxă ca liniile facturii și repartizează reducerea între ele proporțional, astfel încât scad atât veniturile, cât și taxa.

::: warning Taxa aferentă reducerii
În cele mai multe locuri, o reducere pentru plata anticipată micșorează prețul impozabil, iar asta face și nota de credit. În unele, taxa rămâne datorată la prețul întreg. Dacă este cazul dumneavoastră, editați nota de credit și eliminați codul de taxă de pe liniile ei, astfel încât întreaga reducere să se scadă din venituri. Întrebați-vă contabilul ce regulă se aplică.
:::

### Când clientul plătește târziu

Datorează suma întreagă. Dacă a plătit totuși suma redusă, factura rămâne parțial neplătită. Cereți diferența sau emiteți manual o notă de credit pentru ea.
