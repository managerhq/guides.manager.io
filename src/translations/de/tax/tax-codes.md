---
title: "Steuersätze"
description: "Umsatzsteuer, Mehrwertsteuer oder GST einrichten. Prozentsätze, zusammengesetzte Steuern, Reverse-Charge-Verfahren und das Konto, auf dem sich die Steuer sammelt."
sourceHash: "c373a0837853"
---
Wenn Sie Umsatzsteuer, Mehrwertsteuer oder GST berechnen oder die Steuer auf Ihre Einkäufe zurückfordern können, teilen Sie das Manager über Steuersätze mit. Ein Steuersatz ist in Manager ein Prozentsatz mit einem Namen, den Sie einer Position eines Geschäftsfalls zuweisen. Manager berechnet dann die Steuer und führt laufend mit, was Sie der Finanzbehörde schulden.

Wenn Sie für keine solche Steuer registriert sind, überspringen Sie diesen Abschnitt. Ohne Steuersätze erscheinen die Steuerfelder nicht.

::: tip Prüfen Sie zuerst, ob es eine fertige Einrichtung gibt
Öffnen Sie `Extensions` in der oberen Leiste. Für viele Länder gibt es ein Paket, das die richtigen Steuersätze und manchmal auch Berichte für die Steuererklärung für Sie anlegt. Siehe [Erweiterungen](/customize/extensions/).
:::

## Wie die Steuer in Ihren Büchern funktioniert

Steuer, die Sie Kunden berechnen, ist nicht Ihr Ertrag. Sie ziehen sie für den Staat ein. Steuer, die Sie an Lieferanten zahlen, ist nicht Ihr Aufwand, sofern Sie sie zurückfordern können. Beides fließt auf ein einziges Bilanzkonto, `Tax payable`:

- Steuer auf Verkäufe erhöht, was Sie schulden.
- Steuer auf Einkäufe verringert es.
- Der Saldo ist das, was Sie an die Finanzbehörde zahlen müssen oder was diese Ihnen erstatten muss.

## Einen Steuersatz anlegen

Gehen Sie zu `Settings` → `Tax Codes` und klicken Sie auf `New Tax Code`.

| Feld | Was Sie eingeben |
|---|---|
| `Name` | Was Sie bei der Auswahl sehen, zum Beispiel „GST 10%“ oder „VAT 20% standard“ |
| `Label` | Optional. Was statt des Namens auf Dokumenten gedruckt wird |
| Höhe der Steuer | `Zero (0%)`, `Pass-through (100%)` oder `Custom %` |
| `Rate` | Bei `Custom %`: der Prozentsatz |
| `Account` | Wohin die Steuer gebucht wird. Lassen Sie es bei `Tax payable`, sofern Sie keine getrennten Konten brauchen |
| `Reverse charged` | Siehe unten |
| `Custom sales invoice title`, `Custom credit note title` | Wenn Rechnungen mit diesem Steuersatz zum Beispiel die Überschrift „Steuerrechnung“ tragen müssen |
| `Inactive` | Blendet einen Steuersatz aus, den Sie nicht mehr verwenden |

### Welche Steuersätze brauche ich?

Legen Sie einen für jede steuerliche Behandlung an, die Ihre Steuererklärung getrennt abfragt. Ein typischer Satz:

| Steuersatz | Prozentsatz | Wofür |
|---|---|---|
| Regelsatz | Der Satz Ihres Landes | Die meisten Verkäufe und Einkäufe |
| Ermäßigter Satz | Ein niedrigerer Satz | Waren und Dienstleistungen, die ermäßigt besteuert werden |
| Nullsatz | `Zero (0%)` | Steuerpflichtig zu 0%, etwa Ausfuhren. Wird trotzdem gemeldet |
| Steuerbefreit | `Zero (0%)` | Steuerbefreite Umsätze, wenn Ihre Steuererklärung deren Summe abfragt |

