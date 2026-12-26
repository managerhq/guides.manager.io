---
title: "Kontenplan"
description: "So bauen Sie Ihre Kontenliste auf. Gruppen, Zwischentotale, die Konten, die Manager selbst hinzufügt, und wie die Gliederung Ihre Berichte bestimmt."
sourceHash: "ec0c81c82ef0"
---
Der Kontenplan ist die Liste der Konten, auf die Ihre Transaktionen verteilt werden. In Manager ist er zugleich die Gliederung Ihres Reiters `Summary`, Ihrer Bilanz und Ihrer Erfolgsrechnung: Die Reihenfolge, die Sie hier festlegen, ist die Reihenfolge, in der sie angezeigt werden.

Sie öffnen ihn unter `Settings` → `Chart of Accounts`.

## Zwei Seiten

Der Bildschirm hat zwei Bereiche.

| Bereich | Enthält | Schaltflächen |
|---|---|---|
| `Balance Sheet` | Drei feste Überschriften: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Ihre Ertrags- und Aufwandgruppen und -konten | `New Group`, `New Account`, `New Total` |

Jede Zeile hat eine Schaltfläche `Edit` und Pfeile, mit denen Sie sie nach oben oder unten verschieben.

Eine «Kontoart» müssen Sie nirgends wählen. Ein Konto ist ein Aktivkonto, weil Sie es unter `Assets` eingeordnet haben. Es ist ein Aufwandkonto, weil Sie es in eine Aufwandgruppe gestellt haben.

`Assets` und `Liabilities` lassen sich nicht umbenennen. `Equity` schon: Klicken Sie daneben auf `Edit` und nennen Sie es zum Beispiel «Vereinsvermögen» bei einem Verein oder «Organisationskapital» bei einer gemeinnützigen Organisation.

## Erst planen, dann aufbauen

Der Kontenplan entscheidet darüber, was Ihre Berichte Ihnen sagen können. Nehmen Sie sich deshalb ein paar Minuten Zeit dafür, bevor Sie Transaktionen erfassen.

- **Gehen Sie von den Formularen aus, die Sie einreichen müssen.** Wenn Ihre Steuererklärung Fahrzeugaufwand und Reisespesen getrennt verlangt, legen Sie dafür getrennte Konten an. Es ist viel einfacher, auf Konten zu buchen, die zum Formular passen, als kurz vor dem Abgabetermin ein Konto aufzuteilen.
- **Überlegen Sie, was Sie vergleichen möchten.** Legen Sie für jede Zahl, die Sie Monat für Monat oder Jahr für Jahr vergleichen wollen, ein Konto an. Sammeln Sie keine Details, die Sie nie brauchen werden.
- **Legen Sie Konten an, die Bestand haben.** Ein Konto mit Transaktionen kann nicht gelöscht werden. «Veranstaltungen» ist ein gutes Konto. «Benefizessen 2026» ist es nicht: Es steht noch Jahre später in Ihren Finanzberichten. Verwenden Sie für einmalige Aufträge ein [Projekt](/accountants/divisions-and-projects/), und legen Sie nie ein Konto pro Kunde an.
- **Schreiben Sie auf, was wohin gehört.** Eine Zeile pro Konto, die sagt, welche Transaktionen hineingehören, hilft allen, die nach Ihnen die Bücher führen.

::: tip Probieren Sie es in einem Testgeschäft aus
Legen Sie ein zweites Unternehmen an, bauen Sie dort den Kontenplan auf und erfassen Sie eine Handvoll typischer Transaktionen. Sehen Sie sich `Summary` und die Berichte an. Ein Testgeschäft wegzuwerfen ist einfacher, als eine echte Buchhaltung umzubauen.
:::

## Ein Ertrags- oder Aufwandkonto hinzufügen

1. Klicken Sie auf der Seite `Profit and Loss Statement` auf `New Account`.
2. Füllen Sie das Formular aus und klicken Sie auf `Create`.

