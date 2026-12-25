---
title: "Samlekonti"
description: "De linjer i balancen, der samler dine kunder, leverandører, bankkonti og andre reskontroer, og hvordan du deler dem op."
sourceHash: "9ddcd3f29660"
---
En samlekonto (i Manager: »Kontrol konto«) er én linje i balancen, som står for mange enkelte saldi.

::: owner
`Accounts receivable` i din balance siger, at kunderne i alt skylder dig 12,400. Den siger ikke hvem. Det gør fanen `Customers`: hver kunde har sin egen saldo, og saldiene giver tilsammen 12,400. Linjen i balancen er samlekontoen. Listen over kunder bag den kaldes en reskontro.
:::

## De samlekonti, Manager opretter

| Reskontro (fane) | Standardsamlekonto | Hvor den ligger |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Aktiver |
| `Customers` | `Accounts receivable` | Aktiver |
| `Suppliers` | `Accounts payable` | Passiver |
| `Inventory Items` | `Inventory on hand` | Aktiver |
| `Fixed Assets` | `Fixed assets, at cost` og `Fixed assets, accumulated depreciation` | Aktiver |
| `Intangible Assets` | `Intangible assets, at cost` og `Intangible assets, accumulated amortization` | Aktiver |
| `Investments` | `Investments` | Aktiver |
| `Employees` | `Employee clearing account` | Passiver |
| `Capital Accounts` | `Capital Accounts` | Egenkapital |
| `Special Accounts` | `Special Accounts` | Aktiver |

Hver af dem dukker op, når du tilføjer den første post på dens fane.

## Brug af en samlekonto på en transaktion

Når du vælger en samlekonto på en linje, spørger Manager, hvilken underkonto du mener:

- `Accounts receivable` beder om `Customer` og eventuelt `Invoice`.
- `Accounts payable` beder om `Supplier` og eventuelt `Invoice`.
- `Fixed assets, at cost` beder om `Fixed asset`.
- `Capital Accounts` beder om kapitalkontoen.
- `Employee clearing account` beder om `Employee`.

Lader du underkontoen stå tom, kan Manager ikke vide, hvis saldo der skal ændres, og bogfører beløbet på `Suspense`.

## Hvorfor du kan have brug for mere end én

Som standard får du én linje pr. reskontro. Nogle gange er det ikke nok:

| Situation | Egne samlekonti, du opretter |
|---|---|
| Et kreditkort er gæld, ikke et aktiv | En samlekonto »Kreditkort« under passiver til bankkonti |
| Du vil have hver bank vist på sin egen linje | Én samlekonto pr. bank |
| Lån til og fra nærtstående parter, ført som særlige konti | »Udlån« under aktiver og »Lånegæld« under passiver |
| Køretøjer og maskiner vist hver for sig | »Køretøjer, anskaffelsessum«, »Maskiner, anskaffelsessum« og tilsvarende konti for akkumulerede afskrivninger |
| Råvarer og færdigvarer vist hver for sig | To samlekonti for varelager |
| Tilgodehavender fra salg og andre tilgodehavender | To samlekonti for kunder |
| Skyldig løn og personalelån | To samlekonti for medarbejdere |

## Opret din egen samlekonto

1. Gå til `Settings` → `Control Accounts`.
2. Vælg den slags reskontro, den skal bruges til.
3. Klik på `New Control Account`.
4. Indtast et navn i `Name`, eventuelt en kode i `Code`, og vælg i `Group` den gruppe i balancen, hvor den hører hjemme. Klik på `Create`.

## Knyt poster til den

Så snart der findes mindst én egen samlekonto for en reskontro, har hver post i den reskontro et felt `Control account` i sin formular.

1. Åbn posten med `Edit`: bankkontoen, kunden, anlægsaktivet og så videre.
2. Vælg samlekontoen i `Control account`.
3. Klik på `Update`.

Lader du feltet stå tomt, bliver posten på standardsamlekontoen. Anlægsaktiver har to felter, ét for anskaffelsessum og ét for akkumulerede afskrivninger.

Alle postens transaktioner, tidligere som fremtidige, flytter straks til den nye samlekonto. Hvis ingen post længere bruger standardsamlekontoen, forsvinder den fra kontoplanen. Den er stadig standard: en ny post med et tomt felt `Control account` bringer den tilbage.

::: example Anlægsaktiver efter kategori
En virksomhed vil have grunde og bygninger, biler og inventar på hver sin linje, hver med sine egne akkumulerede afskrivninger.

1. Opret under `Settings` → `Control Accounts` tre samlekonti for anlægsaktiver til anskaffelsessum: »Grunde og bygninger«, »Biler« og »Inventar«.
2. Opret tre mere for akkumulerede afskrivninger: »Grunde og bygninger, akkumulerede afskrivninger« og det samme for de to andre.
3. Læg alle seks i samme gruppe i balancen, så hver linje med anskaffelsessum står sammen med sin afskrivningslinje.
4. Redigér hvert aktiv på fanen `Fixed Assets`, og vælg dets to samlekonti.
:::

::: example Et kreditkort
1. `Settings` → `Control Accounts`, type bankkonti, `New Control Account`, navn »Kreditkort«, gruppe `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, navn »Firma-Visa«, `Control account` »Kreditkort«.
3. Registrér køb med kortet som betalinger fra »Firma-Visa«. Registrér indfrielsen af kortet som en intern kontooverførsel fra din bankkonto til »Firma-Visa«.

Kortets saldo står nu under passiver.
:::

## Når du ikke længere har brug for en

Åbn samlekontoen med `Edit`, og sæt flueben i `Inactive`. Den skjules i valglister og beholder sin historik. Kun samlekonti, du selv har oprettet, kan gøres inaktive, ikke de indbyggede.
