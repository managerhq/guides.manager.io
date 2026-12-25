---
title: "Câmpuri personalizate"
description: "Adăugați propriile câmpuri în formulare: un număr de comandă pe facturi, un cod fiscal la clienți, un număr de serie pe linii."
sourceHash: "5227818c96b7"
---
Formularele din Manager conțin câmpurile de care are nevoie orice afacere. Cu ajutorul câmpurilor personalizate le adăugați pe cele de care are nevoie doar afacerea dumneavoastră.

Exemple:

- Un „Număr de comandă” pe facturile de vânzare
- Un „Cod fiscal” la clienți și furnizori
- O listă derulantă „Agent de vânzări” pe facturile de vânzare, pentru a raporta vânzările pe persoane
- Un „Număr de serie” pe fiecare linie a unei facturi
- O dată „Expirarea garanției” la mijloacele fixe
- O fotografie a produsului la articolele de stoc

## Crearea unui câmp personalizat

Mergeți la `Settings` → `Custom Fields`. Câmpurile sunt grupate după tip:

| Tip | Ce conține | Exemplu |
|---|---|---|
| `Text Custom Fields` | Un singur rând, un paragraf sau o opțiune dintr-o listă derulantă | Număr de comandă, note, agent de vânzări |
| `Number Custom Fields` | Un număr | Greutate, ore |
| `Date Custom Fields` | O dată | Expirarea garanției |
| `Checkbox Custom Fields` | Da sau nu | „Contract semnat primit” |
| `Multiple Value Custom Fields` | Mai multe opțiuni dintr-o listă | Etichete |
| `Image Custom Fields` | O imagine | Fotografia produsului, semnătură |

Deschideți tipul dorit și faceți clic pe `New Custom Field`.

| Setare | Ce face |
|---|---|
| `Name` | Eticheta afișată în formular |
| `Placement` | Formularele în care apare câmpul. Același câmp poate fi amplasat în mai multe: un câmp „Cod fiscal” atât la clienți, cât și la furnizori |
| `Position` | Un număr. Câmpurile cu numere mai mici apar primele |
| `Description` | Text ajutător afișat sub câmp |
| `Show custom field on printed documents` | Tipărește câmpul pe document |
| `Show at the top of printed documents` | Îl tipărește în partea de sus, nu în cea de jos |
| `Exclude from copying or cloning` | Valoarea nu este preluată atunci când un document este clonat sau copiat într-un alt tip de document |
| `Inactive` | Ascunde câmpul fără a pierde valorile deja introduse |

La câmpurile de text puteți alege și tipul (un singur rând, paragraf, listă derulantă), iar pentru o listă derulantă, opțiunile, câte una pe rând.

## Unde pot fi amplasate câmpurile

În detaliile companiei; la conturi bancare, clienți, furnizori, angajați, articole de stoc, articole din afara stocului, mijloace fixe și active intangibile, conturi de capital și conturi speciale, coduri de taxă și dosare; și pe aproape orice tip de document.

La ofertele de preț, comenzile și facturile de vânzare, notele de credit, notele de livrare, notele de debit, recipisele de bunuri și transferurile de inventar puteți amplasa un câmp fie pe document în ansamblu, fie pe **fiecare linie**.

## Ce puteți face cu un câmp personalizat

| Utilizare | Cum |
|---|---|
| Îl afișați ca o coloană într-o listă | `Edit columns` în tab |
| Căutați după el | Caseta `Search` caută și în el |
| Filtrați și calculați totaluri după el | O [interogare avansată](/reports/custom-reports/) |
| Îl tipăriți pe documente | `Show custom field on printed documents` sau îl puneți într-un [subsol ori într-o temă](/customize/themes-and-footers/) |
| Îi dați o valoare implicită | `Form Defaults` în tab |
| Raportați vânzările după el | `Reports` → `Sales Invoice Totals by Custom Field` |
| Îl completați pentru multe înregistrări deodată | `Batch Update`: vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/) |

## Câmpurile personalizate ale clienților ajung pe documentele lor

Un câmp de la client, cum ar fi codul său fiscal, poate fi tipărit pe facturile sale printr-un subsol sau o temă, așa că îl introduceți o singură dată.

## Câmpuri numerice pe linii

Un câmp personalizat numeric amplasat pe linii afișează un total în partea de jos a coloanei pe documentul tipărit. Bifați `Hide total amount` la câmpul respectiv dacă un total nu are sens, ca în cazul unui câmp „Lățime”.

## Câmp personalizat, proiect, divizie sau cont?

| Doriți să | Folosiți |
|---|---|
| Înregistrați informații suplimentare și, eventual, să filtrați după ele | Un câmp personalizat |
| Vedeți profitul unei lucrări | Un [proiect](/accountants/divisions-and-projects/) |
| Vedeți un cont de profit și pierdere și un bilanț pentru o sucursală | O [divizie](/accountants/divisions-and-projects/) |
| Vedeți un total în situațiile financiare | Un cont |

## Companii mai vechi

Companiile create cu mult timp în urmă își pot avea câmpurile în `Settings` → `Obsolete Features` → `Classic Custom Fields`. Câmpurile noi trebuie create în `Custom Fields`.