Ein Steuersatz mit 0% berechnet keine Steuer, aber der Geschäftsfall erscheint in den Steuerberichten. Eine Position ganz ohne Steuersatz bleibt in den Steuerberichten außen vor. Das ist der Unterschied zwischen „steuerpflichtig zu 0%“ und „hat mit der Steuer nichts zu tun“.

## Mehrere Sätze in einem Steuersatz

Mancherorts werden auf denselben Verkauf zwei Steuern erhoben, etwa eine Bundes- und eine Landessteuer. Wählen Sie `Custom %`, dann `Multiple rates`, und fügen Sie für jeden Bestandteil eine Zeile mit `Name`, `Rate` und `Account` hinzu. Die Sätze werden addiert, und die Berichte zeigen jeden Bestandteil.

Jeder Bestandteil wird für sich auf den Betrag der Position berechnet. Wird eine Steuer auf eine andere aufgeschlagen, geben Sie für diesen Bestandteil den effektiven Satz ein.

Wenn die Bestandteile an verschiedene Behörden oder zu verschiedenen Terminen gezahlt werden, geben Sie jedem Bestandteil ein eigenes Verbindlichkeitskonto. `Summary` zeigt dann, was Sie jeder Behörde schulden, und Sie bezahlen jede mit einem Zahlungsausgang auf ihr eigenes Konto.

::: example Steuer von Bundesstaat, County und Verkehrsbezirk
Ein Verkauf wird vom Bundesstaat mit 4%, vom County mit 1.5% und von einem Verkehrsbezirk mit 0.75% besteuert. Ein Steuersatz, „Umsatzsteuer 6.25%“, hat drei Bestandteile, die auf „Umsatzsteuerverbindlichkeit Bundesstaat“, „Umsatzsteuerverbindlichkeit County“ und „Verkehrssteuerverbindlichkeit“ gebucht werden.

Verkäufe, die außerhalb des County geliefert werden, tragen die Steuer des County nicht. Legen Sie für diese einen zweiten Steuersatz an, „Umsatzsteuer 4.75%“, nur mit den Bestandteilen für Bundesstaat und Verkehrsbezirk, die auf dieselben zwei Konten gebucht werden.
:::

Legen Sie einen Steuersatz für jede Kombination von Bestandteilen an, die vorkommen kann. Wenn sich der Satz eines Bestandteils ändert, legen Sie neue Steuersätze mit dem neuen Satz an und behalten dieselben Konten bei.

## Durchlauf (100%)

Bei `Pass-through (100%)` ist der gesamte Betrag der Position Steuer. Verwenden Sie das, wenn Sie Steuer für sich allein ohne Nettobetrag zahlen, etwa Einfuhrumsatzsteuer an den Zoll oder an einen Spediteur.

## Reverse-Charge-Verfahren

Beim Reverse-Charge-Verfahren kaufen Sie etwas, ohne dass Ihnen Steuer berechnet wird, und müssen die Steuer selbst abführen, als wären Sie Verkäufer und Käufer zugleich. Das ist üblich bei Dienstleistungen, die aus dem Ausland bezogen werden.

Aktivieren Sie `Reverse charged` bei einem Steuersatz mit `Custom %`. Manager berechnet dann die Steuer und bucht sie zweimal, einmal als geschuldete Steuer und einmal als abziehbare Steuer. Beide heben sich in `Tax payable` auf, der Betrag, den Sie dem Lieferanten zahlen, bleibt unverändert, und beide Zahlen erscheinen in Ihren Steuerberichten.

::: example Software aus dem Ausland für 1,000, mit 5% Steuer im Reverse-Charge-Verfahren
| Konto | Soll | Haben |
|---|--:|--:|
| EDV-Kosten | 1,000.00 | |
| Verbindlichkeiten gegenüber Finanzbehörden | 50.00 | |
| Verbindlichkeiten gegenüber Finanzbehörden | | 50.00 |
| Verbindlichkeiten | | 1,000.00 |

Sie zahlen dem Lieferanten 1,000. Die 50 werden für diesen Steuersatz sowohl als Steuer auf Verkäufe als auch als Steuer auf Einkäufe gemeldet.
:::

