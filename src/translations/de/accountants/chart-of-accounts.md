---
title: "Kontenplan"
description: "So bauen Sie Ihre Kontenliste auf. Gruppen, Zwischensummen, die Konten, die Manager von selbst hinzufügt, und wie die Gliederung Ihre Berichte bestimmt."
sourceHash: "ec0c81c82ef0"
---
Der Kontenplan ist die Liste der Konten, in die Ihre Geschäftsfälle einsortiert werden. In Manager ist er zugleich die Gliederung Ihrer Registerkarte `Summary`, Ihrer Bilanz und Ihrer Gewinn- und Verlustrechnung: Die Reihenfolge, die Sie hier festlegen, ist die Reihenfolge, in der sie angezeigt werden.

Sie öffnen ihn unter `Settings` → `Chart of Accounts`.

## Zwei Seiten

Der Bildschirm hat zwei Bereiche.

| Bereich | Enthält | Schaltflächen |
|---|---|---|
| `Balance Sheet` | Drei feste Überschriften: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Ihre Ertrags- und Aufwandsgruppen und -konten | `New Group`, `New Account`, `New Total` |

Jede Zeile hat eine Schaltfläche `Edit` und Pfeile, mit denen Sie sie nach oben oder unten verschieben.

Eine „Kontoart“ wählen Sie nicht aus. Ein Konto ist ein Vermögenskonto, weil Sie es unter `Assets` eingeordnet haben. Es ist ein Aufwandskonto, weil Sie es in eine Aufwandsgruppe gelegt haben.

Die Überschriften `Assets` und `Liabilities` lassen sich nicht umbenennen. Die Überschrift `Equity` schon: Klicken Sie daneben auf `Edit` und nennen Sie sie zum Beispiel „Vereinsvermögen“ für einen Verein oder „Angesammelte Mittel“ für eine gemeinnützige Organisation.

## Erst planen, dann aufbauen

Der Kontenplan entscheidet, was Ihre Berichte Ihnen sagen können. Nehmen Sie sich deshalb ein paar Minuten Zeit dafür, bevor Sie Geschäftsfälle erfassen.

- **Gehen Sie von den Formularen aus, die Sie einreichen müssen.** Wenn Ihre Steuererklärung Kfz-Kosten und Reisekosten getrennt abfragt, legen Sie dafür getrennte Konten an. Es ist viel einfacher, auf Konten zu buchen, die zum Formular passen, als ein Konto kurz vor dem Abgabetermin aufzuteilen.
- **Überlegen Sie, was Sie vergleichen wollen.** Legen Sie ein Konto für jede Zahl an, die Sie von Monat zu Monat oder von Jahr zu Jahr sehen möchten. Sammeln Sie keine Einzelheiten, die Sie nie verwenden werden.
- **Legen Sie Konten an, die Bestand haben.** Ein Konto mit Geschäftsfällen kann nicht gelöscht werden. „Veranstaltungen“ ist ein gutes Konto. „Benefizessen 2026“ ist es nicht: Es steht noch Jahre später in Ihren Berichten. Verwenden Sie für einmalige Vorhaben ein [Projekt](/accountants/divisions-and-projects/), und legen Sie niemals ein Konto je Kunde an.
- **Schreiben Sie auf, was wohin gehört.** Eine Zeile je Konto, die sagt, welche Geschäftsfälle hineingehören, hilft jedem, der die Bücher nach Ihnen führt.

::: tip Probieren Sie es in einer Testfirma aus
Legen Sie eine zweite Firma an, bauen Sie dort den Kontenplan auf und erfassen Sie eine Handvoll typischer Geschäftsfälle. Sehen Sie sich die Registerkarte `Summary` und die Berichte an. Eine Testfirma wegzuwerfen ist einfacher, als echte Bücher umzubauen.
:::

## Ein Ertrags- oder Aufwandskonto hinzufügen

1. Klicken Sie auf der Seite `Profit and Loss Statement` auf `New Account`.
2. Füllen Sie das Formular aus und klicken Sie auf `Create`.

