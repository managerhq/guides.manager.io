---
title: "Häufige Fragen und Probleme"
navTitle: "Häufige Fragen"
description: "Kurze Antworten auf die am häufigsten gestellten Fragen, jeweils mit einem Link zur ausführlichen Anleitung."
sourceHash: "2faf14128f93"
---
## Erste Schritte

**Ist die Desktop-Edition wirklich kostenlos?** Ja. Sie enthält alle Funktionen, ohne zeitliche Begrenzung und ohne Registrierung. Siehe [Was ist Manager?](/start/what-is-manager/).

**Wo liegen meine Daten?** In einer Datei je Firma, im Ordner `Manager.io` innerhalb Ihres Dokumente-Ordners. Siehe [Eine Firma umziehen](/admin/moving-data/).

**Wo ist die Schaltfläche zum Speichern?** Für die Firma gibt es keine. Jedes Formular wird gespeichert, wenn Sie auf `Create` oder `Update` klicken.

**Ich sehe nur vier Tabs.** Klicken Sie unter den Tabs auf `Customize` und aktivieren Sie die Tabs, die Sie brauchen. Siehe [Tabs auswählen](/start/tabs/).

**Ich finde ein Feld nicht, das in einer Anleitung erwähnt wird.** Felder erscheinen, sobald sie verwendet werden können. `Tax Code` setzt voraus, dass es einen Steuersatz gibt; `Currency` setzt eine Fremdwährung voraus; `Division` eine Abteilung; `Control account` ein benutzerdefiniertes Bestandskonto. Andere Felder verbergen sich hinter einem Kontrollkästchen im Formular.

**Können zwei Personen gleichzeitig mit der Desktop-Edition arbeiten?** Nein. Verwenden Sie dafür die Server- oder die Cloud-Edition. Siehe [Benutzer und Berechtigungen](/admin/users-and-permissions/).

## Der Tab „Übersicht“

**Es gibt ein Konto namens „Interimskonto“.** Etwas ist unvollständig. Klicken Sie auf den Saldo und korrigieren Sie jeden Geschäftsfall. Siehe [Das Interimskonto](/accountants/suspense/).

**Der Gewinn erscheint viel zu hoch.** Prüfen Sie der Reihe nach: Der Zeitraum der Übersicht umfasst mehr als ein Jahr ([Der Tab „Übersicht“](/reports/summary/)); Darlehen oder Geld des Eigentümers wurden als Ertrag erfasst ([Weder Ertrag noch Aufwand](/concepts/not-income-not-expense/)); Kundenzahlungen wurden zusätzlich zur Rechnung noch einmal als Umsatz erfasst ([Zahlungen erhalten](/sales/getting-paid/)); Lagerartikel haben keine Stückkosten ([Bewertung des Lagerbestands](/inventory/costing/)).

**Der Gewinn erscheint viel zu niedrig.** Ausstattung oder Ware wurde als Aufwand erfasst; Zahlungen an Lieferanten wurden zusätzlich zur Eingangsrechnung noch einmal als Aufwand erfasst; Lohnzahlungen wurden zusätzlich zur Entgeltabrechnung noch einmal als Aufwand erfasst.

**Mein Banksaldo stimmt, aber der Gewinn entspricht nicht dem, was ich auf der Bank habe.** Das sind zwei verschiedene Dinge. Siehe [Gewinn ist nicht Geld](/concepts/profit-vs-cash/).

**Wie beginne ich ein neues Geschäftsjahr?** Ändern Sie das Datum `From` im Tab `Summary`. Mehr ist nicht nötig. Siehe [Jahresabschluss](/accountants/year-end/).

**Die Gewinnrücklagen ändern sich jeden Tag.** Sie enthalten den bisher aufgelaufenen Gewinn. So arbeitet Manager. Siehe [Jahresabschluss](/accountants/year-end/).

**Das Konto „Umbuchungen“ weist einen Saldo aus.** Eine Seite einer Umbuchung fehlt. Siehe [Umbuchungen zwischen Konten](/banking/transfers/).

## Bank

**Der Saldo in Manager stimmt nicht mit meiner Bank überein.** Vergleichen Sie `Cleared balance` mit dem Kontoauszug, nicht `Actual balance`, und stimmen Sie das Konto dann ab. Siehe [Bankkontenabstimmung](/banking/reconciliation/).

