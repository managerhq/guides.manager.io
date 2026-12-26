---
title: "Kapitalkonten"
description: "Behalten Sie im Blick, was jeder Inhaber ins Unternehmen eingebracht, daraus bezogen und verdient hat."
sourceHash: "7187821dab87"
---
Ein Kapitalkonto hält den Anteil eines Inhabers am Unternehmen fest. Verwenden Sie es für Einzelunternehmer, Teilhaber und Mitglieder ähnlicher inhabergeführter Unternehmen.

::: owner
In der Buchhaltung sind das Unternehmen und sein Inhaber getrennt, auch wenn das Gesetz sie als Einheit behandelt. Wenn Sie eigenes Geld auf das Bankkonto des Unternehmens überweisen, hat das Unternehmen es nicht verdient: Es schuldet es Ihnen. Wenn Sie Geld für sich selbst beziehen, hat das Unternehmen es nicht ausgegeben: Es hat Ihnen einen Teil Ihres Anteils zurückgegeben. Beides wird auf einem Kapitalkonto festgehalten.
:::

## Einrichten

1. Schalten Sie `Capital Accounts` über `Customize` ein.
2. Klicken Sie auf `New Capital Account` und geben Sie den Namen des Inhabers ein. Fügen Sie für jeden Inhaber eines hinzu.

Alle Kapitalkonten zusammen ergeben in der Bilanz die Zeile `Capital Accounts` unter dem Eigenkapital. Den Saldo jedes einzelnen sehen Sie im Reiter `Capital Accounts`.

Wie viele Sie brauchen, hängt vom Unternehmen ab: eines für einen Einzelunternehmer, eines pro Teilhaber einer Personengesellschaft, eines pro Begünstigten eines Trusts, eines pro Mitglied eines Fonds.

Sie können die Bilanzzeile umbenennen, zum Beispiel in «Eigenkapital des Inhabers» bei einem Einzelunternehmer. Bearbeiten Sie dazu das Konto unter `Settings` → `Chart of Accounts`.

Wenn ein Inhaber ausscheidet, kann sein Kapitalkonto nicht gelöscht werden, weil Transaktionen darauf verweisen. Bearbeiten Sie es und setzen Sie das Häkchen bei `Inactive`.

## Transaktionen der Inhaber erfassen

| Was geschehen ist | Erfassen Sie | Zeile |
|---|---|---|
| Der Inhaber bringt Geld ins Unternehmen ein | Quittung | `Capital Accounts` → der Inhaber |
| Der Inhaber bezieht Geld | Zahlung | `Capital Accounts` → der Inhaber |
| Das Unternehmen bezahlt eine private Rechnung des Inhabers | Zahlung | `Capital Accounts` → der Inhaber |
| Der Inhaber bezahlt Geschäftskosten aus der eigenen Tasche | [Spesenabrechnung](/purchases/expense-claims/) mit dem Inhaber unter `Paid by` | Das Aufwandkonto |
| Der Inhaber entnimmt Ware für sich selbst | [Inventarabschreibung](/inventory/locations-and-write-offs/) | Konto: `Capital Accounts` → der Inhaber |
| Eine Zahlung ist teilweise privat, etwa eine Telefonrechnung | Zahlung mit zwei Zeilen | Das Aufwandkonto für den geschäftlichen Anteil, `Capital Accounts` → der Inhaber für den Rest |

Nichts davon ist Ertrag oder Aufwand, also verändert nichts davon den Gewinn.

## Unterkonten: sehen, woraus sich der Saldo zusammensetzt

Der Saldo eines Kapitalkontos ist eine einzige Zahl. Um zu sehen, wie er sich zusammensetzt, verwenden Sie Unterkonten. Gehen Sie zu `Settings` → `Capital subaccounts` und erstellen Sie zum Beispiel:

- Einlagen
- Privatbezüge
- Gewinnanteil

Dieselben Unterkonten gelten für jedes Kapitalkonto. Wenn Sie auf `Capital Accounts` buchen, wählen Sie dann den Inhaber und das Unterkonto.

`Reports` → `Capital Accounts Summary` zeigt für jeden Inhaber den Anfangssaldo, die Bewegungen pro Unterkonto und den Schlusssaldo.

## Gewinn

Der Gewinn wird den Kapitalkonten nicht automatisch gutgeschrieben. Er sammelt sich im Konto für den Gewinnvortrag an, das Manager `Retained earnings` nennt.

- **Einzelunternehmer:** Sie können ihn dort stehen lassen. Das Eigenkapital besteht aus `Capital Accounts` plus `Retained earnings`, und beides gehört Ihnen.
- **Personengesellschaft:** Verteilen Sie den Gewinn am Jahresende mit einem Journaleintrag auf die Teilhaber. So häuft sich der Gewinn nicht Jahr für Jahr in `Retained earnings` an, und es ist ersichtlich, wie viel davon nun jedem Teilhaber gehört.

| Konto | Soll | Haben |
|---|--:|--:|
| Rückstellungen | 60,000.00 | |
| Kapitalkonten → Teilhaber A → Gewinnanteil | | 36,000.00 |
| Kapitalkonten → Teilhaber B → Gewinnanteil | | 24,000.00 |

Siehe [Jahresabschluss](/accountants/year-end/).

## Lohn des Inhabers

In vielen Ländern kann ein Einzelunternehmer oder Teilhaber nicht Angestellter des eigenen Unternehmens sein, und das Geld, das er bezieht, ist ein Privatbezug und kein Lohn. Erfassen Sie es auf seinem Kapitalkonto. Ein Verwaltungsrat einer Gesellschaft, der auf der Lohnliste steht, ist ein [Angestellter](/payroll/employees/). Fragen Sie Ihren Treuhänder, was für Sie gilt.

## Kapitalgesellschaften

Das Eigenkapital einer Kapitalgesellschaft besteht in der Regel aus dem Aktienkapital und dem Gewinnvortrag, nicht aus Kapitalkonten. Erstellen Sie im Kontenplan unter `Equity` ein Konto «Aktienkapital». Für das Darlehenskonto eines Verwaltungsrats oder Aktionärs verwenden Sie ein [Spezialkonto](/assets/special-accounts/) oder ein Fremdkapitalkonto.
