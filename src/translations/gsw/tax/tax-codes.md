---
title: "Steuerkennzeichen"
description: "Umsatzsteuer, MWST oder GST einrichten. Sätze, zusammengesetzte Steuern, Reverse Charge und das Konto, auf dem sich die Steuer sammelt."
sourceHash: "c373a0837853"
---
Wenn Sie Umsatzsteuer, MWST oder GST verrechnen oder die Steuer auf Ihren Einkäufen zurückfordern können, teilen Sie das Manager mit Steuerkennzeichen mit. Ein Steuerkennzeichen ist ein Satz mit einem Namen, den Sie auf eine Zeile einer Transaktion setzen. Manager berechnet dann die Steuer und führt laufend nach, was Sie der Steuerbehörde schulden.

Wenn Sie für keine solche Steuer registriert sind, überspringen Sie diesen Abschnitt. Ohne Steuerkennzeichen erscheinen die Steuerfelder nicht.

::: tip Prüfen Sie zuerst, ob es eine fertige Einrichtung gibt
Öffnen Sie in der oberen Leiste `Extensions`. Für viele Länder gibt es ein Paket, das die richtigen Steuerkennzeichen und manchmal auch Berichte für die Steuerabrechnung für Sie erstellt. Siehe [Erweiterungen](/customize/extensions/).
:::

## Wie die Steuer in Ihren Büchern funktioniert

Die Steuer, die Sie Kunden verrechnen, ist nicht Ihr Ertrag. Sie ziehen sie für den Staat ein. Die Steuer, die Sie Lieferanten zahlen, ist nicht Ihr Aufwand, sofern Sie sie zurückfordern können. Beides geht auf ein einziges Bilanzkonto, `Tax payable`:

- Die Steuer auf Verkäufen erhöht, was Sie schulden.
- Die Steuer auf Einkäufen vermindert es.
- Der Saldo ist das, was Sie der Steuerbehörde zahlen müssen oder was diese Ihnen zurückerstatten muss.

## Ein Steuerkennzeichen erstellen

Gehen Sie zu `Settings` → `Tax Codes` und klicken Sie auf `New Tax Code`.

| Feld | Was Sie eingeben |
|---|---|
| `Name` | Was Sie bei der Auswahl sehen, zum Beispiel «GST 10%» oder «MWST 20% Normalsatz» |
| `Label` | Fakultativ. Was anstelle des Namens auf Dokumenten gedruckt wird |
| Steuersatz | `Zero (0%)`, `Pass-through (100%)` oder `Custom %` |
| `Rate` | Bei `Custom %`: der Prozentsatz |
| `Account` | Wohin die Steuer geht. Belassen Sie es bei `Tax payable`, ausser Sie brauchen getrennte Konten |
| `Reverse charged` | Siehe unten |
| `Custom sales invoice title`, `Custom credit note title` | Wenn Rechnungen mit diesem Kennzeichen zum Beispiel die Überschrift «Steuerrechnung» tragen müssen |
| `Inactive` | Blendet ein Kennzeichen aus, das Sie nicht mehr verwenden |

### Welche Kennzeichen brauche ich?

Erstellen Sie eines für jede Behandlung, die Sie in Ihrer Steuerabrechnung getrennt ausweisen müssen. Ein typischer Satz von Kennzeichen:

| Kennzeichen | Satz | Wofür |
|---|---|---|
| Normalsatz | Der Satz Ihres Landes | Die meisten Verkäufe und Einkäufe |
| Reduzierter Satz | Ein tieferer Satz | Waren und Dienstleistungen, die zu einem reduzierten Satz besteuert werden |
| Nullsatz | `Zero (0%)` | Zu 0% steuerbar, etwa Exporte. Wird trotzdem ausgewiesen |
| Ausgenommen | `Zero (0%)` | Von der Steuer ausgenommene Leistungen, wenn Ihre Abrechnung deren Total verlangt |

