---
title: "Mijloace fixe și amortizare"
description: "Înregistrați echipamente, vehicule și clădiri, repartizați costul lor pe anii în care le folosiți și tratați corect vânzarea sau casarea lor."
sourceHash: "60f9b8881bfa"
---
Un mijloc fix este ceva ce afacerea cumpără ca să îl folosească mai mulți ani: un vehicul, un utilaj, un calculator, mobilier, o clădire. Costul lui nu este o cheltuială a anului în care îl cumpărați. Se repartizează pe durata lui de viață utilă. Partea trecută pe cheltuieli în fiecare an se numește **amortizare**. Unele etichete din Manager folosesc pentru ea cuvântul „depreciere”.

::: owner
Cumpărați o dubă cu 20,000 și vă așteptați să o folosiți cinci ani. Dacă toți cei 20,000 ar apăsa asupra profitului din acest an, anul acesta ar arăta groaznic, iar următorii patru ar arăta prea bine, deși duba a muncit la fel de mult în fiecare. Amortizarea trece câte o parte pe fiecare an.
:::

## Cele trei conturi

| Cont | Tip | Conține |
|---|---|---|
| `Fixed assets, at cost` | Activ | Ce ați plătit pentru mijloacele fixe |
| `Fixed assets, accumulated depreciation` | Activ (negativ) | Toată amortizarea înregistrată până acum |
| `Fixed assets - depreciation` | Cheltuială | Amortizarea înregistrată în perioadă |

**Valoarea contabilă** = cost − amortizare cumulată. Este valoarea la care mijlocul fix figurează în bilanț.

## 1. Crearea mijlocului fix

Activați `Fixed Assets` cu `Customize`. Faceți clic pe `New Fixed Asset`.

| Câmp | Ce introduceți |
|---|---|
| `Item code` | Opțional: un număr de inventar |
| `Item name` | De exemplu „Dubă de livrare, ABC-123” |
| `Description` | Opțional: număr de serie, amplasare |
| `Depreciation rate` | Procente pe an. Este folosită de borderoul de calcul al amortizării |
| `Division` | Dacă folosiți divizii |
| Conturi de control | Dacă ați creat conturi personalizate, pentru cost și pentru amortizarea cumulată |
| `Custom depreciation expense account` | Ca să treceți amortizarea acestui mijloc fix pe alt cont de cheltuieli |

Nu există un câmp pentru cost. Costul provine din tranzacția cu care l-ați cumpărat.

## 2. Înregistrarea achiziției

Pe plata sau pe factura de achiziții pentru mijlocul fix:

1. Pe linie, alegeți contul `Fixed assets, at cost`.
2. Alegeți mijlocul fix în câmpul `Fixed asset` care apare.
3. Introduceți suma.

| Cont | Debit | Credit |
|---|--:|--:|
| Active fixe, la cost (Dubă de livrare) | 20,000.00 | |
| Numerar și asimilate | | 20,000.00 |

Valoarea din `Acquisition cost` a mijlocului fix apare acum în tabul `Fixed Assets`.

Crearea mijlocului fix nu înregistrează nimic în conturile dumneavoastră. Până când introduceți achiziția, el stă în tabul `Fixed Assets` fără cost. Documentul pe care îl folosiți depinde de felul în care ați plătit:

| Cum l-ați cumpărat | Înregistrați |
|---|---|
| Plătit pe loc dintr-un cont bancar sau de numerar | Plată |
| Pe credit de la un furnizor | [Factură de achiziții](/purchases/purchase-invoices/) |
| Cineva a plătit din buzunarul propriu | [Decont de cheltuieli](/purchases/expense-claims/) |
| Cu un împrumut care l-a plătit direct pe vânzător | [Înregistrare în jurnal](/accountants/journal-entries/): debitați `Fixed assets, at cost` → mijlocul fix și creditați contul de împrumut |

::: note Ratele împrumutului nu fac parte din mijlocul fix
Când un împrumut plătește un mijloc fix, creați mai întâi un cont de datorii pentru împrumut. Rambursările merg în acel cont de împrumut, iar dobânda pe un cont de cheltuieli. Ele nu modifică nici costul mijlocului fix, nici amortizarea, nici valoarea lui contabilă.
:::

Costurile ulterioare care îmbunătățesc mijlocul fix, cum ar fi un motor nou, se adaugă în același fel. Reparațiile și reviziile sunt cheltuieli obișnuite.

