import { unique, groupBy, sumBy } from "./arrayUtils.js";

console.log("=== UNIQUE ===");

// Exemplo 1
const numeros1: number[] = [1, 2, 2, 3, 4, 4, 5];
console.log("Exemplo 1:", unique(numeros1));

// Exemplo 2
const numeros2: number[] = [10, 10, 20, 30, 30, 40];
console.log("Exemplo 2:", unique(numeros2));

console.log("\n=== GROUP BY ===");

// Exemplo 1
const pessoas = [
  { nome: "Ana", cidade: "São Paulo" },
  { nome: "Carlos", cidade: "Rio de Janeiro" },
  { nome: "Maria", cidade: "São Paulo" },
  { nome: "Pedro", cidade: "Rio de Janeiro" }
];

console.log("Exemplo 1:");
console.log(groupBy(pessoas, "cidade"));

// Exemplo 2
const produtos = [
  { nome: "Notebook", categoria: "Eletrônicos" },
  { nome: "Mouse", categoria: "Eletrônicos" },
  { nome: "Camisa", categoria: "Vestuário" },
  { nome: "Calça", categoria: "Vestuário" }
];

console.log("Exemplo 2:");
console.log(groupBy(produtos, "categoria"));

console.log("\n=== SUM BY ===");

// Exemplo 1
const vendas = [
  { valor: 100 },
  { valor: 250 },
  { valor: 150 }
];

console.log("Exemplo 1:", sumBy(vendas, "valor"));

// Exemplo 2
const notas = [
  { pontos: 8 },
  { pontos: 7 },
  { pontos: 10 },
  { pontos: 9 }
];

console.log("Exemplo 2:", sumBy(notas, "pontos"));