Ein Kennzeichen mit Nullsatz berechnet keine Steuer, aber die Transaktion erscheint in den Steuerberichten. Eine Zeile ganz ohne Steuerkennzeichen bleibt in den Steuerberichten weg. Das ist der Unterschied zwischen «zu 0% steuerbar» und «hat mit der Steuer nichts zu tun».

## Mehrere Sätze in einem Kennzeichen

Mancherorts werden auf demselben Verkauf zwei Steuern erhoben, etwa eine Bundessteuer und eine Steuer des Gliedstaats. Wählen Sie `Custom %`, dann `Multiple rates`, und fügen Sie für jeden Bestandteil eine Zeile mit `Name`, `Rate` und `Account` hinzu. Die Sätze werden addiert, und die Berichte zeigen jeden Bestandteil.

Jeder Bestandteil wird für sich auf dem Zeilenbetrag berechnet. Wird eine Steuer auf einer anderen erhoben, geben Sie für diesen Bestandteil den effektiven Satz ein.

Wenn die Bestandteile an verschiedene Behörden oder an verschiedenen Terminen gezahlt werden, geben Sie jedem Bestandteil ein eigenes Fremdkapitalkonto. `Summary` zeigt dann, was Sie jeder Behörde schulden, und Sie zahlen jede mit einer Zahlung auf ihr eigenes Konto.

::: example Steuer von Gliedstaat, Bezirk und Verkehrsverbund
Ein Verkauf wird vom Gliedstaat mit 4%, vom Bezirk mit 1.5% und von einem Verkehrsverbund mit 0.75% besteuert. Ein Kennzeichen, «Umsatzsteuer 6.25%», hat drei Bestandteile, die auf «Umsatzsteuerschuld Gliedstaat», «Umsatzsteuerschuld Bezirk» und «Verkehrssteuerschuld» buchen.

Verkäufe, die ausserhalb des Bezirks geliefert werden, tragen die Bezirkssteuer nicht. Erstellen Sie für diese ein zweites Kennzeichen, «Umsatzsteuer 4.75%», nur mit den Bestandteilen für Gliedstaat und Verkehrsverbund, die auf dieselben zwei Konten buchen.
:::

Erstellen Sie ein Kennzeichen für jede Kombination von Bestandteilen, die vorkommen kann. Wenn sich der Satz eines Bestandteils ändert, erstellen Sie neue Kennzeichen mit dem neuen Satz und behalten Sie dieselben Konten bei.

## Durchgang (100%)

Bei `Pass-through (100%)` ist der ganze Zeilenbetrag Steuer. Verwenden Sie es, wenn Sie Steuer für sich allein ohne Nettobetrag zahlen, etwa Einfuhrsteuer, die Sie dem Zoll oder einem Spediteur zahlen.

## Reverse Charge

Bei einem Reverse Charge kaufen Sie etwas, ohne dass Ihnen Steuer verrechnet wird, und müssen die Steuer selbst abrechnen, als wären Sie Verkäufer und Käufer zugleich. Das ist bei Dienstleistungen aus dem Ausland üblich.

Aktivieren Sie `Reverse charged` auf einem Kennzeichen mit `Custom %`. Manager berechnet dann die Steuer und bucht sie zweimal, einmal als geschuldete und einmal als rückforderbare Steuer. Die beiden heben sich in `Tax payable` auf, der Betrag, den Sie dem Lieferanten zahlen, bleibt unverändert, und beide Zahlen erscheinen in Ihren Steuerberichten.

::: example Software aus dem Ausland für 1,000, mit 5% Reverse Charge
| Konto | Soll | Haben |
|---|--:|--:|
| Informatikaufwand | 1,000.00 | |
| Steuerschuld | 50.00 | |
| Steuerschuld | | 50.00 |
| Kreditoren | | 1,000.00 |

Sie zahlen dem Lieferanten 1,000. Die 50 werden für dieses Kennzeichen sowohl als Steuer auf Verkäufen als auch als Steuer auf Einkäufen ausgewiesen.
:::