Ein Steuersatz mit 0% würde denselben Saldo hinterlassen, aber Steuererklärungen fragen meist beide Zahlen ab. Dafür ist ein Steuersatz für das Reverse-Charge-Verfahren da.

## Pauschalbesteuerung

Bei einer Pauschalbesteuerung berechnen Sie Kunden den Regelsatz, zahlen der Finanzbehörde aber einen niedrigeren Prozentsatz und machen keine Steuer auf Einkäufe geltend. Die Differenz dürfen Sie als Ertrag behalten.

Richten Sie das als Steuersatz mit `Multiple rates` und zwei Bestandteilen ein:

| Bestandteil | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Die Steuer, die der Kunde sieht | Zum Beispiel „GST“ | 10 | Ihr Steuerkonto |
| Der Teil, den Sie behalten | Leer lassen | -3 | Dasselbe Steuerkonto |

Dem Kunden werden 10% berechnet. Nur 7% bleiben auf dem Steuerkonto. Die übrigen 3% werden dem Ertragskonto der Position zugeschlagen.

::: example Ein Verkauf über 100 mit diesem Steuersatz
| Konto | Soll | Haben |
|---|--:|--:|
| Forderungen | 110.00 | |
| Verkäufe | | 103.00 |
| Verbindlichkeiten gegenüber Finanzbehörden | | 7.00 |
:::

Beide Bestandteile werden auf den Betrag vor Steuer berechnet. Wenn Ihre Regelung den Prozentsatz als Anteil am Gesamtbetrag einschließlich Steuer angibt, rechnen Sie ihn zuerst um. Verwenden Sie bei einer solchen Regelung auf Einkäufen keinen Steuersatz: Erfassen Sie sie mit der Steuer als Teil der Kosten.

## Getrennte Steuerkonten

Standardmäßig bucht jeder Steuersatz auf `Tax payable`. Wenn Sie getrennte Salden brauchen, etwa für zwei verschiedene Steuern, die an zwei Behörden gezahlt werden, legen Sie in Ihrem [Kontenplan](/accountants/chart-of-accounts/) Verbindlichkeitskonten an und wählen sie beim Steuersatz unter `Account` aus.

## Steuersätze automatisch ausfüllen lassen

Sie möchten selten in jeder Position von Hand einen Steuersatz wählen.

| Standard festlegen bei | Wo | Wirkung |
|---|---|---|
| Einem Konto | `Settings` → `Chart of Accounts` → das Konto → `Autofill` → `Tax Code` | Wenn Sie das Konto in einer Position wählen, wird der Steuersatz eingetragen |
| Einem Lagerartikel oder einer Ware ohne Lagerbestand | Der Artikel → `Autofill` → `Tax Code` | Wenn Sie den Artikel wählen, wird der Steuersatz eingetragen |

## Wenn sich ein Satz ändert

Wenn der Staat einen Satz ändert, **legen Sie einen neuen Steuersatz an** für den neuen Satz und kennzeichnen den alten als `Inactive`. Ändern Sie nicht den Prozentsatz des vorhandenen Steuersatzes: Dadurch würde die Steuer in jedem früheren Geschäftsfall, der ihn verwendet hat, neu berechnet.

Ein inaktiver Steuersatz wird nicht mehr angeboten, wenn Sie in einer Position einen Steuersatz wählen. Frühere Geschäftsfälle behalten ihn, und Sie können `Inactive` wieder deaktivieren, wenn der Steuersatz erneut gebraucht wird. Ein Steuersatz, der verwendet wurde, kann nicht gelöscht werden. Wenn Sie den alten Steuersatz umbenennen, zum Beispiel in „GST 10% (bis 2025)“, sind alte Berichte leichter zu lesen.

## Wie es weitergeht

- [Steuer in Geschäftsfällen](/tax/tax-on-transactions/): Beträge inklusive und exklusive Steuer.
- [Steuerberichte](/tax/tax-reports/): die Zahlen für Ihre Steuererklärung und die Zahlung der Steuer.
