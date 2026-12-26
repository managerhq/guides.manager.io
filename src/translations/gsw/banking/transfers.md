---
title: "Überweisungen zwischen Konten"
description: "Verschieben Sie Geld zwischen Ihren eigenen Bank- und Kassenkonten, ohne dass es wie Ertrag oder Aufwand aussieht."
sourceHash: "5e8de1d3eefe"
---
Wenn Sie Geld von einem Ihrer Konten auf ein anderes verschieben, wird das Unternehmen weder reicher noch ärmer. Es darf nicht beim einen Konto als Ertrag und beim anderen als Aufwand erscheinen. Manager hat dafür ein eigenes Dokument: die Interkonto-Überweisung.

Typische Überweisungen:

- Das Bargeld aus der Kasse bei der Bank einzahlen
- Die Portokasse auffüllen
- Geld auf ein Sparkonto verschieben
- Eine Kreditkarte begleichen
- Geld zwischen einem Fremdwährungskonto und Ihrem Hauptkonto verschieben

## Eine Überweisung erfassen

Schalten Sie `Inter Account Transfers` über `Customize` ein. Öffnen Sie den Reiter und klicken Sie auf `New Inter Account Transfer`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Der Tag, an dem das Geld verschoben wurde |
| `Reference` | Freiwillig |
| `Description` | Freiwillig |
| `Paid from` | Das Konto, von dem das Geld abgegangen ist |
| `Amount` | Wie viel |
| `Received in` | Das Konto, auf dem das Geld eingegangen ist |

Wenn eines der beiden Konten pendente Transaktionen haben kann, hat jede Seite ihr eigenes Feld `Cleared`, denn das Geld kann die eine Bank am Montag verlassen und die andere am Mittwoch erreichen.

Klicken Sie auf `Create`. Das eine Konto sinkt und das andere steigt um denselben Betrag.

Eine Überweisung erscheint weder im Reiter `Receipts` noch im Reiter `Payments`. Sie sehen sie im Reiter `Inter Account Transfers` und in den Transaktionen jedes der beiden Konten.

Das Erfassen einer Überweisung verschiebt kein Geld. Sie müssen die Überweisung nach wie vor bei der Bank auslösen oder das Bargeld hintragen.

## Überweisungen zwischen Währungen

Lauten die beiden Konten auf verschiedene Währungen, erscheint neben `Received in` ein zweites Feld `Amount`. Geben Sie ein, was das erste Konto verlassen hat und was auf dem zweiten angekommen ist. Der Wechselkurs, den Ihnen die Bank gegeben hat, ergibt sich aus den beiden Beträgen.

Lauten beide Konten auf Fremdwährungen, die sich voneinander unterscheiden, erscheint zusätzlich ein Feld `Exchange rate`, damit Manager die Überweisung in Ihrer Basiswährung bewerten kann. Siehe [Transaktionen in Fremdwährung](/currencies/transactions/).

## Überweisungen und importierte Bankauszüge

Wenn Sie für beide Konten Bankauszüge importieren, taucht eine Überweisung zweimal auf: als Zahlung im Auszug des einen Kontos und als Quittung im Auszug des anderen. Würden Sie die eine als Aufwand und die andere als Ertrag kategorisieren, wäre beides falsch.

Kategorisieren Sie beide auf das Konto `Inter Account Transfers` und wählen Sie bei jeder das andere Bankkonto:

| Importierte Zeile | Konto | Dann wählen |
|---|---|---|
| Zahlung von 2,000 ab dem Hauptkonto | `Inter Account Transfers` | Sparkonto |
| Quittung von 2,000 auf dem Sparkonto | `Inter Account Transfers` | Hauptkonto |

Die beiden heben sich gegenseitig auf. `Inter Account Transfers` ist ein Durchlaufkonto: Das Geld fliesst hindurch, und am Ende sollte es auf null stehen.

Wenn Sie nur für eines der beiden Konten Bankauszüge importieren, erfassen Sie die Überweisung stattdessen von Hand als Interkonto-Überweisung und überspringen Sie die importierte Zeile. Sonst erhält das andere Konto seine Seite nie.

::: warning Ein Saldo auf den Interkonto-Überweisungen
Wenn `Inter Account Transfers` im Reiter `Summary` einen Saldo zeigt, fehlt eine Seite einer Überweisung: Eine Zahlung wurde dorthin kategorisiert und die zugehörige Quittung nicht, oder die Beträge weichen voneinander ab. Klicken Sie auf den Saldo, um die Transaktionen zu sehen und diejenige ohne Gegenstück zu finden.
:::

Eine [Bankregel](/banking/bank-rules/) kann das für Sie erledigen. Zum Beispiel: Beschreibung enthält `TRANSFER TO SAVINGS`, Konto `Inter Account Transfers`.