Ein Kennzeichen mit Nullsatz würde denselben Saldo hinterlassen, aber Steuerabrechnungen verlangen meist beide Zahlen. Dafür ist ein Reverse-Charge-Kennzeichen da.

## Pauschalsatzregelungen

Bei einer Pauschalsatzregelung verrechnen Sie den Kunden den Normalsatz, zahlen der Steuerbehörde aber einen tieferen Prozentsatz und fordern die Steuer auf Einkäufen nicht zurück. Die Differenz dürfen Sie als Ertrag behalten.

Richten Sie das als Kennzeichen mit `Multiple rates` und zwei Bestandteilen ein:

| Bestandteil | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Die Steuer, die der Kunde sieht | Zum Beispiel «GST» | 10 | Ihr Steuerkonto |
| Der Teil, den Sie behalten | Leer lassen | -3 | Dasselbe Steuerkonto |

Dem Kunden werden 10% verrechnet. Nur 7% bleiben auf dem Steuerkonto. Die übrigen 3% werden dem Ertragskonto der Zeile zugeschlagen.

::: example Ein Verkauf von 100 mit diesem Kennzeichen
| Konto | Soll | Haben |
|---|--:|--:|
| Debitoren | 110.00 | |
| Verkäufe | | 103.00 |
| Steuerschuld | | 7.00 |
:::

Beide Bestandteile werden auf dem Betrag vor Steuer berechnet. Wenn Ihre Regelung den Prozentsatz als Anteil am Total inklusive Steuer angibt, rechnen Sie ihn zuerst um. Verwenden Sie bei einer solchen Regelung auf Einkäufen kein Steuerkennzeichen: Erfassen Sie sie so, dass die Steuer in den Kosten enthalten ist.

## Getrennte Steuerkonten

Standardmässig bucht jedes Kennzeichen auf `Tax payable`. Wenn Sie getrennte Saldi brauchen, etwa für zwei verschiedene Steuern, die an zwei Behörden gezahlt werden, erstellen Sie Fremdkapitalkonten in Ihrem [Kontenplan](/accountants/chart-of-accounts/) und wählen Sie sie im Steuerkennzeichen unter `Account`.

## Steuerkennzeichen automatisch ausfüllen lassen

Sie möchten kaum je auf jeder Zeile von Hand ein Steuerkennzeichen wählen.

| Vorgabe festlegen bei | Wo | Wirkung |
|---|---|---|
| Einem Konto | `Settings` → `Chart of Accounts` → das Konto → `Autofill` → `Tax Code` | Die Wahl des Kontos auf einer Zeile trägt das Kennzeichen ein |
| Einem Inventarartikel oder nicht inventarisierten Artikel | Der Artikel → `Autofill` → `Tax Code` | Die Wahl des Artikels trägt das Kennzeichen ein |

## Einen Satz ändern

Wenn der Staat einen Satz ändert, **erstellen Sie ein neues Steuerkennzeichen** für den neuen Satz und markieren Sie das alte als `Inactive`. Ändern Sie nicht den Satz des bestehenden Kennzeichens: Das würde die Steuer auf jeder früheren Transaktion, die es verwendet hat, neu berechnen.

Ein inaktives Kennzeichen wird nicht mehr angeboten, wenn Sie auf einer Zeile ein Steuerkennzeichen wählen. Frühere Transaktionen behalten es, und Sie können das Häkchen bei `Inactive` entfernen, wenn das Kennzeichen wieder gebraucht wird. Ein Kennzeichen, das verwendet wurde, kann nicht gelöscht werden. Wenn Sie das alte Kennzeichen umbenennen, zum Beispiel in «GST 10% (bis 2025)», sind alte Berichte leichter zu lesen.

## Wie weiter

- [Steuer auf Transaktionen](/tax/tax-on-transactions/): Beträge inklusive und exklusive Steuer.
- [Steuerberichte](/tax/tax-reports/): die Zahlen für Ihre Abrechnung und die Zahlung der Steuer.