| Feld | Was es bewirkt |
|---|---|
| `Name` | Wie das Konto auf dem Bildschirm und in den Berichten heisst |
| `Code` | Freiwillig. Wenn Sie Kennzeichen verwenden, erscheint das Konto in Listen als «Kennzeichen - Name» |
| `Group` | In welcher Gruppe es steht. Ein Konto ohne Gruppe wird unter `Uncategorized` angezeigt |
| `Cash Flow Statement` | Ob Bewegungen zur Betriebs-, Investitions- oder Finanzierungstätigkeit zählen |
| `Autofill` → `Line description` | Text, der in eine Zeile eingesetzt wird, wenn dieses Konto gewählt wird |
| `Autofill` → `Tax Code` | Steuerkennzeichen, das in eine Zeile eingesetzt wird, wenn dieses Konto gewählt wird. Wird angezeigt, sobald Sie ein Steuerkennzeichen haben |
| `Inactive` | Blendet das Konto in Listen aus, ohne seine Vergangenheit anzutasten |

::: tip Beginnen Sie mit wenigen Konten
Legen Sie ein Konto dann an, wenn Sie sein Total in einem Bericht sehen möchten. «Fahrzeugaufwand» ist nützlich. Ein eigenes Konto für jedes Fahrzeug ist es selten: Verwenden Sie dafür [Projekte oder Abteilungen](/accountants/divisions-and-projects/) oder ein benutzerdefiniertes Feld.
:::

## Gruppen und Totale auf der Seite der Erfolgsrechnung

Gruppen fassen Konten unter einer Überschrift mit einem Zwischentotal zusammen. Wenn Sie eine Gruppe anlegen, geben Sie an, ob sie eine `Income group`, eine `Expense group` oder eine `Subgroup of` einer anderen Gruppe ist.

`New Total` fügt zwischen den Gruppen eine Zeile mit einem laufenden Total ein. So entsteht eine mehrstufige Erfolgsrechnung:

| Zeile | Art |
|---|---|
| Verkaufserlöse | Einnahme-Gruppe |
| Warenaufwand | Ausgabegruppe |
| **Bruttogewinn** | Total |
| Betriebsaufwand | Ausgabegruppe |
| **Betriebsgewinn** | Total |
| Übriger Ertrag | Einnahme-Gruppe |
| Finanzaufwand | Ausgabegruppe |
| **Nettogewinn (Nettoverlust)** | Das Schlusstotal, immer vorhanden. Sie können es umbenennen |

## Ein Bilanzkonto hinzufügen

Klicken Sie auf der Seite `Balance Sheet` auf `New Account`. Die Felder sind dieselben. Verwenden Sie eigene Bilanzkonten für alles, wofür Manager keine eigene Funktion hat, etwa für ein Darlehen, vorausbezahlten Aufwand, aufgelaufenen Aufwand oder ein geleistetes Depot.

Mit `New Group` legen Sie Überschriften wie «Umlaufvermögen» und «Anlagevermögen» an. Gruppen können in Gruppen stehen.

Bevor Sie ein Bilanzkonto anlegen, prüfen Sie, ob Manager dafür nicht schon eine Funktion hat:

| Für | Verwenden Sie statt eines gewöhnlichen Kontos |
|---|---|
| Bankkonten, Bargeld, Kreditkarten | Den Reiter `Bank and Cash Accounts` |
| Geld, das Kunden Ihnen schulden | `Customers` und `Sales Invoices` |
| Geld, das Sie Lieferanten schulden | `Suppliers` und `Purchase Invoices` |
| Geräte und Fahrzeuge | `Fixed Assets` |
| Warenlager | `Inventory Items` |
| Einlagen und Bezüge der Inhaber | `Capital Accounts` |
| Viele Darlehen oder Depots derselben Art | `Special Accounts` |
| Löhne, die Sie dem Personal schulden | `Employees` und `Payslips` |

Jede dieser Funktionen führt einen Saldo pro Bankkonto, Kunde, Anlagegut oder Person. Das kann ein gewöhnliches Konto nicht.

