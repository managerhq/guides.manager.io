---
title: "Abteilungen und Projekte"
description: "Zwei Wege, den Gewinn für einen Teil des Unternehmens zu sehen. Abteilungen für dauerhafte Teile wie Filialen, Projekte für Vorhaben mit Anfang und Ende."
sourceHash: "bb71ad9292a0"
---
Auch ein einziger Satz Bücher kann Fragen beantworten wie „Wie läuft die Filiale in Sydney?“ oder „Haben wir an der Renovierung für Smith verdient?“. Manager hat dafür zwei Werkzeuge.

| | Abteilungen | Projekte |
|---|---|---|
| Für | Dauerhafte Teile des Unternehmens: Filialen, Geschäftsbereiche, Fonds, Produktlinien | Vorhaben mit Anfang und Ende: ein Bauauftrag, eine Veranstaltung, ein Kundenmandat |
| Erfasst | Erträge, Aufwendungen und außerdem Vermögen und Verbindlichkeiten | Nur Erträge und Aufwendungen |
| Einrichtung unter | `Settings` → `Divisions` | Der Registerkarte `Projects` |
| Liefert Ihnen | Eine Gewinn- und Verlustrechnung und eine Bilanz je Abteilung, nebeneinander | Eine Gewinnzahl je Projekt |

Sie können beide gleichzeitig verwenden.

## Abteilungen

### Abteilungen anlegen

`Settings` → `Divisions` → `New Division`. Füllen Sie das Feld `Name` und wahlweise das Feld `Code` aus.

Wenn eine Abteilung geschlossen wird, bearbeiten Sie sie und setzen Sie das Häkchen bei `Inactive`. Sie wird in neuen Geschäftsfällen nicht mehr angeboten und bleibt in Berichten für frühere Perioden erhalten.

### Geschäftsfälle kennzeichnen

Sobald es eine Abteilung gibt, erscheint ein Feld `Division` an zwei Arten von Stellen.

**In Positionen von Geschäftsfällen**, wenn das Konto der Position ein Ertrags- oder Aufwandskonto, ein von Ihnen angelegtes Bilanzkonto oder das Konto `Retained earnings` ist. Sie wählen die Abteilung für diese Position.

**In Datensätzen**, für Dinge, die als Ganzes zu einer Abteilung gehören. Sie legen die Abteilung einmal im Datensatz fest, und jeder Geschäftsfall dazu folgt ihr:

- Bank- und Kassenkonten
- Kunden und Lieferanten
- Mitarbeiter
- Sachanlagen und immaterielle Vermögensgegenstände
- Lagerartikel
- Kapitalkonten und Sonderkonten
- Spesenberechtigte

Ein Datensatz ohne Abteilung gehört zum Unternehmen als Ganzem. Sein Saldo erscheint in den Berichten für das gesamte Unternehmen und in keiner Abteilungsspalte.

Um Kosten auf mehrere Abteilungen zu verteilen, erfassen Sie sie in mehreren Positionen, eine je Abteilung, jeweils mit ihrem Anteil am Betrag.

::: tip Abteilungen in einer bestehenden Firma einführen
Sie müssen nicht von vorn beginnen. Legen Sie die Abteilungen an, bearbeiten Sie dann jedes Bankkonto, jeden Kunden, jeden Lieferanten, jede Anlage und jeden anderen Datensatz und wählen Sie die Abteilung. Die früheren Geschäftsfälle folgen.
:::

### Wenn Abteilungen miteinander zu tun haben

Wenn das Bankkonto einer Abteilung den Aufwand einer anderen Abteilung bezahlt, hat die erste Abteilung der zweiten Geld geliehen. Manager hält jede Abteilung im Gleichgewicht, indem es die Differenz auf ein Konto namens `Interdivisional loan` bucht. Es erscheint in der Bilanz einer Abteilung und gleicht sich über das gesamte Unternehmen zu null aus.

### Nach Abteilungen berichten

In den Berichten `Profit and Loss Statement`, `Balance Sheet` und `Trial Balance` lässt sich jede Spalte auf eine Abteilung einstellen. Fügen Sie eine Spalte je Abteilung hinzu, um sie nebeneinander zu vergleichen, und lassen Sie das Feld `Division` in einer weiteren Spalte leer, um das gesamte Unternehmen zu zeigen. Siehe [Geschäftsberichte](/reports/financial-statements/).

Die Spalte einer Abteilung enthält nur, was mit dieser Abteilung gekennzeichnet ist. Nicht gekennzeichnete Erträge und Aufwendungen erscheinen allein in der Spalte für das gesamte Unternehmen, sodass die Abteilungsspalten zusammen möglicherweise nicht deren Summe ergeben.

Der Bericht unter `Reports` → `Division Exception Report` findet, was Sie zu kennzeichnen vergessen haben. Er führt für einen Zeitraum die Ertrags- und Aufwandskonten auf, die Beträge ohne Abteilung enthalten. Klicken Sie auf einen Betrag, um die Geschäftsfälle zu sehen, und öffnen Sie jeden mit `Edit`, um die Abteilung zu ergänzen. Der Bericht kann Ihnen nur sagen, dass eine Abteilung fehlt, nicht, ob die gewählte richtig ist.

## Projekte

### Projekte anlegen

Schalten Sie die Registerkarte `Projects` über `Customize` ein. Klicken Sie auf `New Project` und füllen Sie das Feld `Name` aus.

### Geschäftsfälle kennzeichnen

Ein Feld `Project` erscheint in den Positionen von Zahlungseingängen, Zahlungsausgängen, Ausgangs- und Eingangsrechnungen, Gutschrifts- und Belastungsanzeigen, Buchungen, Spesenabrechnungen, Entgeltabrechnungen, Warenlager-Abschreibungen und Bestellungen. Es wird angeboten, wenn die Position ein Ertrag oder ein Aufwand ist. Positionen, die nur Geld zwischen Bilanzkonten bewegen, etwa die Bezahlung einer Rechnung, werden nicht gekennzeichnet. Der Ertrag oder Aufwand wurde bereits in der Rechnung gekennzeichnet, und wenn Sie auch die Zahlung kennzeichneten, würde er doppelt gezählt.

Nehmen Sie für ein Projekt keine Konten in Ihren Kontenplan auf. Projekte enden, und Konten bleiben für immer in Ihren Berichten.

### Die Registerkarte Projekte lesen

| Spalte | Bedeutung |
|---|---|
| `Income` | Erträge, die dem Projekt zugeordnet sind |
| `Expenses` | Aufwendungen, die dem Projekt zugeordnet sind |
| `Profit` | Erträge abzüglich Aufwendungen. Klicken Sie darauf, um eine Gewinnrechnung für das Projekt zu sehen |
| `Purchase Orders` | Bestellungen für das Projekt, die noch nicht berechnet wurden: Kosten, zu denen Sie sich verpflichtet haben |
| `Revised profit` | Gewinn abzüglich dieser Verpflichtungen |

Wenn ein Projekt abgeschlossen ist, setzen Sie bei ihm das Häkchen bei `Inactive`. Es verschwindet aus Listen und behält seine Historie.

## Was soll ich verwenden?

- Wenn Sie dafür jemals eine **Bilanz** haben wollen oder wenn es so lange besteht wie das Unternehmen: eine Abteilung.
- Wenn es endet und Sie nur wissen wollen, ob es Geld eingebracht hat: ein Projekt.
- Wenn Sie nur etwas kennzeichnen wollen, zum Beispiel welcher Verkäufer einen Verkauf abgeschlossen hat, verwenden Sie stattdessen ein [benutzerdefiniertes Feld](/customize/custom-fields/).
