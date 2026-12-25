---
title: "Bestandskonten"
description: "Die Bilanzzeilen, die Ihre Kunden, Lieferanten, Bankkonten und anderen Nebenbücher zusammenfassen, und wie Sie sie aufteilen."
sourceHash: "9ddcd3f29660"
---
Ein Bestandskonto ist eine einzelne Zeile in der Bilanz, die für viele Einzelsalden steht.

::: owner
Die Zeile `Accounts receivable` in Ihrer Bilanz sagt, dass Kunden Ihnen insgesamt 12,400 schulden. Sie sagt nicht, wer. Das sagt die Registerkarte `Customers`: Jeder Kunde hat seinen eigenen Saldo, und die Salden ergeben zusammen 12,400. Die Zeile in der Bilanz ist das Bestandskonto. Die Kundenliste dahinter nennt man Nebenbuch.
:::

## Die Bestandskonten, die Manager anlegt

| Nebenbuch (Registerkarte) | Standard-Bestandskonto | Wo es steht |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Vermögen |
| `Customers` | `Accounts receivable` | Vermögen |
| `Suppliers` | `Accounts payable` | Verbindlichkeiten |
| `Inventory Items` | `Inventory on hand` | Vermögen |
| `Fixed Assets` | `Fixed assets, at cost` und `Fixed assets, accumulated depreciation` | Vermögen |
| `Intangible Assets` | `Intangible assets, at cost` und `Intangible assets, accumulated amortization` | Vermögen |
| `Investments` | `Investments` | Vermögen |
| `Employees` | `Employee clearing account` | Verbindlichkeiten |
| `Capital Accounts` | `Capital Accounts` | Eigenkapital |
| `Special Accounts` | `Special Accounts` | Vermögen |

Jedes erscheint, sobald Sie auf seiner Registerkarte den ersten Datensatz hinzufügen.

## Ein Bestandskonto in einem Geschäftsfall verwenden

Wenn Sie in einer Position ein Bestandskonto auswählen, fragt Manager, welches Unterkonto Sie meinen:

- `Accounts receivable` fragt nach dem Feld `Customer` und wahlweise nach dem Feld `Invoice`.
- `Accounts payable` fragt nach dem Feld `Supplier` und wahlweise nach dem Feld `Invoice`.
- `Fixed assets, at cost` fragt nach dem Feld `Fixed asset`.
- `Capital Accounts` fragt nach dem Kapitalkonto.
- `Employee clearing account` fragt nach dem Feld `Employee`.

Wenn Sie das Unterkonto leer lassen, kann Manager nicht erkennen, wessen Saldo geändert werden soll, und bucht den Betrag auf das Konto `Suspense`.

## Warum Sie mehr als eines haben wollen könnten

Standardmäßig erhalten Sie eine Zeile je Nebenbuch. Manchmal reicht das nicht:

| Situation | Eigene Bestandskonten, die Sie anlegen |
|---|---|
| Eine Kreditkarte ist eine Schuld, kein Vermögen | Ein Bestandskonto „Kreditkarten“ unter den Verbindlichkeiten, für Bankkonten |
| Sie möchten jede Bank in einer eigenen Zeile zeigen | Ein Bestandskonto je Bank |
| Darlehen an und von nahestehenden Personen, als Sonderkonten geführt | „Darlehensforderungen“ unter dem Vermögen und „Darlehensverbindlichkeiten“ unter den Verbindlichkeiten |
| Fahrzeuge und Maschinen getrennt ausgewiesen | „Fahrzeuge - Anschaffungskosten“, „Maschinen - Anschaffungskosten“ und dazu passende Konten für die kumulierte Abschreibung |
| Rohstoffe und Fertigerzeugnisse getrennt ausgewiesen | Zwei Bestandskonten für den Lagerbestand |
| Forderungen aus Lieferungen und Leistungen und sonstige Forderungen | Zwei Bestandskonten für Kunden |
| Lohnverbindlichkeiten und Darlehen an Mitarbeiter | Zwei Bestandskonten für Mitarbeiter |

## Ein eigenes Bestandskonto anlegen

1. Gehen Sie zu `Settings` → `Control Accounts`.
2. Wählen Sie die Art des Nebenbuchs, für das es gedacht ist.
3. Klicken Sie auf `New Control Account`.
4. Füllen Sie das Feld `Name` und wahlweise das Feld `Code` aus und wählen Sie im Feld `Group` die Gruppe in der Bilanz, in die das Konto gehört. Klicken Sie auf `Create`.

## Datensätze zuordnen

Sobald es für ein Nebenbuch mindestens ein eigenes Bestandskonto gibt, hat jeder Datensatz in diesem Nebenbuch in seinem Formular ein Feld `Control account`.

1. Öffnen Sie den Datensatz mit `Edit`: das Bankkonto, den Kunden, die Sachanlage und so weiter.
2. Wählen Sie das Bestandskonto im Feld `Control account`.
3. Klicken Sie auf `Update`.

Wenn Sie das Feld leer lassen, bleibt der Datensatz auf dem Standard-Bestandskonto. Sachanlagen haben zwei Felder, eines für die Anschaffungskosten und eines für die kumulierte Abschreibung.

Alle Geschäftsfälle des Datensatzes, vergangene wie künftige, wechseln sofort auf das neue Bestandskonto. Wenn kein Datensatz mehr das Standard-Bestandskonto verwendet, verschwindet es aus dem Kontenplan. Es bleibt trotzdem der Standard: Ein neuer Datensatz mit leerem Feld `Control account` bringt es zurück.

::: example Sachanlagen nach Kategorien
Ein Unternehmen möchte Grundstücke und Gebäude, Kraftfahrzeuge und Möbel in getrennten Zeilen ausweisen, jeweils mit eigener kumulierter Abschreibung.

1. Legen Sie unter `Settings` → `Control Accounts` drei Bestandskonten für die Anschaffungskosten von Sachanlagen an: „Grundstücke und Gebäude“, „Kraftfahrzeuge“ und „Möbel“.
2. Legen Sie drei weitere für die kumulierte Abschreibung an: „Grundstücke und Gebäude - kumulierte Abschreibung“ und dasselbe für die beiden anderen.
3. Legen Sie alle sechs in dieselbe Bilanzgruppe, sodass jede Zeile mit Anschaffungskosten bei ihrer Abschreibungszeile steht.
4. Bearbeiten Sie jede Anlage auf der Registerkarte `Fixed Assets` und wählen Sie ihre beiden Bestandskonten.
:::

::: example Eine Kreditkarte
1. `Settings` → `Control Accounts`, Art Bankkonten, `New Control Account`, Name „Kreditkarten“, Gruppe `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, Name „Firmen-Visa“, `Control account` „Kreditkarten“.
3. Erfassen Sie Einkäufe mit der Karte als Zahlungsausgänge vom Konto „Firmen-Visa“. Erfassen Sie den Ausgleich der Karte als Umbuchung von Ihrem Bankkonto auf „Firmen-Visa“.

Der Saldo der Karte erscheint jetzt unter den Verbindlichkeiten.
:::

## Wenn Sie eines nicht mehr brauchen

Öffnen Sie das Bestandskonto mit `Edit` und setzen Sie das Häkchen bei `Inactive`. Es wird in Auswahllisten ausgeblendet und behält seine Historie. Nur Bestandskonten, die Sie selbst angelegt haben, lassen sich inaktiv setzen, die eingebauten nicht.
