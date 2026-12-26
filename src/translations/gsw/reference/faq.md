---
title: "Häufige Fragen und Probleme"
navTitle: "Häufige Fragen"
description: "Kurze Antworten auf die Fragen, die am häufigsten gestellt werden, jeweils mit einem Link zur ausführlichen Anleitung."
sourceHash: "2faf14128f93"
---
## Erste Schritte

**Ist die Desktop-Edition wirklich kostenlos?** Ja. Sie enthält alle Funktionen, ohne zeitliche Begrenzung und ohne Registrierung. Siehe [Was ist Manager?](/start/what-is-manager/).

**Wo sind meine Daten?** In einer Datei pro Unternehmen, im Ordner `Manager.io` innerhalb Ihres Dokumente-Ordners. Siehe [Ein Unternehmen verschieben](/admin/moving-data/).

**Wo ist die Schaltfläche zum Speichern?** Für das Unternehmen gibt es keine. Jedes Formular wird gespeichert, wenn Sie auf `Create` oder `Update` klicken.

**Ich sehe nur vier Reiter.** Klicken Sie unter den Reitern auf `Customize` und kreuzen Sie diejenigen an, die Sie brauchen. Siehe [Ihre Reiter auswählen](/start/tabs/).

**Ich finde ein Feld nicht, das in einer Anleitung erwähnt wird.** Felder erscheinen, sobald sie verwendet werden können. `Tax Code` setzt voraus, dass es ein Steuerkennzeichen gibt; `Currency` setzt eine Fremdwährung voraus; `Division` eine Abteilung; `Control account` ein benutzerdefiniertes Kontrollkonto. Andere Felder verbergen sich hinter einem Kontrollkästchen im Formular.

**Können zwei Personen gleichzeitig mit der Desktop-Edition arbeiten?** Nein. Verwenden Sie dafür die Server- oder die Cloud-Edition. Siehe [Benutzer und Berechtigungen](/admin/users-and-permissions/).

## Der Reiter «Zusammenfassung»

**Es gibt ein Konto namens «Interimskonto».** Etwas ist unvollständig. Klicken Sie auf den Saldo und korrigieren Sie jede Transaktion. Siehe [Das Interimskonto](/accountants/suspense/).

**Der Gewinn erscheint viel zu hoch.** Prüfen Sie der Reihe nach: Der Zeitraum der Zusammenfassung umfasst mehr als ein Jahr ([Der Reiter «Zusammenfassung»](/reports/summary/)); Darlehen oder Geld des Inhabers wurden als Ertrag erfasst ([Weder Ertrag noch Aufwand](/concepts/not-income-not-expense/)); Kundenzahlungen wurden zusätzlich zur Rechnung noch einmal als Verkauf erfasst ([Zahlungen von Kunden erfassen](/sales/getting-paid/)); Inventarartikel haben keine Stückkosten ([Bewertung des Lagerbestands](/inventory/costing/)).

**Der Gewinn erscheint viel zu tief.** Geräte oder Ware wurden als Aufwand erfasst; Zahlungen an Lieferanten wurden zusätzlich zur Kreditorenrechnung noch einmal als Aufwand erfasst; Lohnzahlungen wurden zusätzlich zur Lohnabrechnung noch einmal als Aufwand erfasst.

**Mein Banksaldo stimmt, aber der Gewinn entspricht nicht dem, was ich auf der Bank habe.** Das sind zwei verschiedene Dinge. Siehe [Gewinn ist nicht Geld](/concepts/profit-vs-cash/).

**Wie beginne ich ein neues Geschäftsjahr?** Ändern Sie das Datum `From` im Reiter `Summary`. Mehr ist nicht nötig. Siehe [Jahresabschluss](/accountants/year-end/).

**Das Konto «Rückstellungen» ändert sich jeden Tag.** So nennt Manager den Gewinnvortrag. Es enthält den bisher aufgelaufenen Gewinn. So funktioniert Manager. Siehe [Jahresabschluss](/accountants/year-end/).

**Das Konto «Interkonto-Überweisungen» weist einen Saldo aus.** Eine Seite einer Überweisung fehlt. Siehe [Überweisungen zwischen Konten](/banking/transfers/).

## Bank

**Der Saldo in Manager stimmt nicht mit meiner Bank überein.** Vergleichen Sie `Cleared balance` mit dem Bankauszug, nicht `Actual balance`, und stimmen Sie das Konto dann ab. Siehe [Bankabstimmung](/banking/reconciliation/).

