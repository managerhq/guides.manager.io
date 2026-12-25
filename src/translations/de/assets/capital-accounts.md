---
title: "Kapitalkonten"
description: "Behalten Sie im Blick, was jeder Inhaber in das Unternehmen eingebracht, entnommen und verdient hat."
sourceHash: "7187821dab87"
---
Ein Kapitalkonto hält den Anteil eines Inhabers am Unternehmen fest. Verwenden Sie es für Einzelunternehmer, Gesellschafter von Personengesellschaften und Mitglieder ähnlicher inhabergeführter Unternehmen.

::: owner
Das Unternehmen und sein Inhaber sind in den Büchern getrennt, auch wenn das Gesetz sie als Einheit behandelt. Wenn Sie eigenes Geld auf das Bankkonto des Unternehmens überweisen, hat das Unternehmen es nicht verdient: Es schuldet es Ihnen. Wenn Sie Geld für sich selbst entnehmen, hat das Unternehmen es nicht ausgegeben: Es hat Ihnen einen Teil Ihres Anteils zurückgegeben. Beides wird auf einem Kapitalkonto festgehalten.
:::

## Einrichten

1. Schalten Sie `Capital Accounts` über `Customize` ein.
2. Klicken Sie auf `New Capital Account` und geben Sie den Namen des Inhabers ein. Legen Sie für jeden Inhaber ein Konto an.

Alle Kapitalkonten zusammen ergeben die Zeile `Capital Accounts` unter dem Eigenkapital in der Bilanz. Der Saldo jedes einzelnen Kontos steht im Tab `Capital Accounts`.

Wie viele Sie brauchen, hängt vom Unternehmen ab: eines für einen Einzelunternehmer, eines für jeden Gesellschafter einer Personengesellschaft, eines für jeden Begünstigten eines Trusts, eines für jedes Mitglied eines Fonds.

Sie können die Bilanzzeile umbenennen, bei einem Einzelunternehmer zum Beispiel in „Eigenkapital des Inhabers“. Bearbeiten Sie dazu das Konto unter `Settings` → `Chart of Accounts`.

Wenn ein Inhaber ausscheidet, lässt sich sein Kapitalkonto nicht löschen, weil Geschäftsfälle darauf verweisen. Bearbeiten Sie es und setzen Sie das Häkchen bei `Inactive`.

## Geschäftsfälle mit Inhabern erfassen

| Was geschehen ist | Erfassen Sie | Zeile |
|---|---|---|
| Der Inhaber bringt Geld in das Unternehmen ein | Zahlungseingang | `Capital Accounts` → Inhaber |
| Der Inhaber entnimmt Geld | Zahlungsausgang | `Capital Accounts` → Inhaber |
| Das Unternehmen bezahlt eine private Rechnung des Inhabers | Zahlungsausgang | `Capital Accounts` → Inhaber |
| Der Inhaber bezahlt betriebliche Kosten aus eigener Tasche | [Spesenabrechnung](/purchases/expense-claims/) mit dem Inhaber im Feld `Paid by` | Das Aufwandskonto |
| Der Inhaber entnimmt Ware für sich selbst | [Warenlager-Abschreibung](/inventory/locations-and-write-offs/) | Konto: `Capital Accounts` → Inhaber |
| Eine Zahlung ist teilweise privat, etwa eine Telefonrechnung | Zahlungsausgang mit zwei Zeilen | Das Aufwandskonto für den betrieblichen Anteil, `Capital Accounts` → Inhaber für den Rest |

Nichts davon ist Ertrag oder Aufwand, also ändert nichts davon den Gewinn.

## Unterkonten: sehen, woraus sich der Saldo zusammensetzt

Der Saldo eines Kapitalkontos ist eine einzige Zahl. Um zu sehen, wie er sich zusammensetzt, verwenden Sie Unterkonten. Gehen Sie zu `Settings` → `Capital subaccounts` und legen Sie zum Beispiel an:

- Einlagen
- Entnahmen
- Gewinnanteil

Dieselben Unterkonten gelten für jedes Kapitalkonto. Wenn Sie auf `Capital Accounts` buchen, wählen Sie dann den Inhaber und das Unterkonto.

`Reports` → `Capital Accounts Summary` zeigt für jeden Inhaber den Anfangsbestand, die Bewegungen je Unterkonto und den Schlussbestand.

## Gewinn

Der Gewinn wird den Kapitalkonten nicht automatisch gutgeschrieben. Er sammelt sich in `Retained earnings`.

- **Einzelunternehmer:** Sie können ihn dort stehen lassen. Das Eigenkapital besteht aus `Capital Accounts` plus `Retained earnings`, und beides gehört Ihnen.
- **Personengesellschaft:** Verteilen Sie den Gewinn zum Jahresende mit einer Buchung auf die Gesellschafter. So häuft sich der Gewinn nicht Jahr für Jahr in `Retained earnings` an, und Sie sehen, wie viel davon nun jedem Gesellschafter gehört.

| Konto | Soll | Haben |
|---|--:|--:|
| Gewinnrücklagen | 60,000.00 | |
| Kapitalkonten → Gesellschafter A → Gewinnanteil | | 36,000.00 |
| Kapitalkonten → Gesellschafter B → Gewinnanteil | | 24,000.00 |

Siehe [Jahresabschluss](/accountants/year-end/).

## Lohn des Inhabers

In vielen Ländern kann ein Einzelunternehmer oder Gesellschafter nicht Arbeitnehmer des eigenen Unternehmens sein, und das Geld, das er entnimmt, ist eine Entnahme und kein Lohn. Erfassen Sie es auf seinem Kapitalkonto. Ein Geschäftsführer einer Kapitalgesellschaft, der über die Lohnabrechnung läuft, ist ein [Mitarbeiter](/payroll/employees/). Fragen Sie Ihren Steuerberater, was für Sie gilt.

## Kapitalgesellschaften

Das Eigenkapital einer Kapitalgesellschaft besteht in der Regel aus gezeichnetem Kapital und Gewinnrücklagen, nicht aus Kapitalkonten. Legen Sie im Kontenplan unter `Equity` ein Konto „Gezeichnetes Kapital“ an. Für das Darlehenskonto eines Geschäftsführers oder Gesellschafters verwenden Sie ein [Sonderkonto](/assets/special-accounts/) oder ein Verbindlichkeitenkonto.
