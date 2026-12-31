import { transactions } from "./data/transactions.js";
import { getBalance } from "./functions/balance.js";
import { filterByCategory } from "./functions/filterByCategory.js";

// Récupérer les arguments du terminal
const args = process.argv.slice(2);

// La première case contient la catégorie
const category = args[0];

// Vérifier si une catégorie est renseignée
if (!category) {
  console.log("Utilisation : node cli.js <categorie>");
  process.exit(1);
}

// Vérifier si la catégorie existe
const categoryExists = transactions.some(
  (transaction) => transaction.category === category,
);

if (!categoryExists) {
  console.log(`La catégorie "${category}" n'existe pas.`);
  process.exit(1);
}

// Filtrer les opérations
const operations = filterByCategory(transactions, category);

// Afficher les opérations
console.log(`Opérations de la catégorie "${category}" :`);
console.log(operations);

// Calculer le total
const total = getBalance(operations);

// Afficher le total
console.log(`Total : ${total} €`);
