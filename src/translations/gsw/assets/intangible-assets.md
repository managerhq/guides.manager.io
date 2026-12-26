---
title: "Immaterielle Anlagen und Amortisation"
description: "Software, Lizenzen, Patente und Goodwill. Derselbe Gedanke wie beim Anlagevermögen, für Dinge, die man nicht anfassen kann."
navTitle: "Immaterielle Anlagen"
sourceHash: "d767ff305c8a"
---
Eine immaterielle Anlage ist etwas Wertvolles, das keine körperliche Gestalt hat und länger als ein Jahr hält: gekaufte Software, eine Lizenz, ein Patent, eine Marke, eine Franchisegebühr, Goodwill aus dem Kauf eines Unternehmens.

Wie bei einem Anlagegut werden die Kosten über die Nutzungsdauer verteilt. Bei immateriellen Anlagen heisst diese Verteilung **Amortisation** statt Abschreibung. Alles andere funktioniert gleich.

| Anlagevermögen | Immaterielle Anlagen |
|---|---|
| Reiter `Fixed Assets` | Reiter `Intangible Assets` |
| Reiter `Depreciation Entries` | Reiter `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Die Schritte

1. Schalten Sie `Intangible Assets` und `Amortization Entries` über `Customize` ein.
2. Erstellen Sie die Anlage: `New Intangible Asset`, mit einem Namen unter `Item name` und einem Satz unter `Amortization rate`.
3. Erfassen Sie den Kauf mit einer Zahlung oder einer Kreditorenrechnung. Wählen Sie auf der Zeile `Intangible assets, at cost` und danach die Anlage.
4. Erfassen Sie am Ende jeder Periode die Amortisation mit `New Amortization Entry`, oder lassen Sie sie von `Reports` → `Amortization Calculation Worksheet` berechnen und klicken Sie im Bericht auf `New Amortization Entry`.
5. Wenn die Anlage verkauft wird oder keinen Wert mehr hat, bearbeiten Sie sie, setzen Sie das Häkchen bei `Disposed intangible asset` und geben Sie das Datum ein. Wenn Sie sie verkauft haben, erfassen Sie zuerst die Quittung auf `Intangible assets, at cost` → die Anlage, genau wie bei einem Anlagegut.

Die Einzelheiten zu jedem Schritt finden Sie unter [Anlagevermögen und Abschreibung](/assets/fixed-assets/). Ersetzen Sie dabei die Bezeichnungen anhand der Tabelle oben.

Wenn Sie die Anlage schon besassen, bevor Sie mit Manager begonnen haben, geben Sie ihre Anschaffungskosten und die bisherige Amortisation unter `Settings` → `Starting Balances` → `Intangible Assets` ein.

::: note Eine Anlage, die nicht aus einem Kauf stammt
Nicht jede immaterielle Anlage wird in einer einzigen Transaktion gekauft. Ein Teil des Preises für ein Unternehmen, das Sie kaufen, kann Goodwill oder ein Kundenstamm sein. Entwicklungskosten, die Sie zunächst als Aufwand gebucht haben, müssen später vielleicht aktiviert werden, etwa als Patent. In diesen Fällen verschiebt ein [Journaleintrag](/accountants/journal-entries/) den Betrag: `Intangible assets, at cost` → die Anlage im Soll, das Konto, auf dem die Kosten jetzt stehen, im Haben. Ihre Rechnungslegungsvorschriften bestimmen, wann das zulässig ist.
:::

## Was dazuzählt

| Meist eine immaterielle Anlage | Meist Aufwand |
|---|---|
| Fest gekaufte Software mit mehrjähriger Lizenz | Monatliche Software-Abonnemente |
| Ein Patent oder eine Marke, für deren Erwerb Sie bezahlt haben | Verlängerungsgebühren |
| Eine Franchise- oder Lizenzgebühr, die mehrere Jahre abdeckt | Jährliche Lizenzgebühren |
| Goodwill, der beim Kauf eines Unternehmens bezahlt wurde | Werbung, Schulung |

Die Buchführungs- und Steuervorschriften für immaterielle Anlagen sind unterschiedlich. Fragen Sie Ihren Treuhänder, welche Ihrer Kosten dazuzählen.