**Ich habe einen Kontoauszug zweimal importiert.** Zeilen mit demselben Datum und Betrag wie bereits bestätigte Geschäftsfälle werden übersprungen, daher wird in der Regel nichts doppelt erfasst. Siehe [Kontoauszüge importieren](/banking/import-bank-statements/).

**Wie erfasse ich eine Kreditkarte?** Als Bankkonto, das einem Bestandskonto für Verbindlichkeiten zugeordnet ist. Siehe [Bank- und Kassenkonten](/banking/bank-accounts/).

**Wie erfasse ich ein Darlehen?** Das erhaltene Geld gehört auf ein Verbindlichkeitenkonto, nicht in die Erträge. Siehe [Sonderkonten](/assets/special-accounts/).

## Verkauf und Einkauf

**Eine Rechnung wird noch als unbezahlt angezeigt, obwohl ich die Zahlung erfasst habe.** Der Zahlungseingang wurde vermutlich auf ein Ertragskonto gebucht. Er gehört auf `Accounts receivable` → den Kunden. Siehe [Zahlungen erhalten](/sales/getting-paid/).

**Ein Kunde hat im Voraus bezahlt.** Erfassen Sie den Zahlungseingang auf `Accounts receivable` → den Kunden. Er wird mit der nächsten Rechnung des Kunden verrechnet. Siehe [Zahlungen erhalten](/sales/getting-paid/).

**Wie erstatte ich einem Kunden Geld?** Bei einem Verkauf auf Rechnung: eine Gutschriftsanzeige, dann ein Zahlungsausgang auf `Accounts receivable`. Bei einem Barverkauf, der als Zahlungseingang erfasst wurde: ein negativer Zahlungseingang. Siehe [Gutschriftsanzeigen und Erstattungen](/sales/credit-notes/).

**Wie bekomme ich automatische Rechnungsnummern?** Aktivieren Sie `Automatic reference` und legen Sie dies in `Form Defaults` fest, damit es immer eingeschaltet ist. Siehe [Ausgangsrechnungen](/sales/sales-invoices/).

**Die automatische Rechnungsnummer ist auf eine riesige Zahl gesprungen.** Eine frühere Rechnung hat eine Beleg-Nr. mit Buchstaben oder Satzzeichen, zum Beispiel „INV2018-45“. Manager liest nur die Ziffern, sie zählt also als 201845. Ändern Sie diese Beleg-Nr. in eine reine Zahl. Siehe [Listen und Stapelfunktionen](/customize/lists-and-bulk-tools/).

**Wie bringe ich meine Bankverbindung auf Rechnungen?** Mit einer Fußzeile. Siehe [Vorlagen und Fußzeilen](/customize/themes-and-footers/).

**Kann ich mit einer per E-Mail versandten Rechnung weitere Dateien verschicken?** Ja. Hängen Sie sie zuerst an die Rechnung an und wählen Sie sie dann im E-Mail-Fenster aus. Siehe [E-Mail](/customize/email/).

**Kann ich sehen, ob der Kunde meine E-Mail geöffnet hat?** Nein. `Emails` zeigt, was wann an wen gesendet wurde.

**Kann ich den Namen des Kunden in eine E-Mail-Vorlage einfügen?** Nein. Der einzige Platzhalter ist `{{reference}}`, die Nummer des Belegs. Siehe [E-Mail](/customize/email/).

**Wie schreibe ich eine uneinbringliche Forderung ab?** Siehe [Buchungen](/accountants/journal-entries/).

**Wie erfasse ich einen Rabatt?** Schalten Sie in der Rechnung die Rabattspalte ein. Nach der Rechnungsstellung stellen Sie eine Gutschriftsanzeige aus.

## Lager

**Der Lagerbestand ändert sich nie.** Aktivieren Sie `Also acts as delivery note` in Ausgangsrechnungen und `Also acts as goods receipt` in Eingangsrechnungen, oder verwenden Sie Lieferscheine und Wareneingänge. Siehe [Die Mengen, die Manager verfolgt](/inventory/quantities/).

**Der Wareneinsatz ist null.** Führen Sie `Inventory Cost Correction` aus. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

**Das Konto „Negative Bestandsverrechnung“ weist einen Saldo aus.** Siehe [Probleme mit dem Lager](/inventory/troubleshooting/).

**Was ist der Unterschied zwischen „Lagerbestand“ und „Im Besitz“?** Der Lagerbestand ist das, was sich körperlich bei Ihnen befindet. Im Besitz ist das, was Ihnen gehört. Siehe [Die Mengen, die Manager verfolgt](/inventory/quantities/).

