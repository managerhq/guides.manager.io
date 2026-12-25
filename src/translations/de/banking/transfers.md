---
title: "Umbuchungen zwischen Konten"
description: "Übertragen Sie Geld zwischen Ihren eigenen Bank- und Kassenkonten, ohne dass es wie ein Ertrag oder ein Aufwand aussieht."
sourceHash: "5e8de1d3eefe"
---
Wenn Sie Geld von einem Ihrer Konten auf ein anderes übertragen, wird das Unternehmen dadurch weder reicher noch ärmer. Der Vorgang darf nicht auf dem einen Konto als Ertrag und auf dem anderen als Aufwand erscheinen. Manager hat dafür einen eigenen Beleg: die Umbuchung.

Typische Umbuchungen:

- Das Bargeld aus der Kasse bei der Bank einzahlen
- Die Portokasse auffüllen
- Geld auf ein Sparkonto übertragen
- Eine Kreditkarte ausgleichen
- Geld zwischen einem Fremdwährungskonto und Ihrem Hauptkonto übertragen

## Eine Umbuchung erfassen

Schalten Sie `Inter Account Transfers` über `Customize` ein. Öffnen Sie den Reiter und klicken Sie auf `New Inter Account Transfer`.

| Feld | Was Sie eintragen |
|---|---|
| `Date` | Der Tag, an dem das Geld übertragen wurde |
| `Reference` | Optional |
| `Description` | Optional |
| `Paid from` | Das Konto, von dem das Geld abgegangen ist |
| `Amount` | Wie viel |
| `Received in` | Das Konto, auf dem das Geld eingegangen ist |

Kann eines der beiden Konten ausstehende Transaktionen haben, hat jede Seite ihr eigenes Feld `Cleared`, denn das Geld kann die eine Bank am Montag verlassen und die andere am Mittwoch erreichen.

Klicken Sie auf `Create`. Das eine Konto sinkt und das andere steigt um denselben Betrag.

Eine Umbuchung erscheint weder im Reiter `Receipts` noch im Reiter `Payments`. Sie sehen sie im Reiter `Inter Account Transfers` und in den Transaktionen jedes der beiden Konten.

Das Erfassen einer Umbuchung bewegt kein Geld. Sie müssen die Überweisung trotzdem bei der Bank ausführen oder das Bargeld hinbringen.

## Umbuchungen zwischen Währungen

Lauten die beiden Konten auf verschiedene Währungen, erscheint neben `Received in` ein zweites Feld `Amount`. Tragen Sie ein, was vom ersten Konto abgegangen und was auf dem zweiten angekommen ist. Der Wechselkurs, den Ihnen die Bank berechnet hat, ergibt sich aus den beiden Beträgen.

Lauten beide Konten auf Fremdwährungen, und zwar auf zwei verschiedene, erscheint außerdem ein Feld `Exchange rate`, damit Manager die Umbuchung in Ihrer Basis-Währung bewerten kann. Siehe [Transaktionen in Fremdwährung](/currencies/transactions/).

## Umbuchungen und importierte Kontoauszüge

Wenn Sie für beide Konten Kontoauszüge importieren, taucht eine Umbuchung zweimal auf: als Zahlungsausgang im Auszug des einen Kontos und als Zahlungseingang im Auszug des anderen. Würden Sie den einen als Aufwand und den anderen als Ertrag kategorisieren, wäre beides falsch.

Kategorisieren Sie beide auf das Konto `Inter Account Transfers` und wählen Sie jeweils das andere Bankkonto aus:

| Importierte Zeile | Konto | Dann wählen Sie |
|---|---|---|
| Zahlungsausgang von 2,000 vom Hauptkonto | `Inter Account Transfers` | Sparkonto |
| Zahlungseingang von 2,000 auf dem Sparkonto | `Inter Account Transfers` | Hauptkonto |

Die beiden heben sich gegenseitig auf. `Inter Account Transfers` ist ein Verrechnungskonto: Geld läuft hindurch, und am Ende sollte es auf null stehen.

Wenn Sie nur für eines der beiden Konten Kontoauszüge importieren, erfassen Sie den Vorgang stattdessen von Hand als Umbuchung und überspringen Sie die importierte Zeile. Sonst erhält das andere Konto seine Seite nie.

::: warning Ein Saldo auf dem Konto für Umbuchungen
Zeigt `Inter Account Transfers` im Reiter `Summary` einen Saldo, fehlt eine Seite einer Umbuchung: Ein Zahlungsausgang wurde dorthin kategorisiert und der zugehörige Zahlungseingang nicht, oder die Beträge weichen voneinander ab. Klicken Sie auf den Saldo, um die Transaktionen zu sehen und diejenige ohne Gegenstück zu finden.
:::

Eine [Bankregel](/banking/bank-rules/) kann das für Sie erledigen. Zum Beispiel: Beschreibung enthält `TRANSFER TO SAVINGS`, Konto `Inter Account Transfers`.