Dacă dețineați deja mijlocul fix înainte să începeți lucrul cu Manager, introduceți costul lui și amortizarea de până atunci în `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Înregistrarea amortizării

Manager nu amortizează automat. Amortizarea o introduceți dumneavoastră, de obicei o dată pe an sau o dată pe lună.

Activați `Depreciation Entries`. Faceți clic pe `New Depreciation Entry`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Ultima zi a perioadei |
| `Reference`, `Description` | Opțional |
| Linii | `Fixed asset` și `Amount` pentru fiecare mijloc fix |

| Cont | Debit | Credit |
|---|--:|--:|
| Mijloace fixe - amortizare | 4,000.00 | |
| Mijloace fixe, amortizare cumulată (Dubă de livrare) | | 4,000.00 |

Manager adună ce introduceți. În tabul `Fixed Assets`, faceți clic pe cifra din `Depreciation` a unui mijloc fix ca să vedeți toate înregistrările făcute pentru el.

::: example Liniară, lunar
O mașină de ambalat costă 10,500 și ar trebui să țină 10 ani, adică 120 de luni. În fiecare lună introduceți 10,500 ÷ 120 = 87.50.
:::

### Lăsați-l pe Manager să o calculeze

`Reports` → `Depreciation Calculation Worksheet` calculează sumele în locul dumneavoastră.

1. Faceți clic pe `New Report` și introduceți perioada.
2. Pentru fiecare mijloc fix, raportul arată amortizarea pe care o calculează, amortizarea pe care ați introdus-o deja pentru perioadă și diferența.
3. Faceți clic pe `New Depreciation Entry` în raport. Manager completează o înregistrare de amortizare cu diferențele, datată în ultima zi a perioadei. Verificați cifrele, modificați ce este nevoie și faceți clic pe `Create`.

Borderoul folosește metoda **degresivă**: în fiecare perioadă aplică `Depreciation rate` a mijlocului fix la valoarea contabilă de la început, proporțional cu numărul de zile. Mijloacele fixe cumpărate în cursul perioadei sunt amortizate din ziua în care le-ați cumpărat.

Două lucruri de știut:

- **Lucrați în ordine cronologică.** Borderoul pornește de la valoarea contabilă a fiecărui mijloc fix din prima zi a perioadei. Dacă amortizarea unei perioade anterioare nu a fost încă introdusă, acea valoare contabilă este prea mare, la fel și rezultatul. Introduceți mai întâi perioadele anterioare.
- **Rata este pentru 365 de zile.** Amortizarea unei zile este rata anuală ÷ 365, așa că un an bisect iese cu foarte puțin mai mare decât un an obișnuit.

### Cele două metode comparate

| Metodă | Amortizarea fiecărui an | Evoluție |
|---|---|---|
| Liniară | Cost × rată | Aceeași în fiecare an, până la zero |
| Degresivă | Valoare contabilă × rată | Mai mare la început, mai mică apoi, niciodată chiar zero |

<div data-widget="depreciation"></div>

Dacă folosiți metoda liniară sau orice metodă pe care o prevăd regulile dumneavoastră fiscale, calculați singur sumele și introduceți-le în înregistrarea de amortizare. Borderoul este o comoditate, nu o obligație.

## Citirea tabului „Mjloace fixe”

| Coloană | Semnificație |
|---|---|
| `Acquisition cost` | Totalul a ceea ce ați plătit |
| `Depreciation` | Amortizarea cumulată |
| `Book value` | Costul minus amortizarea |
| `Status` | `Active` sau `Disposed` |

`Reports` → `Fixed Asset Summary` arată costul, amortizarea și valoarea contabilă pentru o perioadă: un registru al mijloacelor fixe.

## 4. Vânzarea sau casarea unui mijloc fix

Când un mijloc fix este vândut, casat, pierdut sau dăruit, scoateți-l din bilanț. Altfel costul și amortizarea cumulată continuă să crească cu mijloace fixe pe care nu le mai aveți.

Procedați în această ordine:

1. **Înregistrați amortizarea** până la data scoaterii din evidență, dacă aceasta este politica dumneavoastră.
2. **Dacă l-ați vândut, înregistrați mai întâi vânzarea.** Introduceți o chitanță (sau o factură de vânzare, dacă acel cumpărător plătește mai târziu) cu data scoaterii din evidență sau cu o dată anterioară. Pe linie alegeți contul `Fixed assets, at cost` și apoi mijlocul fix și introduceți prețul de vânzare. Aceasta reduce valoarea la care mijlocul fix figurează în evidența dumneavoastră.
3. **Marcați-l ca scos din evidență.** Editați mijlocul fix, bifați `Disposed fixed asset`, introduceți `Date of disposal` și faceți clic pe `Update`.

La data scoaterii din evidență, Manager elimină tot ce a rămas pentru mijlocul fix în `Fixed assets, at cost` și în `Fixed assets, accumulated depreciation` și pune diferența în contul de cheltuieli `Fixed assets - loss on disposal`. Ca să folosiți alt cont, alegeți-l în câmpul `Account` care apare lângă dată.

Deoarece prețul de vânzare a fost deja scăzut din mijlocul fix, suma care ajunge în `Fixed assets - loss on disposal` este valoarea contabilă minus prețul de vânzare: pierderea dumneavoastră din vânzare. Dacă ați vândut cu mai mult decât valoarea contabilă, este o cheltuială negativă, adică un câștig. Dacă ați casat mijlocul fix și nu ați primit nimic, este întreaga valoare contabilă.

::: example
Duba a costat 20,000 și are o amortizare cumulată de 12,000, deci valoarea ei contabilă este 8,000. O vindeți cu 9,500.

Chitanța:

| Cont | Debit | Credit |
|---|--:|--:|
| Numerar și asimilate | 9,500.00 | |
| Active fixe, la cost (Dubă de livrare) | | 9,500.00 |

Scoaterea din evidență, făcută de Manager:

| Cont | Debit | Credit |
|---|--:|--:|
| Mijloace fixe, amortizare cumulată (Dubă de livrare) | 12,000.00 | |
| Active fixe, la cost (Dubă de livrare) | | 10,500.00 |
| Mijloace fixe - pierdere din vânzare | | 1,500.00 |

Un credit de 1,500 într-un cont de cheltuieli: un câștig din vânzare de 1,500.
:::

::: warning Înregistrați vânzarea înainte să bifați caseta
Un mijloc fix scos din evidență nu mai poate fi ales pe tranzacții noi, iar în scoaterea din evidență sunt incluse numai sumele cu data scoaterii din evidență sau cu o dată anterioară. Dacă ați scos deja mijlocul fix din evidență, fie debifați caseta, introduceți vânzarea și bifați-o din nou, fie înregistrați chitanța direct în `Fixed assets - loss on disposal`. Cifra profitului este aceeași în ambele cazuri.
:::

`Reports` → `Fixed Asset Summary` arată toată povestea pentru o perioadă. Pentru fiecare mijloc fix, achizițiile apar sub `Acquisition cost`, o vânzare înregistrată ca mai sus sub `Consideration received`, iar sumele eliminate la scoaterea din evidență sub `Profit (loss)`. O vânzare înregistrată direct în `Fixed assets - loss on disposal` nu apare în acest raport, pentru că nu a fost înregistrată pe mijlocul fix.

Un mijloc fix scos din evidență rămâne în tabul `Fixed Assets` cu starea `Disposed`, iar istoricul lui se păstrează.

## Trecerea întregului cost pe cheltuieli în primul an

Unele reguli fiscale vă permit să deduceți costul integral al unui mijloc fix în anul în care îl cumpărați. Creați totuși mijlocul fix și înregistrați achiziția ca mai sus. Apoi introduceți o înregistrare de amortizare pentru întregul cost. Mijlocul fix rămâne în registrul dumneavoastră cu valoare contabilă zero, exact ce vă trebuie: îl dețineți în continuare, iar dacă îl vindeți mai târziu, prețul de vânzare este un câștig.

Dacă astfel de reguli cer ca mijlocul fix să rămână în folosință un anumit număr de ani, țineți evidența cu [câmpuri personalizate](/customize/custom-fields/) pe mijloacele fixe, de exemplu data punerii în funcțiune, metoda folosită și data la care se încheie perioada. Afișate drept coloane, ele transformă tabul `Fixed Assets` într-un registru pe care îl puteți consulta înainte să scoateți ceva din evidență.

## Obiecte de valoare mică

Majoritatea afacerilor stabilesc un prag sub care o achiziție este pur și simplu o cheltuială, chiar dacă ține ani de zile: un capsator, un scaun. Regulile dumneavoastră fiscale pot stabili acest prag în locul dumneavoastră.