| Feld | Was es bewirkt |
|---|---|
| `Name` | Wie das Konto auf dem Bildschirm und in Berichten heißt |
| `Code` | Optional. Wenn Sie Nummern verwenden, erscheint das Konto in Listen als „Nummer - Name“ |
| `Group` | In welcher Gruppe es steht. Ein Konto ohne Gruppe wird unter `Uncategorized` angezeigt |
| `Cash Flow Statement` | Ob Bewegungen zur Betriebstätigkeit, zur Investitionstätigkeit oder zur Finanzierungstätigkeit zählen |
| `Autofill` → `Line description` | Text, der in eine Position eingetragen wird, wenn dieses Konto gewählt wird |
| `Autofill` → `Tax Code` | Steuersatz, der in eine Position eingetragen wird, wenn dieses Konto gewählt wird. Wird angezeigt, sobald Sie einen Steuersatz haben |
| `Inactive` | Blendet das Konto in Listen aus, ohne seine Historie anzutasten |

::: tip Beginnen Sie mit wenigen Konten
Legen Sie ein Konto dann an, wenn Sie seine Summe in einem Bericht sehen wollen. „Kfz-Kosten“ ist nützlich. Ein eigenes Konto je Fahrzeug ist es selten: Verwenden Sie dafür [Projekte oder Abteilungen](/accountants/divisions-and-projects/) oder ein benutzerdefiniertes Feld.
:::

## Gruppen und Summen auf der Seite der Gewinn- und Verlustrechnung

Gruppen fassen Konten unter einer Überschrift mit einer Zwischensumme zusammen. Wenn Sie eine Gruppe anlegen, geben Sie an, ob sie eine `Income group`, eine `Expense group` oder eine `Subgroup of` einer anderen Gruppe ist.

Mit `New Total` fügen Sie zwischen Gruppen eine Zeile mit der laufenden Summe ein. So entsteht eine mehrstufige Gewinn- und Verlustrechnung:

| Zeile | Art |
|---|---|
| Verkäufe | Einnahmen-Gruppe |
| Wareneinsatz | Ausgaben-Gruppe |
| **Rohertrag** | Summe |
| Betriebliche Aufwendungen | Ausgaben-Gruppe |
| **Betriebsergebnis** | Summe |
| Sonstige Erträge | Einnahmen-Gruppe |
| Finanzierungsaufwendungen | Ausgaben-Gruppe |
| **Reingewinn (Reinverlust)** | Die Schlusssumme, immer vorhanden. Sie können sie umbenennen |

## Ein Bilanzkonto hinzufügen

Klicken Sie auf der Seite `Balance Sheet` auf `New Account`. Die Felder sind dieselben. Verwenden Sie eigene Bilanzkonten für Dinge, für die Manager keine eigene Funktion hat, etwa ein Darlehen, vorausbezahlte Aufwendungen, abgegrenzte Aufwendungen oder eine geleistete Kaution.

Mit `New Group` legen Sie Überschriften wie „Umlaufvermögen“ und „Anlagevermögen“ an. Gruppen können in Gruppen liegen.

Prüfen Sie, bevor Sie ein Bilanzkonto anlegen, ob Manager dafür nicht schon eine Funktion hat:

| Für | Verwenden Sie dies statt eines einfachen Kontos |
|---|---|
| Bankkonten, Bargeld, Kreditkarten | Die Registerkarte `Bank and Cash Accounts` |
| Geld, das Kunden schulden | `Customers` und `Sales Invoices` |
| Geld, das Sie Lieferanten schulden | `Suppliers` und `Purchase Invoices` |
| Geräte und Fahrzeuge | `Fixed Assets` |
| Warenbestand | `Inventory Items` |
| Einlagen und Entnahmen der Inhaber | `Capital Accounts` |
| Viele gleichartige Darlehen oder Kautionen | `Special Accounts` |
| Löhne, die Sie Ihren Beschäftigten schulden | `Employees` und `Payslips` |

Jede dieser Funktionen führt einen Saldo je Bankkonto, Kunde, Anlage oder Person. Das kann ein einfaches Konto nicht.

