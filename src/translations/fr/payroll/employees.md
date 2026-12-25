---
title: "Employés"
description: "Ajoutez les personnes que vous payez et comprenez le solde que Manager tient pour chacune."
sourceHash: "8b2e4ff1237c"
---
L'onglet `Employees` regroupe les personnes qui figurent sur votre paie. Pour chacune, Manager tient un solde courant : ce que l'entreprise lui doit, ou ce qu'elle doit à l'entreprise.

Activez l'onglet `Employees` à l'aide de `Customize`.

## Avez-vous besoin de cet onglet ?

::: note Qui est considéré comme un employé
C'est la législation locale qui en décide. Une personne payée régulièrement peut néanmoins être un associé ou un entrepreneur individuel, dont la rémunération constitue des [retraits](/assets/capital-accounts/), ou un sous-traitant, qui est un [fournisseur](/purchases/suppliers/). Saisissez une personne comme employé quand ce que vous lui versez est un salaire.
:::

Si un prestataire de paie ou votre comptable calcule la paie et tient le dossier de chaque personne, vous n'aurez peut-être besoin ni de l'onglet `Employees` ni de l'onglet `Payslips`. Enregistrez alors chaque paie sous la forme de quelques montants globaux, à partir des chiffres fournis par le prestataire : les salaires versés, ainsi que les impôts et les autres sommes reversés. C'est le choix le plus simple là où les règles de paie sont compliquées ou changent souvent.

Utilisez ces onglets si vous voulez que Manager produise les fiches de salaire et tienne un solde pour chaque personne.

## Ajouter un employé

Ouvrez `Employees`, cliquez sur `New Employee`, remplissez le formulaire et cliquez sur `Create`.

| Champ | À quoi il sert |
|---|---|
| `Name` | Imprimé sur les fiches de salaire |
| `Code` | Facultatif : un numéro d'employé |
| `Address` | Imprimée sur les fiches de salaire |
| `Email` | Utilisé quand vous envoyez les fiches de salaire par courriel |
| `Currency` | Si l'employé est payé dans une devise étrangère |
| `Division` | Si vous utilisez des divisions |
| `Control account` | Si vous avez créé des comptes de contrôle personnalisés pour les employés |
| `Inactive` | Masque une personne qui a quitté l'entreprise. Son historique est conservé. Décochez la case si elle revient |

Si vous deviez des salaires à un employé, ou s'il vous devait de l'argent, le jour où vous avez commencé à utiliser Manager, saisissez ce montant dans `Settings` → `Starting Balances` → `Employees`. Voir [Soldes d'ouverture](/accountants/starting-balances/).

## Le solde de l'employé

Le solde de chaque employé est tenu dans un compte appelé `Employee clearing account`, qui figure à votre bilan parmi les passifs.

| Ce qui se passe | Effet sur le solde |
|---|---|
| Vous émettez une fiche de salaire | Augmente du salaire net : vous lui devez cette somme |
| Vous lui versez son salaire | Diminue |
| Il demande le remboursement de frais qu'il a payés | Augmente |
| Vous lui accordez une avance | Diminue, éventuellement sous zéro : c'est lui qui vous doit |

La liste affiche le solde et un statut :

| `Status` | Signification |
|---|---|
| `Paid` | Le solde est nul |
| `Unpaid` | Vous devez de l'argent à l'employé |
| `Paid in advance` | L'employé vous doit de l'argent, ou a été payé avant l'émission d'une fiche de salaire |

Cliquez sur un solde pour voir les fiches de salaire et les paiements qui le composent.

Le bouton `Amount to pay` dresse la liste de tous les employés à qui vous devez de l'argent, ce qui est pratique le jour de la paie.

## La routine habituelle

1. **Créez une fiche de salaire** pour chaque employé pour la période de paie. Elle enregistre le coût salarial et ce que vous devez. Voir [Fiches de salaire](/payroll/payslips/).
2. **Payez** chaque employé. Enregistrez un paiement avec `Employee clearing account` et l'employé sur la ligne.
3. **Versez à l'administration fiscale** et aux caisses de retraite les montants que vous avez retenus.

## Avances et prêts au personnel

Pour accorder une avance, enregistrez un paiement vers `Employee clearing account` → l'employé. Son statut devient `Paid in advance`. La fiche de salaire suivante réduit l'avance.

Pour un prêt plus long, remboursé sur de nombreux mois, vous préférerez peut-être un compte de contrôle personnalisé distinct pour les employés, nommé par exemple « Prêts au personnel », afin que les prêts ne soient pas mélangés avec les salaires dus. Voir [Comptes de contrôle](/accountants/control-accounts/).

Une autre méthode consiste à tenir le prêt en dehors du solde de l'employé et à prélever les remboursements sur son salaire :

1. Créez un compte d'actif dans la liste des comptes, par exemple « Prêts au personnel ».
2. Quand vous remettez le montant du prêt, enregistrez un paiement vers ce compte.
3. Créez un [item de fiche de salaire](/payroll/payslips/) de type déduction, par exemple « Remboursement de prêt », avec « Prêts au personnel » comme compte.
4. Ajoutez la déduction à chaque fiche de salaire jusqu'à ce que le prêt soit remboursé.

Chaque fiche de salaire réduit alors du même montant le prêt et le salaire net de l'employé. Un compte ordinaire ne contient qu'un seul total pour l'ensemble du personnel : cette méthode convient donc à une entreprise qui n'a que quelques prêts à suivre.

## Rapports

| Rapport | Contenu |
|---|---|
| `Employee Summary` | Les totaux des fiches de salaire de chaque employé sur une période |
| `Employee Statements (Transactions)` | Toutes les fiches de salaire et tous les paiements d'un employé |
| `Payslip Summary` | Les totaux de chaque item de fiche de salaire sur une période |
| `Payslip Totals per Item and Employee` | La même chose, ventilée par employé |
