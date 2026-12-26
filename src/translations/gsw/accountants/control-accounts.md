---
title: "Kontrollkonten"
description: "Die Bilanzzeilen, die Ihre Kunden, Lieferanten, Bankkonten und anderen Nebenbücher zusammenfassen, und wie Sie sie aufteilen."
sourceHash: "9ddcd3f29660"
---
Ein Kontrollkonto ist eine einzelne Zeile in der Bilanz, die für viele Einzelsaldi steht.

::: owner
`Accounts receivable` in Ihrer Bilanz sagt, dass Kunden Ihnen insgesamt 12,400 schulden. Wer es ist, sagt die Zeile nicht. Das zeigt der Reiter `Customers`: Jeder Kunde hat seinen eigenen Saldo, und die Saldi ergeben zusammen 12,400. Die Zeile in der Bilanz ist das Kontrollkonto. Die Kundenliste dahinter heisst Nebenbuch.
:::

## Die Kontrollkonten, die Manager anlegt

| Nebenbuch (Reiter) | Standard-Kontrollkonto | Wo es steht |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Vermögen |
| `Customers` | `Accounts receivable` | Vermögen |
| `Suppliers` | `Accounts payable` | Passiven |
| `Inventory Items` | `Inventory on hand` | Vermögen |
| `Fixed Assets` | `Fixed assets, at cost` und `Fixed assets, accumulated depreciation` | Vermögen |
| `Intangible Assets` | `Intangible assets, at cost` und `Intangible assets, accumulated amortization` | Vermögen |
| `Investments` | `Investments` | Vermögen |
| `Employees` | `Employee clearing account` | Passiven |
| `Capital Accounts` | `Capital Accounts` | Eigenkapital |
| `Special Accounts` | `Special Accounts` | Vermögen |

Jedes erscheint, sobald Sie auf seinem Reiter den ersten Datensatz hinzufügen.

## Ein Kontrollkonto in einer Transaktion verwenden

Wenn Sie in einer Zeile ein Kontrollkonto wählen, fragt Manager, welches Unterkonto Sie meinen:

- `Accounts receivable` fragt nach `Customer` und, freiwillig, nach `Invoice`.
- `Accounts payable` fragt nach `Supplier` und, freiwillig, nach `Invoice`.
- `Fixed assets, at cost` fragt nach `Fixed asset`.
- `Capital Accounts` fragt nach dem Kapitalkonto.
- `Employee clearing account` fragt nach `Employee`.

Wenn Sie das Unterkonto leer lassen, weiss Manager nicht, wessen Saldo zu ändern ist, und bucht den Betrag auf `Suspense`.

## Warum Sie mehr als eines brauchen könnten

Standardmässig erhalten Sie eine Zeile pro Nebenbuch. Manchmal reicht das nicht:

| Situation | Eigene Kontrollkonten, die Sie anlegen |
|---|---|
| Eine Kreditkarte ist eine Schuld, kein Vermögenswert | Ein Kontrollkonto «Kreditkarten» im Fremdkapital (in Manager «Passiven»), für Bankkonten |
| Sie möchten jede Bank auf einer eigenen Zeile zeigen | Ein Kontrollkonto pro Bank |
| Darlehen an und von Nahestehenden, als Spezialkonten geführt | «Darlehensforderungen» unter den Aktiven und «Darlehensschulden» im Fremdkapital |
| Fahrzeuge und Maschinen getrennt ausgewiesen | «Fahrzeuge, zu Anschaffungskosten», «Maschinen, zu Anschaffungskosten» und die passenden Konten für kumulierte Abschreibungen |
| Rohstoffe und Fertigfabrikate getrennt ausgewiesen | Zwei Kontrollkonten für das Inventar |
| Forderungen aus Lieferungen und Leistungen und übrige Forderungen | Zwei Kontrollkonten für Kunden |
| Geschuldete Löhne und Darlehen an das Personal | Zwei Kontrollkonten für Angestellte |

## Ein eigenes Kontrollkonto anlegen

1. Gehen Sie zu `Settings` → `Control Accounts`.
2. Wählen Sie die Art des Nebenbuchs, für die es bestimmt ist.
3. Klicken Sie auf `New Control Account`.
4. Geben Sie in `Name` einen Namen ein, bei Bedarf in `Code` ein Kennzeichen, und wählen Sie unter `Group` die Gruppe in der Bilanz, in die es gehört. Klicken Sie auf `Create`.

## Datensätze zuordnen

Sobald für ein Nebenbuch mindestens ein eigenes Kontrollkonto besteht, hat jeder Datensatz in diesem Nebenbuch in seinem Formular das Feld `Control account`.

1. Öffnen Sie den Datensatz mit `Edit`: das Bankkonto, den Kunden, das Anlagegut und so weiter.
2. Wählen Sie im Feld `Control account` das Kontrollkonto.
3. Klicken Sie auf `Update`.

Bleibt das Feld leer, bleibt der Datensatz auf dem Standard-Kontrollkonto. Anlagegüter haben zwei Felder, eines für die Anschaffungskosten und eines für die kumulierten Abschreibungen.

Alle Transaktionen des Datensatzes, vergangene und künftige, wechseln sofort auf das neue Kontrollkonto. Wenn kein Datensatz das Standard-Kontrollkonto mehr verwendet, verschwindet es aus dem Kontenplan. Es bleibt trotzdem der Standard: Ein neuer Datensatz mit leerem Feld `Control account` bringt es zurück.

::: example Anlagegüter nach Kategorie
Ein Unternehmen möchte Grundstücke und Gebäude, Motorfahrzeuge und Mobiliar auf getrennten Zeilen zeigen, jede mit ihren eigenen kumulierten Abschreibungen.

1. Legen Sie unter `Settings` → `Control Accounts` drei Kontrollkonten für Anlagegüter zu Anschaffungskosten an: «Grundstücke und Gebäude», «Motorfahrzeuge» und «Mobiliar».
2. Legen Sie drei weitere für die kumulierten Abschreibungen an: «Grundstücke und Gebäude, kumulierte Abschreibungen» und dasselbe für die beiden anderen.
3. Stellen Sie alle sechs in dieselbe Bilanzgruppe, damit jede Zeile mit Anschaffungskosten bei ihrer Abschreibungszeile steht.
4. Bearbeiten Sie jedes Anlagegut auf dem Reiter `Fixed Assets` und wählen Sie seine beiden Kontrollkonten.
:::

::: example Eine Kreditkarte
1. `Settings` → `Control Accounts`, Art Bankkonten, `New Control Account`, Name «Kreditkarten», Gruppe `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, Name «Firmen-Visa», `Control account` «Kreditkarten».
3. Erfassen Sie Einkäufe mit der Karte als Zahlungen ab «Firmen-Visa». Erfassen Sie das Begleichen der Kartenrechnung als Interkonto-Überweisung von Ihrem Bankkonto auf «Firmen-Visa».

Der Saldo der Karte erscheint jetzt im Fremdkapital.
:::

## Wenn Sie eines nicht mehr brauchen

Öffnen Sie das Kontrollkonto mit `Edit` und setzen Sie das Häkchen bei `Inactive`. Es wird in den Auswahllisten ausgeblendet und behält seine Vergangenheit. Nur Kontrollkonten, die Sie selbst angelegt haben, lassen sich inaktiv setzen, die eingebauten nicht.
