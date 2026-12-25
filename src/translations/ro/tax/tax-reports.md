---
title: "Rapoarte de taxe și plata taxei"
description: "Obțineți cifrele pentru declarația fiscală, verificați-le și înregistrați plata către autoritatea fiscală."
navTitle: "Rapoarte de taxe"
sourceHash: "b35b156167b0"
---
La sfârșitul fiecărei perioade fiscale aveți nevoie de două lucruri: cifrele pe care le treceți în declarație și o evidență a plății sau a restituirii.

## Rapoartele

Se află în tabul `Reports`, sub titlul `Tax Codes`, de îndată ce aveți un cod de taxă.

| Raport | Ce arată | La ce îl folosiți |
|---|---|---|
| `Tax Summary` | Pentru fiecare cod de taxă: taxa colectată la vânzări, taxa plătită la cumpărări și suma netă | Cifrele principale pentru declarație |
| `Tax Audit` | Pentru fiecare cod de taxă: vânzările și cumpărările nete și taxa, cu detaliere până la fiecare tranzacție | Verificarea cifrelor și răspunsuri la întrebări despre ele |
| `Tax Totals` | Pentru fiecare cod de taxă și componentă: totalul fără taxă, taxa, totalul cu taxa inclusă | Declarații care cer cifra de afaceri taxabilă |
| `Tax Transactions` | Fiecare linie taxată din perioadă | O listă completă, pentru verificare sau export |
| `Tax Reconciliation` | Conturile de taxe: soldul inițial, taxa rezultată din codurile de taxă, plățile și restituirile, soldul final | Dovada că bilanțul concordă cu declarațiile dumneavoastră |
| `Taxable Sales per Customer` | Vânzările taxabile grupate pe clienți | Declarații care enumeră clienții |
| `Taxable Purchases per Supplier` | Cumpărările taxabile grupate pe furnizori | Declarații care enumeră furnizorii |

## Crearea unui raport

1. Faceți clic pe numele raportului, apoi pe `New Report`.
2. Introduceți perioada în câmpurile `From` și `To`.
3. Alegeți opțiunea pentru `Accounting method`:
   - `Accrual basis`: taxa contează la data facturii (contabilitate de angajamente).
   - `Cash basis`: taxa contează atunci când factura este plătită, proporțional cu suma plătită (contabilitate de casă).
4. Faceți clic pe `Create`.

Rapoartele sunt salvate. În perioada următoare, deschideți raportul din perioada trecută, faceți clic pe `Clone` și schimbați datele.

## Verificați înainte de depunere

1. **Goliți contul `Suspense`** și clasificați toate tranzacțiile bancare importate. Tot ce este necategorizat nu are cod de taxă.
2. **Deschideți `Tax Audit`** și parcurgeți tranzacțiile fiecărui cod. Căutați cumpărări cu un cod de tip vânzare și sume mari sau necunoscute.
3. **Căutați codurile lipsă.** Faceți clic pe soldul unui cont de venituri în `Summary` și verificați că fiecare linie care ar trebui să poarte taxă chiar o poartă.
4. **Reconciliați.** În `Tax Reconciliation`, soldul final al contului `Tax payable` trebuie să fie suma pe care urmează să o plătiți, plus tot ce a rămas neplătit din perioadele anterioare.

## Înregistrarea plății

Când plătiți autorității fiscale:

1. `Payments` → `New Payment`.
2. `Paid from`: contul dumneavoastră bancar. `Payee`: `Other`, autoritatea fiscală.
3. Linie: `Account` `Tax payable`. Sumă: cât ați plătit. **Fără cod de taxă.**

| Cont | Debit | Credit |
|---|--:|--:|
| TVA de plată | 1,850.00 | |
| Numerar și asimilate | | 1,850.00 |

O restituire de la autoritatea fiscală este, în același fel, o chitanță către `Tax payable`.

După plată, `Tax payable` ar trebui să arate numai taxa apărută după sfârșitul perioadei pentru care ați plătit.

## Rotunjiri și ajustări

Declarațiile sunt adesea rotunjite la unități întregi. Dacă plătiți 1,850, iar în contabilitate figurează 1,850.37, cei 0.37 rămân în `Tax payable`. Închideți diferența cu o mică înregistrare în jurnal către un cont de cheltuieli sau de venituri.

Penalitățile și dobânzile percepute de autoritatea fiscală nu sunt taxă: înregistrați-le într-un cont de cheltuieli, nu în `Tax payable`.

## Blocarea perioadei

După depunere, stabiliți [data de blocare](/accountants/lock-date/) în ultima zi a perioadei, pentru ca cifrele pe care le-ați raportat să nu se mai poată schimba.

## Declarații specifice unei țări

Declarațiile unor țări au rubrici care nu corespund unu la unu codurilor de taxă. Verificați `Extensions`, în bara de sus, pentru țara dumneavoastră: mai multe extensii oferă o foaie de lucru sau o declarație în formatul oficial. Vedeți [Extensii](/customize/extensions/).
