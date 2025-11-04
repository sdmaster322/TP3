// Import depuis mathUtils.js
import message, { PI, carre } from "./mathUtils.js";

// Test des imports
console.log("\n--- Test des imports ---");
message();
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));

// Exercice 5 – Manipulation de base
console.log("\n--- Exercice 5: Manipulation de tableaux ---");
const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log("Fruits:", fruits);

// Exercice 6 – map, filter, reduce
console.log("\n--- Exercice 6: map, filter, reduce ---");
const nums = [1, 2, 3, 4, 5];
console.log("Numbers × 2:", nums.map(n => n * 2));
console.log("Nombres pairs:", nums.filter(n => n % 2 === 0));
console.log("Somme totale:", nums.reduce((sum, n) => sum + n, 0));

// Exercice 7 – find, some, every
console.log("\n--- Exercice 7: find, some, every ---");
console.log("Premier nombre > 3:", nums.find(n => n > 3));
console.log("Y a-t-il un nombre négatif ?", nums.some(n => n < 0));
console.log("Tous les nombres sont-ils positifs ?", nums.every(n => n > 0));

// Exercice 8 - Objets et déstructuration
console.log("\n--- Exercice 8: Objets et déstructuration ---");
const user = { id: 1, name: "Ali", city: "Rabat" };
const { name, city } = user;
console.log(`${name} habite à ${city}`);
const { name: fullName, ...rest } = user;
console.log("fullName:", fullName);
console.log("rest:", rest);

// Exercice 9 – Promise simple
console.log("\n--- Exercice 9: Promise simple ---");
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});
p.then(result => console.log("Promise result:", result));

// Exercice 10 – async/await
console.log("\n--- Exercice 10: async/await ---");
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log("Users data:", data);
  } catch (e) {
    console.error("Erreur:", e.message);
  }
}
getUsers();

// Exercice 11 – Template literals
console.log("\n--- Exercice 11: Template literals ---");
const nom = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${nom}, il est ${hour}h`);

// Exercice 12 – Spread / Rest
console.log("\n--- Exercice 12: Spread / Rest ---");
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log("arr2:", arr2);

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log("sum(1,2,3,4):", sum(1, 2, 3, 4));

// Exercice 13 – Optional chaining et Nullish coalescing
console.log("\n--- Exercice 13: Optional chaining et Nullish coalescing ---");
const settings = { theme: null };
console.log("theme:", settings.theme ?? "light");
const user2 = { profile: { email: "x@y.com" } };
console.log("email:", user2.profile?.email);
console.log("city:", user2.address?.city);

// Gestion des produits
console.log("\n--- Gestion des produits ---");
const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();
const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);

console.log("Produits valides:", valides);
console.log("Total:", total, "DH");