## Steuer

**Es wird Steuer aufgeschlagen, obwohl meine Preise sie bereits enthalten.** Aktivieren Sie in der Rechnung `Amounts are tax inclusive`. Siehe [Steuer in Geschäftsfällen](/tax/tax-on-transactions/).

**Wie erfasse ich die Zahlung meiner Steuerschuld?** Als Zahlungsausgang auf `Tax payable`, ohne Steuersatz. Siehe [Steuerberichte](/tax/tax-reports/).

**Der Steuersatz hat sich geändert.** Legen Sie einen neuen Steuersatz an. Ändern Sie den alten nicht. Siehe [Steuersätze](/tax/tax-codes/).

**Ein Teil einer Ausgabe ist privat.** Teilen Sie sie in zwei Zeilen auf: den betrieblichen Anteil mit dem Steuersatz, den privaten Anteil ohne Steuersatz und auf den Eigentümer gebucht. Siehe [Steuer in Geschäftsfällen](/tax/tax-on-transactions/).

**Ich kaufe im Ausland ein und muss die Steuer selbst abführen.** Verwenden Sie einen Steuersatz, bei dem `Reverse charged` aktiviert ist. Siehe [Steuersätze](/tax/tax-codes/).

**Ein Kunde hat weniger bezahlt, weil er Steuer einbehalten hat.** Erfassen Sie den Einbehalt in der Ausgangsrechnung, nicht im Zahlungseingang. Siehe [Quellensteuer](/tax/withholding-tax/).

## Lohn und Gehalt

**Das Mitarbeiter-Verrechnungskonto wächst immer weiter.** Die Lohnzahlungen werden vermutlich auf ein Aufwandskonto gebucht. Sie gehören auf `Employee clearing account` → den Mitarbeiter. Siehe [Entgeltabrechnungen](/payroll/payslips/).

**Berechnet Manager die Lohnsteuer?** Nein. Sie geben die Beträge selbst ein. Siehe [Entgeltabrechnungen](/payroll/payslips/).

## Währung

**Ein Fremdwährungssaldo zeigt einen riesigen Gewinn oder Verlust.** Ein Wechselkurs fehlt oder wurde verkehrt herum eingegeben. Siehe [Währungsgewinne und -verluste](/currencies/gains-and-losses/).

**Wie stelle ich eine Rechnung in einer anderen Währung aus?** Legen Sie beim Kunden das Feld `Currency` fest. Siehe [Währungen einrichten](/currencies/setup/).

## Daten

**Wie erstelle ich eine Datensicherung?** Mit `Backup`, oben rechts in der Firma. Siehe [Sichern und wiederherstellen](/admin/backup/).

**Ich habe versehentlich etwas gelöscht.** Sehen Sie in `History` nach. Siehe [Verlauf und Updates](/admin/history-and-updates/).

**Wie schicke ich meine Buchhaltung an meinen Steuerberater?** Als Sicherungsdatei, oder Sie legen ihn als Benutzer an. Siehe [Eine Firma umziehen](/admin/moving-data/).

**Kann ich Daten aus einer Tabellenkalkulation importieren?** Ja, mit `Batch Create`. Siehe [Listen und Stapelfunktionen](/customize/lists-and-bulk-tools/).

**Kann ich in eine Tabellenkalkulation exportieren?** Ja: mit `Copy to clipboard` in jeder Liste und jedem Bericht.

**Kann ich in ein Betragsfeld eine Rechnung eingeben?** Ja. Geben Sie `1200/12` oder `(40+25)*2` ein, und Manager verwendet das Ergebnis. Siehe [Listen und Stapelfunktionen](/customize/lists-and-bulk-tools/).

**Die Suche findet nichts, obwohl ich weiß, dass der Datensatz vorhanden ist.** Die Suche berücksichtigt nur die angezeigten Spalten. Fügen Sie die Spalte mit `Edit columns` hinzu. Siehe [Listen und Stapelfunktionen](/customize/lists-and-bulk-tools/).


**Manager meldet, dass eine neuere Version erforderlich ist.** Die Datei wurde mit einer neueren Version gespeichert. Aktualisieren Sie Manager. Siehe [Verlauf und Updates](/admin/history-and-updates/).

## Sie kommen nicht weiter?

Durchsuchen Sie diese Anleitungen mit dem Suchfeld oben auf der Seite, oder fragen Sie im [Forum](https://forum.manager.io).