::: warning Legen Sie kein eigenes Konto „Forderungen“ an
Wenn Sie ein einfaches Konto mit diesem Namen anlegen, kann Manager Ausgangsrechnungen nicht mit Kunden verknüpfen, offene Beträge nicht nach Fälligkeit gliedern und keine Anzahlung oder Überzahlung mit einer Rechnung verrechnen. Dasselbe gilt für ein selbst gebautes Konto „Verbindlichkeiten“. Fügen Sie einen Kunden oder einen Lieferanten hinzu, und das echte Konto erscheint.
:::

## Konten, die Manager für Sie hinzufügt

Wenn Sie eine Funktion zu nutzen beginnen, erscheinen die Konten, die sie braucht, im Kontenplan. Sie können sie umbenennen, ihnen eine Nummer geben und sie in eine andere Gruppe verschieben. Löschen können Sie sie nicht, solange die Funktion in Gebrauch ist. Ein umbenanntes eingebautes Konto zeigt auf diesem Bildschirm weiterhin seinen ursprünglichen Namen, durchgestrichen, neben dem neuen, sodass Sie immer erkennen, worum es sich handelt. Beispiele:

| Konto | Erscheint, wenn |
|---|---|
| `Retained earnings` | Immer |
| `Cash & cash equivalents` | Sie ein Bank- oder Kassenkonto hinzufügen |
| `Accounts receivable` | Sie einen Kunden hinzufügen |
| `Accounts payable` | Sie einen Lieferanten hinzufügen |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Sie einen Lagerartikel hinzufügen |
| `Tax payable` | Sie einen Steuersatz mit einem Prozentsatz hinzufügen |
| `Employee clearing account` | Sie einen Mitarbeiter hinzufügen |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Sie eine Sachanlage hinzufügen |
| `Capital Accounts` | Sie ein Kapitalkonto hinzufügen |
| `Foreign exchange gains (losses)` | Sie eine Fremdwährung hinzufügen |

Die vollständige Liste steht unter [Eingebaute Konten](/reference/built-in-accounts/).

::: tip Eingebaute Konten im Voraus anordnen
Ein eingebautes Konto erscheint erst, wenn seine Funktion einen Datensatz hat. Um es schon vor dem Start einzuordnen, umzubenennen und mit einer Nummer zu versehen, fügen Sie jetzt einen Datensatz hinzu: ein Bankkonto, einen Kunden, eine Sachanlage. Das Konto erscheint, und Sie können es anordnen.
:::

## Ordnung schaffen

Mit den Pfeilen in jeder Zeile verschieben Sie Konten und Gruppen. Die Reihenfolge hier ist die Reihenfolge auf der Registerkarte `Summary` und in den Geschäftsberichten. Üblich ist, das Vermögen von der höchsten zur geringsten Liquidität zu ordnen (Bank, Forderungen, Lagerbestand, Sachanlagen) und die Verbindlichkeiten von der frühesten zur spätesten Fälligkeit.

## Den Kontenplan später ändern

- **Umbenennen oder Verschieben** eines Kontos ist jederzeit unbedenklich. Berichte für frühere Perioden verwenden den neuen Namen und den neuen Platz, weil das Hauptbuch jedes Mal neu ermittelt wird.
- **Zusammenführen** zweier Konten: Dafür gibt es keine Schaltfläche. Verwenden Sie `Batch Recode` auf den Registerkarten, die Geschäftsfälle enthalten, oder „Finden & umschlüsseln“, um Geschäftsfälle von einem Konto auf das andere zu verschieben, und löschen Sie dann das leere Konto. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).
- **Löschen** lässt sich ein Konto nur, wenn nichts es verwendet. Markieren Sie es andernfalls als `Inactive`.

## Fertige Kontenpläne

Wenn Sie nicht bei null anfangen möchten, sehen Sie unter `Extensions` in der oberen Leiste nach. Dort gibt es einen Kontenplan-Generator, und einige Länderpakete enthalten einen Kontenplan. Siehe [Erweiterungen](/customize/extensions/).