::: warning Legen Sie kein eigenes Konto «Debitoren» an
Wenn Sie ein gewöhnliches Konto mit diesem Namen anlegen, kann Manager Debitorenrechnungen nicht mit Kunden verknüpfen, die offenen Beträge nicht nach Fälligkeit gliedern und keine Anzahlung oder Überzahlung mit einer Rechnung verrechnen. Dasselbe gilt für ein selbst angelegtes Konto «Kreditoren». Fügen Sie einen Kunden oder einen Lieferanten hinzu, und das richtige Konto erscheint.
:::

## Konten, die Manager für Sie hinzufügt

Sobald Sie eine Funktion zu nutzen beginnen, erscheinen die Konten, die sie braucht, im Kontenplan. Sie können sie umbenennen, ihnen ein Kennzeichen geben und sie in eine andere Gruppe verschieben. Löschen können Sie sie nicht, solange die Funktion in Gebrauch ist. Ein umbenanntes eingebautes Konto zeigt auf diesem Bildschirm neben dem neuen Namen weiterhin den ursprünglichen, durchgestrichen. So erkennen Sie immer, worum es sich handelt. Beispiele:

| Konto | Erscheint, wenn |
|---|---|
| `Retained earnings` (der Gewinnvortrag) | Immer |
| `Cash & cash equivalents` | Sie ein Bank- oder Kassenkonto hinzufügen |
| `Accounts receivable` | Sie einen Kunden hinzufügen |
| `Accounts payable` | Sie einen Lieferanten hinzufügen |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Sie einen Inventarartikel hinzufügen |
| `Tax payable` | Sie ein Steuerkennzeichen mit einem Satz hinzufügen |
| `Employee clearing account` | Sie einen Angestellten hinzufügen |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Sie ein Anlagegut hinzufügen |
| `Capital Accounts` | Sie ein Kapitalkonto hinzufügen |
| `Foreign exchange gains (losses)` | Sie eine Fremdwährung hinzufügen |

Die vollständige Liste finden Sie unter [Vordefinierte Konten](/reference/built-in-accounts/).

::: tip Eingebaute Konten im Voraus einordnen
Ein eingebautes Konto erscheint erst, wenn seine Funktion einen Datensatz hat. Um es schon vor dem Start einzuordnen, umzubenennen und mit einem Kennzeichen zu versehen, fügen Sie jetzt einen Datensatz hinzu: ein Bankkonto, einen Kunden, ein Anlagegut. Das Konto erscheint, und Sie können es einordnen.
:::

## Ordnung schaffen

Mit den Pfeilen in jeder Zeile verschieben Sie Konten und Gruppen. Die Reihenfolge hier ist die Reihenfolge auf `Summary` und in den Finanzberichten. Üblich ist, die Aktiven von den flüssigsten zu den am wenigsten flüssigen zu ordnen (Bank, Forderungen, Vorräte, Anlagevermögen) und das Fremdkapital von der frühesten zur spätesten Fälligkeit.

## Den Kontenplan später ändern

- **Umbenennen oder Verschieben** eines Kontos ist jederzeit gefahrlos möglich. Berichte für frühere Perioden verwenden den neuen Namen und Platz, weil das Hauptbuch jedes Mal neu berechnet wird.
- **Zusammenlegen** zweier Konten: Dafür gibt es keine Schaltfläche. Verschieben Sie die Transaktionen mit `Batch Recode` auf den Reitern, die Transaktionen enthalten, oder mit Suchen und Umkontieren von einem Konto auf das andere und löschen Sie dann das leere Konto. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).
- **Löschen** eines Kontos geht nur, wenn nichts es verwendet. Andernfalls markieren Sie es als `Inactive`.

## Fertige Kontenpläne

Wenn Sie lieber nicht bei null beginnen, sehen Sie in der oberen Leiste unter `Extensions` nach. Dort gibt es ein Werkzeug zum Erstellen eines Kontenplans, und einige Länderpakete enthalten einen Kontenplan. Siehe [Erweiterungen](/customize/extensions/).
