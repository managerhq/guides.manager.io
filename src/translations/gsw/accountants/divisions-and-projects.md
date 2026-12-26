---
title: "Abteilungen und Projekte"
description: "Zwei Wege, den Gewinn für einen Teil des Unternehmens zu sehen. Abteilungen für dauerhafte Teile wie Filialen, Projekte für Aufträge mit einem Anfang und einem Ende."
sourceHash: "bb71ad9292a0"
---
Auch eine einzige Buchhaltung kann Fragen beantworten wie «Wie läuft die Filiale Sydney?» oder «Haben wir am Umbau Smith etwas verdient?». Manager hat dafür zwei Werkzeuge.

| | Abteilungen | Projekte |
|---|---|---|
| Für | Dauerhafte Teile des Unternehmens: Filialen, Abteilungen, Fonds, Produktlinien | Aufträge mit einem Anfang und einem Ende: ein Bauauftrag, eine Veranstaltung, ein Kundenmandat |
| Erfasst | Ertrag, Aufwand und zusätzlich Aktiven und Fremdkapital | Nur Ertrag und Aufwand |
| Einrichtung unter | `Settings` → `Divisions` | Reiter `Projects` |
| Sie erhalten | Eine Erfolgsrechnung und eine Bilanz pro Abteilung, nebeneinander | Eine Gewinnzahl pro Projekt |

Sie können beide gleichzeitig verwenden.

## Abteilungen

### Abteilungen anlegen

`Settings` → `Divisions` → `New Division`. Geben Sie in `Name` einen Namen und bei Bedarf in `Code` ein Kennzeichen ein.

Wenn eine Abteilung geschlossen wird, bearbeiten Sie sie und setzen Sie das Häkchen bei `Inactive`. Sie wird dann bei neuen Transaktionen nicht mehr angeboten und bleibt in den Berichten für frühere Perioden.

### Transaktionen zuordnen

Sobald eine Abteilung besteht, erscheint das Feld `Division` an zwei Arten von Stellen.

**In den Zeilen von Transaktionen**, wenn das Konto der Zeile ein Ertrags- oder Aufwandkonto, ein von Ihnen angelegtes Bilanzkonto oder `Retained earnings` (der Gewinnvortrag) ist. Sie wählen die Abteilung für diese Zeile.

**In Datensätzen**, für Dinge, die als Ganzes zu einer Abteilung gehören. Sie legen die Abteilung einmal im Datensatz fest, und jede Transaktion dazu folgt:

- Bank- und Kassenkonten
- Kunden und Lieferanten
- Angestellte
- Anlagegüter und immaterielle Anlagen
- Inventarartikel
- Kapitalkonten und Spezialkonten
- Spesenbezahler

Ein Datensatz ohne Abteilung gehört zum Unternehmen als Ganzem. Sein Saldo erscheint in den Finanzberichten für das ganze Unternehmen und in keiner Abteilungsspalte.

Um einen Aufwand auf mehrere Abteilungen zu verteilen, erfassen Sie ihn in mehreren Zeilen, eine pro Abteilung, jede mit ihrem Anteil am Betrag.

::: tip Abteilungen in einem bestehenden Unternehmen einführen
Sie müssen nicht von vorn beginnen. Legen Sie die Abteilungen an, bearbeiten Sie dann jedes Bankkonto, jeden Kunden, Lieferanten, jedes Anlagegut und jeden anderen Datensatz und wählen Sie die Abteilung. Die früheren Transaktionen folgen.
:::

### Wenn Abteilungen miteinander zu tun haben

Wenn das Bankkonto einer Abteilung den Aufwand einer anderen Abteilung bezahlt, hat die erste Abteilung der zweiten Geld geliehen. Manager hält jede Abteilung im Gleichgewicht, indem es die Differenz auf ein Konto namens `Interdivisional loan` bucht. Es erscheint in der Bilanz einer Abteilung und gleicht sich über das ganze Unternehmen zu null aus.

### Berichte nach Abteilung

In `Profit and Loss Statement`, `Balance Sheet` und `Trial Balance` lässt sich jede Spalte auf eine Abteilung einstellen. Fügen Sie eine Spalte pro Abteilung hinzu, um sie nebeneinander zu vergleichen, und lassen Sie `Division` in einer weiteren Spalte leer, um das ganze Unternehmen zu zeigen. Siehe [Finanzberichte](/reports/financial-statements/).

Die Spalte einer Abteilung enthält nur, was dieser Abteilung zugeordnet ist. Nicht zugeordnete Erträge und Aufwände erscheinen nur in der Spalte für das ganze Unternehmen. Die Abteilungsspalten ergeben zusammen deshalb nicht unbedingt deren Betrag.

`Reports` → `Division Exception Report` findet, was Sie zuzuordnen vergessen haben. Der Bericht listet für eine Periode die Ertrags- und Aufwandkonten auf, die Beträge ohne Abteilung enthalten. Klicken Sie auf einen Betrag, um die Transaktionen zu sehen, und öffnen Sie jede mit `Edit`, um die Abteilung nachzutragen. Der Bericht kann Ihnen nur sagen, dass eine Abteilung fehlt, nicht, ob die gewählte stimmt.

## Projekte

### Projekte anlegen

Schalten Sie den Reiter `Projects` über `Customize` ein. Klicken Sie auf `New Project` und geben Sie in `Name` einen Namen ein.

### Transaktionen zuordnen

Das Feld `Project` erscheint in den Zeilen von Quittungen, Zahlungen, Debitoren- und Kreditorenrechnungen, Gutschriften und Belastungsanzeigen, Journaleinträgen, Spesenabrechnungen, Lohnabrechnungen, Inventarabschreibungen und Kaufaufträgen. Es wird angeboten, wenn die Zeile Ertrag oder Aufwand ist. Zeilen, die nur Geld zwischen Bilanzkonten verschieben, etwa das Bezahlen einer Rechnung, werden nicht zugeordnet. Der Ertrag oder Aufwand wurde schon in der Rechnung zugeordnet, und mit einer Zuordnung auch der Zahlung würde er doppelt gezählt.

Fügen Sie Ihrem Kontenplan keine Konten für ein Projekt hinzu. Projekte enden, Konten bleiben für immer in Ihren Finanzberichten.

### Den Reiter «Projekte» lesen

| Spalte | Bedeutung |
|---|---|
| `Income` | Ertrag, der dem Projekt zugeordnet ist |
| `Expenses` | Aufwand, der dem Projekt zugeordnet ist |
| `Profit` | Ertrag abzüglich Aufwand. Klicken Sie darauf, um eine Gewinnaufstellung für das Projekt zu erhalten |
| `Purchase Orders` | Kaufaufträge für das Projekt, die noch nicht in Rechnung gestellt wurden: Kosten, zu denen Sie sich verpflichtet haben |
| `Revised profit` | Gewinn abzüglich dieser Verpflichtungen |

Wenn ein Projekt abgeschlossen ist, setzen Sie darin das Häkchen bei `Inactive`. Es verschwindet aus den Listen und behält seine Vergangenheit.

## Was soll ich verwenden?

- Wenn Sie dafür je eine **Bilanz** haben möchten oder wenn es so lange besteht wie das Unternehmen: eine Abteilung.
- Wenn es endet und Sie nur wissen wollen, ob es Geld eingebracht hat: ein Projekt.
- Wenn Sie nur etwas kennzeichnen wollen, zum Beispiel welcher Verkäufer einen Verkauf gemacht hat, verwenden Sie stattdessen ein [benutzerdefiniertes Feld](/customize/custom-fields/).