**Ich habe einen Bankauszug zweimal importiert.** Zeilen mit demselben Datum und Betrag wie bereits von der Bank verbuchte Transaktionen werden übersprungen, deshalb wird in der Regel nichts doppelt erfasst. Siehe [Bankauszüge importieren](/banking/import-bank-statements/).

**Wie erfasse ich eine Kreditkarte?** Als Bankkonto, das einem Kontrollkonto im Fremdkapital zugeordnet ist. Siehe [Bank- und Kassenkonten](/banking/bank-accounts/).

**Wie erfasse ich ein Darlehen?** Das erhaltene Geld gehört auf ein Fremdkapitalkonto, nicht in den Ertrag. Siehe [Spezialkonten](/assets/special-accounts/).

## Verkauf und Einkauf

**Eine Rechnung wird noch als unbezahlt angezeigt, obwohl ich die Zahlung erfasst habe.** Die Quittung wurde vermutlich auf ein Ertragskonto gebucht. Sie gehört auf `Accounts receivable` → den Kunden. Siehe [Zahlungen von Kunden erfassen](/sales/getting-paid/).

**Ein Kunde hat im Voraus bezahlt.** Erfassen Sie die Quittung auf `Accounts receivable` → den Kunden. Sie wird mit der nächsten Rechnung des Kunden verrechnet. Siehe [Zahlungen von Kunden erfassen](/sales/getting-paid/).

**Wie erstatte ich einem Kunden Geld zurück?** Bei einem Verkauf auf Rechnung: eine Gutschrift, dann eine Zahlung auf `Accounts receivable`. Bei einem Barverkauf, der als Quittung erfasst wurde: eine negative Quittung. Siehe [Gutschriften und Rückerstattungen](/sales/credit-notes/).

**Wie erhalte ich automatische Rechnungsnummern?** Kreuzen Sie `Automatic reference` an und legen Sie dies in `Form Defaults` fest, damit es immer eingeschaltet ist. Siehe [Debitorenrechnungen](/sales/sales-invoices/).

**Die automatische Rechnungsnummer ist auf eine riesige Zahl gesprungen.** Eine frühere Rechnung hat eine Referenz mit Buchstaben oder Satzzeichen, zum Beispiel «INV2018-45». Manager liest nur die Ziffern, sie zählt also als 201845. Ändern Sie diese Referenz in eine reine Zahl. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

**Wie bringe ich meine Bankverbindung auf die Rechnungen?** Mit einer Fusszeile. Siehe [Gestaltungen und Fusszeilen](/customize/themes-and-footers/).

**Kann ich mit einer per E-Mail versandten Rechnung weitere Dateien mitschicken?** Ja. Hängen Sie sie zuerst an die Rechnung an und kreuzen Sie sie dann im E-Mail-Fenster an. Siehe [E-Mail](/customize/email/).

**Kann ich sehen, ob der Kunde meine E-Mail geöffnet hat?** Nein. `Emails` zeigt, was wann an wen gesendet wurde.

**Kann ich den Namen des Kunden in eine E-Mail-Vorlage einfügen?** Nein. Der einzige Platzhalter ist `{{reference}}`, die Nummer des Dokuments. Siehe [E-Mail](/customize/email/).

**Wie schreibe ich eine uneinbringliche Forderung ab?** Siehe [Journaleinträge](/accountants/journal-entries/).

**Wie erfasse ich einen Rabatt?** Schalten Sie in der Rechnung die Rabattspalte ein. Nach der Rechnungsstellung stellen Sie eine Gutschrift aus.

## Inventar

**Die «verfügbare Menge» (am Lager) ändert sich nie.** Kreuzen Sie `Also acts as delivery note` in Debitorenrechnungen und `Also acts as goods receipt` in Kreditorenrechnungen an, oder verwenden Sie Lieferscheine und Wareneingänge. Siehe [Die Mengen, die Manager nachführt](/inventory/quantities/).

**Der Warenaufwand ist null.** Führen Sie `Inventory Cost Correction` aus. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

**Das Konto «Negativ Lagerbeständler kläre» weist einen Saldo aus.** Siehe [Probleme mit dem Inventar](/inventory/troubleshooting/).

