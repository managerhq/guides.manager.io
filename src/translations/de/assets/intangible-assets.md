---
title: "Immaterielle Vermögensgegenstände und ihre Abschreibung"
navTitle: "Immaterielle Vermögensgegenstände"
description: "Software, Lizenzen, Patente und Geschäftswert. Dasselbe Prinzip wie bei Sachanlagen, für Dinge, die man nicht anfassen kann."
sourceHash: "d767ff305c8a"
---
Ein immaterieller Vermögensgegenstand ist etwas Wertvolles, das keine körperliche Gestalt hat und länger als ein Jahr nutzbar ist: gekaufte Software, eine Lizenz, ein Patent, eine Marke, eine Franchisegebühr, der Geschäftswert aus dem Kauf eines Unternehmens.

Wie bei einer Sachanlage werden die Anschaffungskosten über die Nutzungsdauer verteilt. Bei immateriellen Vermögensgegenständen heißt diese Verteilung **Abschreibung auf immaterielle Vermögensgegenstände** statt Abschreibung auf Sachanlagen. Alles andere funktioniert genauso.

| Sachanlagen | Immaterielle Vermögensgegenstände |
|---|---|
| Tab `Fixed Assets` | Tab `Intangible Assets` |
| Tab `Depreciation Entries` | Tab `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Die Schritte

1. Schalten Sie `Intangible Assets` und `Amortization Entries` über `Customize` ein.
2. Legen Sie den Vermögensgegenstand an: `New Intangible Asset`, mit Angaben in den Feldern `Item name` und `Amortization rate`.
3. Erfassen Sie den Kauf mit einem Zahlungsausgang oder einer Eingangsrechnung. Wählen Sie in der Zeile `Intangible assets, at cost` und dann den Vermögensgegenstand.
4. Erfassen Sie am Ende jedes Zeitraums die Abschreibung mit `New Amortization Entry`, oder lassen Sie sie unter `Reports` → `Amortization Calculation Worksheet` berechnen und klicken Sie im Bericht auf `New Amortization Entry`.
5. Wenn der Vermögensgegenstand verkauft wird oder keinen Wert mehr hat, bearbeiten Sie ihn, setzen Sie das Häkchen bei `Disposed intangible asset` und geben Sie das Datum ein. Wenn Sie ihn verkauft haben, erfassen Sie zuerst den Zahlungseingang auf `Intangible assets, at cost` → Vermögensgegenstand, genau wie bei einer Sachanlage.

Die Einzelheiten zu jedem Schritt finden Sie unter [Sachanlagen und Abschreibung](/assets/fixed-assets/). Ersetzen Sie dabei die Bezeichnungen anhand der Tabelle oben.

Wenn Ihnen der Vermögensgegenstand schon gehörte, bevor Sie mit Manager begonnen haben, geben Sie seine Anschaffungskosten und die bisherige Abschreibung unter `Settings` → `Starting Balances` → `Intangible Assets` ein.

::: note Ein Vermögensgegenstand, der nicht aus einem Kauf stammt
Nicht jeder immaterielle Vermögensgegenstand wird mit einem einzigen Geschäftsfall gekauft. Ein Teil des Preises für ein Unternehmen, das Sie kaufen, kann Geschäftswert oder ein Kundenstamm sein. Entwicklungskosten, die Sie zunächst als Aufwand gebucht haben, müssen später vielleicht als Vermögensgegenstand aktiviert werden, etwa als Patent. In solchen Fällen bucht eine [Buchung](/accountants/journal-entries/) den Betrag um: Soll `Intangible assets, at cost` → Vermögensgegenstand, Haben das Konto, auf dem die Kosten jetzt stehen. Wann das zulässig ist, bestimmen Ihre Rechnungslegungsvorschriften.
:::

## Was dazuzählt

| Meist ein immaterieller Vermögensgegenstand | Meist Aufwand |
|---|---|
| Fest gekaufte Software mit mehrjähriger Lizenz | Monatliche Software-Abonnements |
| Ein Patent oder eine Marke, für deren Erwerb Sie bezahlt haben | Verlängerungsgebühren |
| Eine Franchise- oder Lizenzgebühr für mehrere Jahre | Jährliche Lizenzgebühren |
| Geschäftswert, der beim Kauf eines Unternehmens bezahlt wurde | Werbung, Schulungen |

Die Bilanzierungs- und Steuervorschriften für immaterielle Vermögensgegenstände sind unterschiedlich. Fragen Sie Ihren Steuerberater, welche Ihrer Kosten dazugehören.
