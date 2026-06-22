function obterPrimeiro<T>(lista: T[]): T | undefined {
  return lista[0];
}

const primeiroNome = obterPrimeiro(["Ana", "Carlos", "João"]);
const primeiroNumero = obterPrimeiro([10, 20, 30]);

interface Produto {
  nome: string;
  preco: number;
}

const produtos: Produto[] = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 100 }
];

const primeiroProduto = obterPrimeiro(produtos);

console.log(primeiroNome);
console.log(primeiroNumero);
console.log(primeiroProduto);