**Was ist der Unterschied zwischen «verfügbare Menge» (am Lager) und «Anzahl im Besitz»?** Die verfügbare Menge (am Lager) ist das, was physisch bei Ihnen liegt. Im Besitz ist das, was Ihnen gehört. Manager zeigt denselben Namen «verfügbare Menge» auch für die Menge, die Sie nach Abzug der Reservierungen noch zusagen können; diese Anleitungen schreiben deshalb «(am Lager)» oder «(nach Reservierungen)» dahinter. Siehe [Die Mengen, die Manager nachführt](/inventory/quantities/).

## Steuer

**Es wird Steuer dazugerechnet, obwohl meine Preise sie bereits enthalten.** Kreuzen Sie in der Rechnung `Amounts are tax inclusive` an. Siehe [Steuer auf Transaktionen](/tax/tax-on-transactions/).

**Wie erfasse ich die Zahlung meiner Steuerrechnung?** Als Zahlung auf `Tax payable`, ohne Steuerkennzeichen. Siehe [Steuerberichte](/tax/tax-reports/).

**Der Steuersatz hat sich geändert.** Erstellen Sie ein neues Steuerkennzeichen. Ändern Sie das alte nicht. Siehe [Steuerkennzeichen](/tax/tax-codes/).

**Ein Teil einer Ausgabe ist privat.** Teilen Sie sie in zwei Zeilen auf: den geschäftlichen Anteil mit dem Steuerkennzeichen, den privaten Anteil ohne Steuerkennzeichen und auf den Inhaber gebucht. Siehe [Steuer auf Transaktionen](/tax/tax-on-transactions/).

**Ich kaufe im Ausland ein und muss die Steuer selbst abrechnen.** Verwenden Sie ein Steuerkennzeichen, bei dem `Reverse charged` angekreuzt ist. Siehe [Steuerkennzeichen](/tax/tax-codes/).

**Ein Kunde hat weniger bezahlt, weil er Steuer einbehalten hat.** Erfassen Sie den Abzug in der Debitorenrechnung, nicht in der Quittung. Siehe [Quellensteuer](/tax/withholding-tax/).

## Lohn

**Das Angestellten-Verrechnungskonto wächst immer weiter.** Die Lohnzahlungen werden vermutlich auf ein Aufwandkonto gebucht. Sie gehören auf `Employee clearing account` → den Angestellten. Siehe [Lohnabrechnungen](/payroll/payslips/).

**Berechnet Manager die Lohnsteuern?** Nein. Sie geben die Beträge selbst ein. Siehe [Lohnabrechnungen](/payroll/payslips/).

## Währung

**Ein Fremdwährungssaldo zeigt einen riesigen Gewinn oder Verlust.** Ein Wechselkurs fehlt oder wurde verkehrt herum eingegeben. Siehe [Währungsgewinne und -verluste](/currencies/gains-and-losses/).

**Wie stelle ich eine Rechnung in einer anderen Währung aus?** Legen Sie beim Kunden das Feld `Currency` fest. Siehe [Währungen einrichten](/currencies/setup/).

## Daten

**Wie erstelle ich eine Datensicherung?** Mit `Backup`, oben rechts im Unternehmen. Siehe [Sichern und wiederherstellen](/admin/backup/).

**Ich habe versehentlich etwas gelöscht.** Schauen Sie in `History` nach. Siehe [Verlauf und Updates](/admin/history-and-updates/).

**Wie schicke ich meine Buchhaltung an meinen Treuhänder?** Als Backup, oder Sie fügen ihn als Benutzer hinzu. Siehe [Ein Unternehmen verschieben](/admin/moving-data/).

**Kann ich Daten aus einer Tabellenkalkulation importieren?** Ja, mit `Batch Create`. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

**Kann ich in eine Tabellenkalkulation exportieren?** Ja: mit `Copy to clipboard` in jeder Liste und jedem Bericht.

**Kann ich in ein Betragsfeld eine Rechnung eintippen?** Ja. Geben Sie `1200/12` oder `(40+25)*2` ein, und Manager verwendet das Ergebnis. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

**Die Suche findet nichts, obwohl ich weiss, dass der Datensatz vorhanden ist.** Die Suche berücksichtigt nur die angezeigten Spalten. Fügen Sie die Spalte mit `Edit columns` hinzu. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).


**Manager meldet, dass eine neuere Version erforderlich ist.** Die Datei wurde mit einer neueren Version gespeichert. Aktualisieren Sie Manager. Siehe [Verlauf und Updates](/admin/history-and-updates/).

## Kommen Sie nicht weiter?

Durchsuchen Sie diese Anleitungen mit dem Suchfeld oben auf der Seite, oder fragen Sie im [Forum](https://forum.manager.io).
